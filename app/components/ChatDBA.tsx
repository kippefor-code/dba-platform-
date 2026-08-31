"use client";

import { useState, useRef, useEffect } from "react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

function getResposta(mensagem: string, pro: boolean): string {
  const lower = mensagem.toLowerCase();

  // === MONTAGEM DE PC / ACER ===
  if (lower.includes("acer") || lower.includes("pc acer")) {
    return "Acer é excelente para iniciantes! Modelos populares: Aspire TC (básico), Nitro 50 (gaming), Predator Orion (alto desempenho).\n\n⚠️ Atenção: alguns modelos Acer usam motherboards proprietárias. Antes de atualizar, verifica o socket do CPU (AM5 para AMD, LGA1700 para Intel) e o formato da motherboard (ATX, micro-ATX).\n\nQuerias que eu te mostrasse as peças compatíveis para um modelo específico?";
  }

  if (lower.includes("montar") || lower.includes("computador") || lower.includes("pc gaming") || lower.includes("peca")) {
    return "Para montar um PC gaming em 2025, precisas de 8 peças essenciais:\n\n🧠 CPU: AMD Ryzen 7 7700X (~320€)\n🎮 GPU: NVIDIA RTX 4070 (~580€)\n⚡ RAM: 32GB DDR5 (~90€)\n🔌 Motherboard: ASUS B650-PLUS (~150€)\n💾 SSD: 1TB NVMe (~70€)\n🔋 Fonte: 750W 80 Plus Gold (~85€)\n📦 Caixa: Mid Tower (~60€)\n❄️ Cooler: Air cooler duplo (~45€)\n\n💰 Total: ~1.330€\n\nQuerias que eu te mostrasse onde comprar na tua região?";
  }

  if (lower.includes("preco") || lower.includes("custa") || lower.includes("euro") || lower.includes("dinheiro") || lower.includes("quanto")) {
    return "O orçamento médio para um PC gaming decente em 2025:\n\n💰 Entrada: 800€ - 1.000€ (RTX 3060, Ryzen 5)\n💰💰 Intermédio: 1.000€ - 1.500€ (RTX 4070, Ryzen 7) ← recomendado\n💰💰💰 Alto: 1.500€+ (RTX 4080/4090, Ryzen 9)\n\nQuerias que eu te mostrasse as lojas da tua região (França, Brasil, Portugal ou Angola)?";
  }

  if (lower.includes("loja") || lower.includes("comprar") || lower.includes("amazon") || lower.includes("onde")) {
    return "As melhores lojas por região:\n\n🇫🇷 França: Amazon.fr, LDLC, Materiel.net\n🇧🇷 Brasil: Terabyte Shop, Kabum, Pichau\n🇵🇹 Portugal: Pcdiga, Globaldata, Worten\n🇦🇴 Angola: Jumia Angola, Candando\n\nTodas têm links de afiliado no nosso site. Querias que eu te guiasse para o comparador de preços?";
  }

  // === PYTHON / PROGRAMAÇÃO ===
  if (lower.includes("python") || lower.includes("programar") || lower.includes("programacao") || lower.includes("codigo") || lower.includes("aprender")) {
    return "Python é a linguagem mais fácil para começar! 🐍\n\n📚 O que vais aprender no curso grátis:\n1. Instalar Python 3.12\n2. Variáveis e tipos de dados\n3. Input e output\n4. Condicionais (if/else)\n5. Loops (for/while)\n6. Funções\n\n🎯 Primeiro programa:\nprint(\"Olá, mundo!\")\n\nQueres que eu te guie para o módulo 1 grátis? É só clicar em 'Cursos' → 'Python para IA'.";
  }

  if (lower.includes("ia") || lower.includes("inteligencia") || lower.includes("chatbot") || lower.includes("machine")) {
    return "IA é o futuro e Python é a chave! 🤖\n\nNo curso Pro de Python + IA, aprendes:\n• Criar chatbots com OpenAI\n• Machine Learning com scikit-learn\n• Análise de dados com Pandas\n• Automação web com Selenium\n\nO módulo 1 é grátis. Querias começar?";
  }

  // === CURSOS ===
  if (lower.includes("curso") || lower.includes("aula") || lower.includes("aprender")) {
    return "Temos 6 verticais no DBA:\n\n1️⃣ Montagem de PC Gaming\n2️⃣ IA + Programação (Python)\n3️⃣ Cibersegurança\n4️⃣ Dados + IA\n5️⃣ Automação + Robótica\n6️⃣ Marketing Digital\n\nTodos têm 1 módulo grátis. O plano Pro (9,90€/mês) desbloqueia tudo.\n\nQual te interessa mais?";
  }

  // === SOBRE DBA ===
  if (lower.includes("dba") || lower.includes("quem es") || lower.includes("o que es")) {
    return "Sou a DBA — Don't Build Alone! 🛠️\n\nA minha missão é ajudar-te a:\n• Montar o teu primeiro PC\n• Aprender a programar com Python\n• Dominar cibersegurança\n• Automatizar tudo com IA\n\nTudo do zero, passo a passo, com um assistente ao teu lado. E tu, o que queres construir hoje?";
  }

  // === AJUDA GENÉRICA ===
  if (lower.includes("oi") || lower.includes("ola") || lower.includes("hey") || lower.includes("bom dia") || lower.includes("boa tarde")) {
    return "Olá! 👋 Sou a DBA. O que falta para a tua construção?\n\nPosso ajudar-te com:\n🖥️ Montagem de PC\n🐍 Programação Python\n🔒 Cibersegurança\n📊 Dados e IA\n🤖 Robótica\n📈 Marketing Digital\n\nO que te interessa?";
  }

  // === RESPOSTA PADRÃO ===
  if (pro) {
    return "Entendi! Como utilizador Pro, posso dar-te acesso a conteúdos avançados, guias em PDF e sessões personalizadas.\n\nPodes ser mais específico? Por exemplo: 'quero montar um PC Acer' ou 'quero aprender Python'.";
  }

  return "Percebo! Podes ser mais específico? Por exemplo:\n\n• 'Quero montar um PC Acer'\n• 'Quero aprender Python'\n• 'Quanto custa um PC gaming?'\n• 'Onde comprar peças em Portugal?'\n\nEstou aqui para ajudar! 🛠️";
}

export default function ChatDBA() {
  const [aberto, setAberto] = useState(false);
  const [mensagens, setMensagens] = useState<Message[]>([
    { role: "assistant", content: "Olá! Sou a DBA. O que falta para a tua construção? Como posso ajudar? 🛠️" },
  ]);
  const [input, setInput] = useState("");
  const [aCarregar, setACarregar] = useState(false);
  const [pro, setPro] = useState(false);
  const fimChat = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fimChat.current?.scrollIntoView({ behavior: "smooth" });
  }, [mensagens]);

  function enviarMensagem() {
    if (!input.trim() || aCarregar) return;

    const textoUser = input.trim();
    setMensagens((prev) => [...prev, { role: "user", content: textoUser }]);
    setInput("");
    setACarregar(true);

    setTimeout(() => {
      const resposta = getResposta(textoUser, pro);
      setMensagens((prev) => [...prev, { role: "assistant", content: resposta }]);
      setACarregar(false);
    }, 700);
  }

  return (
    <>
      <button
        onClick={() => setAberto(!aberto)}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 ${
          aberto ? "bg-slate-900" : "bg-amber-500 hover:bg-amber-400"
        }`}
      >
        {aberto ? (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        )}
      </button>

      {aberto && (
        <div className="fixed bottom-24 right-6 z-50 w-[360px] max-w-[90vw] h-[500px] max-h-[80vh] bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden">
          <div className="bg-slate-900 px-4 py-3 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-amber-500 flex items-center justify-center text-slate-900 font-bold text-xs">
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

          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-slate-50">
            {mensagens.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-line ${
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
                    <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                    <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={fimChat} />
          </div>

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
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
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