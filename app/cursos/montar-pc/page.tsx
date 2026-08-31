"use client";

import { useState } from "react";

export default function MontarPC() {
  const [regiao, setRegiao] = useState("fr");
  const [moduloAberto, setModuloAberto] = useState<number | null>(0);

  const pecas = [
    { nome: "CPU", modelo: "AMD Ryzen 7 7700X", funcao: "O cérebro do PC. Processa todos os cálculos e instruções.", preco: "320€", img: "🧠" },
    { nome: "GPU", modelo: "NVIDIA RTX 4070", funcao: "Placa gráfica dedicada. Renderiza jogos, vídeos e IA.", preco: "580€", img: "🎮" },
    { nome: "RAM", modelo: "32GB DDR5 5600MHz", funcao: "Memória de curto prazo. Quanto mais, melhor o multitasking.", preco: "90€", img: "⚡" },
    { nome: "Motherboard", modelo: "ASUS B650-PLUS", funcao: "Placa-mãe. Conecta e comunica todas as peças entre si.", preco: "150€", img: "🔌" },
    { nome: "SSD", modelo: "1TB NVMe M.2", funcao: "Armazenamento ultrarrápido. O sistema e jogos ficam aqui.", preco: "70€", img: "💾" },
    { nome: "Fonte", modelo: "750W 80 Plus Gold", funcao: "Alimenta todas as peças com energia estável e segura.", preco: "85€", img: "🔋" },
    { nome: "Caixa", modelo: "Mid Tower com airflow", funcao: "Alojamento com ventilação. Mantém tudo fresco.", preco: "60€", img: "📦" },
    { nome: "Cooler CPU", modelo: "Air cooler duplo torre", funcao: "Dissipa o calor do processador em jogos exigentes.", preco: "45€", img: "❄️" },
  ];

  const lojas: Record<string, { nome: string; url: string; nota: string }[]> = {
    fr: [
      { nome: "Amazon.fr", url: "https://amazon.fr", nota: "Entrega 24-48h, melhor preço geral" },
      { nome: "LDLC", url: "https://ldlc.com", nota: "Especialista PC, suporte técnico" },
      { nome: "Materiel.net", url: "https://materiel.net", nota: "Montagem incluída opcional" },
    ],
    br: [
      { nome: "Terabyte Shop", url: "https://terabyteshop.com.br", nota: "Melhor preço no Brasil" },
      { nome: "Kabum", url: "https://kabum.com.br", nota: "Entrega rápida, stock nacional" },
      { nome: "Pichau", url: "https://pichau.com.br", nota: "Montagem grátis acima de R$5000" },
    ],
    pt: [
      { nome: "Pcdiga", url: "https://pcdiga.com", nota: "Loja física + online em Portugal" },
      { nome: "Globaldata", url: "https://globaldata.pt", nota: "Stock nacional, garantia PT" },
      { nome: "Worten", url: "https://worten.pt", nota: "Recolha em loja disponível" },
    ],
    ao: [
      { nome: "Jumia Angola", url: "https://jumia.co.ao", nota: "Entrega nacional" },
      { nome: "Candando", url: "https://candando.com", nota: "Luanda e outras cidades" },
      { nome: "Amazon.fr (importação)", url: "https://amazon.fr", nota: "Envio para Angola, cuidado com taxas" },
    ],
  };

  const modulos = [
    { titulo: "Módulo 1 — Peças explicadas", status: "gratis", conteudo: "CPU, GPU, RAM, motherboard, SSD, fonte, caixa e cooler. O que cada uma faz e por que importa." },
    { titulo: "Módulo 2 — Escolher as peças certas", status: "gratis", conteudo: "Compatibilidade entre socket, chipset, DDR4 vs DDR5, PCIe 4.0 vs 5.0, e como não comprar peças incompatíveis." },
    { titulo: "Módulo 3 — Ferramentas necessárias", status: "gratis", conteudo: "Chave Phillips, pasta térmica, organizador de cabos, pulseira antiestática (ou tocar num radiador)." },
    { titulo: "Módulo 4 — Montar a motherboard", status: "bloqueado", conteudo: "Instalar CPU (alavanca AM5), RAM nos slots A2/B2, SSD M.2 no slot superior, e cooler com pasta térmica." },
    { titulo: "Módulo 5 — Instalar na caixa", status: "bloqueado", conteudo: "Parafusos standoffs, I/O shield, encaixar a board, ligar front panel (power, reset, USB, áudio)." },
    { titulo: "Módulo 6 — GPU e cabos de alimentação", status: "bloqueado", conteudo: "Slot PCIe x16, cabos 6+2 pin da fonte, e o erro clássico: ligar o monitor na motherboard em vez da GPU." },
    { titulo: "Módulo 7 — Primeiro arranque e BIOS", status: "bloqueado", conteudo: "Entrar na BIOS (DEL/F2), ativar XMP/EXPO, verificar temperaturas, e boot order correto." },
    { titulo: "Módulo 8 — Instalar Windows e drivers", status: "bloqueado", conteudo: "Pen USB bootável, instalação limpa, drivers GPU primeiro, depois chipset e áudio." },
  ];

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="mb-2 text-sm text-slate-400">Curso A — Montagem de PC Gaming</div>
      <h1 className="text-3xl font-bold mb-3">Montar PC Gaming 2025</h1>
      <p className="text-slate-500 mb-8 leading-relaxed max-w-2xl">
        Guia completo para montares o teu primeiro PC gaming com as peças mais procuradas de 2025. 
        Do desempacotamento ao primeiro jogo, passo a passo.
      </p>

      {/* BANNER FREEMIUM */}
      <div className="bg-green-50 border border-green-200 rounded-xl p-5 mb-10 flex items-start gap-4">
        <div className="text-2xl">🎁</div>
        <div>
          <div className="font-semibold text-green-800 text-sm mb-1">3 módulos grátis disponíveis</div>
          <p className="text-sm text-green-700">Aprende o básico sem pagar. Os módulos 4 a 8 desbloqueiam com o plano Pro (9,90€/mês).</p>
        </div>
      </div>

      {/* PEÇAS */}
      <h2 className="text-xl font-bold mb-5">As 8 peças essenciais</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
        {pecas.map((p, i) => (
          <div key={i} className="bg-white border border-slate-200 rounded-xl p-4 flex items-start gap-3 hover:border-slate-400 transition">
            <div className="text-2xl">{p.img}</div>
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <span className="font-semibold text-sm">{p.nome}</span>
                <span className="text-xs font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded">{p.preco}</span>
              </div>
              <div className="text-sm text-slate-700 font-medium">{p.modelo}</div>
              <div className="text-xs text-slate-500 mt-1">{p.funcao}</div>
            </div>
          </div>
        ))}
      </div>

      {/* TOTAL */}
      <div className="bg-slate-900 text-white rounded-xl p-5 mb-12 flex justify-between items-center">
        <div>
          <div className="text-sm text-slate-400">Orçamento total estimado</div>
          <div className="text-2xl font-bold">~1.330€</div>
        </div>
        <div className="text-right">
          <div className="text-sm text-slate-400">Preços por região abaixo</div>
          <div className="text-xs text-slate-500">Varia consoante loja e promoções</div>
        </div>
      </div>

      {/* ONDE COMPRAR */}
      <h2 className="text-xl font-bold mb-4">Onde comprar por região</h2>
      <div className="flex gap-2 mb-5 flex-wrap">
        {[
          { key: "fr", label: "🇫🇷 França" },
          { key: "br", label: "🇧🇷 Brasil" },
          { key: "pt", label: "🇵🇹 Portugal" },
          { key: "ao", label: "🇦🇴 Angola" },
        ].map((r) => (
          <button
            key={r.key}
            onClick={() => setRegiao(r.key)}
            className={`px-4 py-2 text-sm rounded-lg border transition ${
              regiao === r.key ? "bg-slate-900 text-white border-slate-900" : "bg-white text-slate-600 border-slate-200 hover:border-slate-400"
            }`}
          >
            {r.label}
          </button>
        ))}
      </div>
      <div className="space-y-3 mb-12">
        {lojas[regiao].map((loja, i) => (
          <div key={i} className="flex items-center justify-between bg-white border border-slate-200 rounded-xl p-4">
            <div>
              <div className="font-medium text-sm">{loja.nome}</div>
              <div className="text-xs text-slate-500">{loja.nota}</div>
            </div>
            <a href={loja.url} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 text-xs border border-slate-300 rounded-md hover:bg-slate-50 transition">
              Visitar →
            </a>
          </div>
        ))}
      </div>

      {/* MÓDULOS DO CURSO */}
      <h2 className="text-xl font-bold mb-5">Conteúdo do curso</h2>
      <div className="space-y-3">
        {modulos.map((m, i) => (
          <div key={i} className={`border rounded-xl overflow-hidden ${m.status === "gratis" ? "border-green-200" : "border-slate-200"}`}>
            <button
              onClick={() => setModuloAberto(moduloAberto === i ? null : i)}
              className="w-full flex items-center justify-between p-4 text-left hover:bg-slate-50 transition"
            >
              <div className="flex items-center gap-3">
                <span className={`text-xs font-bold px-2 py-1 rounded ${m.status === "gratis" ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-500"}`}>
                  {m.status === "gratis" ? "GRÁTIS" : "PRO"}
                </span>
                <span className="font-medium text-sm">{m.titulo}</span>
              </div>
              <span className="text-slate-400 text-lg">{moduloAberto === i ? "−" : "+"}</span>
            </button>
            {moduloAberto === i && (
              <div className="px-4 pb-4 pt-0">
                <p className="text-sm text-slate-600 leading-relaxed">{m.conteudo}</p>
                {m.status === "bloqueado" && (
                  <div className="mt-3 p-3 bg-slate-50 rounded-lg border border-slate-200 text-center">
                    <p className="text-xs text-slate-500 mb-2">🔒 Conteúdo bloqueado</p>
                    <button className="px-4 py-1.5 bg-slate-900 text-white text-xs rounded-md hover:bg-slate-800 transition">
                      Desbloquear Pro — 9,90€/mês
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}