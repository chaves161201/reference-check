import {
  boolean,
  integer,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  index,
  jsonb,
} from "drizzle-orm/pg-core";

const id = () => uuid("id").primaryKey().defaultRandom();
const createdAt = () =>
  timestamp("created_at", { withTimezone: true }).notNull().defaultNow();

export const candidateStatus = pgEnum("candidate_status", [
  "closed",
  "open",
  "looking",
]);
export const companyStatus = pgEnum("company_status", [
  "pending",
  "approved",
  "rejected",
]);
export const referralStatus = pgEnum("referral_status", [
  "pending_acceptance",
  "accepted",
  "declined",
  "expired",
  "blocked",
]);
export const requestStatus = pgEnum("request_status", [
  "sent",
  "answered",
  "declined",
]);
export const blockOrigin = pgEnum("block_origin", ["auto", "manual"]);

/** Usuário. Entra pelo LinkedIn (candidato) ou por e-mail profissional (empresa). */
export const users = pgTable(
  "users",
  {
    id: id(),
    email: text("email"),
    name: text("name").notNull(),
    photoUrl: text("photo_url"),
    linkedinUrl: text("linkedin_url"),
    linkedinUrn: text("linkedin_urn"),
    consentAt: timestamp("consent_at", { withTimezone: true }),
    consentVersion: text("consent_version"),
    createdAt: createdAt(),
  },
  (t) => [
    uniqueIndex("users_email_uq").on(t.email),
    uniqueIndex("users_linkedin_url_uq").on(t.linkedinUrl),
  ],
);

/** Perfil de candidato, um por usuário. visibility guarda "empresas veem" por campo. */
export const candidateProfiles = pgTable("candidate_profiles", {
  userId: uuid("user_id")
    .primaryKey()
    .references(() => users.id, { onDelete: "cascade" }),
  headline: text("headline"),
  headlineEdited: boolean("headline_edited").notNull().default(false),
  links: jsonb("links").$type<{ kind: string; url: string }[]>().notNull().default([]),
  status: candidateStatus("status").notNull().default("closed"),
  statusText: text("status_text"),
  interestRoles: text("interest_roles").array().notNull().default([]),
  workModels: text("work_models").array().notNull().default([]),
  countries: text("countries").array().notNull().default([]),
  salaryExpectation: integer("salary_expectation"),
  visibility: jsonb("visibility").notNull().default({}),
  syncedAt: timestamp("synced_at", { withTimezone: true }),
});

/** Experiência importada. endDate nulo = trabalho atual (base da RN-001). */
export const experiences = pgTable(
  "experiences",
  {
    id: id(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    companyUrn: text("company_urn"),
    companyName: text("company_name").notNull(),
    title: text("title").notNull(),
    startDate: text("start_date"),
    endDate: text("end_date"),
    location: text("location"),
    description: text("description"),
    edited: boolean("edited").notNull().default(false),
  },
  (t) => [index("experiences_user_idx").on(t.userId)],
);

export const companies = pgTable(
  "companies",
  {
    id: id(),
    name: text("name").notNull(),
    slug: text("slug").notNull(),
    linkedinUrl: text("linkedin_url"),
    linkedinUrn: text("linkedin_urn"),
    website: text("website"),
    emailDomain: text("email_domain"),
    cnpj: text("cnpj"),
    legalName: text("legal_name"),
    receitaStatus: text("receita_status"),
    status: companyStatus("status").notNull().default("pending"),
    about: text("about"),
    logoUrl: text("logo_url"),
    plan: text("plan").notNull().default("free"),
    createdAt: createdAt(),
  },
  (t) => [uniqueIndex("companies_slug_uq").on(t.slug)],
);

export const companyMembers = pgTable(
  "company_members",
  {
    id: id(),
    companyId: uuid("company_id")
      .notNull()
      .references(() => companies.id, { onDelete: "cascade" }),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    role: text("role").notNull().default("recruiter"),
    permissions: text("permissions").array().notNull().default([]),
    jobIds: uuid("job_ids").array().notNull().default([]),
  },
  (t) => [uniqueIndex("company_members_uq").on(t.companyId, t.userId)],
);

/** Indicação é sempre do perfil da pessoa, nunca de uma vaga. */
export const referrals = pgTable(
  "referrals",
  {
    id: id(),
    referrerId: uuid("referrer_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    refereeId: uuid("referee_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    relation: text("relation").notNull(),
    togetherMonths: integer("together_months"),
    body: text("body").notNull(),
    status: referralStatus("status").notNull().default("pending_acceptance"),
    credibilityScore: integer("credibility_score"),
    textScore: integer("text_score"),
    score: integer("score"),
    rubricVersion: text("rubric_version"),
    expiresAt: timestamp("expires_at", { withTimezone: true }),
    resends: integer("resends").notNull().default(0),
    createdAt: createdAt(),
  },
  (t) => [
    uniqueIndex("referrals_pair_uq").on(t.referrerId, t.refereeId),
    index("referrals_referee_idx").on(t.refereeId),
  ],
);

export const referralRequests = pgTable("referral_requests", {
  id: id(),
  requesterId: uuid("requester_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  targetId: uuid("target_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  message: text("message"),
  status: requestStatus("status").notNull().default("sent"),
  createdAt: createdAt(),
});

export const blockedCompanies = pgTable(
  "blocked_companies",
  {
    id: id(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    companyId: uuid("company_id")
      .notNull()
      .references(() => companies.id, { onDelete: "cascade" }),
    origin: blockOrigin("origin").notNull().default("manual"),
  },
  (t) => [uniqueIndex("blocked_companies_uq").on(t.userId, t.companyId)],
);

export const notifications = pgTable(
  "notifications",
  {
    id: id(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    type: text("type").notNull(),
    title: text("title").notNull(),
    subtitle: text("subtitle"),
    href: text("href"),
    read: boolean("read").notNull().default(false),
    createdAt: createdAt(),
  },
  (t) => [index("notifications_user_idx").on(t.userId)],
);

export const jobStatus = pgEnum("job_status", ["draft", "open", "closed"]);
export const applicationStage = pgEnum("application_stage", [
  "new",
  "review",
  "interview",
  "offer",
  "hired",
  "rejected",
]);

export const jobs = pgTable(
  "jobs",
  {
    id: id(),
    companyId: uuid("company_id")
      .notNull()
      .references(() => companies.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    role: text("role"),
    workModel: text("work_model").notNull().default("hybrid"),
    seniority: text("seniority"),
    city: text("city"),
    country: text("country").notNull().default("BR"),
    salaryMin: integer("salary_min"),
    salaryMax: integer("salary_max"),
    description: text("description").notNull().default(""),
    exclusive: boolean("exclusive").notNull().default(false),
    status: jobStatus("status").notNull().default("draft"),
    createdAt: createdAt(),
  },
  (t) => [index("jobs_company_idx").on(t.companyId)],
);

/** Pedidos extras da empresa na candidatura (GitHub, portfólio, pergunta...). */
export const jobExtras = pgTable("job_extras", {
  id: id(),
  jobId: uuid("job_id")
    .notNull()
    .references(() => jobs.id, { onDelete: "cascade" }),
  kind: text("kind").notNull(),
  label: text("label").notNull(),
  required: boolean("required").notNull().default(false),
});

export const applications = pgTable(
  "applications",
  {
    id: id(),
    jobId: uuid("job_id")
      .notNull()
      .references(() => jobs.id, { onDelete: "cascade" }),
    candidateId: uuid("candidate_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    coverText: text("cover_text"),
    extraAnswers: jsonb("extra_answers").notNull().default({}),
    stage: applicationStage("stage").notNull().default("new"),
    createdAt: createdAt(),
  },
  (t) => [uniqueIndex("applications_uq").on(t.jobId, t.candidateId)],
);

/** De 1 a 3 indicações do perfil levadas em destaque na candidatura. */
export const applicationReferrals = pgTable(
  "application_referrals",
  {
    applicationId: uuid("application_id")
      .notNull()
      .references(() => applications.id, { onDelete: "cascade" }),
    referralId: uuid("referral_id")
      .notNull()
      .references(() => referrals.id, { onDelete: "cascade" }),
  },
  (t) => [uniqueIndex("application_referrals_uq").on(t.applicationId, t.referralId)],
);

/** Empresa oferece até 5 horários, o candidato escolhe. Nunca trava horário por ele. */
export const interviewOffers = pgTable("interview_offers", {
  id: id(),
  applicationId: uuid("application_id")
    .notNull()
    .references(() => applications.id, { onDelete: "cascade" }),
  slots: timestamp("slots", { withTimezone: true }).array().notNull(),
  chosen: timestamp("chosen", { withTimezone: true }),
  message: text("message"),
  createdAt: createdAt(),
});

export const proposals = pgTable("proposals", {
  id: id(),
  applicationId: uuid("application_id")
    .notNull()
    .references(() => applications.id, { onDelete: "cascade" }),
  message: text("message").notNull(),
  status: text("status").notNull().default("sent"),
  createdAt: createdAt(),
});

export const talentLists = pgTable("talent_lists", {
  id: id(),
  companyId: uuid("company_id")
    .notNull()
    .references(() => companies.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
});

export const talentItems = pgTable(
  "talent_items",
  {
    listId: uuid("list_id")
      .notNull()
      .references(() => talentLists.id, { onDelete: "cascade" }),
    candidateId: uuid("candidate_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
  },
  (t) => [uniqueIndex("talent_items_uq").on(t.listId, t.candidateId)],
);

export const savedJobs = pgTable(
  "saved_jobs",
  {
    userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    jobId: uuid("job_id").notNull().references(() => jobs.id, { onDelete: "cascade" }),
  },
  (t) => [uniqueIndex("saved_jobs_uq").on(t.userId, t.jobId)],
);

/** Seguir empresa (kind=company, ref=id da empresa) ou cargo (kind=role, ref=nome do cargo). */
export const follows = pgTable(
  "follows",
  {
    userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    kind: text("kind").notNull(),
    ref: text("ref").notNull(),
  },
  (t) => [uniqueIndex("follows_uq").on(t.userId, t.kind, t.ref)],
);

/** Código de 6 dígitos do login da empresa por e-mail. Só o hash fica guardado. */
export const loginCodes = pgTable(
  "login_codes",
  {
    id: id(),
    email: text("email").notNull(),
    codeHash: text("code_hash").notNull(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    attempts: integer("attempts").notNull().default(0),
    usedAt: timestamp("used_at", { withTimezone: true }),
    createdAt: createdAt(),
  },
  (t) => [index("login_codes_email_idx").on(t.email, t.createdAt)],
);

/** Vagas em que quem indica pensou na pessoa, escolhidas logo depois de enviar a indicação. */
export const referralJobs = pgTable(
  "referral_jobs",
  {
    referralId: uuid("referral_id")
      .notNull()
      .references(() => referrals.id, { onDelete: "cascade" }),
    jobId: uuid("job_id")
      .notNull()
      .references(() => jobs.id, { onDelete: "cascade" }),
    createdAt: createdAt(),
  },
  (t) => [uniqueIndex("referral_jobs_uq").on(t.referralId, t.jobId)],
);

/** A empresa pede pra falar com quem indicou o candidato. O indicador aceita ou recusa. */
export const contactRequests = pgTable(
  "contact_requests",
  {
    id: id(),
    applicationId: uuid("application_id")
      .notNull()
      .references(() => applications.id, { onDelete: "cascade" }),
    companyId: uuid("company_id")
      .notNull()
      .references(() => companies.id, { onDelete: "cascade" }),
    referrerId: uuid("referrer_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    status: text("status").notNull().default("sent"),
    createdAt: createdAt(),
  },
  (t) => [uniqueIndex("contact_requests_uq").on(t.applicationId, t.referrerId)],
);
