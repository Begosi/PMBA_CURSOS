"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Shield, Lock, Mail, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

interface LoginProps {
  onLogin: () => void;
}

export default function Login({ onLogin }: LoginProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  // ---------- estado local ----------
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Fade in rápido do container inteiro
      gsap.fromTo(
        containerRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  /** --------------------------------------------------------------
   *  SUBMIT – autenticar via Supabase
   *  -------------------------------------------------------------- */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    // validação mínima
    if (!email || !password) {
      setErrorMsg("Informe e‑mail e senha.");
      return;
    }

    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    setLoading(false);

    if (error) {
      // Supabase já devolve mensagens amigáveis
      setErrorMsg(error.message);
    } else {
      // Sucesso → redireciona para o dashboard (ou chama onLogin, se preferir)
      router.replace("/dashboard");
    }
  };

  return (
    <div
      ref={containerRef}
      className="flex min-h-screen w-full bg-pmba-ice text-pmba-navy"
    >
      {/* Coluna Esquerda – Imagem/Vetor (escondida no mobile) */}
      <div className="hidden lg:flex w-1/2 bg-pmba-navy flex-col justify-center items-center p-12 relative overflow-hidden">
        {/* Fundo sutil para não distrair */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent" />
        <div className="relative z-10 flex flex-col items-center text-center space-y-6">
          <Shield className="w-24 h-24 text-pmba-gold" strokeWidth={1.5} />
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            Sua farda está chegando.
          </h1>
          <p className="text-xl text-slate-300 font-light max-w-md">
            Estude com foco. Plataforma de alta performance para o concurso da PMBA.
          </p>
        </div>
      </div>

      {/* Coluna Direita – Formulário de login (visível em todos os tamanhos) */}
      <div className="flex flex-1 flex-col justify-center p-8 lg:w-1/2">
        <h2 className="text-3xl font-bold mb-6 text-pmba-navy">
          Bem‑vindo ao PMBA Cursos
        </h2>
        <p className="mb-6 text-slate-700">
          Acesse conteúdo premium para a preparação da Polícia Militar da Bahia.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6 mt-8">
          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">
                E-mail
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Mail className="h-5 w-5" />
                </div>
                <input
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-lg text-sm bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-pmba-navy focus:border-transparent transition-all duration-200 shadow-sm"
                  placeholder="aluno@pmba.com.br"
                />
              </div>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">
              Senha
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Lock className="h-5 w-5" />
              </div>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-lg text-sm bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-pmba-navy focus:border-transparent transition-all duration-200 shadow-sm"
              />
            </div>
          </div>

          {/* Mensagem de erro (se houver) */}
          {errorMsg && (
            <p className="mt-2 text-sm text-red-600 font-medium">{errorMsg}</p>
          )}

          {/* Botão de login */}
          <button
            type="submit"
            disabled={loading}
            className={`
              w-full flex items-center justify-center gap-2 rounded-lg
              bg-pmba-navy text-white py-2.5 font-medium
              hover:bg-pmba-navy-light transition-colors
              ${loading ? "opacity-60 cursor-not-allowed" : ""}
            `}
          >
            {loading ? "Entrando…" : "Entrar"}
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
