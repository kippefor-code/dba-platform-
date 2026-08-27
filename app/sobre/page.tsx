export default function Sobre() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold mb-6">Sobre o DBA</h1>
      <p className="text-gray-600 leading-relaxed mb-6">
        <strong>DBA — Don't Build Alone</strong> nasceu da ideia simples de que ninguém deve aprender tecnologia sozinho. 
        Seja a montar o teu primeiro PC, a programar o teu primeiro chatbot ou a dominar o SEO, 
        estamos aqui para guiar cada passo.
      </p>
      <p className="text-gray-600 leading-relaxed mb-6">
        A nossa missão é democratizar o acesso ao conhecimento técnico. Começámos com guias de montagem de PC 
        porque era onde mais dúvidas víamos nas comunidades. Hoje cobrimos IA, cibersegurança, dados, robótica e marketing digital.
      </p>
      <p className="text-gray-600 leading-relaxed mb-6">
        O modelo é simples: <strong>grátis para começar, pago para dominar.</strong> Acreditamos que o conhecimento básico 
        deve ser acessível a todos. Quando quiseres ir mais fundo — com projetos práticos, certificados e um assistente AI 
        personalizado — os planos Pro estão disponíveis.
      </p>
      
      <h2 className="text-xl font-bold mt-10 mb-4">O que encontrarás aqui</h2>
      <ul className="space-y-3 text-gray-600">
        <li className="flex items-start gap-3">
          <span className="text-green-600 font-bold">✓</span>
          <span>Guias passo a passo com peças reais e preços atualizados</span>
        </li>
        <li className="flex items-start gap-3">
          <span className="text-green-600 font-bold">✓</span>
          <span>Cursos de programação com Python focados em IA e automação</span>
        </li>
        <li className="flex items-start gap-3">
          <span className="text-green-600 font-bold">✓</span>
          <span>Assistente AI que responde às tuas dúvidas em tempo real</span>
        </li>
        <li className="flex items-start gap-3">
          <span className="text-green-600 font-bold">✓</span>
          <span>Links de compra por região: França, Brasil, Portugal e Angola</span>
        </li>
      </ul>

      <h2 className="text-xl font-bold mt-10 mb-4">As 6 verticais do DBA</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[
          "Montagem de PC Gaming",
          "IA + Programação",
          "Cibersegurança",
          "Dados + IA",
          "Automação + Robótica",
          "Marketing Digital"
        ].map((v, i) => (
          <div key={i} className="px-4 py-3 rounded-lg border border-gray-200 text-sm font-medium text-gray-700">
            {v}
          </div>
        ))}
      </div>
    </div>
  );
}