import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { PromptBuilder } from './components/PromptBuilder';
import { VideoResult } from './components/VideoResult';
import { PromptSettings, GeneratedVideo } from './types';
import { checkApiKey, requestApiKey, enhancePromptWithGemini, generateVeoVideo } from './services/gemini';
import { AlertCircle } from 'lucide-react';

export default function App() {
  const [settings, setSettings] = useState<PromptSettings>({
    topic: '',
    style: '',
    lighting: '',
    camera: '',
    mood: ''
  });
  
  const [enhancedPrompt, setEnhancedPrompt] = useState('');
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentVideo, setCurrentVideo] = useState<GeneratedVideo | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Initial check for API key
    checkApiKey().then((hasKey) => {
      if (!hasKey) {
        // Optional: Auto prompt on load? 
        // Better to let user click the button to avoid popups immediately.
      }
    });
  }, []);

  const handleEnhance = async () => {
    setIsEnhancing(true);
    setError(null);
    try {
      const prompt = await enhancePromptWithGemini(
        settings.topic,
        settings.style,
        settings.lighting,
        settings.camera,
        settings.mood
      );
      setEnhancedPrompt(prompt);
    } catch (e) {
      setError("Gagal mengoptimalkan prompt. Pastikan koneksi internet stabil.");
    } finally {
      setIsEnhancing(false);
    }
  };

  const handleGenerateVideo = async () => {
    // Ensure Key exists first
    const hasKey = await checkApiKey();
    if (!hasKey) {
      await requestApiKey();
      // Assume success after prompt, or retry logic handles it
    }

    setIsGenerating(true);
    setError(null);
    try {
      const videoUrl = await generateVeoVideo(enhancedPrompt);
      const newVideo: GeneratedVideo = {
        id: Date.now().toString(),
        prompt: enhancedPrompt,
        videoUri: videoUrl,
        timestamp: Date.now()
      };
      setCurrentVideo(newVideo);
    } catch (e: any) {
      if (e.message === 'KEY_ERROR') {
        setError("Kunci API tidak valid atau tidak ditemukan. Silakan pilih ulang kunci API.");
        await requestApiKey();
      } else {
        setError("Gagal membuat video. Pastikan Anda menggunakan Project GCP yang memiliki akses Veo dan billing aktif.");
      }
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-indigo-500/30">
      <Header onApiClick={requestApiKey} />

      <main className="max-w-7xl mx-auto px-4 py-8">
        
        {/* Intro Section */}
        <div className="mb-8 text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400 mb-3">
            Buat Video Sinematik dengan AI
          </h2>
          <p className="text-slate-400">
            Kombinasikan kreativitas Anda dengan kekuatan Google Gemini Veo. Rancang prompt yang sempurna dan saksikan imajinasi Anda menjadi nyata.
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-900/20 border border-red-500/50 rounded-xl flex items-center gap-3 text-red-200 max-w-4xl mx-auto">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <p>{error}</p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Left Column: Builder */}
          <div className="order-2 lg:order-1">
             <PromptBuilder 
                settings={settings}
                setSettings={setSettings}
                enhancedPrompt={enhancedPrompt}
                setEnhancedPrompt={setEnhancedPrompt}
                onEnhance={handleEnhance}
                onGenerate={handleGenerateVideo}
                isEnhancing={isEnhancing}
                isGenerating={isGenerating}
             />
          </div>

          {/* Right Column: Result */}
          <div className="order-1 lg:order-2 lg:sticky lg:top-24">
            <VideoResult video={currentVideo} />
            
            <div className="mt-6 p-4 bg-slate-900/50 rounded-xl border border-slate-800 text-sm text-slate-500">
              <h4 className="font-semibold text-slate-400 mb-2">Tips Pro:</h4>
              <ul className="list-disc list-inside space-y-1">
                <li>Gunakan deskripsi visual yang spesifik (warna, tekstur).</li>
                <li>Tentukan jenis pencahayaan untuk atmosfer yang lebih baik.</li>
                <li>Video model Veo membutuhkan waktu 1-2 menit untuk diproses.</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
