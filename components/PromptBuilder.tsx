import React from 'react';
import { PromptSettings, VIDEO_STYLES, LIGHTING_OPTS, CAMERA_OPTS } from '../types';
import { Wand2, Video, Loader2 } from 'lucide-react';

interface PromptBuilderProps {
  settings: PromptSettings;
  setSettings: (s: PromptSettings) => void;
  enhancedPrompt: string;
  setEnhancedPrompt: (s: string) => void;
  onEnhance: () => void;
  onGenerate: () => void;
  isEnhancing: boolean;
  isGenerating: boolean;
}

export const PromptBuilder: React.FC<PromptBuilderProps> = ({
  settings,
  setSettings,
  enhancedPrompt,
  setEnhancedPrompt,
  onEnhance,
  onGenerate,
  isEnhancing,
  isGenerating
}) => {
  
  const handleChange = (field: keyof PromptSettings, value: string) => {
    setSettings({ ...settings, [field]: value });
  };

  return (
    <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-xl space-y-6">
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-white flex items-center gap-2">
          <span className="w-1.5 h-6 bg-indigo-500 rounded-full"></span>
          Konfigurasi Video
        </h2>
        
        {/* Main Topic */}
        <div>
          <label className="block text-sm font-medium text-slate-400 mb-1">Ide Utama / Konsep</label>
          <textarea
            value={settings.topic}
            onChange={(e) => handleChange('topic', e.target.value)}
            placeholder="Contoh: Seekor kucing memakai kacamata hitam mengendarai mobil convertible merah di jalan pantai saat matahari terbenam..."
            className="w-full h-24 bg-slate-900 border border-slate-700 rounded-xl p-3 text-slate-200 placeholder-slate-600 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none resize-none transition-all"
          />
        </div>

        {/* Selectors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">Gaya Visual</label>
            <select
              value={settings.style}
              onChange={(e) => handleChange('style', e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
            >
              <option value="">Pilih Gaya...</option>
              {VIDEO_STYLES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          
           <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">Pencahayaan</label>
            <select
              value={settings.lighting}
              onChange={(e) => handleChange('lighting', e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
            >
              <option value="">Pilih Pencahayaan...</option>
              {LIGHTING_OPTS.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">Kamera</label>
            <select
              value={settings.camera}
              onChange={(e) => handleChange('camera', e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
            >
              <option value="">Pilih Sudut Pandang...</option>
              {CAMERA_OPTS.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

           <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">Mood / Suasana</label>
            <input
              type="text"
              value={settings.mood}
              onChange={(e) => handleChange('mood', e.target.value)}
              placeholder="e.g. Happy, Mysterious, Energetic"
              className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
        </div>

        <button
          onClick={onEnhance}
          disabled={!settings.topic || isEnhancing}
          className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl font-medium text-white transition-all flex items-center justify-center gap-2 group"
        >
          {isEnhancing ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <Wand2 className="w-5 h-5 group-hover:rotate-12 transition-transform" />
          )}
          {isEnhancing ? "Mengoptimalkan..." : "Optimalkan Prompt dengan AI"}
        </button>
      </div>

      {/* Enhanced Output Section */}
      <div className={`transition-all duration-500 overflow-hidden ${enhancedPrompt ? 'opacity-100 max-h-[500px]' : 'opacity-0 max-h-0'}`}>
        <div className="pt-6 border-t border-slate-700">
           <label className="block text-sm font-medium text-indigo-400 mb-2 flex justify-between">
             <span>Prompt Final (Siap untuk Veo)</span>
             <span className="text-xs text-slate-500">Dapat diedit manual</span>
           </label>
           <textarea
              value={enhancedPrompt}
              onChange={(e) => setEnhancedPrompt(e.target.value)}
              className="w-full h-32 bg-indigo-950/30 border border-indigo-500/30 rounded-xl p-4 text-indigo-100 focus:ring-2 focus:ring-indigo-500 outline-none resize-none font-mono text-sm leading-relaxed"
           />
           
           <button
            onClick={onGenerate}
            disabled={isGenerating || !enhancedPrompt}
            className="mt-4 w-full py-4 px-6 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 disabled:opacity-50 rounded-xl font-bold text-white shadow-lg shadow-emerald-900/20 transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3"
          >
            {isGenerating ? (
               <Loader2 className="w-6 h-6 animate-spin" />
            ) : (
               <Video className="w-6 h-6 fill-current" />
            )}
            {isGenerating ? "Sedang Membuat Video (1-2 menit)..." : "Generate Video Sekarang"}
          </button>
          <p className="mt-2 text-center text-xs text-slate-500">Memerlukan API Key berbayar. Durasi video ~5 detik.</p>
        </div>
      </div>
    </div>
  );
};
