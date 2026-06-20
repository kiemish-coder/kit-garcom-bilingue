import { PainCard, Benefit, Discovery, Testimonial, CourseModule, BonusItem, FAQItem } from "./types";

export const painCards: PainCard[] = [
  {
    id: "pain-1",
    icon: "😰",
    title: "O medo de não entender",
    description: "Travar na hora H, não entender o pedido e precisar chamar outro colega para ajudar."
  },
  {
    id: "pain-2",
    icon: "😓",
    title: "Falar algo errado",
    description: "Aquela insegurança de abrir a boca e soar amador na frente de um cliente internacional."
  },
  {
    id: "pain-3",
    icon: "💸",
    title: "Perdendo gorjetas",
    description: "Enquanto isso, outros garçons ficam com os clientes VIP, os elogios e as melhores gorjetas."
  }
];

export const benefits: Benefit[] = [
  {
    id: "benefit-1",
    iconName: "Smile",
    title: "Receber Turistas",
    description: "As frases certas de boas-vindas para criar uma primeira impressão memorável."
  },
  {
    id: "benefit-2",
    iconName: "Utensils",
    title: "Explicar Pratos",
    description: "Descreva ingredientes e pratos brasileiros sem travar ou traduzir mentalmente."
  },
  {
    id: "benefit-3",
    iconName: "TrendingUp",
    title: "Sugerir Pedidos",
    description: "Técnicas simples de upsell em inglês que fazem turistas pedirem mais."
  },
  {
    id: "benefit-4",
    iconName: "HelpCircle",
    title: "Responder Dúvidas",
    description: "Responda perguntas sobre o cardápio, alergias e preferências com segurança."
  },
  {
    id: "benefit-5",
    iconName: "CreditCard",
    title: "Fechar a Conta",
    description: "Vocabulário completo para pagamentos internacionais sem constrangimento."
  },
  {
    id: "benefit-6",
    iconName: "Coins",
    title: "Aumentar Gorjetas",
    description: "Scripts de despedida que criam experiências que fazem turistas deixarem gorjetas maiores."
  }
];

export const discoveries: Discovery[] = [
  {
    id: "discovery-1",
    text: "As frases exatas que turistas esperam ouvir no atendimento."
  },
  {
    id: "discovery-2",
    text: "Como explicar pratos brasileiros sem travar ou traduzir mentalmente."
  },
  {
    id: "discovery-3",
    text: "O jeito mais rápido de decorar frases de atendimento naturalmente."
  },
  {
    id: "discovery-4",
    text: "Como soar mais profissional mesmo sem inglês avançado."
  },
  {
    id: "discovery-5",
    text: "Técnicas simples que fazem turistas se sentirem melhor atendidos e deixarem gorjetas maiores."
  },
  {
    id: "discovery-6",
    text: "Como atender clientes VIP, hotéis e eventos com muito mais confiança."
  },
  {
    id: "discovery-7",
    text: "O vocabulário essencial que realmente importa no restaurante."
  },
  {
    id: "discovery-8",
    text: "Garçons que atendem em inglês são mais valorizados em hotéis e restaurantes premium."
  }
];

export const testimonials: Testimonial[] = [
  {
    id: "testimonial-1",
    stars: 5,
    quote: "Usei algumas frases no fim de semana e já consegui atender dois turistas sem chamar ninguém. Me senti muito mais seguro.",
    author: "Rafael Souza",
    handle: "@rafael.sza_",
    avatarInitials: "RS",
    imageUrl: "https://i.imgur.com/OShLmIU.png"
  },
  {
    id: "testimonial-2",
    stars: 5,
    quote: "Consegui atender um casal americano sozinho pela primeira vez e ainda recebi 20 dólares de gorjeta.",
    author: "Camila Ferreira",
    handle: "@camilaf.att",
    avatarInitials: "CF",
    imageUrl: "https://i.imgur.com/SvnYbWh.png"
  },
  {
    id: "testimonial-3",
    stars: 5,
    quote: "Usei o conteúdo durante a temporada e consegui me destacar no restaurante. Meu gerente começou a me colocar nas mesas com turistas.",
    author: "Diego Martins",
    handle: "@diegomg",
    avatarInitials: "DM",
    imageUrl: "https://i.imgur.com/GQ8tw3w.png"
  },
  {
    id: "testimonial-4",
    stars: 5,
    quote: "Trabalho em área turística e sempre travava no atendimento. Agora consigo explicar pratos e bebidas sem medo.",
    author: "Juliana Costa",
    handle: "@ju.costaoficial",
    avatarInitials: "JC",
    imageUrl: "https://i.imgur.com/ChAIf9J.png"
  },
  {
    id: "testimonial-5",
    stars: 5,
    quote: "O conteúdo é muito direto. Nada de enrolação. Aprendi exatamente o que uso no restaurante.",
    author: "Leandro Alves",
    handle: "@leandroalvesgtd",
    avatarInitials: "LA",
    imageUrl: "https://i.imgur.com/xfAQzCD.png"
  },
  {
    id: "testimonial-6",
    stars: 5,
    quote: "Já tinha tentado aplicativo e curso de inglês antes, mas foi a primeira vez que consegui aplicar no trabalho.",
    author: "Patrícia Lima",
    handle: "@patylima.mk",
    avatarInitials: "PL",
    imageUrl: "https://i.imgur.com/fs8qYFY.png"
  },
  {
    id: "testimonial-7",
    stars: 5,
    quote: "Consegui uma oportunidade em um restaurante mais sofisticado porque conseguia atender turistas em inglês.",
    author: "Larissa Mendes",
    handle: "@lari.mendesp",
    avatarInitials: "LM",
    imageUrl: "https://i.imgur.com/Sdkyglc.png"
  },
  {
    id: "testimonial-8",
    stars: 5,
    quote: "Em poucos dias já comecei a entender melhor o que os turistas perguntam no atendimento.",
    author: "Carlos Eduardo",
    handle: "@cadu.sp",
    avatarInitials: "CE",
    imageUrl: "https://i.imgur.com/Ca6rnor.png"
  }
];

export const modules: CourseModule[] = [
  {
    id: "module-1",
    numLabel: "Módulo 01",
    title: "Fundamentos do Atendimento em Inglês",
    description: "50 frases essenciais de recepção e boas-vindas internacionais."
  },
  {
    id: "module-2",
    numLabel: "Módulo 02",
    title: "Cardápio Internacional",
    description: "Tradução de pratos brasileiros e descrição de ingredientes."
  },
  {
    id: "module-3",
    numLabel: "Módulo 03",
    title: "Pedido Completo",
    description: "Apresentação de bebidas e técnicas de vendas em inglês."
  },
  {
    id: "module-4",
    numLabel: "Módulo 04",
    title: "Pagamento",
    description: "Vocabulário relacionado a pagamentos e transações internacionais."
  },
  {
    id: "module-5",
    numLabel: "Módulo 05",
    title: "Finalização",
    description: "Scripts de despedida que aumentam retorno e triplicam gorjetas."
  },
  {
    id: "module-6",
    numLabel: "Módulo 06",
    title: "Situações Especiais",
    description: "50 frases que todo turista espera ouvir. Atendimento VIP e eventos."
  }
];

export const bonuses: BonusItem[] = [
  {
    id: "bonus-1",
    tag: "🎁 Bônus #1",
    title: "BARTENDER BILÍNGUE",
    subtitle: "Coquetelaria Internacional em Inglês",
    oldPrice: "De R$ 37,00",
    imgDescription: "Bartender Bilíngue",
    imageUrl: "https://i.imgur.com/gxEYvVw.png"
  },
  {
    id: "bonus-2",
    tag: "🎁 Bônus #2",
    title: "DICIONÁRIO DO GARÇOM",
    subtitle: "Glossário Gastronômico de Inglês",
    oldPrice: "De R$ 27,00",
    imgDescription: "Dicionário do Garçom",
    imageUrl: "https://i.imgur.com/UMk8sRq.png"
  }
];

export const faqItems: FAQItem[] = [
  {
    id: "faq-1",
    question: "Serve para quem é iniciante?",
    answer: "Sim! O material foi criado especialmente para quem não tem experiência com inglês. Você não precisa ter nenhuma base — o foco está nas frases prontas para usar no atendimento imediatamente."
  },
  {
    id: "faq-2",
    question: "Preciso ficar fluente?",
    answer: "Não. Fluência não é o objetivo. O Garçom Bilíngue ensina exatamente o que você precisa para atender turistas com segurança — nada a mais, nada a menos."
  },
  {
    id: "faq-3",
    question: "Em quanto tempo consigo aplicar?",
    answer: "Muitos alunos já aplicaram as frases no mesmo dia ou no primeiro fim de semana após acessar o material. O conteúdo foi desenvolvido para uso imediato."
  },
  {
    id: "faq-4",
    question: "Funciona para bartender também?",
    answer: "Com certeza. E você ainda leva o bônus Bartender Bilíngue grátis, com vocabulário específico para atendimento de bar, drinks e coquetéis internacionais."
  },
  {
    id: "faq-5",
    question: "Consigo estudar mesmo sem tempo?",
    answer: "Sim. O formato é compacto e direto ao ponto. Você pode estudar no transporte, no intervalo ou em qualquer momento disponível — sem precisar de horas de dedicação."
  },
  {
    id: "faq-6",
    question: "Como vou acessar o conteúdo?",
    answer: "Após a confirmação do pagamento, você recebe um link de acesso direto por e-mail. O conteúdo fica disponível digitalmente para acessar pelo celular ou computador."
  },
  {
    id: "faq-7",
    question: "O acesso é imediato?",
    answer: "Sim! Assim que seu pagamento for confirmado, você já tem acesso completo ao Garçom Bilíngue e a todos os bônus inclusos."
  }
];
