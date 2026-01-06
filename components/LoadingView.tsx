import React from 'react';
import { Sparkles } from './Icons';

interface LoadingViewProps {
  topic: string;
}

export const LoadingView: React.FC<LoadingViewProps> = ({ topic }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full w-full animate-fade-in p-8">
      <div className="relative">
        <div className="absolute inset-0 bg-primary-200 rounded-full animate-ping opacity-20"></div>
        <div className="relative bg-white p-4 rounded-full shadow-xl border border-primary-100">
          <Sparkles className="w-8 h-8 text-primary-800 animate-pulse" />
        </div>
      </div>
      
      <h3 className="mt-8 text-xl font-medium text-primary-800">Escribiendo tu obra maestra...</h3>
      <p className="mt-2 text-primary-500 text-sm max-w-md text-center">
        Analizando "{topic}" y estructurando capítulos de alta calidad.
      </p>
      
      <div className="mt-8 w-64 h-1 bg-primary-100 rounded-full overflow-hidden">
        <div className="h-full bg-primary-800 animate-[progress_2s_ease-in-out_infinite] origin-left w-full transform -translate-x-full"></div>
      </div>

      <style>{`
        @keyframes progress {
          0% { transform: translateX(-100%); }
          50% { transform: translateX(0%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};