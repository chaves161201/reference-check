import { ROLE_CATALOG } from "@/jobs/roles";

/** Lista de sugestões de cargos. Use com `<input list="cargos">`. */
export function RoleOptions({ id = "cargos" }: { id?: string }) {
  return (
    <datalist id={id}>
      {ROLE_CATALOG.map((r) => (
        <option key={r} value={r} />
      ))}
    </datalist>
  );
}
