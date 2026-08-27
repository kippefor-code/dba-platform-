"use client";

import { useState } from "react";

export default function MontarPC() {
  const [regiao, setRegiao] = useState("fr");

  const pecas = [
    { nome: "CPU", modelo: "AMD Ryzen 7 7700X", funcao: "O cérebro do PC. Processa tudo." },
    { nome: "GPU", modelo: "NVIDIA RTX 4070", funcao: "Renderiza jogos e gráficos. Essencial para gaming." },
    { nome: "RAM", modelo: "32GB DDR5 5600MHz", funcao: "Memória de curto prazo. Quanto mais, melhor o multitasking." },
    { nome: "Motherboard", modelo: "ASUS B650-PLUS", funcao: "Placa-mãe. Conecta todas as peças." },
    { nome: "SSD", modelo: "1TB NVMe M.2", funcao: "Armazenamento rápido. O sistema e jogos ficam aqui." },
    { nome: "Fonte", modelo: "750W 80 Plus Gold", funcao: "Alimenta todas as peças com energia estável." },
    { nome: "Caixa", modelo: "Mid Tower com airflow", funcao: "Alojamento e refrigeração do PC." },
    { nome: "Cooler CPU", modelo: "Air cooler duplo", funcao: "Evita o CPU de aquecer em jogos exigentes." },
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
      { nome: "Shoprite Candando", url: "https://candando.com", nota: "Luanda e outras cidades" },
      { nome: "Amazon.fr (importação)", url: "https://amazon.fr", nota: "Envio para Angola, cuidado com taxas" },
    ],
  };

  const passos = [
    "Prepara a motherboard: instala o CPU (alavanca para cima, alinha o triângulo), a RAM (encaixa até ouvir o clack) e o SSD M.2 (parafuso pequeno).",
    "Coloca a motherboard dentro da caixa: usa os parafusos standoffs (nunca aperta demais).",
    "Instala a fonte na parte de baixo ou topo da caixa, conforme o modelo.",
    "Liga os cabos da fonte à motherboard: 24-pin principal + 8-pin CPU no topo.",
    "Instala a GPU no slot PCIe mais alto. Liga os cabos de alimentação (6+2 pin).",
    "Liga os cabos frontais da caixa (USB, áudio, botão power) à motherboard. Consulta o manual da board.",
    "Primeiro arranque: entra na BIOS (tecla DEL ou F2), ativa o XMP/EXPO para a RAM correr na velocidade certa.",
    "Instala o Windows a partir de uma pen USB. Driver da GPU primeiro, depois tudo o resto.",
  ];

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <div className="mb-2 text-sm text-gray-400">Curso A — Montagem de PC</div>
      <h1 className="text-3xl font-bold mb-4">Montar PC Gaming 2025</h1>
      <p className="text-gray-500 mb-8 leading-relaxed">
        Guia completo para montares o teu primeiro PC gaming com as peças mais procuradas de 2025. 
        Do desempacotamento ao primeiro jogo.
      </p>

      {/* MÓDULO GRÁTIS */}
      <div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-10">
        <div className="flex items-center gap-2 mb-2">
          <span className="px-2 py-1 bg-green-600 text-white text-xs font-bold rounded">GRÁTIS</span>
          <span className="text-sm font-medium text-green-800">Módulo 1 — Peças explicadas</span>
        </div>
        <p className="text-sm text-green-700">Estás a ver o conteúdo gratuito. O plano Pro desbloqueia os passos de montagem em vídeo e o guia de overclock.</p>
      </div>

      {/* PEÇAS */}
      <h2 className="text-xl font-bold mb-4">As 8 peças essenciais</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
        {pecas.map((p, i) => (
          <div key={i} className="border border-gray-200 rounded-lg p-4">
            <div className="flex justify-between items-start mb-1">
              <span className="font-semibold text-sm">{p.nome}</span>
              <span className="text-xs text-gray-400">#{i + 1}</span>
            </div>
            <div className="text-sm text-gray-900 font-medium mb-1">{p.modelo}</div>
            <div className="text-xs text-gray-500">{p.funcao}</div>
          </div>
        ))}
      </div>

      {/* ONDE COMPRAR */}
      <h2 className="text-xl font-bold mb-4">Onde comprar</h2>
      <div className="flex gap-2 mb-4 flex-wrap">
        {[
          { key: "fr", label: "França 🇫🇷" },
          { key: "br", label: "Brasil 🇧🇷" },
          { key: "pt", label: "Portugal 🇵🇹" },
          { key: "ao", label: "Angola 🇦🇴" },
        ].map((r) => (
          <button
            key={r.key}
            onClick={() => setRegiao(r.key)}
            className={`px-4 py-2 text-sm rounded-lg border transition ${
              regiao === r.key
                ? "bg-black text-white border-black"
                : "bg-white text-gray-600 border-gray-200 hover:border-gray-400"
            }`}
          >
            {r.label}
          </button>
        ))}
      </div>
      <div className="space-y-3 mb-10">
        {lojas[regiao].map((loja, i) => (
          <div key={i} className="flex items-center justify-between border border-gray-200 rounded-lg p-4">
            <div>
              <div className="font-medium text-sm">{loja.nome}</div>
              <div className="text-xs text-gray-500">{loja.nota}</div>
            </div>
            <a
              href={loja.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 text-xs border border-gray-300 rounded-md hover:bg-gray-50 transition"
            >
              Visitar →
            </a>
          </div>
        ))}
      </div>

      {/* PASSOS DE MONTAGEM — BLOQUEADO */}
      <div className="relative">
        <div className="absolute inset-0 bg-white/60 backdrop-blur-[1px] z-10 flex items-center justify-center rounded-xl">
          <div className="bg-white border border-gray-200 rounded-xl p-6 text-center shadow-sm max-w-sm">
            <div className="text-2xl mb-2">🔒</div>
            <h3 className="font-bold mb-1">Passo a passo completo</h3>
            <p className="text-sm text-gray-500 mb-4">8 passos detalhados com imagens e vídeos. Desbloqueia com o plano Pro.</p>
            <button className="px-5 py-2 bg-black text-white text-sm rounded-lg hover:bg-gray-800 transition">
              Desbloquear Pro — 9,90€/mês
            </button>
          </div>
        </div>
        <h2 className="text-xl font-bold mb-4">Passo a passo da montagem</h2>
        <div className="space-y-4">
          {passos.map((passo, i) => (
            <div key={i} className="flex gap-4 border border-gray-200 rounded-lg p-4">
              <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center text-sm font-bold flex-shrink-0">
                {i + 1}
              </div>
              <p className="text-sm text-gray-600 leading-relaxed pt-1">{passo}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}