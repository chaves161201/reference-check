/**
 * Base de cargos. Todo mundo escolhe daqui (seguir cargo, filtrar, publicar vaga),
 * então não existe "Backend Sr", "back-end sênior" e "Dev backend senior" como cargos diferentes.
 */
const WITH_LEVEL = [
  "Desenvolvedor Backend",
  "Desenvolvedor Frontend",
  "Desenvolvedor Full Stack",
  "Desenvolvedor Mobile",
  "Desenvolvedor Android",
  "Desenvolvedor iOS",
  "Engenheiro de Software",
  "Engenheiro de Dados",
  "Engenheiro de Machine Learning",
  "Engenheiro DevOps",
  "Engenheiro de Confiabilidade (SRE)",
  "Engenheiro de Segurança",
  "Engenheiro de QA",
  "Analista de QA",
  "Analista de Dados",
  "Analista de BI",
  "Cientista de Dados",
  "Analista de Segurança da Informação",
  "Analista de Suporte",
  "Analista de Sistemas",
  "Analista de Negócios",
  "Product Manager",
  "Product Owner",
  "Product Designer",
  "Designer UX/UI",
  "UX Researcher",
  "Scrum Master",
  "Gerente de Projetos",
  "Customer Success",
  "Customer Support",
  "SDR",
  "BDR",
  "Closer",
  "Executivo de Contas",
  "Account Manager",
  "Gerente de Contas",
  "Analista de Marketing",
  "Analista de Growth",
  "Analista de Produto",
  "Analista Financeiro",
  "Analista de RH",
  "Recrutador Tech",
  "Analista de Operações",
  "Analista de Revenue Operations",
] as const;

const NO_LEVEL = [
  "Estagiário de Tecnologia",
  "Tech Lead",
  "Engineering Manager",
  "Coordenador de Engenharia",
  "Coordenador de Pré-Vendas",
  "Coordenador de Vendas",
  "Coordenador de Customer Success",
  "Gerente de Engenharia",
  "Gerente de Produto",
  "Gerente de Vendas",
  "Gerente de Marketing",
  "Head de Engenharia",
  "Head de Produto",
  "Head de Vendas",
  "Head de Dados",
  "Head de Design",
  "Arquiteto de Software",
  "Arquiteto de Soluções",
  "Especialista de Novos Negócios",
  "Diretor de Tecnologia (CTO)",
  "Diretor Comercial",
  "Diretor de Produto",
  "Diretor Financeiro (CFO)",
  "Diretor de Operações (COO)",
  "CEO",
] as const;

const LEVELS = ["Júnior", "Pleno", "Sênior"] as const;

export const ROLE_CATALOG: readonly string[] = [
  ...WITH_LEVEL.flatMap((b) => [b, ...LEVELS.map((l) => `${b} ${l}`)]),
  ...NO_LEVEL,
];

export function normRole(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9/ ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const BY_NORM = new Map(ROLE_CATALOG.map((r) => [normRole(r), r]));

/** Devolve o nome oficial do cargo ou null se não estiver na base. */
export function canonicalRole(input: string): string | null {
  return BY_NORM.get(normRole(input)) ?? null;
}

/** Quem segue "Desenvolvedor Backend" vê também "Desenvolvedor Backend Sênior". */
export function roleMatches(jobRole: string | null | undefined, followed: string): boolean {
  if (!jobRole) return false;
  const a = normRole(jobRole);
  const f = normRole(followed);
  return a === f || a.startsWith(`${f} `);
}
