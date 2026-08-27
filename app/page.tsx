import Link from "next/link";

export default function Home() {
	const verticais = [
		{ slug: "montar-pc", title: "Montagem de PC", desc: "GPU, CPU, RAM — monta o teu gaming rig passo a passo", free: "1 guia grátis", pro: "5 cursos pagos" },
		{ slug: "python-ia", title: "IA + Programação", desc: "Python, machine learning e criação de chatbots", free: "Introdução grátis", pro: "Projetos avançados" },
		{ slug: "seo-marketing", title: "Marketing Digital", desc: "SEO, Google Ads, Meta Ads e growth hacking", free: "SEO básico grátis", pro: "Campanhas pagas" },
	];

	return (
		<div>
			{/* HERO */}
			<section className="max-w-4xl mx-auto px-6 pt-20 pb-12 text-center">
				<h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">Don't Build Alone</h1>
				<p className="text-lg md:text-xl text-gray-500 mb-8 max-w-2xl mx-auto leading-relaxed">
					Aprende a montar PCs, programar com IA, dominar cibersegurança e automatizar tudo.
					Do zero ao profissional, com um assistente AI ao teu lado.
				</p>
				<div className="flex flex-col sm:flex-row gap-4 justify-center">
					<Link href="/cursos" className="px-8 py-3 bg-black text-white rounded-lg font-medium hover:bg-gray-800 transition text-center">Explorar cursos grátis</Link>
					<Link href="/cursos" className="px-8 py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition text-center">Ver planos pagos</Link>
				</div>
			</section>

			{/* VERTICAIS DESTAQUE */}
			<section className="max-w-6xl mx-auto px-6 py-16">
				<h2 className="text-2xl font-bold mb-8 text-center">Escolhe a tua área</h2>
				<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
					{verticais.map((item) => (
						<Link href={`/cursos/${item.slug}`} key={item.slug} className="border border-gray-200 rounded-xl p-6 hover:border-gray-400 hover:shadow-sm transition group block">
							<h3 className="text-lg font-semibold mb-2 group-hover:text-black">{item.title}</h3>
							<p className="text-sm text-gray-500 mb-4 leading-relaxed">{item.desc}</p>
							<div className="flex flex-col gap-2 text-xs">
								<span className="text-green-600 font-medium">✓ {item.free}</span>
								<span className="text-gray-400">★ {item.pro}</span>
							</div>
						</Link>
					))}
				</div>
			</section>

			{/* FREEMIUM */}
			<section className="max-w-4xl mx-auto px-6 py-12">
				<div className="bg-gray-50 rounded-2xl p-8 md:p-12 text-center border border-gray-200">
					<h2 className="text-2xl font-bold mb-4">Grátis para começar. Pago para dominar.</h2>
					<p className="text-gray-500 mb-6 max-w-lg mx-auto">
						Todos os cursos têm um módulo grátis. Quando quiseres ir mais fundo,
						os planos pagos desbloqueiam certificados, projetos práticos e o assistente AI avançado.
					</p>
					<div className="flex flex-col sm:flex-row gap-4 justify-center">
						<div className="px-6 py-4 bg-white rounded-xl border border-gray-200 text-left min-w-[220px]">
							<div className="text-sm text-gray-400 mb-1">Grátis</div><div className="text-2xl font-bold mb-2">0€</div>
							<ul className="text-sm text-gray-600 space-y-2"><li>✓ 1 módulo por curso</li><li>✓ Artigos e guias</li><li>✓ Assistente AI básico</li><li>✓ Comunidade</li></ul>
						</div>
						<div className="px-6 py-4 bg-black text-white rounded-xl text-left min-w-[220px]">
							<div className="text-sm text-gray-400 mb-1">Pro</div><div className="text-2xl font-bold mb-2">9,90€<span className="text-sm font-normal">/mês</span></div>
							<ul className="text-sm text-gray-300 space-y-2"><li>✓ Todos os módulos</li><li>✓ Certificados</li><li>✓ Assistente AI avançado</li><li>✓ Projetos práticos</li><li>✓ Downloads de materiais</li></ul>
						</div>
					</div>
				</div>
			</section>
		</div>
	);
}
