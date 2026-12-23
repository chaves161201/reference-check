export interface Exp {
  id?: string;
  edited?: boolean;
  company: string;
  urn: string | null;
  title: string;
  start: string | null;
  end: string | null;
  location: string | null;
  description: string | null;
}

export interface RoleView extends Exp {
  period: string;
  duration: string;
}
export interface CompanyGroup {
  company: string;
  roles: RoleView[];
  duration: string;
  current: boolean;
}

const MONTHS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

/** "2026-03" -> "mar/2026"; "2022" -> "2022"; outro texto -> null */
export function formatMonth(d: string | null): string | null {
  if (!d) return null;
  const m = d.match(/^(\d{4})-(\d{1,2})/);
  if (m) {
    const i = Number(m[2]) - 1;
    return i >= 0 && i < 12 ? `${MONTHS[i]}/${m[1]}` : m[1];
  }
  return /^\d{4}$/.test(d) ? d : null;
}

function toIndex(d: string | null): number | null {
  if (!d) return null;
  const m = d.match(/^(\d{4})(?:-(\d{1,2}))?/);
  return m ? Number(m[1]) * 12 + (m[2] ? Number(m[2]) - 1 : 0) : null;
}

export function durationText(months: number): string {
  const m = Math.max(1, months);
  const y = Math.floor(m / 12);
  const r = m % 12;
  const parts: string[] = [];
  if (y) parts.push(`${y} ${y === 1 ? "ano" : "anos"}`);
  if (r) parts.push(`${r} ${r === 1 ? "mês" : "meses"}`);
  return parts.join(" ") || "1 mês";
}

function span(start: string | null, end: string | null, now: number): number | null {
  const s = toIndex(start);
  if (s === null) return null;
  const e = end === null ? now : toIndex(end);
  if (e === null) return null;
  return e - s + 1;
}

/**
 * Agrupa cargos seguidos na mesma empresa (como o LinkedIn) e formata as datas
 * só com mês/ano. `now` é o índice de mês de hoje (ano*12+mês), injetável pra teste.
 */
export function groupExperiences(list: Exp[], now = new Date().getFullYear() * 12 + new Date().getMonth()): CompanyGroup[] {
  const groups: CompanyGroup[] = [];
  let starts: (string | null)[] = [];
  let ends: (string | null)[] = [];
  const same = (a: Exp, g: CompanyGroup) => {
    const last = g.roles[g.roles.length - 1];
    return (a.urn && last.urn && a.urn === last.urn) || a.company.trim().toLowerCase() === g.company.trim().toLowerCase();
  };
  const close = () => {
    const g = groups[groups.length - 1];
    if (!g) return;
    const s = starts.map(toIndex).filter((x): x is number => x !== null);
    const hasOpen = ends.some((x) => x === null);
    const e = ends.map(toIndex).filter((x): x is number => x !== null);
    if (s.length) {
      const from = Math.min(...s);
      const to = hasOpen ? now : e.length ? Math.max(...e) : from;
      g.duration = durationText(to - from + 1);
    }
  };
  for (const e of list) {
    const cur = groups[groups.length - 1];
    if (!cur || !same(e, cur)) {
      close();
      groups.push({ company: e.company, roles: [], duration: "", current: false });
      starts = [];
      ends = [];
    }
    const g = groups[groups.length - 1];
    const a = formatMonth(e.start);
    const b = e.end === null ? "hoje" : formatMonth(e.end);
    const months = span(e.start, e.end, now);
    g.roles.push({
      ...e,
      period: [a, b].filter(Boolean).join(" – "),
      duration: months ? durationText(months) : "",
    });
    if (e.end === null) g.current = true;
    starts.push(e.start);
    ends.push(e.end);
  }
  close();
  return groups;
}
