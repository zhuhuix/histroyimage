import React, { useState } from 'react';
import type { HistoricalEvent } from '../types';

interface ResultDisplayProps {
  generatedImage: string | null;
  userImage: string | null;
  selectedEvent: HistoricalEvent | null;
  onReset: () => void;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ generatedImage, userImage, selectedEvent, onReset }) => {
  const [showComparison, setShowComparison] = useState(false);
  const [zoomView, setZoomView] = useState(false);

  if (!generatedImage || !selectedEvent) return null;

  return (
    <div className="w-full max-w-3xl flex flex-col items-center gap-6 p-6 bg-slate-800/50 rounded-xl border-2 border-dashed border-teal-500 animate-fade-in">
      <div className="flex flex-col items-center gap-2">
        <h2 className="text-3xl font-bold text-teal-400">您的时空之旅已完成！</h2>
        <p className="text-slate-300">您已成功穿越到 <span className="text-teal-300 font-semibold">{selectedEvent.name}</span> ({selectedEvent.year})</p>
      </div>
      
      {/* Image Display */}
      <div className={`relative w-full ${zoomView ? 'aspect-auto max-h-[80vh]' : 'aspect-square'} bg-slate-900 rounded-lg overflow-hidden shadow-2xl shadow-black/50 transition-all duration-300`}>
        {/* Comparison Toggle */}
        {userImage && (
          <button 
            onClick={() => setShowComparison(!showComparison)}
            className="absolute top-4 right-4 z-20 bg-black/70 text-white px-3 py-1.5 rounded-full text-sm font-medium hover:bg-black transition-all"
          >
            {showComparison ? '查看结果' : '对比原图'}
          </button>
        )}
        
        {/* Zoom Toggle */}
        <button 
          onClick={() => setZoomView(!zoomView)}
          className="absolute top-4 left-4 z-20 bg-black/70 text-white px-3 py-1.5 rounded-full text-sm font-medium hover:bg-black transition-all"
        >
          {zoomView ? '缩小' : '放大'}
        </button>
        
        {/* Image Content */}
        {showComparison && userImage ? (
          <div className="w-full h-full flex flex-col md:flex-row">
            <div className="flex-1 relative">
              <img src={userImage} alt="Original user image" className="w-full h-full object-contain" />
              <div className="absolute bottom-0 left-0 right-0 bg-black/70 text-white text-center py-1 text-sm">原图</div>
            </div>
            <div className="flex-1 relative">
              <img src={generatedImage} alt="Generated historical fusion" className="w-full h-full object-contain" />
              <div className="absolute bottom-0 left-0 right-0 bg-black/70 text-white text-center py-1 text-sm">生成图</div>
            </div>
          </div>
        ) : (
          <img 
            src={generatedImage} 
            alt="Generated historical fusion" 
            className={`w-full h-full ${zoomView ? 'object-contain cursor-zoom-out' : 'object-contain cursor-zoom-in'}`} 
          />
        )}
      </div>
      <div className="flex flex-col sm:flex-row gap-4 w-full">
        <a
          href={generatedImage}
          download={`时空穿梭-${selectedEvent.name}.png`}
          className="flex-1 text-center px-6 py-3 bg-green-600 text-white font-bold rounded-lg shadow-lg hover:bg-green-700 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L10 12.586l2.293-2.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v9a1 1 0 11-2 0V4a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
          下载图片
        </a>
        <button
          onClick={onReset}
          className="flex-1 px-6 py-3 bg-slate-600 text-white font-bold rounded-lg shadow-lg hover:bg-slate-700 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
          </svg>
          开始新的旅程
        </button>
      </div>
      
      {/* Event Details */}
      <div className="w-full bg-slate-900/70 rounded-lg p-4 text-slate-300 text-sm">
        <h3 className="text-teal-400 font-bold mb-2">历史背景</h3>
        <p>{selectedEvent.detailedDescription}</p>
      </div>
    </div>
  );
};

export default ResultDisplay;