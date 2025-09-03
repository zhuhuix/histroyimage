import React, { useState, useCallback } from 'react';
import type { HistoricalEvent } from './types';
import { fuseWithHistory } from './services/geminiService';
import Header from './components/Header';
import Footer from './components/Footer';
import FileUpload from './components/FileUpload';
import EventSelector from './components/EventSelector';
import ResultDisplay from './components/ResultDisplay';
import Loader from './components/Loader';

const App: React.FC = () => {
  const [userImage, setUserImage] = useState<string | null>(null);
  const [userImageMimeType, setUserImageMimeType] = useState<string | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<HistoricalEvent | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setUserImage(reader.result as string);
      setUserImageMimeType(file.type);
      setGeneratedImage(null); 
      setError(null);
    };
    reader.onerror = () => {
      setError("读取上传文件失败。");
    };
    reader.readAsDataURL(file);
  };

  const handleFuseClick = useCallback(async () => {
    if (!userImage || !selectedEvent || !userImageMimeType) {
      setError("请上传一张照片并选择一个历史事件。");
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const base64Data = userImage.split(',')[1];
      const result = await fuseWithHistory(base64Data, userImageMimeType, selectedEvent.prompt);
      if (result) {
        setGeneratedImage(`data:image/png;base64,${result}`);
      } else {
        setError("AI 未能生成图像。请尝试使用其他照片或事件。");
      }
    } catch (err) {
      console.error(err);
      setError("生成图像时发生意外错误。请查看控制台了解详情。");
    } finally {
      setIsLoading(false);
    }
  }, [userImage, selectedEvent, userImageMimeType]);

  const handleReset = () => {
    setUserImage(null);
    setUserImageMimeType(null);
    setSelectedEvent(null);
    setGeneratedImage(null);
    setIsLoading(false);
    setError(null);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-between bg-slate-900 font-sans p-4 md:p-8">
      {isLoading && <Loader />}
      <Header />

      <main className="w-full max-w-5xl flex flex-col items-center gap-12 my-10">
        {!generatedImage ? (
          <>
            <div className="w-full grid md:grid-cols-2 gap-8 items-start">
              <FileUpload onImageUpload={handleImageUpload} userImage={userImage} />
              <EventSelector onSelectEvent={setSelectedEvent} selectedEvent={selectedEvent} />
            </div>

            {error && <p className="text-red-400 bg-red-900/50 p-3 rounded-lg text-center">{error}</p>}

            <button
              onClick={handleFuseClick}
              disabled={!userImage || !selectedEvent || isLoading}
              className="px-8 py-4 bg-teal-500 text-white font-bold text-xl rounded-lg shadow-lg hover:bg-teal-600 transition-all duration-300 disabled:bg-slate-600 disabled:cursor-not-allowed disabled:shadow-none transform hover:scale-105"
            >
              开始时空穿梭
            </button>
          </>
        ) : (
          <ResultDisplay 
            generatedImage={generatedImage} 
            userImage={userImage}
            selectedEvent={selectedEvent}
            onReset={handleReset} 
          />
        )}
      </main>

      <Footer />
    </div>
  );
};

export default App;