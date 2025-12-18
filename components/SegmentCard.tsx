
import React from 'react';
import { Segment } from '../types';

interface SegmentCardProps {
  segment: Segment;
  index: number;
  isExpanded: boolean;
  onToggle: () => void;
  onDelete: () => void;
  onChange: (updated: Segment) => void;
}

const SegmentCard: React.FC<SegmentCardProps> = ({
  segment,
  index,
  isExpanded,
  onToggle,
  onDelete,
  onChange,
}) => {
  const handleInputChange = (field: keyof Segment, value: string | number) => {
    onChange({ ...segment, [field]: value });
  };

  if (!isExpanded) {
    return (
      <article 
        onClick={onToggle}
        className="group relative flex flex-col gap-3 rounded-xl bg-white dark:bg-surface-dark p-4 shadow-sm ring-1 ring-gray-200 dark:ring-white/5 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors cursor-pointer"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-200 dark:bg-white/10 text-xs font-bold text-gray-500 dark:text-gray-300">
              {index + 1}
            </span>
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">{segment.name}</h3>
          </div>
          <span className="text-sm font-medium text-slate-500 dark:text-gray-400">
            {segment.durationMin.toString().padStart(2, '0')}:{segment.durationSec.toString().padStart(2, '0')} min
          </span>
        </div>
        <div className="flex items-center gap-6 pl-9">
          <div className="flex items-center gap-1.5 text-slate-700 dark:text-gray-300">
            <span className="material-symbols-outlined text-[16px] text-primary" style={{fontVariationSettings: "'FILL' 1"}}>speed</span>
            <span className="text-sm font-bold">{segment.speed.toFixed(1)}</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-700 dark:text-gray-300">
            <span className="material-symbols-outlined text-[16px] text-blue-400" style={{fontVariationSettings: "'FILL' 1"}}>landscape</span>
            <span className="text-sm font-bold">{segment.incline.toFixed(1)}%</span>
          </div>
        </div>
        <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-gray-300 dark:text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity">
          expand_more
        </span>
      </article>
    );
  }

  return (
    <article className="relative flex flex-col gap-4 rounded-2xl bg-white dark:bg-surface-dark p-5 shadow-sm ring-1 ring-gray-200 dark:ring-white/5 overflow-hidden">
      <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary"></div>
      
      <div className="flex items-center justify-between pl-2">
        <div className="flex items-center gap-3">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">
            {index + 1}
          </span>
          <input 
            className="bg-transparent border-none p-0 focus:ring-0 text-base font-semibold text-slate-900 dark:text-white"
            value={segment.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
           <button 
            onClick={(e) => { e.stopPropagation(); onToggle(); }}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <span className="material-symbols-outlined">expand_less</span>
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); onDelete(); }}
            className="text-gray-400 hover:text-red-400 transition-colors"
          >
            <span className="material-symbols-outlined">delete</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 pl-2 pt-2">
        {/* Duration */}
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-sm font-medium text-gray-500 dark:text-gray-400">
            <span className="material-symbols-outlined text-[18px]">schedule</span>
            Duración
          </label>
          <div className="flex items-center rounded-lg bg-gray-100 dark:bg-black/20 p-1 ring-1 ring-inset ring-gray-200 dark:ring-white/10">
            <input 
              className="w-12 bg-transparent text-center text-lg font-bold text-slate-900 dark:text-white focus:outline-none border-none p-0 appearance-none" 
              type="number" 
              value={segment.durationMin.toString().padStart(2, '0')}
              onChange={(e) => handleInputChange('durationMin', parseInt(e.target.value) || 0)}
            />
            <span className="text-gray-400 font-bold">:</span>
            <input 
              className="w-12 bg-transparent text-center text-lg font-bold text-slate-900 dark:text-white focus:outline-none border-none p-0 appearance-none" 
              type="number" 
              value={segment.durationSec.toString().padStart(2, '0')}
              onChange={(e) => handleInputChange('durationSec', parseInt(e.target.value) || 0)}
            />
          </div>
        </div>

        {/* Speed Slider */}
        <div className="flex flex-col gap-3">
          <div className="flex justify-between">
            <label className="flex items-center gap-2 text-sm font-medium text-gray-500 dark:text-gray-400">
              <span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "'FILL' 1"}}>speed</span>
              Velocidad
            </label>
            <span className="text-base font-bold text-slate-900 dark:text-white">
              {segment.speed.toFixed(1)} <span className="text-xs font-normal text-gray-500">km/h</span>
            </span>
          </div>
          <div className="relative flex h-6 w-full items-center">
            <div className="absolute h-1.5 w-full rounded-full bg-gray-200 dark:bg-white/10"></div>
            <div 
              className="absolute h-1.5 rounded-full bg-primary" 
              style={{ width: `${(segment.speed / 20) * 100}%` }}
            ></div>
            <input 
              type="range"
              min="0"
              max="20"
              step="0.5"
              value={segment.speed}
              onChange={(e) => handleInputChange('speed', parseFloat(e.target.value))}
              className="absolute w-full h-1.5 bg-transparent appearance-none cursor-pointer z-10 text-primary"
            />
          </div>
        </div>

        {/* Incline Slider */}
        <div className="flex flex-col gap-3">
          <div className="flex justify-between">
            <label className="flex items-center gap-2 text-sm font-medium text-gray-500 dark:text-gray-400">
              <span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "'FILL' 1"}}>landscape</span>
              Inclinación
            </label>
            <span className="text-base font-bold text-slate-900 dark:text-white">
              {segment.incline.toFixed(1)} <span className="text-xs font-normal text-gray-500">%</span>
            </span>
          </div>
          <div className="relative flex h-6 w-full items-center">
            <div className="absolute h-1.5 w-full rounded-full bg-gray-200 dark:bg-white/10"></div>
            <div 
              className="absolute h-1.5 rounded-full bg-blue-400" 
              style={{ width: `${(segment.incline / 15) * 100}%` }}
            ></div>
            <input 
              type="range"
              min="0"
              max="15"
              step="0.5"
              value={segment.incline}
              onChange={(e) => handleInputChange('incline', parseFloat(e.target.value))}
              className="absolute w-full h-1.5 bg-transparent appearance-none cursor-pointer z-10 text-blue-400"
            />
          </div>
        </div>
      </div>
    </article>
  );
};

export default SegmentCard;
