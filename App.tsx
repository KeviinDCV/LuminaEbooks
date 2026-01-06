import React, { useState } from 'react';
import { EbookConfig, EbookData, AppState } from './types';
import { generateEbook } from './services/geminiService';
import { ConfigurationForm } from './components/ConfigurationForm';
import { EbookReader } from './components/EbookReader';
import { LoadingView } from './components/LoadingView';
import { BookOpen } from './components/Icons';

function App() {
  const [state, setState] = useState<AppState>(AppState.IDLE);
  const [ebookData, setEbookData] = useState<EbookData | null>(null);
  const [currentTopic, setCurrentTopic] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (config: EbookConfig) => {
    setState(AppState.GENERATING);
    setCurrentTopic(config.topic);
    setError(null);

    try {
      const data = await generateEbook(config);
      setEbookData(data);
      setState(AppState.READING);
    } catch (err) {
      console.error(err);
      setError('Hubo un error generando tu ebook. Por favor intenta de nuevo.');
      setState(AppState.ERROR);
    }
  };

  const handleReset = () => {
    setEbookData(null);
    setCurrentTopic('');
    setState(AppState.IDLE);
    setError(null);
  };

  // Render Logic
  return (
    <div className="min-h-screen bg-primary-50 flex flex-col font-sans">
      
      {/* Header - Only show in Input or Error state for cleaner Reading mode */}
      {state !== AppState.READING && (
        <header className="py-6 px-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary-900 text-white p-2 rounded-lg shadow-lg">
              <BookOpen size={24} />
            </div>
            <h1 className="text-2xl font-serif font-bold text-primary-900 tracking-tight">
              Lumina
            </h1>
          </div>
        </header>
      )}

      <main className="flex-1 flex flex-col relative overflow-hidden">
        {state === AppState.IDLE && (
          <div className="flex-1 flex flex-col items-center justify-center p-4">
            <div className="text-center mb-12 max-w-2xl mx-auto space-y-4">
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary-900 leading-tight">
                Crea libros profesionales con Inteligencia Artificial
              </h1>
              <p className="text-lg text-primary-500">
                Transforma cualquier idea en un ebook estructurado y elegante en segundos.
              </p>
            </div>
            <ConfigurationForm onGenerate={handleGenerate} isGenerating={false} />
          </div>
        )}

        {state === AppState.GENERATING && (
          <LoadingView topic={currentTopic} />
        )}

        {state === AppState.READING && ebookData && (
          <div className="absolute inset-0 z-10 bg-primary-50">
             <EbookReader data={ebookData} onReset={handleReset} />
          </div>
        )}

        {state === AppState.ERROR && (
          <div className="flex-1 flex flex-col items-center justify-center p-8">
            <div className="bg-white p-8 rounded-xl shadow-xl border-l-4 border-red-500 max-w-md w-full">
              <h3 className="text-xl font-bold text-primary-900 mb-2">Error de Generación</h3>
              <p className="text-primary-600 mb-6">{error}</p>
              <button 
                onClick={() => setState(AppState.IDLE)}
                className="w-full py-3 bg-primary-900 text-white rounded-lg hover:bg-primary-800 transition-colors"
              >
                Intentar de nuevo
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Footer - Only in IDLE */}
      {state === AppState.IDLE && (
        <footer className="py-6 text-center text-primary-400 text-sm">
          &copy; {new Date().getFullYear()} Lumina Ebooks. Powered by Gemini.
        </footer>
      )}
    </div>
  );
}

export default App;