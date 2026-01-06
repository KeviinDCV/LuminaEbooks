import React, { useState, useRef, useEffect } from 'react';
import { EbookData } from '../types';
import { ChevronLeft, ChevronRight, Download, RefreshCw, BookOpen } from './Icons';
import { jsPDF } from "jspdf";

interface EbookReaderProps {
  data: EbookData;
  onReset: () => void;
}

export const EbookReader: React.FC<EbookReaderProps> = ({ data, onReset }) => {
  const [currentPage, setCurrentPage] = useState(0);
  // 0 represents the cover, 1..n represent chapters
  const totalPages = data.chapters.length + 1;
  const contentRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.scrollTop = 0;
    }
  }, [currentPage]);

  const handleNext = () => {
    if (currentPage < totalPages - 1) setCurrentPage(p => p + 1);
  };

  const handlePrev = () => {
    if (currentPage > 0) setCurrentPage(p => p - 1);
  };

  const downloadPDF = async () => {
    setIsDownloading(true);
    // Give UI a moment to update
    await new Promise(resolve => setTimeout(resolve, 100));

    try {
      const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      const margin = 20;
      const contentWidth = pageWidth - (margin * 2);

      // --- Cover Page ---
      doc.setFont("times", "bold");
      doc.setFontSize(32);
      
      const titleLines = doc.splitTextToSize(data.title, contentWidth);
      let y = 80;
      doc.text(titleLines, pageWidth / 2, y, { align: 'center' });
      
      // Calculate height of title block to position author correctly
      const titleHeight = titleLines.length * 14; 
      y += titleHeight + 10;
      
      doc.setFont("times", "italic");
      doc.setFontSize(16);
      doc.text(`Por ${data.author}`, pageWidth / 2, y, { align: 'center' });

      // Decorator line
      doc.setLineWidth(0.5);
      doc.line(pageWidth / 2 - 20, y + 15, pageWidth / 2 + 20, y + 15);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.setTextColor(100);
      doc.text("Generado con Lumina Ebooks", pageWidth / 2, pageHeight - 20, { align: 'center' });

      // --- Chapters ---
      doc.setTextColor(0); // Reset color

      data.chapters.forEach((chapter, index) => {
        doc.addPage();
        
        // Chapter Title
        doc.setFont("helvetica", "bold");
        doc.setFontSize(24);
        doc.text(`Capítulo ${index + 1}`, margin, 40);
        
        doc.setFont("times", "bold");
        doc.setFontSize(18);
        const chapterTitleLines = doc.splitTextToSize(chapter.title, contentWidth);
        doc.text(chapterTitleLines, margin, 55);

        let cursorY = 55 + (chapterTitleLines.length * 10) + 15;

        // Content
        doc.setFont("times", "normal");
        doc.setFontSize(12);
        const lineHeight = 6; // mm
        
        const paragraphs = chapter.content.split('\n');
        
        paragraphs.forEach(paragraph => {
          if (!paragraph.trim()) return;

          const lines = doc.splitTextToSize(paragraph.trim(), contentWidth);
          const blockHeight = lines.length * lineHeight;

          // Check for page break
          if (cursorY + blockHeight > pageHeight - margin) {
            doc.addPage();
            cursorY = margin + 10;
          }

          doc.text(lines, margin, cursorY);
          cursorY += blockHeight + 5; // Extra space between paragraphs
        });
        
        // Page Number
        const pageNum = index + 2; // Cover is 1
        doc.setFont("helvetica", "normal");
        doc.setFontSize(9);
        doc.setTextColor(150);
        doc.text(`- ${pageNum} -`, pageWidth / 2, pageHeight - 10, { align: 'center' });
        doc.setTextColor(0);
      });

      doc.save(`${data.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.pdf`);
    } catch (e) {
      console.error("Error generating PDF", e);
      alert("No se pudo generar el PDF. Inténtalo de nuevo.");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="flex flex-col h-full animate-fade-in">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-primary-200 shadow-sm z-10">
        <button 
          onClick={onReset}
          className="flex items-center space-x-2 text-primary-500 hover:text-primary-800 transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          <span className="text-sm font-medium">Nuevo Libro</span>
        </button>
        
        <div className="flex items-center space-x-2">
           <span className="text-xs font-mono text-primary-400 uppercase tracking-widest">
             {currentPage === 0 ? 'Cubierta' : `Página ${currentPage} de ${data.chapters.length}`}
           </span>
        </div>

        <button 
          onClick={downloadPDF}
          disabled={isDownloading}
          className={`flex items-center space-x-2 text-primary-800 hover:text-primary-600 transition-colors ${isDownloading ? 'opacity-50 cursor-wait' : ''}`}
        >
          <span className="text-sm font-medium hidden sm:inline">
            {isDownloading ? 'Generando PDF...' : 'Descargar PDF'}
          </span>
          <Download className="w-4 h-4" />
        </button>
      </div>

      {/* Reader Area */}
      <div className="flex-1 overflow-hidden relative bg-primary-100 flex items-center justify-center p-4 md:p-8">
        
        {/* Navigation Buttons */}
        <button 
          onClick={handlePrev}
          disabled={currentPage === 0}
          className={`absolute left-4 md:left-8 z-20 p-3 rounded-full bg-white shadow-lg text-primary-800 transition-all ${currentPage === 0 ? 'opacity-0 pointer-events-none' : 'opacity-100 hover:scale-110'}`}
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button 
          onClick={handleNext}
          disabled={currentPage === totalPages - 1}
          className={`absolute right-4 md:right-8 z-20 p-3 rounded-full bg-white shadow-lg text-primary-800 transition-all ${currentPage === totalPages - 1 ? 'opacity-0 pointer-events-none' : 'opacity-100 hover:scale-110'}`}
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Book Page */}
        <div className="w-full max-w-3xl h-full max-h-[850px] bg-white shadow-2xl rounded-r-lg rounded-l-sm border-l-4 border-primary-200 relative overflow-hidden flex flex-col book-shadow">
           {/* Book Spine Effect */}
           <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-primary-100 to-transparent pointer-events-none z-10 opacity-30"></div>

           <div ref={contentRef} className="flex-1 overflow-y-auto px-8 py-12 md:px-16 md:py-16 scroll-smooth">
             {currentPage === 0 ? (
               // Cover Page
               <div className="h-full flex flex-col justify-center text-center space-y-8 animate-fade-in border-4 border-double border-primary-100 p-8">
                 <div className="flex justify-center mb-8">
                   <BookOpen className="w-16 h-16 text-primary-800 opacity-80" />
                 </div>
                 <h1 className="text-4xl md:text-6xl font-serif font-bold text-primary-900 leading-tight">
                   {data.title}
                 </h1>
                 <div className="w-24 h-1 bg-primary-800 mx-auto my-8"></div>
                 <p className="text-xl text-primary-600 font-serif italic">
                   {data.author}
                 </p>
                 <div className="mt-auto pt-16">
                   <p className="text-sm text-primary-400 uppercase tracking-widest">Generado por Lumina Ebooks</p>
                 </div>
               </div>
             ) : (
               // Content Pages
               <div className="animate-fade-in">
                 <span className="block text-center text-xs text-primary-300 font-mono mb-8 uppercase tracking-widest">
                   Capítulo {currentPage}
                 </span>
                 <h2 className="text-3xl font-serif font-bold text-primary-900 mb-8 pb-4 border-b border-primary-100">
                   {data.chapters[currentPage - 1].title}
                 </h2>
                 <div className="prose prose-lg prose-slate font-serif text-primary-700 leading-relaxed text-justify max-w-none">
                   {data.chapters[currentPage - 1].content.split('\n').map((paragraph, idx) => (
                     paragraph.trim() && <p key={idx} className="mb-6 indent-8">{paragraph.trim()}</p>
                   ))}
                 </div>
                 <div className="flex justify-center mt-12 mb-4">
                   <span className="text-xs text-primary-300">- {currentPage} -</span>
                 </div>
               </div>
             )}
           </div>
        </div>
      </div>
    </div>
  );
};