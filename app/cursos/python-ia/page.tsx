"use client";

import { useState } from "react";

export default function PythonIA() {
  const [aba, setAba] = useState<"basico" | "desafios" | "pro">("basico");

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <div className="mb-2 text-sm text-gray-400">Curso B — IA + Programação</div>
      <h1 className="text-3xl font-bold mb-4">Python para IA</h1>
      <p className="text-gray-500 mb-8 leading-relaxed">
        Aprende Python do zero e cria o teu primeiro chatbot com inteligência artificial. 
        Sem necessidade de experiência prévia em programação.
      </p>

      {/* MÓDULO GRÁTIS */}
      <div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-10">
        <div className="flex items-center gap-2 mb-2">
          <span className="px-2 py-1 bg-green-600 text-white text-xs font-bold rounded">GRÁTIS</span>
          <span className="text-sm font-medium text-green-800">Módulo 1 — Instalação e primeiro programa</span>
        </div>
        <p className="text-sm text-green-700">Estás a ver o conteúdo gratuito. O plano Pro desbloqueia os projetos práticos e o módulo de machine learning.</p>
      </div>

      {/* ABAS */}
      <div className="flex gap-2 border-b border-gray-200 mb-6">
        {[
          { key: "basico" as const, label: "O básico" },
          { key: "desafios" as const, label: "Desafios" },
          { key: "pro" as const, label: "Pro (bloqueado)" },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setAba(tab.key)}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition -mb-[1px] ${
              aba === tab.key
                ? "border-black text-black"
                : "border-transparent text-gray-400 hover:text-gray-600"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {aba === "basico" && (
        <div className="space-y-8">
          <section>
            <h2 className="text-lg font-bold mb-3">1. O que é Python?</h2>
            <p className="text-gray-600 text-sm leading-relaxed mb-3">
              Python é uma linguagem de programação criada em 1991 por Guido van Rossum. É a linguagem mais usada em IA, 
              ciência de dados e automação porque é simples de ler e tem milhares de bibliotecas prontas.
            </p>
            <div className="bg-gray-900 text-gray-100 rounded-lg p-4 font-mono text-sm overflow-x-auto">
              <div className="text-gray-500 mb-1"># O teu primeiro programa</div>
              <div>print("Olá, mundo!")</div>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold mb-3">2. Instalação</h2>
            <ol className="list-decimal list-inside text-sm text-gray-600 space-y-2">
              <li>Vai a <strong>python.org</strong> e faz download do Python 3.12</li>
              <li>Na instalação, marca a opção <strong>"Add Python to PATH"</strong></li>
              <li>Abre o terminal e escreve: <code className="bg-gray-100 px-1 rounded">python --version</code></li>
              <li>Se aparecer "Python 3.12.x", está feito.</li>
            </ol>
          </section>

          <section>
            <h2 className="text-lg font-bold mb-3">3. Variáveis e tipos</h2>
            <p className="text-gray-600 text-sm leading-relaxed mb-3">
              Variáveis são caixas onde guardas informação. Em Python, não precisas de declarar o tipo.
            </p>
            <div className="bg-gray-900 text-gray-100 rounded-lg p-4 font-mono text-sm overflow-x-auto">
              <div>nome = "Carlos"      <span className="text-gray-500"># texto (string)</span></div>
              <div>idade = 25           <span className="text-gray-500"># número inteiro (int)</span></div>
              <div>altura = 1.75        <span className="text-gray-500"># número decimal (float)</span></div>
              <div>estudante = True     <span className="text-gray-500"># verdadeiro/falso (bool)</span></div>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold mb-3">4. Input e output</h2>
            <p className="text-gray-600 text-sm leading-relaxed mb-3">
              O programa pode perguntar coisas ao utilizador e responder.
            </p>
            <div className="bg-gray-900 text-gray-100 rounded-lg p-4 font-mono text-sm overflow-x-auto">
              <div>nome = input("Qual é o teu nome? ")</div>
              <div>print("Olá,", nome, "! Bem-vindo ao DBA.")</div>
            </div>
          </section>
        </div>
      )}

      {aba === "desafios" && (
        <div className="space-y-6">
          <div className="border border-gray-200 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs font-bold rounded">NÍVEL 1</span>
            </div>
            <h3 className="font-bold mb-2">Calculadora de IMC</h3>
            <p className="text-sm text-gray-600 mb-3">Pede ao utilizador o peso (kg) e altura (m). Calcula o IMC e diz se está abaixo, normal ou acima do peso.</p>
            <div className="bg-gray-900 text-gray-100 rounded-lg p-4 font-mono text-sm">
              <div>peso = float(input("Peso: "))</div>
              <div>altura = float(input("Altura: "))</div>
              <div>imc = peso / (altura ** 2)</div>
              <div>print("O teu IMC é:", round(imc, 2))</div>
            </div>
          </div>

          <div className="border border-gray-200 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs font-bold rounded">NÍVEL 2</span>
            </div>
            <h3 className="font-bold mb-2">To-Do List em memória</h3>
            <p className="text-sm text-gray-600 mb-3">Cria uma lista de tarefas que o utilizador pode adicionar, ver e remover. Usa um loop while.</p>
            <div className="bg-gray-900 text-gray-100 rounded-lg p-4 font-mono text-sm">
              <div>tarefas = []</div>
              <div>while True:</div>
              <div className="pl-4">acao = input("add/ver/sair: ")</div>
              <div className="pl-4">if acao == "add":</div>
              <div className="pl-8">tarefas.append(input("Tarefa: "))</div>
              <div className="pl-4">elif acao == "ver":</div>
              <div className="pl-8">print(tarefas)</div>
            </div>
          </div>

          <div className="border border-gray-200 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs font-bold rounded">NÍVEL 3</span>
            </div>
            <h3 className="font-bold mb-2">Adivinha o número</h3>
            <p className="text-sm text-gray-600 mb-3">O computador escolhe um número de 1 a 100. O utilizador tenta adivinhar. Diz "maior" ou "menor" até acertar.</p>
          </div>
        </div>
      )}

      {aba === "pro" && (
        <div className="text-center py-16 border border-gray-200 rounded-xl">
          <div className="text-3xl mb-3">🔒</div>
          <h3 className="text-lg font-bold mb-2">Conteúdo Pro bloqueado</h3>
          <p className="text-sm text-gray-500 mb-6 max-w-sm mx-auto">
            Os módulos 4 a 12 estão disponíveis no plano Pro: Chatbot com OpenAI, Machine Learning com scikit-learn, 
            Automação web com Selenium e Projeto final certificado.
          </p>
          <button className="px-6 py-2.5 bg-black text-white text-sm rounded-lg hover:bg-gray-800 transition">
            Desbloquear Pro — 9,90€/mês
          </button>
        </div>
      )}
    </div>
  );
}