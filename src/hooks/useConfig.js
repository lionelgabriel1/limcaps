import { useState, useEffect } from 'react';

const defaultConfig = {
  site: {
    name: "Limcaps",
    title: "Limcaps - Aumente Seu Tamanho Naturalmente",
    description: "Fórmula revolucionária para aumento natural e seguro.",
    whatsapp: "5511999999999",
    email: "contato@limcaps.com.br"
  },
  theme: {
    primary: "#667eea",
    secondary: "#764ba2",
    accent: "#4f46e5",
    success: "#10b981",
    warning: "#f59e0b",
    danger: "#ef4444"
  }
};

const defaultContent = {
  hero: {
    title: "O TAMANHO DO SEU PÊNIS ESTÁ DESTRUINDO SUA CONFIANÇA NA CAMA?",
    subtitle: "Descubra a fórmula revolucionária que está transformando a vida íntima de milhares de homens",
    description: "Limcaps é a solução natural e cientificamente comprovada para aumentar o tamanho e melhorar a performance masculina de forma segura e definitiva.",
    cta_text: "QUERO AUMENTAR MEU PÊNIS"
  },
  products: [
    {
      id: 1,
      name: "1 Frasco Limcaps",
      description: "Tratamento de 1 mês",
      price: 97,
      original_price: 197,
      discount: 51,
      popular: false,
      benefits: ["30 cápsulas", "Fórmula concentrada", "Resultados em 30 dias"],
      buy_url: "https://entrega.logzz.com.br/pay/mem37dpld/vxecd-1-por-97"
    },
    {
      id: 2,
      name: "2 Frascos Limcaps",
      description: "Tratamento de 2 meses (RECOMENDADO)",
      price: 167,
      original_price: 394,
      discount: 58,
      popular: true,
      benefits: ["60 cápsulas", "Fórmula concentrada", "Resultados duradouros", "Frete GRÁTIS"],
      buy_url: "https://entrega.logzz.com.br/pay/mem37dpld/gstlw-2-por-167"
    }
  ],
  faq: [
    {
      question: "Como funciona o Limcaps?",
      answer: "Limcaps atua estimulando a produção de células responsáveis pelo crescimento dos tecidos penianos, promovendo aumento natural e seguro."
    },
    {
      question: "O tratamento tem efeitos colaterais?",
      answer: "Limcaps é 100% natural e não possui efeitos colaterais conhecidos. É seguro para uso contínuo."
    },
    {
      question: "Em quanto tempo verei os primeiros resultados?",
      answer: "Os primeiros resultados podem ser observados entre 15 a 30 dias de uso regular."
    },
    {
      question: "Os resultados são permanentes?",
      answer: "Sim! Os resultados obtidos com Limcaps são permanentes, pois promovem o crescimento real dos tecidos."
    }
  ]
};

export function useConfig() {
  const [config, setConfig] = useState(defaultConfig);
  const [content, setContent] = useState(defaultContent);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadConfig = async () => {
      try {
        setConfig(defaultConfig);
        setContent(defaultContent);
      } catch (error) {
        console.error('Erro ao carregar configurações:', error);
      } finally {
        setLoading(false);
      }
    };

    loadConfig();
  }, []);

  return { config, content, loading };
}