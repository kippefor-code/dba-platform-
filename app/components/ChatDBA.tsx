"use client";

import { useState, useRef, useEffect } from "react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

export default function ChatDBA() {
  const [aberto, setAberto] = useState(false);
  const [mensagens, setMensagens] = useState<Message[]>([
    {
      role: "assistant",
      content: "Olá! Sou a DBA. O que falta para a tua construção? Como posso ajudar? 🛠️",
    },
  ]);
  const [input, setInput] = useState("");
  const [aCarregar, setACarregar] = useState(false);
  const [pro, setPro] = useState(false); // false = grátis, true = pago
  const fimChat = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fimChat.current?.scrollIntoView({ behavior: "smooth" });
  }, [mensagens]);

  async function enviarMensagem() {
    if (!input.trim() || aCarregar) return;

    const novaMensagemUser: Message = { role: "user", content: input };
    setMensagens((prev) => [...prev, novaMensagemUser]);
    setInput("");
    setACarregar(true);

    // Simulação da resposta da AI (depois trocamos por API real)
    setTimeout(() => {
      const respostasGratis = [
        "Claro! Para montar um PC gaming, começa pela CPU e GPU. Querias que eu te mostrasse as peças compatíveis?",
        "Podes aprender Python grátis no módulo 1 do nosso curso. Queres que te guie?",
        "A DBA está aqui para ajudar! Tens dúvidas sobre montagem de PC, programação ou marketing digital?",
      ];
      const respostasPro = [
        "Como utilizador Pro, posso aceder ao teu histórico e dar-te recomendações personalizadas. Qual é o teu objetivo hoje?",
        "Posso analisar o teu progresso e sugerir o próximo módulo ideal para ti. Queres ver o teu dashboard?",
        "Assistente Pro ativada! Tenho acesso a todos os cursos avançados. O que precisas?",
      ];

      const lista = pro ? respostasPro : respostasGratis;
      const resposta = lista[Math.floor(Math.random() * lista.length)];

      setMensagens((prev) => [...prev, { role: "assistant", content: resposta }]);
      setACarregar(false);
    }, 1200);
  }

  return (
    <>
      {/* BOTÃO FLUTUANTE */}
      <button
        onClick={() => setAberto(!aberto)}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 ${
          aberto ? "bg-slate-900 rotate-0" : "bg-amber-500 hover:bg-amber-400"
        }`}
        style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.3)" }}
      >
        {aberto ? (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        )}
      </button>

      {/* JANELA DO CHAT */}
      {aberto && (
        <div
          className="fixed bottom-24 right-6 z-50 w-[360px] max-w-[90vw] h-[500px] max-h-[80vh] bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300"
          style={{ boxShadow: "0 20px 60px rgba(0,0,0,0.25)" }}
        >
          {/* HEADER */}
          <div className="bg-slate-900 px-4 py-3 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-amber-500 flex items-center justify-center text-slate-900 font-bold text-sm">
              DBA
            </div>
            <div className="flex-1">
              <div className="text-white font-semibold text-sm">Assistente DBA</div>
              <div className="text-slate-400 text-xs flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
                {pro ? "Modo Pro ativado" : "Modo básico (grátis)"}
              </div>
            </div>
            <button
              onClick={() => setPro(!pro)}
              className="text-xs px-2 py-1 rounded border border-slate-600 text-slate-300 hover:bg-slate-800 transition"
            >
              {pro ? "Pro" : "Grátis"}
            </button>
          </div>

          {/* MENSAGENS */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-slate-50">
            {mensagens.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[80%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    m.role === "user"
                      ? "bg-amber-500 text-slate-900 rounded-br-md"
                      : "bg-white text-slate-700 border border-slate-200 rounded-bl-md shadow-sm"
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}
            {aCarregar && (
              <div className="flex justify-start">
                <div className="bg-white border border-slate-200 rounded-2xl rounded-bl-md px-4 py-3 shadow-sm">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
                    <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                    <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={fimChat} />
          </div>

          {/* INPUT */}
          <div className="px-3 py-3 bg-white border-t border-slate-200 flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && enviarMensagem()}
              placeholder="Escreve algo..."
              className="flex-1 px-3 py-2 text-sm bg-slate-100 rounded-xl border-none outline-none focus:ring-2 focus:ring-amber-500/50 placeholder:text-slate-400"
            />
            <button
              onClick={enviarMensagem}
              disabled={aCarregar || !input.trim()}
              className="w-9 h-9 rounded-full bg-slate-900 text-white flex items-center justify-center hover:bg-slate-800 transition disabled:opacity-40"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
