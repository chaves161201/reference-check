import Link from "next/link";
import { Bell } from "@/components/bell";
import { LinksForm } from "./links-form";
import { PhotoMenu } from "./photo-menu";
import { RoleEditor } from "./role-editor";
import { LINK_KINDS, MAX_LINKS, kindLabel } from "@/profile/links";
import { groupExperiences } from "@/profile/group-experiences";
import type { ProfileData } from "@/profile/queries";
import { RELATION_OPTIONS, relationKey } from "@/referrals/relations";
import { RelationFilter } from "@/components/relation-filter";

const TABS = [
  ["resumo", "Experiência"],
  ["recebidas", "Recebidas"],
  ["feitas", "Feitas"],
  ["pedidos", "Pedidos"],
  ["candidaturas", "Candidaturas"],
  ["links", "Links úteis"],
] as const;


const STAGE_LABEL: Record<string, string> = { new: "Recebida", review: "Em análise", interview: "Entrevista", offer: "Proposta", hired: "Contratado", rejected: "Encerrada" };

function Avatar({ url, initials, size }: { url: string | null; initials: string; size: number }) {
  // eslint-disable-next-line @next/next/no-img-element
  if (url) return <img src={url} alt="" referrerPolicy="no-referrer" width={size} height={size} style={{ width: size, height: size }} className="shrink-0 rounded-full object-cover" />;
  return <span style={{ width: size, height: size }} className="grid shrink-0 place-items-center rounded-full bg-[var(--tw-wash)] text-xl">{initials}</span>;
}

const mono = "font-mono text-[12px] uppercase tracking-[.04em] text-[var(--tw-mute)]";

export function PerfilView({
  data,
  tab,
  rel,
  respondAction,
  chooseAction,
  bell = true,
  syncAction,
  manualAction,
  photoAction,
  roleAction,
  linksAction,
}: {
  data: ProfileData;
  tab: string;
  rel?: string;
  respondAction?: (formData: FormData) => Promise<void>;
  chooseAction?: (formData: FormData) => Promise<void>;
  bell?: boolean;
  syncAction?: (formData: FormData) => Promise<void>;
  manualAction?: (formData: FormData) => Promise<void>;
  photoAction?: (formData: FormData) => Promise<void>;
  roleAction?: (formData: FormData) => Promise<void>;
  linksAction?: (formData: FormData) => Promise<void>;
}) {
  const tabKey = tab === "indicacoes" ? "recebidas" : tab;
  const t = TABS.some(([k]) => k === tabKey) ? tabKey : "resumo";
  const relActive = RELATION_OPTIONS.some((o) => o.key === rel) ? (rel as string) : "";
  const receivedShown = relActive ? data.received.filter((r) => relationKey(r.relation) === relActive) : data.received;
  const givenShown = relActive ? data.given.filter((r) => relationKey(r.relation) === relActive) : data.given;
  const countLine = (shown: number, total: number) => (relActive ? `${shown} de ${total}` : `${total}`);
  const initials = data.name.split(" ").map((s) => s[0]).slice(0, 2).join("").toUpperCase();
  return (
    <div className="min-h-screen bg-[var(--tw-wash)] text-[var(--tw-ink)] tracking-tight">
      <header className="flex h-16 items-center gap-4 bg-white px-6 shadow-[0_1px_0_rgba(66,87,138,.15)]">
        <Link href="/vagas" aria-label="Trust Work, voltar ao feed" className="grid h-9 w-9 place-items-center rounded-[9px] bg-[var(--tw-or)] text-xl font-semibold text-white">T</Link>
        <Link href="/vagas" className="text-sm text-[var(--tw-body)]">Feed</Link>
        <div className="flex-1" />
        {bell && <Bell />}
        <Avatar url={data.photoUrl} initials={initials} size={36} />
      </header>
      <main className="mx-auto max-w-3xl px-6 py-8">
        <section className="flex items-center gap-5 rounded-xl bg-white p-6">
          {photoAction ? <PhotoMenu url={data.photoUrl} initials={initials} size={72} action={photoAction} /> : <Avatar url={data.photoUrl} initials={initials} size={72} />}
          <div className="min-w-0 flex-1">
            <h1 className="text-2xl font-medium">{data.name}</h1>
            {(() => {
              const cur = data.experiences.find((e) => e.end === null);
              return (
                <div className="mt-1 text-sm">
                  {cur ? (
                    <>
                      <p>Trabalha hoje na <b className="font-medium">{cur.company}</b></p>
                      {cur.title && cur.title !== "Declarado manualmente" && <p className="text-[var(--tw-body)]">{cur.title}</p>}
                    </>
                  ) : (
                    <p className="text-[var(--tw-mute)]">Empresa atual: não informada</p>
                  )}
                </div>
              );
            })()}
          </div>
          {manualAction && (
            <form action={manualAction} className="flex w-64 flex-col gap-2">
              {!data.linkedinUrl && <input name="url" required placeholder="linkedin.com/in/seu-perfil" className="h-10 rounded-[10px] border border-[var(--tw-rule)] px-3 text-sm" />}
              <input name="company" placeholder="Onde você trabalha hoje" className="h-10 rounded-[10px] border border-[var(--tw-rule)] px-3 text-sm" />
              <label className="flex items-center gap-2 text-xs"><input type="checkbox" name="noCompany" /> Não trabalho em nenhuma empresa hoje</label>
              <button className="h-10 rounded-[10px] border border-[var(--tw-rule)] bg-white px-4 text-sm hover:bg-[var(--tw-wash)]">Salvar onde trabalho</button>
              <small className="text-[var(--tw-mute)]">Usamos isso pra saber quais indicações valem em cada vaga.</small>
            </form>
          )}
          {syncAction && (
            <form action={syncAction} className="flex flex-col items-stretch gap-1 text-center">
              {!data.linkedinUrl && <input name="url" required placeholder="linkedin.com/in/seu-perfil" className="h-10 w-56 rounded-[10px] border border-[var(--tw-rule)] px-3 text-sm" />}
              <button className="h-10 rounded-[10px] border border-[var(--tw-rule)] bg-white px-4 text-sm hover:bg-[var(--tw-wash)]">Sincronizar com o LinkedIn</button>
              <small className="text-[var(--tw-mute)]">{data.syncedAt ? `Última vez: ${data.syncedAt.toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short", timeZone: "America/Sao_Paulo" })}` : "Ainda não sincronizado"}</small>
            </form>
          )}
        </section>
        <nav className="my-4 flex gap-1 overflow-x-auto" aria-label="Seções do perfil">
          {TABS.map(([k, label]) => (
            <Link key={k} href={`/perfil?aba=${k}`} className={`h-10 shrink-0 whitespace-nowrap rounded-[10px] px-4 text-[15px] leading-10 ${t === k ? "bg-white font-medium" : "text-[var(--tw-body)]"}`}>
              {label}
            </Link>
          ))}
        </nav>

        {t === "links" && (
          <section className="rounded-xl bg-white p-6">
            <div className={mono}>Links úteis</div>
            <p className="mt-2 text-[var(--tw-body)]">Portfólio, GitHub e outros links. As empresas veem na sua candidatura.</p>
            {data.links.length > 0 && (
              <ul className="mt-3 flex flex-wrap gap-2">
                {data.links.map((l) => (
                  <li key={l.url}>
                    <a href={l.url} target="_blank" rel="noopener noreferrer nofollow" className="inline-block rounded-full border border-[var(--tw-rule)] px-3 py-1 text-sm hover:bg-[var(--tw-wash)]">
                      {kindLabel(l.kind)}
                    </a>
                  </li>
                ))}
              </ul>
            )}
            {linksAction && <LinksForm initial={data.links} kinds={LINK_KINDS} max={MAX_LINKS} action={linksAction} />}
          </section>
        )}

        {t === "resumo" && (
          <section className="rounded-xl bg-white p-6">
            <div className={mono}>Experiência</div>
            {data.experiences.length === 0 ? (
              <p className="mt-3 text-[var(--tw-body)]">Nenhuma experiência importada ainda.</p>
            ) : (
              <ul className="mt-3 divide-y divide-[var(--tw-rule)]">
                {groupExperiences(data.experiences).map((g, i) => (
                  <li key={i} className="py-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="font-medium">{g.company}</div>
                        {g.duration && <div className="text-sm text-[var(--tw-mute)]">{g.duration}</div>}
                      </div>
                      {roleAction && g.roles.every((r) => r.id) && (
                        <RoleEditor company={g.company} action={roleAction} roles={g.roles.map((r) => ({ id: r.id!, title: r.title, period: r.period, description: r.description ?? null }))} />
                      )}
                    </div>
                    <ol className="mt-3 space-y-4 border-l border-[var(--tw-rule)] pl-4">
                      {g.roles.map((r, j) => (
                        <li key={j}>
                          <div className="font-medium">{r.title && r.title !== "Declarado manualmente" ? r.title : "Cargo não informado"}</div>
                          {(r.period || r.duration) && <div className="text-sm text-[var(--tw-body)]">{[r.period, r.duration].filter(Boolean).join(" · ")}</div>}
                          {r.location && <div className="text-sm text-[var(--tw-mute)]">{r.location}</div>}
                          {r.description && <p className="mt-2 whitespace-pre-line text-sm text-[var(--tw-body)]">{r.description}</p>}
                        </li>
                      ))}
                    </ol>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}

        {t === "recebidas" && (
          <section className="space-y-3">
            <div className="flex flex-wrap items-end justify-between gap-3 rounded-xl bg-white p-5">
              <div>
                <div className="text-4xl font-medium">{countLine(receivedShown.length, data.received.length)}</div>
                <div className="text-sm text-[var(--tw-body)]">{data.received.length === 1 ? "indicação recebida" : "indicações recebidas"}</div>
              </div>
              {data.received.length > 0 && <RelationFilter tab="recebidas" value={relActive} options={RELATION_OPTIONS.map((o) => ({ key: o.key, label: o.asRecipient }))} />}
            </div>
            {data.received.length === 0 && (
              <p className="rounded-xl bg-white p-6 text-[var(--tw-body)]">Você ainda não recebeu indicações. Peça pra quem já trabalhou com você.</p>
            )}
            {data.received.length > 0 && receivedShown.length === 0 && <p className="rounded-xl bg-white p-6 text-[var(--tw-body)]">Nenhuma indicação com essa relação.</p>}
            {receivedShown.map((r) => (
              <article key={r.id} className="rounded-xl bg-white p-6">
                <div className="flex justify-between">
                  <div className="font-medium">{r.from}</div>
                </div>
                <div className={`${mono} mt-1`}>{r.relation}</div>
                <p className="mt-3 font-[family-name:var(--font-serif,Georgia)] text-lg leading-snug">&ldquo;{r.body}&rdquo;</p>
                {(r.status === "pending_acceptance" || r.status === "expired") && respondAction && (
                  <form action={respondAction} className="mt-4 flex gap-3">
                    <input type="hidden" name="id" value={r.id} />
                    <button name="accept" value="1" className="h-11 rounded-[10px] bg-[var(--tw-or)] px-5 text-white hover:bg-[var(--tw-or2)]">Aceitar</button>
                    <button name="accept" value="0" className="h-11 rounded-[10px] border border-[var(--tw-rule)] bg-white px-5">Recusar</button>
                  </form>
                )}
                {r.status === "declined" && <p className="mt-3 text-sm text-[var(--tw-mute)]">Recusada</p>}
                
              </article>
            ))}
          </section>
        )}

        {t === "feitas" && (
          <section className="space-y-3">
            <div className="flex flex-wrap items-end justify-between gap-3 rounded-xl bg-white p-5">
              <div>
                <div className="text-4xl font-medium">{countLine(givenShown.length, data.given.length)}</div>
                <div className="text-sm text-[var(--tw-body)]">{data.given.length === 1 ? "indicação feita" : "indicações feitas"}</div>
              </div>
              {data.given.length > 0 && <RelationFilter tab="feitas" value={relActive} options={RELATION_OPTIONS.map((o) => ({ key: o.key, label: o.asIndicator }))} />}
            </div>
            {data.given.length === 0 && (
              <p className="rounded-xl bg-white p-6 text-[var(--tw-body)]">Você ainda não indicou ninguém. <Link className="underline" href="/indicar">Indicar alguém</Link></p>
            )}
            {data.given.length > 0 && givenShown.length === 0 && <p className="rounded-xl bg-white p-6 text-[var(--tw-body)]">Nenhuma indicação com essa relação.</p>}
            {givenShown.map((r) => (
              <article key={r.id} className="rounded-xl bg-white p-6">
                <div className="flex justify-between gap-3">
                  <div className="font-medium">Para {r.to}</div>
                  <span className="flex items-center gap-2">
                    <span className="text-sm text-[var(--tw-mute)]">{r.status === "accepted" ? "Aceita" : r.status === "declined" ? "Recusada" : r.status === "expired" ? "Expirada" : "Aguardando resposta"}</span>
                  </span>
                </div>
                <div className={`${mono} mt-1`}>{r.relation}</div>
                <p className="mt-3 font-[family-name:var(--font-serif,Georgia)] text-lg leading-snug">&ldquo;{r.body}&rdquo;</p>
              </article>
            ))}
          </section>
        )}

        {t === "pedidos" && (
          <section className="space-y-3">
            <Link href="/pedir" className="inline-block h-11 rounded-[10px] bg-[var(--tw-or)] px-5 leading-[44px] text-white">Pedir indicação</Link>
            {data.requests.length === 0 && <p className="rounded-xl bg-white p-6 text-[var(--tw-body)]">Nenhum pedido ainda.</p>}
            {data.requests.map((r) => (
              <article key={r.id} className="rounded-xl bg-white p-5">
                <div className="font-medium">{r.direction === "sent" ? `Você pediu pra ${r.other}` : `${r.other} pediu uma indicação sua`}</div>
                {r.message && <p className="mt-1 text-sm text-[var(--tw-body)]">{r.message}</p>}
                <div className={`${mono} mt-2`}>{r.status === "sent" ? "Aguardando resposta" : r.status}</div>
                {r.direction === "received" && r.status === "sent" && <Link href="/indicar" className="mt-3 inline-block text-[var(--tw-or)]">Indicar agora</Link>}
              </article>
            ))}
          </section>
        )}

        {t === "candidaturas" && (
          <section className="space-y-3">
            {data.applications.length === 0 && <p className="rounded-xl bg-white p-6 text-[var(--tw-body)]">Você ainda não se candidatou. <Link className="underline" href="/vagas">Ver vagas</Link></p>}
            {data.applications.map((a) => (
              <article key={a.id} className="rounded-xl bg-white p-5">
                <div className="flex justify-between gap-3">
                  <div>
                    <div className="font-medium">{a.job}</div>
                    <div className="text-sm text-[var(--tw-body)]">{a.company}</div>
                  </div>
                  <span className={mono}>{STAGE_LABEL[a.stage] ?? a.stage}</span>
                </div>
                {a.offer && !a.offer.chosen && chooseAction && (
                  <form action={chooseAction} className="mt-4">
                    <input type="hidden" name="offer" value={a.offer.id} />
                    <div className="mb-2 text-sm">Escolha um horário:</div>
                    <div className="flex flex-wrap gap-2">
                      {a.offer.slots.map((sl) => (
                        <button key={sl.toISOString()} name="slot" value={sl.toISOString()} className="h-10 rounded-[10px] border border-[var(--tw-rule)] px-4 text-sm hover:bg-[var(--tw-wash)]">
                          {sl.toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short", timeZone: "America/Sao_Paulo" })}
                        </button>
                      ))}
                    </div>
                  </form>
                )}
                {a.offer?.chosen && (
                  <p className="mt-3 text-sm text-[#067647]">Entrevista marcada para {a.offer.chosen.toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short", timeZone: "America/Sao_Paulo" })}.</p>
                )}
              </article>
            ))}
          </section>
        )}

      </main>
    </div>
  );
}
