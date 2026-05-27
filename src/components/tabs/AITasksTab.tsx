"use client";

import { useState, useEffect } from "react";
import { Brain, RefreshCw, CheckCircle2, XCircle, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Question = {
  id: string;
  text: string;
  options: { id: string; text: string }[];
  correctOptionId: string;
  explanation: string;
};

const SUBJECTS = ["Direito Penal Militar", "Direito Constitucional", "Legislação Extravagante"];

// Simulação de resposta da IA
const MOCK_QUESTIONS: Question[] = [
  {
    id: "q1",
    text: "Segundo o Código Penal Militar, o crime de deserção se consuma quando o militar ausenta-se, sem licença, da unidade em que serve, ou do lugar em que deve permanecer, por mais de:",
    options: [
      { id: "a", text: "24 horas" },
      { id: "b", text: "48 horas" },
      { id: "c", text: "5 dias" },
      { id: "d", text: "8 dias" },
      { id: "e", text: "15 dias" },
    ],
    correctOptionId: "d",
    explanation: "Art. 187 do CPM. A consumação do crime de deserção exige a ausência não autorizada por mais de oito dias completos."
  },
  {
    id: "q2",
    text: "Em relação aos crimes militares em tempo de paz, é CORRETO afirmar que:",
    options: [
      { id: "a", text: "Somente podem ser cometidos por militares da ativa." },
      { id: "b", text: "Podem ser cometidos por civis contra as instituições militares em determinadas hipóteses." },
      { id: "c", text: "São julgados exclusivamente pela Justiça Comum." },
      { id: "d", text: "Não preveem a pena de morte em nenhuma hipótese, nem mesmo em tempo de guerra." },
      { id: "e", text: "Prescrevem na metade do tempo dos crimes comuns." },
    ],
    correctOptionId: "b",
    explanation: "O art. 9º, incisos I e III do CPM prevê expressamente situações em que civis cometem crimes militares em tempo de paz contra instituições militares."
  },
  {
    id: "q3",
    text: "Qual das penas abaixo NÃO é considerada pena principal segundo o Código Penal Militar?",
    options: [
      { id: "a", text: "Morte" },
      { id: "b", text: "Reclusão" },
      { id: "c", text: "Prisão" },
      { id: "d", text: "Suspensão do exercício do posto, graduação, cargo ou função" },
      { id: "e", text: "Multa" },
    ],
    correctOptionId: "e",
    explanation: "Diferente do Código Penal comum, a multa não figura no rol das penas principais do CPM, mas sim a suspensão, reforma, impedimento, entre outras."
  }
];

export default function AITasksTab() {
  const [subject, setSubject] = useState(SUBJECTS[0]);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(false);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  // Preparado para API Real
  const fetchAIQuestions = async (selectedSubject: string) => {
    setLoading(true);
    setAnswers({});
    setQuestions([]);
    
    // Simulate API call
    setTimeout(() => {
      setQuestions(MOCK_QUESTIONS);
      setLoading(false);
    }, 800);
  };

  useEffect(() => {
    fetchAIQuestions(subject);
  }, [subject]);

  const handleSelectOption = (questionId: string, optionId: string) => {
    if (answers[questionId]) return; // Já respondeu
    setAnswers(prev => ({ ...prev, [questionId]: optionId }));
  };

  const getOptionStyle = (q: Question, optId: string) => {
    const isAnswered = !!answers[q.id];
    const isSelected = answers[q.id] === optId;
    const isCorrect = q.correctOptionId === optId;

    if (!isAnswered) {
      return "hover:border-pmba-navy hover:bg-slate-50 border-slate-200 bg-white cursor-pointer";
    }
    
    if (isCorrect) {
      return "border-green-500 bg-green-50 text-green-800";
    }
    
    if (isSelected && !isCorrect) {
      return "border-red-400 bg-red-50 text-red-800";
    }
    
    return "border-slate-200 bg-slate-50 text-slate-400 cursor-not-allowed opacity-60";
  };

  return (
    <div className="max-w-4xl mx-auto w-full space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 rounded-xl shadow-sm border border-slate-100">
        <div className="flex items-center gap-3">
          <div className="bg-pmba-navy/10 p-2 rounded-lg text-pmba-navy">
            <Brain className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-semibold text-slate-800">Simulado Inteligente</h2>
            <p className="text-xs text-slate-500">Questões geradas por IA focadas na PMBA</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <select 
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="text-sm border-slate-200 rounded-lg focus:ring-pmba-navy focus:border-pmba-navy px-3 py-2 bg-slate-50"
          >
            {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <button 
            onClick={() => fetchAIQuestions(subject)}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 bg-pmba-navy text-white rounded-lg text-sm font-medium hover:bg-pmba-navy-light transition-colors disabled:opacity-70"
          >
            <RefreshCw className={cn("w-4 h-4", loading && "animate-spin")} />
            <span className="hidden sm:inline">Gerar Novas</span>
          </button>
        </div>
      </div>

      <div className="space-y-6">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 space-y-4">
            <div className="w-10 h-10 border-4 border-pmba-navy border-t-transparent rounded-full animate-spin"></div>
            <p className="text-slate-500 animate-pulse text-sm">A IA está criando novas questões táticas...</p>
          </div>
        ) : (
          questions.map((q, index) => (
            <div key={q.id} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm animate-in slide-in-from-bottom-4 duration-300 fill-mode-both" style={{ animationDelay: `${index * 100}ms` }}>
              <div className="flex gap-4">
                <div className="hidden sm:flex shrink-0 w-8 h-8 rounded-full bg-slate-100 text-slate-500 items-center justify-center font-bold text-sm">
                  {index + 1}
                </div>
                <div className="space-y-4 w-full">
                  <h3 className="font-medium text-slate-800 leading-relaxed text-[15px]">
                    <span className="sm:hidden font-bold mr-1">{index + 1}.</span>
                    {q.text}
                  </h3>
                  
                  <div className="space-y-2">
                    {q.options.map(opt => (
                      <div 
                        key={opt.id}
                        onClick={() => handleSelectOption(q.id, opt.id)}
                        className={cn(
                          "p-3 rounded-lg border text-sm transition-all duration-200 flex gap-3",
                          getOptionStyle(q, opt.id)
                        )}
                      >
                        <div className="shrink-0 w-5 h-5 rounded-full border border-current flex items-center justify-center font-medium text-[10px] uppercase">
                          {opt.id}
                        </div>
                        <span>{opt.text}</span>
                        
                        {/* Ícone de feedback */}
                        {answers[q.id] && q.correctOptionId === opt.id && (
                          <CheckCircle2 className="w-5 h-5 ml-auto shrink-0 text-green-500" />
                        )}
                        {answers[q.id] === opt.id && q.correctOptionId !== opt.id && (
                          <XCircle className="w-5 h-5 ml-auto shrink-0 text-red-500" />
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Feedback Box */}
                  {answers[q.id] && (
                    <div className={cn(
                      "mt-4 p-4 rounded-lg text-sm border animate-in fade-in slide-in-from-top-2 duration-300",
                      answers[q.id] === q.correctOptionId 
                        ? "bg-green-50 border-green-100 text-green-800"
                        : "bg-red-50 border-red-100 text-red-800"
                    )}>
                      <p className="font-bold mb-1">
                        {answers[q.id] === q.correctOptionId ? "Excelente!" : "Cuidado, combatente!"}
                      </p>
                      <p>{q.explanation}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
