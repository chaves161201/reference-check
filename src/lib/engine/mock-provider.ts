import type { DataProvider } from "./interfaces";
import type { CandidateProfile, InteractionEvidence } from "./types";
import { parseDateInfo } from "./date-utils";

function exp(
  company: string,
  position: string,
  startDate?: string,
  endDate?: string,
  description?: string
) {
  return {
    company,
    position,
    startDate: parseDateInfo(startDate),
    endDate: parseDateInfo(endDate),
    isCurrent: !endDate,
    description,
  };
}

const PROFILES: Record<string, CandidateProfile> = {
  "ana-silva": {
    id: "mock-ana",
    name: "Ana Silva",
    headline: "Software Engineer at TechStartup",
    url: "https://linkedin.com/in/ana-silva",
    urn: "urn:li:fsd_profile:ACoAAMockAna",
    alias: "ana-silva",
    experiences: [
      exp(
        "TechStartup",
        "Software Engineer",
        "March 2022",
        undefined,
        "Desenvolvo features no time de produto. Reporto ao Ricardo Ferreira, Engineering Manager."
      ),
      exp(
        "OldCorp",
        "Junior Developer",
        "January 2020",
        "February 2022",
        "Desenvolvimento web no squad de pagamentos."
      ),
    ],
    description:
      "Engenheira de software com foco em React e Node. Atualmente no time do Ricardo Ferreira na TechStartup.",
  },
  "carlos-mendes": {
    id: "mock-carlos",
    name: "Carlos Mendes",
    headline: "Marketing Analyst at MegaCorp",
    url: "https://linkedin.com/in/carlos-mendes",
    urn: "urn:li:fsd_profile:ACoAAMockCarlos",
    alias: "carlos-mendes",
    experiences: [
      exp(
        "MegaCorp",
        "Marketing Analyst",
        "June 2019",
        "December 2022",
        "Campanhas de marketing digital. Equipe liderada pela Juliana Costa."
      ),
      exp(
        "SmallAgency",
        "Marketing Intern",
        "2018",
        "2019"
      ),
    ],
    description: "Profissional de marketing digital com 5 anos de experiência.",
  },
  "maria-santos": {
    id: "mock-maria",
    name: "Maria Santos",
    headline: "Product Manager",
    url: "https://linkedin.com/in/maria-santos",
    urn: "urn:li:fsd_profile:ACoAAMockMaria",
    alias: "maria-santos",
    experiences: [
      exp("BigTech", "Product Manager", "2023", undefined),
      exp("MidCompany", "Product Analyst", "2021", "2023"),
      exp("StartupXYZ", "Business Analyst", "January 2019", "June 2021"),
    ],
  },
};

const COMPANY_DATA: Record<string, { employeeCount: number; industry: string }> = {
  techstartup: { employeeCount: 45, industry: "Technology" },
  megacorp: { employeeCount: 52000, industry: "Consumer Goods" },
  oldcorp: { employeeCount: 300, industry: "Software" },
  smallagency: { employeeCount: 15, industry: "Marketing" },
  bigtech: { employeeCount: 180000, industry: "Technology" },
  midcompany: { employeeCount: 1200, industry: "Finance" },
  startupxyz: { employeeCount: 80, industry: "Technology" },
};

const SEARCH_RESULTS: Record<string, CandidateProfile[]> = {
  techstartup: [
    {
      id: "mock-ricardo",
      name: "Ricardo Ferreira",
      headline: "Engineering Manager at TechStartup",
      url: "https://linkedin.com/in/ricardo-ferreira",
      alias: "ricardo-ferreira",
      experiences: [
        exp("TechStartup", "Engineering Manager", "January 2021", undefined),
        exp("PrevCo", "Senior Engineer", "2018", "2020"),
      ],
    },
    {
      id: "mock-lucia",
      name: "Lucia Oliveira",
      headline: "CTO at TechStartup",
      url: "https://linkedin.com/in/lucia-oliveira",
      alias: "lucia-oliveira",
      experiences: [
        exp("TechStartup", "CTO", "June 2020", undefined),
      ],
    },
    {
      id: "mock-pedro",
      name: "Pedro Lima",
      headline: "Software Engineer at TechStartup",
      url: "https://linkedin.com/in/pedro-lima",
      alias: "pedro-lima",
      experiences: [
        exp("TechStartup", "Software Engineer", "August 2022", undefined),
      ],
    },
  ],
  megacorp: [
    {
      id: "mock-juliana",
      name: "Juliana Costa",
      headline: "Marketing Director at MegaCorp",
      url: "https://linkedin.com/in/juliana-costa",
      alias: "juliana-costa",
      experiences: [
        exp("MegaCorp", "Marketing Director", "January 2018", undefined),
      ],
    },
    {
      id: "mock-fernando",
      name: "Fernando Alves",
      headline: "VP Marketing at MegaCorp",
      url: "https://linkedin.com/in/fernando-alves",
      alias: "fernando-alves",
      experiences: [
        exp("MegaCorp", "VP Marketing", "March 2017", undefined),
      ],
    },
    {
      id: "mock-raquel",
      name: "Raquel Mendes",
      headline: "Marketing Analyst at MegaCorp",
      url: "https://linkedin.com/in/raquel-mendes",
      alias: "raquel-mendes",
      experiences: [
        exp("MegaCorp", "Marketing Analyst", "September 2020", "August 2023"),
      ],
    },
  ],
  oldcorp: [
    {
      id: "mock-marcos",
      name: "Marcos Souza",
      headline: "Tech Lead at OldCorp",
      url: "https://linkedin.com/in/marcos-souza",
      alias: "marcos-souza",
      experiences: [
        exp("OldCorp", "Tech Lead", "March 2019", "January 2022"),
      ],
    },
  ],
  bigtech: [
    {
      id: "mock-bigtech-pm",
      name: "Renata Dias",
      headline: "Director of Product at BigTech",
      url: "https://linkedin.com/in/renata-dias",
      alias: "renata-dias",
      experiences: [
        exp("BigTech", "Director of Product", "2020", undefined),
      ],
    },
  ],
  midcompany: [
    {
      id: "mock-mid-mgr",
      name: "Gustavo Reis",
      headline: "Head of Product at MidCompany",
      url: "https://linkedin.com/in/gustavo-reis",
      alias: "gustavo-reis",
      experiences: [
        exp("MidCompany", "Head of Product", "March 2020", "December 2023"),
      ],
    },
  ],
  startupxyz: [
    {
      id: "mock-xyz-ceo",
      name: "Camila Rocha",
      headline: "CEO at StartupXYZ",
      url: "https://linkedin.com/in/camila-rocha",
      alias: "camila-rocha",
      experiences: [
        exp("StartupXYZ", "CEO", "January 2018", undefined),
      ],
    },
  ],
};

const ENDORSERS: Record<string, InteractionEvidence[]> = {
  "urn:li:fsd_profile:ACoAAMockAna": [
    {
      type: "endorsement",
      sourceId: "mock-ricardo",
      targetId: "mock-ana",
      targetName: "Ricardo Ferreira",
      targetHeadline: "Engineering Manager at TechStartup",
      context: "Ricardo Ferreira endossou habilidades de Ana Silva",
    },
    {
      type: "endorsement",
      sourceId: "mock-pedro",
      targetId: "mock-ana",
      targetName: "Pedro Lima",
      targetHeadline: "Software Engineer at TechStartup",
      context: "Pedro Lima endossou habilidades de Ana Silva",
    },
  ],
  "urn:li:fsd_profile:ACoAAMockCarlos": [
    {
      type: "endorsement",
      sourceId: "mock-juliana",
      targetId: "mock-carlos",
      targetName: "Juliana Costa",
      targetHeadline: "Marketing Director at MegaCorp",
      context: "Juliana Costa endossou habilidades de Carlos Mendes",
    },
  ],
  "urn:li:fsd_profile:ACoAAMockMaria": [],
};

const POST_INTERACTIONS: Record<string, InteractionEvidence[]> = {
  "urn:li:fsd_profile:ACoAAMockAna": [
    {
      type: "comment",
      sourceId: "mock-ricardo",
      targetId: "mock-ana",
      targetName: "Ricardo Ferreira",
      context: "Ricardo Ferreira comentou em post de Ana Silva",
      timestamp: Date.now() - 30 * 24 * 60 * 60 * 1000,
    },
  ],
  "urn:li:fsd_profile:ACoAAMockCarlos": [
    {
      type: "mention",
      sourceId: "mock-juliana",
      targetId: "mock-carlos",
      targetName: "Juliana Costa",
      context: "Carlos Mendes mencionado em post de Juliana Costa",
      timestamp: Date.now() - 90 * 24 * 60 * 60 * 1000,
    },
    {
      type: "reaction",
      sourceId: "mock-fernando",
      targetId: "mock-carlos",
      targetName: "Fernando Alves",
      context: "Fernando Alves reagiu a post de Carlos Mendes",
      timestamp: Date.now() - 60 * 24 * 60 * 60 * 1000,
    },
  ],
  "urn:li:fsd_profile:ACoAAMockMaria": [],
};

export class MockDataProvider implements DataProvider {
  async fetchProfile(alias: string): Promise<CandidateProfile> {
    const profile = PROFILES[alias];
    if (!profile) {
      throw new Error(`Mock: Perfil "${alias}" não encontrado.`);
    }
    return { ...profile };
  }

  async fetchCompany(
    name: string
  ): Promise<{ employeeCount?: number; industry?: string } | null> {
    const key = name.toLowerCase().replace(/\s+/g, "");
    return COMPANY_DATA[key] ?? null;
  }

  async searchUsers(params: {
    company?: string;
    title?: string;
    keywords?: string;
    count: number;
  }): Promise<CandidateProfile[]> {
    const key = (params.company ?? "").toLowerCase().replace(/\s+/g, "");
    const results = SEARCH_RESULTS[key] ?? [];

    if (params.keywords) {
      const kw = params.keywords.toLowerCase();
      const filtered = results.filter(
        (r) =>
          r.name.toLowerCase().includes(kw) ||
          r.headline.toLowerCase().includes(kw)
      );
      return filtered.slice(0, params.count);
    }

    return results.slice(0, params.count);
  }

  async fetchEndorsers(
    urn: string,
    count: number
  ): Promise<InteractionEvidence[]> {
    return (ENDORSERS[urn] ?? []).slice(0, count);
  }

  async fetchPostInteractions(
    urn: string,
    count: number
  ): Promise<InteractionEvidence[]> {
    return (POST_INTERACTIONS[urn] ?? []).slice(0, count);
  }
}
