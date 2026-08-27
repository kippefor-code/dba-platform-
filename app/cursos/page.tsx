import Link from "next/link";

export default function Cursos() {
	const cursos = [
		{
			slug: "montar-pc",
			title: "Montar PC Gaming 2025",
			nivel: "Iniciante",
			duracao: "3 horas",
			desc: "Do zero ao PC ligado. Aprende a escolher peças, montar e fazer o primeiro arranque. Inclui tabela de preços por região.",
			modulos: 8,
			gratuito: "Módulo 1: Peças explicadas",
		},
		{
			slug: "python-ia",
			title: "Python para IA",
			nivel: "Iniciante → Intermédio",
			duracao: "6 horas",
			desc: "Aprende Python do zero e cria o teu primeiro chatbot com inteligência artificial. Sem necessidade de experiência prévia.",
			modulos: 12,
			gratuito: "Módulo 1: Instalação e primeiro programa",
		},
		{
			slug: "seo-marketing",
			title: "SEO e Marketing Digital",
			nivel: "Iniciante",
			duracao: "4 horas",
			desc: "Domina o Google. Aprende SEO técnico, palavras-chave, Google Ads e como fazer um site aparecer no topo das pesquisas.",
			modulos: 10,
			gratuito: "Módulo 1: Como o Google funciona",
		},
	];

	return (
		<div className="max-w-5xl mx-auto px-6 py-16">
			<h1 className="text-3xl font-bold mb-4">Todos os cursos</h1>
			<p className="text-gray-500 mb-10 max-w-xl">
				Cada curso tem um módulo grátis. Explora, aprende o básico e decide se queres ir mais fundo com o plano Pro.
			</p>

			<div className="space-y-6">
				{cursos.map((curso) => (
					<div key={curso.slug} className="border border-gray-200 rounded-xl p-6 hover:border-gray-400 transition">
						<div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
							<div className="flex-1">
								<div className="flex items-center gap-3 mb-2">
									<h2 className="text-xl font-bold">{curso.title}</h2>
									<span className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-600 rounded-md">{curso.nivel}</span>
								</div>
								<p className="text-gray-500 text-sm mb-3 leading-relaxed">{curso.desc}</p>
								<div className="flex items-center gap-4 text-xs text-gray-400 mb-3">
									<span>⏱ {curso.duracao}</span>
									<span>📚 {curso.modulos} módulos</span>
								</div>
								<div className="text-xs text-green-600 font-medium">✓ Grátis: {curso.gratuito}</div>
							</div>
							<div className="flex flex-col gap-2 min-w-[140px]">
								<Link href={`/cursos/${curso.slug}`} className="px-4 py-2 bg-black text-white text-sm rounded-lg hover:bg-gray-800 transition text-center">
									Ver curso
								</Link>
								<span className="px-4 py-2 border border-gray-200 text-sm rounded-lg text-center text-gray-400 cursor-not-allowed">
									Pro: 9,90€/mês
								</span>
							</div>
						</div>
					</div>
				))}
			</div>
		</div>
	);
}
