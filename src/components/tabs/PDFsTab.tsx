"use client";

import { FileText, Download, Eye } from "lucide-react";

const PDF_FILES = [
  { id: 1, title: "Estatuto dos Policiais Militares da BA - Esquematizado", subject: "Legislação Extravagante", size: "2.4 MB" },
  { id: 2, title: "Direitos Humanos e Cidadania - Mapa Mental", subject: "Direitos Humanos", size: "1.1 MB" },
  { id: 3, title: "Constituição Estadual da Bahia - Artigos Principais", subject: "Direito Constitucional", size: "3.5 MB" },
  { id: 4, title: "Raciocínio Lógico Matemático - Fórmulas", subject: "Raciocínio Lógico", size: "850 KB" },
  { id: 5, title: "História do Brasil e da Bahia para PMBA", subject: "História", size: "5.2 MB" },
  { id: 6, title: "Geografia da Bahia - Atualidades", subject: "Geografia", size: "4.1 MB" },
  { id: 7, title: "Redação - Temas Possíveis e Estrutura", subject: "Redação", size: "1.8 MB" },
  { id: 8, title: "Direito Penal Militar - Resumo Otimizado", subject: "Direito Penal Militar", size: "2.9 MB" },
];

export default function PDFsTab() {
  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-800">Biblioteca Digital</h2>
        <p className="text-slate-500 text-sm mt-1">Baixe os materiais em PDF para estudar offline.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {PDF_FILES.map((file, index) => (
          <div 
            key={file.id}
            className="group bg-white border border-slate-200 rounded-xl p-5 hover:border-pmba-navy/30 hover:shadow-md transition-all duration-200 flex flex-col"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex justify-between items-start mb-4">
              <div className="bg-red-50 text-pmba-red p-3 rounded-lg group-hover:scale-105 transition-transform">
                <FileText className="w-8 h-8" strokeWidth={1.5} />
              </div>
              <span className="text-xs font-medium text-slate-400 bg-slate-50 px-2 py-1 rounded">
                {file.size}
              </span>
            </div>
            
            <div className="flex-1">
              <p className="text-xs text-pmba-navy/70 font-semibold uppercase tracking-wider mb-1">
                {file.subject}
              </p>
              <h3 className="font-medium text-slate-800 leading-snug line-clamp-2">
                {file.title}
              </h3>
            </div>
            
            <div className="mt-6 flex items-center gap-2">
              <button className="flex-1 flex justify-center items-center gap-2 bg-slate-50 hover:bg-slate-100 text-slate-700 py-2 rounded-lg text-sm font-medium transition-colors">
                <Eye className="w-4 h-4" />
                Visualizar
              </button>
              <button className="flex-1 flex justify-center items-center gap-2 bg-pmba-navy hover:bg-pmba-navy-light text-white py-2 rounded-lg text-sm font-medium transition-colors shadow-sm">
                <Download className="w-4 h-4" />
                Download
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
