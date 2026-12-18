import heroBannerImage from "@/assets/images/hero-slide01.jpg";
import travertinoBathroomImage from "@/assets/images/projects/travertino-banheiro.jpg";

import { whatsappHref } from "@/shared/config/site";

export const aboutPageHero = {
  eyebrow: "Institucional",
  title: "De Camaçari para a Bahia, a DiPedra leva tradição em pedras naturais para projetos com precisão.",
  description:
    "A página Sobre apresenta a trajetória da marca, a atuação com arquitetos, construtoras e clientes finais, e o cuidado com curadoria, beneficiamento e acabamento que sustentam a identidade da DiPedra.",
  image: heroBannerImage,
  imageAlt:
    "Banner interno da página Sobre com composição escura, iluminação dourada e textura mineral de pedra natural."
};

export const aboutStoryContent = {
  eyebrow: "Sobre nós",
  title: "Dipedra",
  description:
    "Empresa com sede na Bahia dedicada ao ramo de rochas ornamentais há mais de 30 anos. Atua desde a extração de rochas exóticas até a entrega de projetos de alto padrão.",
  paragraphs: [
    "Especialista em mármores, granitos e quartzitos, a Dipedra é o elo entre a natureza e a alta arquitetura. Do fornecimento em larga escala para construtoras ao detalhamento de projetos exclusivos, entregamos soluções sob medida para quem exige o máximo em qualidade e solidez no segmento de pedras naturais.",
    "Nossa missão é transformar rochas naturais em projetos de excelência com pontualidade, qualidade, sofisticação e funcionalidade, buscando sempre dar uma atenção personalizada aos clientes e fornecedores do mercado nacional e internacional.",
    "Da mineração à produção de peças ornamentais, Dipedra é sinônimo de competência, confiança, tradição, bom gosto e qualidade."
  ],
  highlights: [] as string[],
  image: travertinoBathroomImage,
  imageAlt:
    "Composição em pedra clara aplicada em banheiro premium, com leitura limpa, corte preciso e acabamento refinado."
};

export const aboutValuesContent = {
  eyebrow: "Valores institucionais",
  title: "Qualidade, curadoria e beneficiamento orientam cada entrega da DiPedra.",
  description:
    "A base institucional da marca combina seleção cuidadosa dos materiais, comunicação objetiva com o cliente e atenção ao processo de beneficiamento para entregar superfícies mais coerentes com a obra e com o projeto.",
  values: [
    {
      index: "01",
      title: "Curadoria de material",
      description:
        "Cada indicação considera veios, cor, resistência, acabamento e contexto de aplicação para evitar escolhas genéricas."
    },
    {
      index: "02",
      title: "Beneficiamento cuidadoso",
      description:
        "O cuidado no corte, na lapidação e no acabamento ajuda a manter a leitura premium que a marca deseja transmitir."
    },
    {
      index: "03",
      title: "Atendimento consultivo",
      description:
        "O time acompanha a conversa com arquitetos, construtoras e clientes finais para transformar referência em decisão segura."
    },
    {
      index: "04",
      title: "Qualidade consistente",
      description:
        "Do orçamento à entrega, buscamos manter padrão, previsibilidade e respeito ao cronograma da obra."
    }
  ]
};

export const aboutCtaContent = {
  eyebrow: "Contato e orçamento",
  title: "Quer falar sobre um projeto em Camaçari, Salvador ou em outra cidade da Bahia? Vamos conversar.",
  description:
    "Se você é arquiteto, construtora ou cliente final e precisa de apoio para escolher material, acabamento ou beneficiamento, a DiPedra pode ajudar com orientação comercial e técnica.",
  primaryAction: {
    label: "Solicitar orçamento",
    href: whatsappHref
  },
  secondaryAction: {
    label: "Ver projetos",
    to: "/projetos"
  }
};

export const aboutVisualNote = {
  eyebrow: "Leitura visual",
  title: "Texturas, tons e luz reforçam a linguagem de uma marca acostumada a trabalhar pedra natural.",
  description:
    "O visual da página reforça o universo da DiPedra com contraste, profundidade e superfícies que comunicam valor sem excesso."
};
