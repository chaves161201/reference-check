import Link from "next/link";
import { Bell } from "@/components/bell";
import { PhotoMenu } from "./photo-menu";
import { LINK_KINDS, MAX_LINKS, kindLabel } from "@/profile/links";
import { groupExperiences } from "@/profile/group-experiences";
import type { ProfileData } from "@/profile/queries";

const TABS = [
  ["resumo", "Resumo"],
  ["indicacoes", "Indicações"],
  ["pedidos", "Pedidos"],
  ["candidaturas", "Candidaturas"],
  ["preferencias", "Preferências"],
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
  respondAction,
  chooseAction,
  bell = true,
  prefs,
  prefsAction,
  blockAction,
  syncAction,
  manualAction,
  photoAction,
  roleAction,
  linksAction,
}: {
  data: ProfileData;
  tab: string;
  respondAction?: (formData: FormData) => Promise<void>;
  chooseAction?: (formData: FormData) => Promise<void>;
  bell?: boolean;
  prefs?: { workModels: string[]; countries: string[]; interestRoles: string[]; salaryExpectation: number | null; blocked: { id: string; name: string; origin: string }[] };
  prefsAction?: (formData: FormData) => Promise<void>;
  blockAction?: (formData: FormData) => Promise<void>;
  syncAction?: (formData: FormData) => Promise<void>;
  manualAction?: (formData: FormData) => Promise<void>;
  photoAction?: (formData: FormData) => Promise<void>;
  roleAction?: (formData: FormData) => Promise<void>;
  linksAction?: (formData: FormData) => Promise<void>;
}) {
  const t = TABS.some(([k]) => k === tab) ? tab : "resumo";
  const initials = data.name.split(" ").map((s) => s[0]).slice(0, 2).join("").toUpperCase();
  return (
    <div className="min-h-screen bg-[var(--tw-wash)] text-[var(--tw-ink)] tracking-tight">
      <header className="flex h-16 items-center gap-4 bg-white px-6 shadow-[0_1px_0_rgba(66,87,138,.15)]">
        <Link href="/" aria-label="Trust Work" className="grid h-9 w-9 place-items-center rounded-[9px] bg-[var(--tw-or)] text-xl font-semibold text-white">T</Link>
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
                <p className="mt-1 text-sm">
                  {cur ? <>Trabalha hoje na <b className="font-medium">{cur.company}</b>{cur.title && cur.title !== "Declarado manualmente" ? <> · {cur.title}</> : null}</> : <span className="text-[var(--tw-mute)]">Empresa atual: não informada</span>}
                </p>
              );
            })()}
          </div>
          {manualAction && (
            <form action={manualAction} className="flex w-64 flex-col gap-2">
              {!data.linkedinUrl && <input name="url" required placeholder="linkedin.com/in/seu-perfil" className="h-10 rounded-[10px] border border-[var(--tw-rule)] px-3 text-sm" />}
              <input name="company" placeholder="Onde você trabalha hoje" className="h-10 rounded-[10px] border border-[var(--tw-rule)] px-3 text-sm" />
              <label className="flex items-center gap-2 text-xs"><input type="checkbox" name="noCompany" /> Não trabalho em nenhuma empresa hoje</label>
              <button className="h-10 rounded-[10px] border border-[var(--tw-rule)] bg-white px-4 text-sm hover:bg-[var(--tw-wash)]">Salvar onde trabalho</button>
              <small className="text-[var(--tw-mute)]">Usamos isso pra impedir indicação entre colegas da mesma empresa.</small>
            </form>
          )}
          {syncAction && (
            <form action={syncAction} className="flex flex-col items-end gap-1">
              {!data.linkedinUrl && <input name="url" required placeholder="linkedin.com/in/seu-perfil" className="h-10 w-56 rounded-[10px] border border-[var(--tw-rule)] px-3 text-sm" />}
              <button className="h-10 rounded-[10px] border border-[var(--tw-rule)] bg-white px-4 text-sm hover:bg-[var(--tw-wash)]">Sincronizar com o LinkedIn</button>
              <small className="text-[var(--tw-mute)]">{data.syncedAt ? `Última vez: ${data.syncedAt.toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short", timeZone: "America/Sao_Paulo" })}` : "Ainda não sincronizado"}</small>
            </form>
          )}
          {data.strength !== null && (
            <div className="text-right">
              <div className={mono}>Força</div>
              <div className="text-3xl font-medium text-[var(--tw-or)]">{data.strength}</div>
            </div>
          )}
        </section>
        <nav className="my-4 flex gap-1" aria-label="Seções do perfil">
          {TABS.map(([k, label]) => (
            <Link key={k} href={`/perfil?aba=${k}`} className={`h-10 rounded-[10px] px-4 text-[15px] leading-10 ${t === k ? "bg-white font-medium" : "text-[var(--tw-body)]"}`}>
              {label}
            </Link>
          ))}
        </nav>

        {t === "resumo" && (
          <section className="mb-4 rounded-xl bg-white p-6">
            <div className={mono}>Links úteis</div>
            {data.links.length === 0 ? (
              <p className="mt-3 text-[var(--tw-body)]">Adicione seu portfólio, GitHub ou outros links. As empresas veem na sua candidatura.</p>
            ) : (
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
            {linksAction && (
              <details className="mt-3 text-sm">
                <summary className="cursor-pointer text-[var(--tw-or)]">{data.links.length ? "Editar links" : "Adicionar links"}</summary>
                <form action={linksAction} className="mt-3 space-y-2">
                  {Array.from({ length: MAX_LINKS }, (_, i) => data.links[i] ?? { kind: i === 0 ? "portfolio" : i === 1 ? "github" : "other", url: "" }).map((l, i) => (
                    <div key={i} className="flex gap-2">
                      <select name="kind" defaultValue={l.kind} className="h-10 rounded-[10px] border border-[var(--tw-rule)] bg-white px-2">
                        {LINK_KINDS.map(([k, label]) => <option key={k} value={k}>{label}</option>)}
                      </select>
                      <input name="url" defaultValue={l.url} placeholder="github.com/seu-usuario" className="h-10 min-w-0 flex-1 rounded-[10px] border border-[var(--tw-rule)] px-3" />
                    </div>
                  ))}
                  <button className="h-10 rounded-[10px] bg-[var(--tw-or)] px-5 text-white">Salvar links</button>
                  <p className="text-xs text-[var(--tw-mute)]">Até {MAX_LINKS} links. Linhas em branco são ignoradas.</p>
                </form>
              </details>
            )}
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
                        <details className="relative shrink-0 text-right">
                          <summary className="cursor-pointer list-none rounded-full px-2 py-1 text-[var(--tw-body)] hover:bg-[var(--tw-wash)]" aria-label={`Editar cargos em ${g.company}`} title="Editar cargos">✎</summary>
                          <form action={roleAction} className="absolute right-0 z-10 mt-2 w-80 space-y-2 rounded-xl border border-[var(--tw-rule)] bg-white p-3 text-left shadow-lg">
                            <div className={mono}>Cargos em {g.company}</div>
                            {g.roles.map((r) => (
                              <label key={r.id} className="block text-xs text-[var(--tw-mute)]">
                                {r.period}
                                <input type="hidden" name="id" value={r.id} />
                                <input name="title" defaultValue={r.title === "Declarado manualmente" ? "" : r.title} maxLength={120} className="mt-1 h-10 w-full rounded-[10px] border border-[var(--tw-rule)] px-3 text-sm text-[var(--tw-ink)]" />
                              </label>
                            ))}
                            <button className="h-10 w-full rounded-[10px] bg-[var(--tw-or)] text-white">Salvar</button>
                            <p className="text-xs text-[var(--tw-mute)]">Mantemos seus cargos mesmo se você sincronizar de novo.</p>
                          </form>
                        </details>
                      )}
                    </div>
                    <ol className="mt-3 space-y-4 border-l border-[var(--tw-rule)] pl-4">
                      {g.roles.map((r, j) => (
                        <li key={j}>
                          <div className="font-medium">{r.title && r.title !== "Declarado manualmente" ? r.title : "Cargo não informado"}{r.edited && <span className="ml-2 text-xs font-normal text-[var(--tw-mute)]">editado</span>}</div>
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

        {t === "indicacoes" && (
          <section className="space-y-3">
            {data.received.length === 0 && (
              <p className="rounded-xl bg-white p-6 text-[var(--tw-body)]">Você ainda não recebeu indicações. Peça pra quem já trabalhou com você.</p>
            )}
            {data.received.map((r) => (
              <article key={r.id} className="rounded-xl bg-white p-6">
                <div className="flex justify-between">
                  <div className="font-medium">{r.from}</div>
                  {r.score !== null && <span className="rounded-full bg-[#fff1ec] px-3 py-1 text-[13px] text-[#c4290a]">Score {r.score}</span>}
                </div>
                <div className={`${mono} mt-1`}>{r.relation}</div>
                <p className="mt-3 font-[family-name:var(--font-serif,Georgia)] text-lg leading-snug">&ldquo;{r.body}&rdquo;</p>
                {r.status === "pending_acceptance" && respondAction && (
                  <form action={respondAction} className="mt-4 flex gap-3">
                    <input type="hidden" name="id" value={r.id} />
                    <button name="accept" value="1" className="h-11 rounded-[10px] bg-[var(--tw-or)] px-5 text-white hover:bg-[var(--tw-or2)]">Aceitar</button>
                    <button name="accept" value="0" className="h-11 rounded-[10px] border border-[var(--tw-rule)] bg-white px-5">Recusar</button>
                  </form>
                )}
                {r.status === "declined" && <p className="mt-3 text-sm text-[var(--tw-mute)]">Recusada</p>}
                {r.status === "expired" && <p className="mt-3 text-sm text-[var(--tw-mute)]">Expirou</p>}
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

        {t === "preferencias" && prefs && prefsAction && (
          <section className="space-y-6 rounded-xl bg-white p-6">
            <p className="rounded-lg bg-[var(--tw-wash)] p-3 text-sm text-[var(--tw-body)]"><b className="font-medium">Empresas veem</b> seus cargos, modelo, países e pretensão. <b className="font-medium">Só você vê</b> as empresas que bloqueou.</p>
            <form action={prefsAction} className="space-y-5">
              <fieldset><legend className={mono}>Modelo de trabalho</legend>
                {[["remote", "Remoto"], ["hybrid", "Híbrido"], ["onsite", "Presencial"]].map(([k, l]) => <label key={k} className="mr-4 text-sm"><input type="checkbox" name="modelo" value={k} defaultChecked={prefs.workModels.includes(k)} /> {l}</label>)}
              </fieldset>
              <fieldset><legend className={mono}>Países</legend>
                {[["BR", "Brasil"], ["PT", "Portugal"], ["MX", "México"]].map(([k, l]) => <label key={k} className="mr-4 text-sm"><input type="checkbox" name="pais" value={k} defaultChecked={prefs.countries.includes(k)} /> {l}</label>)}
              </fieldset>
              <label className="block"><span className={mono}>Cargos de interesse (separados por vírgula)</span>
                <input name="cargos" defaultValue={prefs.interestRoles.join(", ")} className="mt-1 h-11 w-full rounded-[10px] border border-[var(--tw-rule)] px-3" /></label>
              <label className="block"><span className={mono}>Pretensão salarial (R$ por mês)</span>
                <input name="salario" type="number" min={0} defaultValue={prefs.salaryExpectation ?? ""} className="mt-1 h-11 w-full rounded-[10px] border border-[var(--tw-rule)] px-3" /></label>
              <button className="h-11 rounded-[10px] bg-[var(--tw-or)] px-6 text-white hover:bg-[var(--tw-or2)]">Salvar preferências</button>
            </form>
            <div>
              <div className={mono}>Empresas bloqueadas</div>
              {prefs.blocked.length === 0 && <p className="mt-2 text-sm text-[var(--tw-body)]">Nenhuma.</p>}
              {prefs.blocked.map((b) => (
                <form key={b.id} action={blockAction} className="mt-2 flex items-center justify-between text-sm">
                  <span>{b.name} <span className="text-[var(--tw-mute)]">{b.origin === "auto" ? "· empregador atual, automático" : ""}</span></span>
                  {b.origin !== "auto" && <><input type="hidden" name="id" value={b.id} /><button name="op" value="unblock" className="text-[var(--tw-or)]">Desbloquear</button></>}
                </form>
              ))}
              <form action={blockAction} className="mt-3 flex gap-2">
                <input name="name" placeholder="Nome da empresa" className="h-10 flex-1 rounded-[10px] border border-[var(--tw-rule)] px-3 text-sm" />
                <button name="op" value="block" className="h-10 rounded-[10px] bg-[var(--tw-dk)] px-4 text-sm text-white">Bloquear</button>
              </form>
            </div>
          </section>
        )}

      </main>
    </div>
  );
}
