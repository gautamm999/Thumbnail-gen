import React, { useState, useRef } from 'react';
import { ThumbnailRequest, GenerationStatus } from '../types';

interface ThumbnailFormProps {
  onSubmit: (data: ThumbnailRequest) => void;
  status: GenerationStatus;
}

const SUGGESTED_STYLES = [
  "Hyper-Realistic 4K",
  "Cartoon / Illustrated",
  "MrBeast Style (High Contrast)",
  "Dark & Mysterious",
  "Minimalist",
  "Neon / Cyberpunk"
];

export const ThumbnailForm: React.FC<ThumbnailFormProps> = ({ onSubmit, status }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [visualStyle, setVisualStyle] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const clearImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImageFile(null);
    setPreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleStyleSelect = (style: string) => {
    setVisualStyle(prev => prev ? `${prev}, ${style}` : style);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      title,
      description,
      visualStyle,
      referenceImage: imageFile
    });
  };

  const isLoading = status === GenerationStatus.LOADING;

  return (
    <div className="bg-white dark:bg-surface-900 border border-surface-200 dark:border-surface-800 rounded-3xl p-6 md:p-8 shadow-xl dark:shadow-2xl transition-all duration-300">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-surface-900 dark:text-white mb-2">Create New Thumbnail</h2>
        <p className="text-surface-500 dark:text-surface-400 text-sm">Fill in the details below to generate a high-conversion thumbnail.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Title Input */}
        <div className="group relative">
          <label htmlFor="title" className="block text-xs font-bold text-primary-600 dark:text-primary-300 uppercase tracking-wider mb-2">
            Video Title <span className="text-red-500">*</span>
          </label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            placeholder="e.g., I Built a Secret Underground Bunker"
            className="w-full px-5 py-4 bg-surface-50 dark:bg-surface-950 border border-surface-200 dark:border-surface-700 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-surface-900 dark:text-white text-lg placeholder-surface-400 dark:placeholder-surface-600 transition-all shadow-sm"
            disabled={isLoading}
          />
        </div>

        {/* Description Input */}
        <div className="group relative">
          <label htmlFor="description" className="block text-xs font-bold text-primary-600 dark:text-primary-300 uppercase tracking-wider mb-2">
            What happens in the video?
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            placeholder="Briefly describe the key moment or the hook..."
            className="w-full px-5 py-4 bg-surface-50 dark:bg-surface-950 border border-surface-200 dark:border-surface-700 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-surface-900 dark:text-white transition-all placeholder-surface-400 dark:placeholder-surface-600 resize-none shadow-sm"
            disabled={isLoading}
          />
        </div>

        {/* Style Input with Chips */}
        <div className="group relative">
          <div className="flex justify-between items-end mb-2">
            <label htmlFor="visualStyle" className="block text-xs font-bold text-primary-600 dark:text-primary-300 uppercase tracking-wider">
              Visual Style
            </label>
          </div>
          
          <div className="flex flex-wrap gap-2 mb-3">
            {SUGGESTED_STYLES.map((style) => (
              <button
                key={style}
                type="button"
                onClick={() => handleStyleSelect(style)}
                className="text-xs px-3 py-1.5 rounded-full border bg-surface-50 dark:bg-surface-800/50 border-surface-200 dark:border-surface-600 text-surface-600 dark:text-surface-300 hover:bg-primary-100 dark:hover:bg-primary-600 hover:text-primary-900 dark:hover:text-white hover:border-primary-200 dark:hover:border-primary-500 transition-colors"
                disabled={isLoading}
              >
                + {style}
              </button>
            ))}
          </div>

          <textarea
            id="visualStyle"
            value={visualStyle}
            onChange={(e) => setVisualStyle(e.target.value)}
            rows={2}
            placeholder="Describe the vibe (e.g., Shocked face on left, explosion background)"
            className="w-full px-5 py-4 bg-surface-50 dark:bg-surface-950 border border-surface-200 dark:border-surface-700 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-surface-900 dark:text-white transition-all placeholder-surface-400 dark:placeholder-surface-600 resize-none shadow-sm"
            disabled={isLoading}
          />
        </div>

        {/* File Upload Area */}
        <div>
          <label className="block text-xs font-bold text-primary-600 dark:text-primary-300 uppercase tracking-wider mb-2">
            Reference / Face Upload (Optional)
          </label>
          
          <div 
            onClick={() => !isLoading && fileInputRef.current?.click()}
            className={`relative border-2 border-dashed rounded-2xl p-6 transition-all cursor-pointer group overflow-hidden
              ${previewUrl 
                ? 'border-primary-500 bg-surface-50 dark:bg-surface-900' 
                : 'border-surface-300 dark:border-surface-700 bg-surface-50 dark:bg-surface-950/50 hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-surface-900'
              }
            `}
          >
            {previewUrl ? (
              <div className="relative flex items-center justify-center">
                <img src={previewUrl} alt="Preview" className="max-h-48 rounded-lg shadow-lg object-contain" />
                <button
                  type="button"
                  onClick={clearImage}
                  className="absolute -top-2 -right-2 p-2 bg-red-500 text-white rounded-full shadow-lg hover:bg-red-600 transition-transform hover:scale-110"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
            ) : (
              <div className="text-center py-4">
                <div className="w-12 h-12 rounded-full bg-surface-200 dark:bg-surface-800 flex items-center justify-center mx-auto mb-3 group-hover:bg-primary-100 dark:group-hover:bg-primary-900/50 transition-colors">
                  <svg className="w-6 h-6 text-surface-500 dark:text-surface-400 group-hover:text-primary-600 dark:group-hover:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <p className="text-sm text-surface-600 dark:text-surface-300 font-medium">Click to upload reference image</p>
                <p className="text-xs text-surface-400 dark:text-surface-500 mt-1">We'll use this style or subject</p>
              </div>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
              disabled={isLoading}
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading || !title}
          className={`w-full py-4 px-6 rounded-xl font-bold text-lg shadow-xl flex items-center justify-center space-x-2 transition-all transform hover:-translate-y-0.5 active:translate-y-0
            ${isLoading 
              ? 'bg-surface-200 dark:bg-surface-800 text-surface-400 dark:text-surface-500 cursor-not-allowed shadow-none' 
              : 'bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-500 hover:to-primary-400 text-white shadow-primary-500/30'
            }`}
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-current" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Generating...</span>
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              <span>Generate Thumbnail</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};