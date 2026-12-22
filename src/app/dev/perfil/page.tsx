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
        headline: "Engenheiro de Software Sênior · São Paulo", status: "open", statusText: null, syncedAt: null,
        experiences: [{ company: "Nubank", title: "Engenheiro Sênior", start: "2022", end: null }, { company: "Itaú", title: "Engenheiro", start: "2019", end: "2022" }],
        received: [{ id: "1", from: "Carolina Mendes", relation: "Trabalhamos 3 anos juntos", body: "Liderou o redesenho do checkout e a conversão subiu 12%.", status: "accepted", score: 92 }],
        strength: 92,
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
