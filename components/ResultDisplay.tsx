import React, { useState } from 'react';
import { GeneratedImage, GenerationStatus } from '../types';

interface ResultDisplayProps {
  image: GeneratedImage | null;
  status: GenerationStatus;
  error: string | null;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ image, status, error }) => {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  // Close preview on escape key
  React.useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsPreviewOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  const downloadImage = () => {
    if (image) {
      const link = document.createElement('a');
      link.href = image.url;
      link.download = `ThumbnailGen-thumbnail-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  // Full Screen Preview Modal
  const PreviewModal = () => (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-sm p-4 transition-opacity duration-300"
      onClick={() => setIsPreviewOpen(false)}
    >
      <div className="relative w-full max-w-6xl flex flex-col items-center justify-center h-full">
        
        {/* Close Button Top Right */}
        <button 
          onClick={(e) => {
            e.stopPropagation();
            setIsPreviewOpen(false);
          }}
          className="absolute top-4 right-4 z-[110] p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-all backdrop-blur-md border border-white/20 group"
          title="Close Preview"
        >
          <svg className="w-8 h-8 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
        
        {image && (
          <img 
            src={image.url} 
            alt="Full Preview" 
            className="w-auto h-auto max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl shadow-black/50"
            onClick={(e) => e.stopPropagation()}
          />
        )}
        
        <div className="mt-8 flex space-x-4" onClick={(e) => e.stopPropagation()}>
           <button 
            onClick={downloadImage}
            className="px-8 py-3 bg-primary-600 hover:bg-primary-500 text-white rounded-full font-bold shadow-lg shadow-primary-900/40 transition-all transform hover:scale-105 flex items-center text-lg"
          >
            <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
            Download HD
          </button>
          
          <button 
            onClick={() => setIsPreviewOpen(false)}
            className="px-8 py-3 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-full font-bold shadow-lg transition-all flex items-center text-lg"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );

  if (status === GenerationStatus.ERROR) {
    return (
      <div className="h-full min-h-[400px] flex flex-col items-center justify-center bg-white dark:bg-surface-900 border border-red-200 dark:border-red-900/30 rounded-3xl p-8 text-center animate-fade-in shadow-xl">
        <div className="w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mb-4">
          <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-red-600 dark:text-red-400 mb-2">Generation Failed</h3>
        <p className="text-surface-600 dark:text-surface-400 max-w-md">{error || "Something went wrong. Please check inputs and try again."}</p>
      </div>
    );
  }

  if (status === GenerationStatus.IDLE) {
    return (
      <div className="h-full min-h-[400px] flex flex-col items-center justify-center bg-white dark:bg-surface-900 border-2 border-dashed border-surface-300 dark:border-surface-800 rounded-3xl p-8 text-center shadow-sm">
        <div className="w-20 h-20 bg-surface-100 dark:bg-surface-800 rounded-full flex items-center justify-center mb-6">
          <svg className="w-10 h-10 text-surface-400 dark:text-surface-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-surface-900 dark:text-white mb-2">Result Preview</h3>
        <p className="text-surface-500 dark:text-surface-400 max-w-xs">Your AI-generated masterpiece will appear here. Fill out the form to start.</p>
      </div>
    );
  }

  if (status === GenerationStatus.LOADING) {
    return (
      <div className="h-full min-h-[400px] flex flex-col items-center justify-center bg-white dark:bg-surface-900 border border-primary-200 dark:border-primary-500/30 rounded-3xl p-8 text-center relative overflow-hidden shadow-xl">
        <div className="absolute inset-0 bg-gradient-to-tr from-primary-100/50 dark:from-primary-900/10 via-transparent to-primary-100/50 dark:to-primary-900/10 animate-pulse"></div>
        
        <div className="relative z-10">
          <div className="w-24 h-24 mx-auto mb-8 relative">
            <div className="absolute inset-0 rounded-full border-4 border-surface-200 dark:border-surface-800"></div>
            <div className="absolute inset-0 rounded-full border-4 border-primary-500 border-t-transparent animate-spin"></div>
          </div>
          <h3 className="text-2xl font-bold text-surface-900 dark:text-white mb-2">Creating Visuals...</h3>
          <div className="space-y-2 text-sm text-surface-600 dark:text-surface-400">
            <p className="animate-pulse delay-75">Analyzing context...</p>
            <p className="animate-pulse delay-150">Composing layout...</p>
            <p className="animate-pulse delay-300">Rendering details...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col animate-slide-up">
      {isPreviewOpen && <PreviewModal />}
      
      <div className="bg-white dark:bg-surface-900 rounded-3xl overflow-hidden shadow-2xl border border-surface-200 dark:border-surface-700 transition-colors duration-300">
        <div className="relative group aspect-video cursor-pointer bg-surface-100 dark:bg-surface-950" onClick={() => setIsPreviewOpen(true)}>
          {image && (
            <img 
              src={image.url} 
              alt="Generated Thumbnail" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          )}
          
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <div className="bg-white/20 backdrop-blur-md px-6 py-3 rounded-full text-white font-medium flex items-center border border-white/30 transform scale-95 group-hover:scale-100 transition-transform">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
              Click to Expand
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
             <div>
                <h4 className="text-lg font-bold text-surface-900 dark:text-white">Generated Result</h4>
                <p className="text-xs text-surface-500 dark:text-surface-400 mt-1">16:9 Aspect Ratio • PNG Format</p>
             </div>
             <button 
                onClick={downloadImage}
                className="p-2 text-primary-600 dark:text-primary-300 hover:bg-surface-100 dark:hover:bg-surface-800 rounded-lg transition-colors"
                title="Download"
             >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
             </button>
          </div>
          
          <div className="bg-surface-50 dark:bg-surface-950/50 p-4 rounded-xl border border-surface-200 dark:border-surface-800">
            <p className="text-xs text-primary-600 dark:text-primary-400 uppercase font-bold tracking-wider mb-2">Generation Context</p>
            <p className="text-surface-700 dark:text-surface-300 text-sm italic leading-relaxed">
              "{image?.promptUsed}"
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};