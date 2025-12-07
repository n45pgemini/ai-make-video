import React from 'react';
import { Download, PlayCircle } from 'lucide-react';
import { GeneratedVideo } from '../types';

interface VideoResultProps {
  video: GeneratedVideo | null;
}

export const VideoResult: React.FC<VideoResultProps> = ({ video }) => {
  if (!video) {
    return (
      <div className="h-full min-h-[400px] bg-slate-800 rounded-2xl border border-slate-700 border-dashed flex flex-col items-center justify-center p-8 text-center">
        <div className="w-20 h-20 bg-slate-700/50 rounded-full flex items-center justify-center mb-4">
          <PlayCircle className="w-10 h-10 text-slate-500" />
        </div>
        <h3 className="text-xl font-medium text-slate-300">Belum Ada Video</h3>
        <p className="text-slate-500 mt-2 max-w-xs">
          Gunakan panel di sebelah kiri untuk merancang prompt dan mulai membuat video menakjubkan dengan Veo.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden shadow-2xl flex flex-col h-full animate-fade-in">
      <div className="relative aspect-video bg-black flex items-center justify-center group">
        <video 
          src={video.videoUri} 
          controls 
          autoPlay 
          loop 
          className="w-full h-full object-contain"
        />
      </div>
      
      <div className="p-6 flex-1 flex flex-col">
        <h3 className="text-lg font-semibold text-white mb-2 line-clamp-1">Hasil Generasi</h3>
        <p className="text-sm text-slate-400 font-mono bg-slate-900 p-3 rounded-lg mb-4 text-ellipsis overflow-hidden h-24 overflow-y-auto">
          {video.prompt}
        </p>
        
        <div className="mt-auto pt-4 border-t border-slate-700 flex justify-between items-center">
          <span className="text-xs text-slate-500">
             {new Date(video.timestamp).toLocaleString('id-ID')}
          </span>
          <a 
            href={video.videoUri} 
            download={`veo-video-${video.id}.mp4`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-400 hover:text-indigo-300 rounded-lg text-sm font-medium transition-colors"
          >
            <Download className="w-4 h-4" />
            Unduh MP4
          </a>
        </div>
      </div>
    </div>
  );
};
