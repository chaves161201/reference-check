# Reference Check - Instrucoes para Agentes

## Regras de Negocio Inegociaveis

### Exclusao de funcionarios da empresa atual (RN-001)

Uma pessoa que ainda trabalha na mesma empresa do candidato NUNCA pode ser apresentada como referencia. Esta regra e eliminatoria e nao admite excecoes.

- O filtro `excludeCurrentCoworkers()` em `src/lib/filters.ts` DEVE ser aplicado em TODOS os caminhos de descoberta de referencias, ANTES de qualquer scoring ou ranking.
- Vinculo atual confirmado -> excluido.
- Vinculo ambiguo (nao e possivel confirmar se saiu) -> excluido.
- Ex-funcionario com saida confirmada -> elegivel.

Ver `docs/business-rules.md` para detalhes completos e cenarios.

## Integracao com API (HDW/Anysite)

- Usar URN da empresa (`company:12999304`) em vez de texto para filtros de busca. O auto-resolve textual e unreliable para nomes em portugues.
- Empresa atual do candidato e extraida de `experience[]` onde `endDate === null`.
- Ver `docs/current-status.md` para status dos testes e campos disponiveis.

## Estrutura do Projeto

```
src/lib/types.ts           - Tipos do motor (request/response)
src/lib/linkedin-types.ts  - Tipos internos (perfil, empresa, experiencia)
src/lib/validation.ts      - Validacao de URL do LinkedIn
src/lib/company-match.ts   - Matching de empresa (URN, alias, nome)
src/lib/filters.ts         - Filtros eliminatorios (empresa atual)
src/app/api/references/    - API route (POST)
```

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.
