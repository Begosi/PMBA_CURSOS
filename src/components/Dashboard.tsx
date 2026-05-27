"use client";

import { useState } from "react";
import { PlayCircle, Brain, FileText, PenLine, LogOut, Shield, Menu, X } from "lucide-react";
import VideosTab from "./tabs/VideosTab";
import AITasksTab from "./tabs/AITasksTab";
import PDFsTab from "./tabs/PDFsTab";
import EssayTab from "./tabs/EssayTab";
import { cn } from "@/lib/utils";

type TabType = "videos" | "ai" | "pdfs" | "essay";

interface DashboardProps {
  onLogout: () => void;
}

export default function Dashboard({ onLogout }: DashboardProps) {
  const [activeTab, setActiveTab] = useState<TabType>("videos");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const TABS = [
    { id: "videos", label: "Aulas", icon: PlayCircle },
    { id: "ai", label: "Simulados IA", icon: Brain },
    { id: "pdfs", label: "Materiais", icon: FileText },
    { id: "essay", label: "Redação", icon: PenLine },
  ] as const;

  const handleTabChange = (tabId: TabType) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
  };

  return (
    <div className="flex h-screen w-full bg-pmba-ice overflow-hidden">
      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-pmba-navy flex items-center justify-between px-4 z-50 text-white shadow-md">
        <div className="flex items-center gap-2">
          <Shield className="w-6 h-6 text-pmba-gold" />
          <span className="font-bold tracking-wider">PMBA FOCUS</span>
        </div>
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar (Desktop) / Dropdown (Mobile) */}
      <div className={cn(
        "fixed md:static inset-y-0 left-0 z-40 w-64 bg-pmba-navy text-white flex flex-col transition-transform duration-300 ease-in-out md:translate-x-0",
        mobileMenuOpen ? "translate-x-0 pt-16" : "-translate-x-full md:pt-0"
      )}>
        {/* Logo Area (Hidden on mobile as it's in header) */}
        <div className="hidden md:flex items-center gap-3 p-6 pb-2">
          <Shield className="w-8 h-8 text-pmba-gold" />
          <span className="font-bold text-xl tracking-wider">PMBA FOCUS</span>
        </div>

        {/* User Profile & Progress */}
        <div className="p-6 pt-4 border-b border-white/10">
          <p className="text-sm text-slate-400 font-medium">Bem-vindo, Aluno</p>
          <p className="font-bold text-lg mb-4">João Silva</p>
          
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs text-slate-300 font-medium">
              <span>Progresso do Curso</span>
              <span>45%</span>
            </div>
            <div className="h-1.5 w-full bg-white/20 rounded-full overflow-hidden">
              <div className="h-full bg-pmba-gold w-[45%] rounded-full" />
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors duration-200",
                activeTab === tab.id 
                  ? "bg-pmba-gold text-pmba-navy" 
                  : "text-slate-300 hover:bg-white/10 hover:text-white"
              )}
            >
              <tab.icon className="w-5 h-5" />
              {tab.label}
            </button>
          ))}
        </nav>

        {/* Footer actions */}
        <div className="p-4 border-t border-white/10">
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-slate-300 hover:bg-white/10 hover:text-white transition-colors duration-200"
          >
            <LogOut className="w-5 h-5" />
            Sair da Plataforma
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className={cn(
        "flex-1 h-screen flex flex-col pt-16 md:pt-0 transition-all duration-300",
        // Escurecer fundo no mobile se o menu estiver aberto
        mobileMenuOpen && "opacity-50 md:opacity-100 pointer-events-none md:pointer-events-auto"
      )}>
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 no-scrollbar">
          {/* O componente ativo é renderizado aqui. As animações GSAP/Tailwind de entrada estão dentro de cada tab para fluidez */}
          <div key={activeTab} className="h-full">
            {activeTab === "videos" && <VideosTab />}
            {activeTab === "ai" && <AITasksTab />}
            {activeTab === "pdfs" && <PDFsTab />}
            {activeTab === "essay" && <EssayTab />}
          </div>
        </main>
      </div>
    </div>
  );
}
