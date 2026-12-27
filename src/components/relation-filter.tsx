"use client";

import { useRouter } from "next/navigation";

export function RelationFilter({ tab, value, options }: { tab: string; value: string; options: { key: string; label: string }[] }) {
  const router = useRouter();
  return (
    <label className="flex items-center gap-2 text-sm text-[var(--tw-body)]">
      Relação
      <select
        value={value}
        onChange={(e) => router.push(e.target.value ? `/perfil?aba=${tab}&rel=${e.target.value}` : `/perfil?aba=${tab}`)}
        className="h-10 rounded-[10px] border border-[var(--tw-rule)] bg-white px-3 text-[var(--tw-ink)]"
      >
        <option value="">Todas as relações</option>
        {options.map((o) => <option key={o.key} value={o.key}>{o.label}</option>)}
      </select>
    </label>
  );
}
