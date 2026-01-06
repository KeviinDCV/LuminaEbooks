import React, { useState } from 'react';
import { EbookConfig } from '../types';
import { PenTool, Book, Settings, Sparkles } from './Icons';

interface ConfigurationFormProps {
  onGenerate: (config: EbookConfig) => void;
  isGenerating: boolean;
}

export const ConfigurationForm: React.FC<ConfigurationFormProps> = ({ onGenerate, isGenerating }) => {
  const [topic, setTopic] = useState('');
  const [pageCount, setPageCount] = useState(3);
  const [tone, setTone] = useState<EbookConfig['tone']>('Professional');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;
    onGenerate({
      topic,
      pageCount,
      tone,
      language: 'Spanish'
    });
  };

  return (
    <div className="w-full max-w-2xl mx-auto animate-fade-in-up">
      <div className="bg-white rounded-2xl shadow-xl border border-primary-100 overflow-hidden">
        <div className="p-8 md:p-12">
          <div className="flex items-center space-x-3 mb-8">
            <div className="bg-primary-900 p-2 rounded-lg">
              <Book className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl font-serif font-bold text-primary-900">Configura tu Ebook</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-2">
              <label htmlFor="topic" className="block text-sm font-medium text-primary-700 uppercase tracking-wide">
                Tema del Libro
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <PenTool className="h-5 w-5 text-primary-400 group-focus-within:text-primary-800 transition-colors" />
                </div>
                <input
                  type="text"
                  id="topic"
                  required
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="Ej. Inteligencia Artificial en la Medicina..."
                  className="block w-full pl-10 pr-3 py-4 border-b-2 border-primary-100 text-primary-900 placeholder-primary-300 focus:outline-none focus:border-primary-800 transition-colors bg-transparent text-lg font-medium"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label htmlFor="pages" className="block text-sm font-medium text-primary-700 uppercase tracking-wide">
                    Extensión (Capítulos)
                  </label>
                  <span className="text-primary-900 font-bold bg-primary-50 px-3 py-1 rounded-md border border-primary-100">
                    {pageCount}
                  </span>
                </div>
                <input
                  type="range"
                  id="pages"
                  min="1"
                  max="10"
                  value={pageCount}
                  onChange={(e) => setPageCount(Number(e.target.value))}
                  className="w-full h-2 bg-primary-100 rounded-lg appearance-none cursor-pointer accent-primary-900"
                />
                <div className="flex justify-between text-xs text-primary-400">
                  <span>Breve (1)</span>
                  <span>Extenso (10)</span>
                </div>
              </div>

              <div className="space-y-4">
                <label className="block text-sm font-medium text-primary-700 uppercase tracking-wide">
                  Tono de Escritura
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {(['Professional', 'Creative', 'Academic', 'Casual'] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTone(t)}
                      className={`py-2 px-4 rounded-lg text-sm font-medium transition-all duration-200 border ${
                        tone === t
                          ? 'bg-primary-900 text-white border-primary-900 shadow-md'
                          : 'bg-white text-primary-600 border-primary-200 hover:border-primary-400'
                      }`}
                    >
                      {t === 'Professional' ? 'Profesional' : 
                       t === 'Creative' ? 'Creativo' : 
                       t === 'Academic' ? 'Académico' : 'Casual'}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-6">
              <button
                type="submit"
                disabled={!topic.trim() || isGenerating}
                className={`w-full flex items-center justify-center space-x-2 py-4 px-6 rounded-xl text-white font-medium text-lg transition-all duration-300 shadow-lg ${
                  !topic.trim() || isGenerating
                    ? 'bg-primary-300 cursor-not-allowed'
                    : 'bg-primary-900 hover:bg-primary-800 hover:shadow-xl hover:-translate-y-0.5'
                }`}
              >
                {isGenerating ? (
                  <span>Generando...</span>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    <span>Crear Ebook</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};