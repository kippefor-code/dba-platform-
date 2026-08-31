export const dbaKnowledge = {
  sobre: {
    nome: "DBA — Don't Build Alone",
    missao: "Ensinar tecnologia de forma prática, do zero ao profissional.",
    verticais: [
      "Montagem de PC Gaming",
      "IA + Programação (Python)",
      "Cibersegurança",
      "Dados + IA",
      "Automação + Robótica",
      "Marketing Digital",
    ],
  },

  pc: {
    pecas: [
      { nome: "CPU", modelo: "AMD Ryzen 7 7700X", preco: "320€", funcao: "Processador. O cérebro do PC." },
      { nome: "GPU", modelo: "NVIDIA RTX 4070", preco: "580€", funcao: "Placa gráfica. Essencial para jogos e IA." },
      { nome: "RAM", modelo: "32GB DDR5 5600MHz", preco: "90€", funcao: "Memória de curto prazo. Multitasking." },
      { nome: "Motherboard", modelo: "ASUS B650-PLUS", preco: "150€", funcao: "Conecta todas as peças." },
      { nome: "SSD", modelo: "1TB NVMe M.2", preco: "70€", funcao: "Armazenamento rápido para sistema e jogos." },
      { nome: "Fonte", modelo: "750W 80 Plus Gold", preco: "85€", funcao: "Alimenta tudo com energia estável." },
      { nome: "Caixa", modelo: "Mid Tower com airflow", preco: "60€", funcao: "Alojamento com ventilação." },
      { nome: "Cooler", modelo: "Air cooler duplo", preco: "45€", funcao: "Dissipa calor do CPU." },
    ],
    total: "1.330€",
    passos: [
      "Prepara a motherboard: instala CPU (alavanca AM5), RAM nos slots A2/B2, SSD M.2 no slot superior.",
      "Coloca a motherboard na caixa com os parafusos standoffs.",
      "Instala a fonte na parte de baixo ou topo.",
      "Liga os cabos da fonte: 24-pin principal + 8-pin CPU no topo da board.",
      "Instala a GPU no slot PCIe mais alto. Liga os cabos 6+2 pin.",
      "Liga os cabos frontais da caixa (power, reset, USB, áudio).",
      "Primeiro arranque: entra na BIOS (DEL/F2), ativa XMP/EXPO para a RAM.",
      "Instala Windows a partir de pen USB. Driver da GPU primeiro.",
    ],
    lojas: {
      fr: ["Amazon.fr", "LDLC", "Materiel.net"],
      br: ["Terabyte Shop", "Kabum", "Pichau"],
      pt: ["Pcdiga", "Globaldata", "Worten"],
      ao: ["Jumia Angola", "Candando"],
    },
    acer: {
      modelos: ["Acer Aspire TC", "Acer Nitro 50", "Acer Predator Orion"],
      nota: "Acer usa motherboards proprietárias em alguns modelos. Verifica compatibilidade de socket antes de atualizar.",
    },
  },

  python: {
    descricao: "Python é a linguagem mais usada em IA e automação.",
    instalacao: "Vai a python.org, faz download do Python 3.12, marca 'Add Python to PATH'.",
    conceitos: ["Variáveis", "Input/Output", "Condicionais (if/else)", "Loops (for/while)", "Funções", "Listas e Dicionários"],
    bibliotecas: ["pandas (dados)", "numpy (cálculos)", "requests (APIs)", "openai (IA)", "flask (web)"],
    primeiroPrograma: 'print("Olá, mundo!")',
  },

  respostas: {
    saudacao: "Olá! Sou a DBA. O que falta para a tua construção? Como posso ajudar? 🛠️",
    pc: "Queres montar um PC? Posso ajudar-te a escolher peças, comparar preços por região, ou guiar-te passo a passo. Qual é o teu orçamento?",
    python: "Queres aprender Python? Começa pelo módulo grátis 'Instalação e primeiro programa'. É simples e não precisas de experiência prévia.",
    acer: "Acer é uma boa marca para iniciantes. Modelos como o Aspire TC são fáceis de atualizar. Mas atenção: alguns usam motherboards proprietárias. Qual é o teu modelo exato?",
    preco: "O orçamento médio para um PC gaming decente em 2025 é entre 1.000€ e 1.500€. Posso mostrar-te uma lista por região (França, Brasil, Portugal ou Angola).",
    lojas: "As melhores lojas dependem da tua região. Na França: Amazon.fr e LDLC. Em Portugal: Pcdiga e Globaldata. No Brasil: Terabyte e Kabum. Em Angola: Jumia e Candando.",
    ajuda: "Estou aqui para ajudar! Posso falar sobre: montagem de PC, Python, cibersegurança, dados, robótica ou marketing digital. O que te interessa?",
    pro: "Como utilizador Pro, tenho acesso ao teu histórico e posso dar-te recomendações personalizadas. Qual é o teu objetivo?",
  },
};

export function findAnswer(input: string): string {
  const lower = input.toLowerCase();

  if (lower.includes("acer")) return dbaKnowledge.respostas.acer;
  if (lower.includes("pc") || lower.includes("computador") || lower.includes("montar")) return dbaKnowledge.respostas.pc;
  if (lower.includes("python") || lower.includes("programar") || lower.includes("codigo")) return dbaKnowledge.respostas.python;
  if (lower.includes("preco") || lower.includes("custa") || lower.includes("euro") || lower.includes("dinheiro")) return dbaKnowledge.respostas.preco;
  if (lower.includes("loja") || lower.includes("comprar") || lower.includes("amazon")) return dbaKnowledge.respostas.lojas;
  if (lower.includes("ajuda") || lower.includes("oi") || lower.includes("ola")) return dbaKnowledge.respostas.ajuda;
  if (lower.includes("pro") || lower.includes("pago")) return dbaKnowledge.respostas.pro;

  return dbaKnowledge.respostas.ajuda;
}
