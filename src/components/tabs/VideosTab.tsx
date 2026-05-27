"use client";

import { useState } from "react";
import { PlayCircle, Clock, CheckCircle2, Shield } from "lucide-react";

const SUBJECTS = ["Todos", "Língua Portuguesa", "Raciocínio Lógico", "Direitos Humanos", "Direito Constitucional", "Direito Penal Militar"];

const MOCK_VIDEOS = [
  { id: 1, subject: "Língua Portuguesa", title: "Crase: Regras Gerais e Exceções", duration: "45:20" },
  { id: 2, subject: "Raciocínio Lógico", title: "Proposições e Conectivos", duration: "38:15" },
  { id: 3, subject: "Direitos Humanos", title: "Declaração Universal dos Direitos Humanos", duration: "52:10" },
  { id: 4, subject: "Direito Constitucional", title: "Artigo 5º - Direitos e Garantias Fundamentais", duration: "59:00" },
  { id: 5, subject: "Direito Penal Militar", title: "Crimes Militares em Tempo de Paz", duration: "41:30" },
  { id: 6, subject: "Língua Portuguesa", title: "Interpretação de Textos", duration: "33:45" },
];

export default function VideosTab() {
  const [activeFilter, setActiveFilter] = useState("Todos");
  const [activeVideo, setActiveVideo] = useState<number | null>(null);

  const filteredVideos = activeFilter === "Todos" 
    ? MOCK_VIDEOS 
    : MOCK_VIDEOS.filter(v => v.subject === activeFilter);

  if (activeVideo !== null) {
    const video = MOCK_VIDEOS.find(v => v.id === activeVideo);
    return (
      <div className="flex flex-col lg:flex-row gap-6 h-full animate-in fade-in duration-300">
        {/* Player Area */}
        <div className="flex-1 flex flex-col gap-4">
          <button 
            onClick={() => setActiveVideo(null)}
            className="text-sm text-slate-500 hover:text-pmba-navy font-medium self-start transition-colors"
          >
            ← Voltar para as aulas
          </button>
          
          <div className="w-full aspect-video bg-black rounded-lg overflow-hidden relative shadow-sm group">
            {/* Mock Player */}
            <div className="absolute inset-0 flex items-center justify-center">
              <PlayCircle className="w-20 h-20 text-white/80 group-hover:scale-110 transition-transform duration-300" />
            </div>
            <div className="absolute bottom-4 left-4 right-4 flex justify-between text-white/90 text-sm font-medium">
              <span>00:00</span>
              <span>{video?.duration}</span>
            </div>
            {/* Progress bar mock */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
              <div className="h-full w-1/3 bg-pmba-red"></div>
            </div>
          </div>
          
          <div>
            <h2 className="text-2xl font-bold mt-2">{video?.title}</h2>
            <p className="text-slate-500">{video?.subject}</p>
          </div>
        </div>

        {/* Playlist Area */}
        <div className="w-full lg:w-80 bg-white rounded-lg shadow-sm border border-slate-100 p-4 h-[fit-content]">
          <h3 className="font-semibold mb-4 text-lg">Módulo Atual</h3>
          <div className="space-y-3">
            {MOCK_VIDEOS.filter(v => v.subject === video?.subject).map((v) => (
              <div 
                key={v.id} 
                onClick={() => setActiveVideo(v.id)}
                className={`flex gap-3 p-2 rounded-md cursor-pointer transition-colors ${activeVideo === v.id ? 'bg-slate-50' : 'hover:bg-slate-50'}`}
              >
                <div className="mt-1">
                  {v.id === activeVideo ? (
                    <PlayCircle className="w-5 h-5 text-pmba-red" />
                  ) : (
                    <CheckCircle2 className="w-5 h-5 text-slate-300" />
                  )}
                </div>
                <div>
                  <p className={`text-sm font-medium line-clamp-2 ${activeVideo === v.id ? 'text-pmba-navy' : 'text-slate-700'}`}>
                    {v.title}
                  </p>
                  <p className="text-xs text-slate-400 flex items-center gap-1 mt-1">
                    <Clock className="w-3 h-3" /> {v.duration}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Filtros */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
        {SUBJECTS.map(subject => (
          <button
            key={subject}
            onClick={() => setActiveFilter(subject)}
            className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
              activeFilter === subject 
                ? "bg-pmba-navy text-white shadow-sm" 
                : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
            }`}
          >
            {subject}
          </button>
        ))}
      </div>

      {/* Grid de Vídeos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredVideos.map(video => (
          <div 
            key={video.id} 
            className="group cursor-pointer flex flex-col gap-3"
            onClick={() => setActiveVideo(video.id)}
          >
            <div className="relative aspect-video rounded-lg overflow-hidden bg-slate-800 shadow-sm border border-slate-200/50">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
              
              {/* Thumbnail Placeholder */}
              <div className="absolute inset-0 flex items-center justify-center opacity-50 group-hover:scale-105 transition-transform duration-500">
                <Shield className="w-12 h-12 text-pmba-gold/30" />
              </div>
              
              <div className="absolute bottom-3 left-3 right-3 z-20">
                <span className="inline-block px-2 py-1 bg-black/60 backdrop-blur-sm rounded text-[10px] font-bold text-white mb-2 uppercase tracking-wider">
                  {video.subject}
                </span>
              </div>
              
              <div className="absolute bottom-3 right-3 z-20 flex items-center gap-1 text-xs text-white/90 bg-black/60 px-1.5 py-0.5 rounded backdrop-blur-sm">
                <Clock className="w-3 h-3" />
                {video.duration}
              </div>
              
              {/* Play Hover Overlay */}
              <div className="absolute inset-0 bg-pmba-navy/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-30">
                <PlayCircle className="w-12 h-12 text-white" />
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold text-slate-800 leading-snug group-hover:text-pmba-navy transition-colors line-clamp-2">
                {video.title}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
