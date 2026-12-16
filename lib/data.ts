export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://mansonware-portfolio.mansonware-club.workers.dev";

export const SITE_NAME = "Mansonware";

export const SITE_TITLE = "Mansonware — Sites, automações e sistemas que impressionam";

export const SITE_DESCRIPTION =
  "Sites, vitrines digitais, automações, integrações e sistemas sob medida com experiência premium, foco em conversão e execução enxuta.";

export const SOCIAL_LINKS = {
  github: "https://github.com/Mansonware",
  linkedin: "https://www.linkedin.com/in/mansonware",
  email: "mailto:contato@mansonware.dev",
  whatsapp:
    process.env.NEXT_PUBLIC_WHATSAPP_URL ||
    "https://wa.me/5512996335539?text=Ol%C3%A1%21%20Vim%20pelo%20site%20da%20Mansonware%20e%20quero%20solicitar%20um%20or%C3%A7amento%20para%20um%20projeto.",
};

export const NAV_LINKS = [
  { label: "Serviços", href: "#sobre" },
  { label: "Cases", href: "#projetos" },
  { label: "Processo", href: "#diferenciais" },
  { label: "Contato", href: "#contato" },
];

export type Project = {
  slug: string;
  name: string;
  category: string;
  description: string;
  stack: string[];
  challenge: string;
  result: string;
  github?: string;
  demo?: string;
  gradient: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "manson-cyber-lab",
    name: "Manson Cyber Lab",
    category: "EdTech • Cibersegurança",
    description:
      "Plataforma de aprendizado prático em cibersegurança, com missões interativas, terminal simulado, desafios e progressão por XP.",
    stack: ["React", "TypeScript", "TanStack", "Supabase", "Cloudflare"],
    challenge:
      "Transformar conceitos de segurança em experiências práticas e acessíveis em ambientes simulados.",
    result:
      "Plataforma publicada com trilhas de aprendizado, área do aluno e acompanhamento de progresso.",
    demo: "https://manson-cyber-lab.mansonware-club.workers.dev",
    gradient: "from-emerald-500/30 via-emerald-500/5 to-transparent",
  },
  {
    slug: "capivari-atelier",
    name: "Capivari Atelier",
    category: "E-commerce • Conversão",
    description:
      "Experiência de loja online premium com foco em produto, navegação mobile, confiança e redução de atrito até a compra.",
    stack: ["Astro", "TypeScript", "SEO", "Vercel"],
    challenge:
      "Transformar uma presença de marca em uma experiência digital clara e preparada para venda.",
    result:
      "Projeto publicado em domínio próprio e preparado para operação comercial.",
    demo: "https://capivariatelier.com",
    gradient: "from-rose-500/30 via-rose-500/5 to-transparent",
  },
  {
    slug: "magali-lanches",
    name: "Magali Lanches",
    category: "Food service • Automação",
    description:
      "Sistema de cardápio digital e pedidos para uma lanchonete, com checkout, integração com WhatsApp, pagamentos Pix e impressão térmica.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Mercado Pago", "ESC/POS"],
    challenge:
      "Centralizar pedidos e reduzir o trabalho manual entre o atendimento e a preparação na cozinha.",
    result:
      "Projeto comercial publicado em domínio próprio, com fluxo de pedidos e integração com impressão térmica.",
    demo: "https://magalilanches.com",
    gradient: "from-cyan-500/30 via-cyan-500/5 to-transparent",
  },
];
