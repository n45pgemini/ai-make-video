import React from 'react';
import { Settings, Video } from 'lucide-react';

interface HeaderProps {
  onApiClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onApiClick }) => {
  return (
    <header className="flex items-center justify-between px-6 py-4 bg-slate-900/50 backdrop-blur-md border-b border-slate-700 sticky top-0 z-50">
      <div className="flex items-center space-x-3">
        <div className="p-2 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg shadow-lg shadow-purple-500/20">
          <Video className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight">VeoFlow</h1>
          <p className="text-xs text-slate-400">Gemini Video Architect</p>
        </div>
      </div>
      
      <button 
        onClick={onApiClick}
        className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-slate-300 bg-slate-800 hover:bg-slate-700 rounded-full transition-colors border border-slate-700"
      >
        <Settings className="w-4 h-4" />
        <span>API Key</span>
      </button>
    </header>
  );
};
