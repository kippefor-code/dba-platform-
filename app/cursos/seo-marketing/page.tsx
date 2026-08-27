"use client";

import { useState } from "react";

export default function SEOMarketing() {
	const [ferramenta, setFerramenta] = useState<"gratuitas" | "pagas">("gratuitas");

	return (
		<div className="max-w-4xl mx-auto px-6 py-16">
			<div className="mb-2 text-sm text-gray-400">Curso E — Marketing Digital</div>
			<h1 className="text-3xl font-bold mb-4">SEO e Marketing Digital</h1>
			<p className="text-gray-500 mb-8 leading-relaxed">
				Domina o Google. Aprende a fazer qualquer site aparecer no topo das pesquisas,
				sem gastar um euro em anúncios (e depois como escalar com anúncios pagos).
			</p>

			<div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-10">
				<div className="flex items-center gap-2 mb-2">
					<span className="px-2 py-1 bg-green-600 text-white text-xs font-bold rounded">GRÁTIS</span>
					<span className="text-sm font-medium text-green-800">Módulo 1 — Como o Google funciona</span>
				</div>
				<p className="text-sm text-green-700">Estás a ver o conteúdo gratuito. O plano Pro desbloqueia Google Ads, Meta Ads e growth hacking avançado.</p>
			</div>

			<section className="mb-10">
				<h2 className="text-xl font-bold mb-4">1. Como o Google funciona (em 3 passos)</h2>
				<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
					{[
						["🕷️", "1. Rastreio (Crawl)", "Robôs do Google (spiders) visitam páginas web seguindo links."],
						["📇", "2. Indexação", "O Google guarda e organiza o conteúdo num índice gigante."],
						["🏆", "3. Ranking", "Algoritmos decidem que páginas aparecem primeiro para cada pesquisa."],
					].map(([icon, title, text]) => (
						<div key={title} className="border border-gray-200 rounded-lg p-4">
							<div className="text-2xl mb-2">{icon}</div>
							<h3 className="font-semibold text-sm mb-1">{title}</h3>
							<p className="text-xs text-gray-500">{text}</p>
						</div>
					))}
				</div>
			</section>

			<section className="mb-10">
				<h2 className="text-xl font-bold mb-4">2. Palavras-chave: o ouro do SEO</h2>
				<p className="text-gray-600 text-sm leading-relaxed mb-4">Palavras-chave são os termos que as pessoas escrevem no Google. Se o teu site responde a esses termos, aparece nas pesquisas. Existem 3 tipos:</p>
				<div className="space-y-3">
					{[
						["🎯", "Head (cabeça)", 'Termos genéricos com muito volume: "PC gaming", "curso Python". Muita concorrência.'],
						["🎯🎯", "Middle (meio)", 'Termos mais específicos: "melhor PC gaming 2025", "curso Python para iniciantes".'],
						["🎯🎯🎯", "Long-tail (cauda longa)", 'Termos muito específicos: "como montar PC gaming com RTX 4070 por menos de 1200€". Pouca concorrência, alta conversão.'],
					].map(([icon, title, text]) => (
						<div key={title} className="flex items-start gap-3 border border-gray-200 rounded-lg p-4">
							<span className="text-lg">{icon}</span><div><div className="font-semibold text-sm">{title}</div><div className="text-xs text-gray-500">{text}</div></div>
						</div>
					))}
				</div>
			</section>

			<section className="mb-10">
				<h2 className="text-xl font-bold mb-4">3. On-Page SEO (o que fazes no teu site)</h2>
				<ul className="space-y-3 text-sm text-gray-600">
					{[
						["Título (title tag)", "Máximo 60 caracteres. Inclui a palavra-chave principal no início."],
						["Meta descrição", 'Máximo 160 caracteres. É o "anúncio" que aparece no Google. Tem de convidar a clicar.'],
						["Headers (H1, H2, H3)", "Estrutura o conteúdo. Usa apenas 1 H1 por página."],
						["Imagens", "Nome do ficheiro descritivo + atributo alt com palavra-chave."],
						["URLs", "Curtas, descritivas, com hífens. Ex: /cursos/montar-pc-gaming"],
					].map(([title, text]) => <li key={title} className="flex items-start gap-3"><span className="text-green-600 font-bold">✓</span><span><strong>{title}:</strong> {text}</span></li>)}
				</ul>
			</section>

			<section className="mb-10">
				<h2 className="text-xl font-bold mb-4">4. Ferramentas</h2>
				<div className="flex gap-2 mb-4">
					{(["gratuitas", "pagas"] as const).map((tipo) => <button key={tipo} onClick={() => setFerramenta(tipo)} className={`px-4 py-2 text-sm rounded-lg border transition ${ferramenta === tipo ? "bg-black text-white border-black" : "bg-white text-gray-600 border-gray-200"}`}>{tipo === "gratuitas" ? "Gratuitas" : "Pagas (Pro)"}</button>)}
				</div>
				{ferramenta === "gratuitas" ? <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">{[
					["Google Search Console", "Ver como o Google vê o teu site"], ["Google Analytics 4", "Quem visita, de onde vem, o que faz"], ["Ubersuggest (grátis)", "Ideias de palavras-chave"], ["AnswerThePublic", "Perguntas reais que as pessoas fazem"], ["PageSpeed Insights", "Velocidade do site (fator de ranking)"], ["Screaming Frog (500 URLs)", "Auditoria técnica do site"],
				].map(([nome, uso]) => <div key={nome} className="border border-gray-200 rounded-lg p-4"><div className="font-medium text-sm">{nome}</div><div className="text-xs text-gray-500">{uso}</div></div>)}</div> : <div className="text-center py-10 border border-gray-200 rounded-xl border-dashed"><div className="text-3xl mb-3">🔒</div><h3 className="font-bold mb-2">Ferramentas Pro</h3><p className="text-sm text-gray-500 mb-4">SEMrush, Ahrefs, Surfer SEO e tutoriais de Google Ads / Meta Ads.</p><button className="px-5 py-2 bg-black text-white text-sm rounded-lg hover:bg-gray-800 transition">Desbloquear Pro — 9,90€/mês</button></div>}
			</section>

			<div className="relative mb-10">
				<div className="absolute inset-0 bg-white/60 backdrop-blur-[1px] z-10 flex items-center justify-center rounded-xl"><div className="bg-white border border-gray-200 rounded-xl p-6 text-center shadow-sm max-w-sm"><div className="text-2xl mb-2">🔒</div><h3 className="font-bold mb-1">Módulos 5 a 10</h3><p className="text-sm text-gray-500 mb-4">Off-Page SEO (backlinks), Google Ads, Meta Ads, copywriting e growth hacking.</p><button className="px-5 py-2 bg-black text-white text-sm rounded-lg hover:bg-gray-800 transition">Desbloquear Pro — 9,90€/mês</button></div></div>
				<h2 className="text-xl font-bold mb-4">5. Off-Page SEO e Anúncios Pagos</h2><div className="h-48 border border-gray-200 rounded-lg" />
			</div>
		</div>
	);
}
