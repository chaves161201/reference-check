import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PerfilView } from "@/components/perfil/perfil-view";

/** Só em desenvolvimento: vitrine do perfil com dados de exemplo. */
async function Inner({ searchParams }: { searchParams: Promise<{ aba?: string }> }) {
  if (process.env.NODE_ENV === "production") notFound();
  const { aba } = await searchParams;
  return (
    <PerfilView
      tab={aba ?? "resumo"}
      bell={false}
      data={{
        name: "Arthur Chaves", photoUrl: null, linkedinUrl: null,
        links: [{ kind: "github", url: "https://github.com/exemplo" }], headline: "Engenheiro de Software Sênior · São Paulo", syncedAt: null,
        experiences: [{ id: "1", edited: false, company: "Nubank", title: "Engenheiro Sênior", urn: null, location: "São Paulo", description: "Liderei o time de pagamentos.", start: "2022-03", end: null }, { id: "2", edited: false, company: "Itaú", title: "Engenheiro", urn: null, location: null, description: null, start: "2019-01", end: "2022-02" }],
        received: [{ id: "1", from: "Carolina Mendes", relation: "Trabalhamos 3 anos juntos", body: "Liderou o redesenho do checkout e a conversão subiu 12%.", status: "accepted", score: 92 }],
        strength: 92, credibility: null,
        applications: [{ id: "a", job: "Backend Sênior", company: "Nubank", stage: "interview", offer: { id: "o", slots: [new Date("2027-01-10T17:00:00Z"), new Date("2027-01-11T14:00:00Z")], chosen: null } }],
        requests: [{ id: "r", direction: "sent", other: "Lucas Dias", status: "sent", message: null }],
      }}
    />
  );
}

export default function DevPerfil(props: { searchParams: Promise<{ aba?: string }> }) {
  return (
    <Suspense fallback={null}>
      <Inner {...props} />
    </Suspense>
  );
}
