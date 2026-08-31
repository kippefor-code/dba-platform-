import type { Metadata } from "next";
import "./globals.css";
import ChatDBA from "./components/ChatDBA";

export const metadata: Metadata = {
  title: "DBA — Don't Build Alone",
  description: "Aprende a montar PCs, programar com IA, cibersegurança e mais.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt">
      <head>
        <link rel="icon" type="image/png" href="/logo.png" />
      </head>
      <body className="min-h-screen bg-slate-50 text-slate-900 font-sans">
        <header className="sticky top-0 z-40 bg-slate-900 border-b border-slate-800">
          <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
            <a href="/" className="flex items-center gap-3">
              <img src="/logo.png" alt="DBA" className="h-10 w-auto rounded-md" />
            </a>
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
              <a href="/" className="hover:text-white transition">Início</a>
              <a href="/cursos" className="hover:text-white transition">Cursos</a>
              <a href="/sobre" className="hover:text-white transition">Sobre</a>
            </nav>
            <div className="flex items-center gap-3">
              <a href="/cursos" className="px-4 py-2 text-sm border border-slate-600 text-slate-300 rounded-lg hover:bg-slate-800 transition">
                Explorar
              </a>
              <a href="/cursos" className="px-4 py-2 text-sm bg-amber-500 text-slate-900 font-semibold rounded-lg hover:bg-amber-400 transition">
                Começar grátis
              </a>
            </div>
          </div>
        </header>
        {children}
        <ChatDBA />
        <footer className="border-t border-slate-200 bg-white mt-20">
          <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
            <div className="font-semibold text-slate-900">© 2025 DBA — Don't Build Alone</div>
            <div className="flex gap-6">
              <span>🇫🇷 França</span>
              <span>🇧🇷 Brasil</span>
              <span>🇵🇹 Portugal</span>
              <span>🇦🇴 Angola</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}