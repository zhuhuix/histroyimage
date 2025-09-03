import React, { useState, useEffect } from 'react';
import type { HistoricalEvent, EventCategory } from '../types';
import { HISTORICAL_EVENTS, EVENT_CATEGORIES } from '../constants';

interface EventSelectorProps {
  onSelectEvent: (event: HistoricalEvent) => void;
  selectedEvent: HistoricalEvent | null;
}

const EventSelector: React.FC<EventSelectorProps> = ({ onSelectEvent, selectedEvent }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [filteredEvents, setFilteredEvents] = useState<HistoricalEvent[]>(HISTORICAL_EVENTS);

  useEffect(() => {
    if (selectedCategory === 'all') {
      setFilteredEvents(HISTORICAL_EVENTS);
    } else {
      setFilteredEvents(HISTORICAL_EVENTS.filter(event => event.categoryId === selectedCategory));
    }
  }, [selectedCategory]);

  return (
    <div className="w-full flex flex-col gap-4 p-6 bg-slate-800/50 rounded-xl border-2 border-dashed border-slate-600">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-slate-200">2. 选择你的目的地</h2>
        <p className="text-slate-400">选择一个历史或奇幻场景，开始你的时空之旅</p>
      </div>

      {/* Category Selector */}
      <div className="flex justify-center gap-2 flex-wrap">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
            selectedCategory === 'all'
              ? 'bg-teal-600 text-white shadow-lg shadow-teal-500/20'
              : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
          }`}
        >
          全部
        </button>
        {EVENT_CATEGORIES.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
              selectedCategory === category.id
                ? 'bg-teal-600 text-white shadow-lg shadow-teal-500/20'
                : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
            }`}
          >
            {category.icon} {category.name}
          </button>
        ))}
      </div>

      {/* Main Preview Area */}
      <div className="w-full h-64 bg-slate-900/50 rounded-lg relative overflow-hidden flex justify-center items-center text-slate-400 border border-slate-700">
        {selectedEvent ? (
          <>
            <img 
              src={selectedEvent.backgroundImageUrl} 
              alt={selectedEvent.name}
              className="absolute inset-0 w-full h-full object-cover opacity-50" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
            <div className="relative z-10 text-white text-center p-4 max-w-xl">
              <div className="flex items-center justify-center gap-2 mb-1">
                <span className="bg-teal-600/80 text-xs px-2 py-0.5 rounded-full">{selectedEvent.year}</span>
                {EVENT_CATEGORIES.find(c => c.id === selectedEvent.categoryId)?.icon}
              </div>
              <h3 className="text-3xl font-bold drop-shadow-lg">{selectedEvent.name}</h3>
              <p className="text-sm mt-1 max-w-md mx-auto drop-shadow-md">{selectedEvent.description}</p>
              <p className="text-xs mt-3 max-w-md mx-auto text-slate-300 bg-black/30 p-2 rounded">{selectedEvent.detailedDescription}</p>
            </div>
          </>
        ) : (
          <p>请从下方选择一个历史或奇幻场景</p>
        )}
      </div>

      {/* Horizontal Thumbnail Scroller */}
      <div className="w-full overflow-x-auto pb-2">
        <div className="flex space-x-4">
          {filteredEvents.map((event) => (
            <div
              key={event.id}
              onClick={() => onSelectEvent(event)}
              className={`
                group relative shrink-0 w-32 h-20 cursor-pointer rounded-lg overflow-hidden transition-all duration-300
                transform hover:scale-105
                ${selectedEvent?.id === event.id ? 'ring-4 ring-teal-500 shadow-2xl shadow-teal-500/30' : 'ring-2 ring-slate-600 hover:ring-teal-600'}
              `}
              title={event.name}
              aria-label={`Select ${event.name}`}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelectEvent(event)}
            >
              <img 
                src={event.backgroundImageUrl} 
                alt={event.name} 
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/50 group-hover:bg-black/20 transition-colors duration-300 flex flex-col justify-between p-1.5">
                <div className="flex items-center justify-end">
                  <span className="bg-black/60 text-[10px] px-1.5 py-0.5 rounded text-white">{event.year}</span>
                </div>
                <h3 className="font-bold text-xs text-white leading-tight drop-shadow-sm">{event.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EventSelector;