import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PMBA Focus - Plataforma de Estudos",
  description: "SaaS Educacional focado em alta performance para o concurso da PMBA.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="h-full flex flex-col font-sans bg-pmba-ice text-pmba-navy overflow-hidden">
        {children}
      </body>
    </html>
  );
}
