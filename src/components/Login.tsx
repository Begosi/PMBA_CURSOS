"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Shield, Lock, Mail, ArrowRight } from "lucide-react";

interface LoginProps {
  onLogin: () => void;
}

export default function Login({ onLogin }: LoginProps) {
  const containerRef = useRef<HTMLDivElement>(null);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <div
      ref={containerRef}
      className="flex min-h-screen w-full bg-pmba-ice text-pmba-navy"
    >
      {/* Coluna Esquerda - Imagem/Vetor (Escondida no mobile) */}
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

      {/* Coluna Direita - Formulário */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center lg:text-left space-y-2">
            <h2 className="text-3xl font-bold tracking-tight">Portal do Aluno</h2>
            <p className="text-sm text-slate-500">
              Insira suas credenciais para acessar a plataforma.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 mt-8">
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700">E-mail</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Mail className="h-5 w-5" />
                  </div>
                  <input
                    type="email"
                    required
                    className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-lg text-sm bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-pmba-navy focus:border-transparent transition-all duration-200 shadow-sm"
                    placeholder="aluno@pmba.com.br"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700">Senha</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Lock className="h-5 w-5" />
                  </div>
                  <input
                    type="password"
                    required
                    className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-lg text-sm bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-pmba-navy focus:border-transparent transition-all duration-200 shadow-sm"
                    placeholder="••••••••"
                  />
                </div>
                <div className="flex justify-end pt-1">
                  <button type="button" className="text-xs text-pmba-navy hover:text-pmba-navy-light font-medium transition-colors">
                    Esqueci a senha
                  </button>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="group w-full flex justify-center items-center space-x-2 py-3 px-4 border border-transparent rounded-lg text-sm font-medium text-white bg-pmba-navy hover:bg-pmba-navy-light focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pmba-navy transition-all duration-200 shadow-sm"
            >
              <span>Entrar na Plataforma</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
