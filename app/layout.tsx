import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DBA — Don't Build Alone",
  description: "Aprende a montar PCs, programar com IA, cibersegurança e mais. Do zero ao profissional.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt">
      <body className="min-h-screen bg-white text-gray-900 font-sans antialiased">
        {/* HEADER ESCURO — combina com o logo */}
        <header className="sticky top-0 z-50 bg-slate-900 border-b border-slate-800">
          <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
            <a href="/" className="flex items-center gap-3 hover:opacity-90 transition">
              <img 
                src="/logo.png" 
                alt="DBA — Don't Build Alone" 
                className="h-10 w-auto rounded-md"
              />
            </a>
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
              <a href="/" className="hover:text-white transition">Início</a>
              <a href="/cursos" className="hover:text-white transition">Cursos</a>
              <a href="/sobre" className="hover:text-white transition">Sobre</a>
            </nav>
            <div className="flex items-center gap-3">
              <a href="/cursos" className="px-4 py-2 text-sm border border-slate-600 text-slate-300 rounded-lg hover:bg-slate-800 hover:text-white transition">
                Explorar
              </a>
              <a href="/cursos" className="px-4 py-2 text-sm bg-amber-500 text-slate-900 font-semibold rounded-lg hover:bg-amber-400 transition">
                Começar grátis
              </a>
            </div>
          </div>
        </header>

        {children}

        {/* FOOTER */}
        <footer className="border-t border-gray-200 bg-gray-50 mt-20">
          <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
            <div className="font-semibold text-gray-900">© 2025 DBA — Don't Build Alone</div>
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