"use client";

import { useState } from "react";
import { PenLine, Send, CheckCircle2, AlertCircle, TrendingUp, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface CorrectionResult {
  score: number;
  positives: string[];
  errors: string[];
  improvements: string[];
}

export default function EssayTab() {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CorrectionResult | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.length < 50) return;
    
    setLoading(true);
    setResult(null);

    // Mock API call
    setTimeout(() => {
      setResult({
        score: 85,
        positives: [
          "Boa estrutura dissertativo-argumentativa.",
          "Fuga do senso comum ao citar dados reais da segurança na Bahia.",
          "Conclusão com proposta de intervenção clara."
        ],
        errors: [
          "Falta de crase no 2º parágrafo: 'frente a violência' deveria ser 'frente à violência'.",
          "Uso inadequado de vírgula antes do 'e' em sujeitos iguais no 3º parágrafo."
        ],
        improvements: [
          "Poderia aprofundar mais a relação entre cidadania e policiamento comunitário.",
          "Enriquecer o vocabulário substituindo repetições da palavra 'segurança'."
        ]
      });
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto w-full space-y-6 pb-12">
      <div className="bg-pmba-navy rounded-xl p-6 text-white shadow-md relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
          <PenLine className="w-32 h-32" />
        </div>
        <div className="relative z-10">
          <span className="inline-block px-3 py-1 bg-pmba-gold/20 text-pmba-gold rounded-full text-xs font-bold uppercase tracking-wider mb-3">
            Tema da Semana
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold mb-2">Segurança Pública e Cidadania na Bahia</h2>
          <p className="text-slate-300 max-w-2xl text-sm sm:text-base leading-relaxed">
            Redija um texto dissertativo-argumentativo sobre os desafios da segurança pública no estado da Bahia e o papel da polícia cidadã na preservação dos direitos fundamentais.
          </p>
        </div>
      </div>

      {!result ? (
        <form onSubmit={handleSubmit} className="space-y-4 animate-in fade-in duration-300">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="bg-slate-50 border-b border-slate-200 px-4 py-3 flex justify-between items-center">
              <span className="text-sm font-medium text-slate-700 flex items-center gap-2">
                <PenLine className="w-4 h-4 text-slate-400" />
                Sua Redação
              </span>
              <span className="text-xs text-slate-400 font-mono">
                {text.length} caracteres
              </span>
            </div>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Digite ou cole sua redação aqui..."
              className="w-full min-h-[400px] p-6 focus:outline-none resize-y text-slate-700 leading-relaxed"
              disabled={loading}
            ></textarea>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={loading || text.length < 50}
              className={cn(
                "flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-white shadow-sm transition-all duration-200",
                loading ? "bg-pmba-navy/70 cursor-wait" : "bg-pmba-navy hover:bg-pmba-navy-light hover:shadow-md",
                text.length < 50 && !loading && "opacity-50 cursor-not-allowed"
              )}
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>A IA está analisando sua redação...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  <span>Enviar para Correção da IA</span>
                </>
              )}
            </button>
          </div>
        </form>
      ) : (
        <div className="space-y-6 animate-in slide-in-from-bottom-8 duration-500">
          {/* Header Score */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
            <div className="shrink-0 relative flex items-center justify-center w-32 h-32">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="64" cy="64" r="56" className="text-slate-100" strokeWidth="12" fill="none" stroke="currentColor" />
                <circle 
                  cx="64" cy="64" r="56" 
                  className={cn("transition-all duration-1000 ease-out", 
                    result.score >= 80 ? "text-green-500" : result.score >= 60 ? "text-yellow-400" : "text-red-500"
                  )} 
                  strokeWidth="12" fill="none" stroke="currentColor" 
                  strokeDasharray="351.85" 
                  strokeDashoffset={351.85 - (351.85 * result.score) / 100}
                />
              </svg>
              <div className="absolute flex flex-col items-center justify-center">
                <span className="text-4xl font-bold text-slate-800">{result.score}</span>
                <span className="text-xs font-medium text-slate-500 uppercase tracking-widest">/ 100</span>
              </div>
            </div>
            
            <div>
              <h3 className="text-2xl font-bold text-slate-800 mb-2">
                {result.score >= 80 ? "Excelente trabalho!" : result.score >= 60 ? "Bom, mas pode melhorar." : "Atenção necessária!"}
              </h3>
              <p className="text-slate-600">
                A Inteligência Artificial analisou sua redação com base nos critérios de avaliação do concurso da PMBA (Ortografia, Coesão, Coerência e Argumentação).
              </p>
              <button 
                onClick={() => setResult(null)}
                className="mt-4 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-medium rounded-lg transition-colors"
              >
                Reescrever texto
              </button>
            </div>
          </div>

          {/* Feedbacks */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-green-50 border border-green-100 rounded-xl p-5">
              <div className="flex items-center gap-2 text-green-800 font-bold mb-4">
                <CheckCircle2 className="w-5 h-5" />
                Pontos Positivos
              </div>
              <ul className="space-y-3">
                {result.positives.map((item, i) => (
                  <li key={i} className="text-sm text-green-900 leading-relaxed flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-red-50 border border-red-100 rounded-xl p-5">
              <div className="flex items-center gap-2 text-red-800 font-bold mb-4">
                <AlertCircle className="w-5 h-5" />
                Erros Identificados
              </div>
              <ul className="space-y-3">
                {result.errors.map((item, i) => (
                  <li key={i} className="text-sm text-red-900 leading-relaxed flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-blue-50 border border-blue-100 rounded-xl p-5">
              <div className="flex items-center gap-2 text-pmba-navy font-bold mb-4">
                <TrendingUp className="w-5 h-5" />
                Proposta de Melhoria
              </div>
              <ul className="space-y-3">
                {result.improvements.map((item, i) => (
                  <li key={i} className="text-sm text-pmba-navy/80 leading-relaxed flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-pmba-navy mt-1.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
