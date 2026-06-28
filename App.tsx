import React, { useState, useEffect } from 'react';
import { ThumbnailForm } from './components/ThumbnailForm';
import { ResultDisplay } from './components/ResultDisplay';
import { generateThumbnailImage } from './services/geminiService';
import { ThumbnailRequest, GeneratedImage, GenerationStatus } from './types';

function App() {
  const [status, setStatus] = useState<GenerationStatus>(GenerationStatus.IDLE);
  const [generatedImage, setGeneratedImage] = useState<GeneratedImage | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [darkMode, setDarkMode] = useState(true);

  // Apply dark mode class to html element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleGenerate = async (request: ThumbnailRequest) => {
    setStatus(GenerationStatus.LOADING);
    setError(null);
    setGeneratedImage(null);

    // Scroll to top on mobile to show loading state if stacked
    if (window.innerWidth < 1024) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    try {
      const imageUrl = await generateThumbnailImage(request);
      
      setGeneratedImage({
        url: imageUrl,
        timestamp: Date.now(),
        promptUsed: request.visualStyle 
          ? `${request.visualStyle} style for "${request.title}"` 
          : `High CTR thumbnail for "${request.title}"`
      });
      setStatus(GenerationStatus.SUCCESS);
    } catch (err: any) {
      console.error(err);
      setStatus(GenerationStatus.ERROR);
      setError(err.message || "Failed to generate thumbnail. Please check your API key and try again.");
    }
  };

  return (
    <div className={`min-h-screen relative overflow-x-hidden transition-colors duration-300 ${darkMode ? 'bg-surface-950 selection:bg-primary-500 selection:text-white' : 'bg-surface-50 selection:bg-primary-200 selection:text-primary-900'}`}>
      
      {/* Background Ambience - Adaptive */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className={`absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full blur-[128px] transition-colors duration-500 ${darkMode ? 'bg-primary-900/20' : 'bg-primary-200/40'}`}></div>
        <div className={`absolute bottom-[-20%] right-[-10%] w-[40%] h-[40%] rounded-full blur-[128px] transition-colors duration-500 ${darkMode ? 'bg-indigo-900/20' : 'bg-indigo-200/40'}`}></div>
      </div>

      {/* Navigation */}
      <nav className={`relative z-10 border-b backdrop-blur-md transition-colors duration-300 ${darkMode ? 'border-surface-800 bg-surface-950/50' : 'border-surface-200 bg-white/70'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
             <div className="w-8 h-8 bg-gradient-to-tr from-primary-600 to-primary-400 rounded-lg flex items-center justify-center shadow-lg shadow-primary-500/20">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
             </div>
             <span className={`text-xl font-bold tracking-tight ${darkMode ? 'text-white' : 'text-surface-900'}`}>ThumbnailGen<span className="text-primary-500">AI</span></span>
          </div>
          
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-full transition-colors ${darkMode ? 'bg-surface-800 text-yellow-400 hover:bg-surface-700' : 'bg-surface-200 text-primary-600 hover:bg-surface-300'}`}
              title="Toggle Theme"
            >
              {darkMode ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
              )}
            </button>
            <div className="hidden sm:block">
              <span className={`text-xs font-medium px-3 py-1 rounded-full border ${darkMode ? 'bg-surface-800 text-surface-400 border-surface-700' : 'bg-surface-100 text-surface-600 border-surface-200'}`}>
                 Gemini 2.5 Pro Image
              </span>
            </div>
          </div>
        </div>
      </nav>

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-24">
        
        {/* Header Section */}
        <div className="text-center mb-12 max-w-3xl mx-auto animate-fade-in">
          <h1 className={`text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight ${darkMode ? 'text-white' : 'text-surface-900'}`}>
            Design <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-indigo-500">Viral Thumbnails</span> in Seconds
          </h1>
          <p className={`text-lg leading-relaxed ${darkMode ? 'text-surface-400' : 'text-surface-600'}`}>
            Stop wasting hours on Photoshop. Describe your video, upload a reference, and let our AI create a high-CTR masterpiece tailored for YouTube.
          </p>
        </div>

        {/* Core Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Input Section */}
          <div className="lg:col-span-5 order-2 lg:order-1">
             <ThumbnailForm onSubmit={handleGenerate} status={status} />
          </div>

          {/* Result Section */}
          <div className="lg:col-span-7 order-1 lg:order-2 lg:sticky lg:top-8 transition-all z-0">
             <ResultDisplay image={generatedImage} status={status} error={error} />
          </div>
        </div>

      </main>
    </div>
  );
}

export default App;