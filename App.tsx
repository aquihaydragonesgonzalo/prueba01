
import React, { useState, useMemo, useEffect } from 'react';
import { Segment } from './types';
import SegmentCard from './components/SegmentCard';
import { generateSuggestedWorkout } from './services/geminiService';

const DEFAULT_SEGMENTS: Segment[] = [
  {
    id: '1',
    name: 'Calentamiento',
    durationMin: 5,
    durationSec: 0,
    speed: 6.0,
    incline: 1.0,
  },
  {
    id: '2',
    name: 'Sprint 1',
    durationMin: 2,
    durationSec: 0,
    speed: 12.0,
    incline: 2.0,
  },
  {
    id: '3',
    name: 'Recuperación',
    durationMin: 1,
    durationSec: 0,
    speed: 5.0,
    incline: 0.0,
  }
];

const App: React.FC = () => {
  const [sessionName, setSessionName] = useState('Intervalos Alta Intensidad');
  const [segments, setSegments] = useState<Segment[]>(DEFAULT_SEGMENTS);
  const [expandedId, setExpandedId] = useState<string | null>(DEFAULT_SEGMENTS[0].id);
  const [isGenerating, setIsGenerating] = useState(false);

  // Stats calculation
  const totalDuration = useMemo(() => {
    let totalSec = 0;
    segments.forEach(s => {
      totalSec += (s.durationMin * 60) + s.durationSec;
    });
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }, [segments]);

  const handleAddSegment = () => {
    const newId = Math.random().toString(36).substr(2, 9);
    const newSegment: Segment = {
      id: newId,
      name: `Tramo ${segments.length + 1}`,
      durationMin: 1,
      durationSec: 0,
      speed: 8.0,
      incline: 0.0,
    };
    setSegments([...segments, newSegment]);
    setExpandedId(newId);
  };

  const handleUpdateSegment = (updated: Segment) => {
    setSegments(prev => prev.map(s => s.id === updated.id ? updated : s));
  };

  const handleDeleteSegment = (id: string) => {
    setSegments(prev => prev.filter(s => s.id !== id));
    if (expandedId === id) setExpandedId(null);
  };

  const handleAIAutoFill = async () => {
    try {
      setIsGenerating(true);
      const workout = await generateSuggestedWorkout(sessionName);
      setSegments(workout.segments);
      setSessionName(workout.name);
      setExpandedId(workout.segments[0].id);
    } catch (err) {
      alert("Error generating workout. Check your API key.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden pb-24 max-w-lg mx-auto bg-background-light dark:bg-background-dark shadow-2xl">
      {/* Top App Bar */}
      <header className="sticky top-0 z-20 flex items-center justify-between bg-background-light/90 dark:bg-background-dark/90 px-4 py-3 backdrop-blur-md border-b border-gray-200 dark:border-white/10">
        <button className="flex h-10 w-10 items-center justify-center rounded-full text-slate-900 dark:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
          <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>arrow_back_ios_new</span>
        </button>
        <h1 className="flex-1 text-center text-lg font-bold leading-tight tracking-tight">Nueva Actividad</h1>
        <div className="flex gap-2">
            <button 
                onClick={handleAIAutoFill}
                disabled={isGenerating}
                className={`flex h-10 w-10 items-center justify-center rounded-full ${isGenerating ? 'animate-pulse text-gray-500' : 'text-primary'} hover:bg-primary/10 transition-colors`}
            >
                <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>auto_awesome</span>
            </button>
            <button className="flex h-10 w-10 items-center justify-center rounded-full text-primary hover:bg-primary/10 transition-colors">
                <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>more_horiz</span>
            </button>
        </div>
      </header>

      {/* Content */}
      <main className="flex flex-col gap-6 px-4 py-6">
        {/* Activity Name Input */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-slate-500 dark:text-gray-400" htmlFor="activity-name">Nombre de la sesión</label>
          <div className="relative flex items-center">
            <input 
              className="w-full rounded-xl border-0 bg-white dark:bg-surface-dark px-4 py-4 text-lg font-semibold shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-white/10 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary dark:focus:ring-primary text-slate-900 dark:text-white transition-all" 
              id="activity-name" 
              placeholder="Ej. Carrera Matutina" 
              type="text" 
              value={sessionName}
              onChange={(e) => setSessionName(e.target.value)}
            />
            <span className="material-symbols-outlined absolute right-4 text-gray-400 pointer-events-none">edit</span>
          </div>
        </div>

        {/* Total Summary */}
        <div className="flex items-center justify-between rounded-xl bg-primary/10 p-4 border border-primary/20">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-background-dark shadow-inner">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>timer</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold uppercase tracking-wider text-primary">Duración Total</span>
              <span className="text-xl font-bold text-slate-900 dark:text-white">{totalDuration}</span>
            </div>
          </div>
          <div className="h-8 w-px bg-primary/20 mx-2"></div>
          <div className="flex flex-col text-right">
            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">Tramos</span>
            <span className="text-xl font-bold text-slate-900 dark:text-white">{segments.length}</span>
          </div>
        </div>

        {/* Segments Header */}
        <div className="flex items-end justify-between pt-2">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Tramos</h2>
          <button className="text-sm font-medium text-primary hover:text-primary/80 transition-colors flex items-center gap-1">
            Editar orden
            <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>sort</span>
          </button>
        </div>

        {/* Segments List */}
        <div className="flex flex-col gap-4">
          {segments.map((segment, index) => (
            <SegmentCard
              key={segment.id}
              segment={segment}
              index={index}
              isExpanded={expandedId === segment.id}
              onToggle={() => setExpandedId(expandedId === segment.id ? null : segment.id)}
              onDelete={() => handleDeleteSegment(segment.id)}
              onChange={handleUpdateSegment}
            />
          ))}

          {/* Add Segment Button */}
          <button 
            onClick={handleAddSegment}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-gray-300 dark:border-white/20 bg-transparent py-4 text-center transition-all hover:border-primary hover:bg-primary/5 active:bg-primary/10"
          >
            <span className="material-symbols-outlined text-primary">add_circle</span>
            <span className="font-semibold text-primary">Añadir Tramo</span>
          </button>
        </div>

        {/* AI Hint */}
        {!isGenerating && segments.length === 0 && (
            <div className="flex flex-col items-center gap-4 py-10 opacity-60">
                <span className="material-symbols-outlined text-4xl text-primary animate-bounce">auto_awesome</span>
                <p className="text-center text-sm">Prueba a usar la IA para generar una sesión HIIT automáticamente.</p>
            </div>
        )}
      </main>

      {/* Sticky Bottom Actions */}
      <footer className="fixed bottom-0 left-0 right-0 z-30 max-w-lg mx-auto flex flex-col gap-3 border-t border-gray-200 dark:border-white/10 bg-background-light/95 dark:bg-background-dark/95 p-4 backdrop-blur-lg safe-area-bottom">
        <div className="flex gap-3">
          <button className="flex-1 rounded-xl border border-gray-300 dark:border-white/20 bg-transparent px-6 py-4 text-center text-base font-bold text-slate-700 dark:text-white hover:bg-gray-100 dark:hover:bg-white/5 transition-colors">
            Guardar
          </button>
          <button className="flex-[2] rounded-xl bg-primary px-6 py-4 text-center text-base font-bold text-background-dark shadow-lg shadow-primary/20 hover:bg-primary/90 transition-colors flex items-center justify-center gap-2">
            <span className="material-symbols-outlined">play_arrow</span>
            Comenzar
          </button>
        </div>
      </footer>
    </div>
  );
};

export default App;
