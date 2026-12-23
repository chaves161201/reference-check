# Reference Check - Instrucoes para Agentes

## Regras de Negocio Inegociaveis

### Colega atual nao vale na empresa onde os dois trabalham (RN-001, revisada em 23/12)

Decisao do Arthur: colegas atuais PODEM indicar e pedir indicacao. A regra eliminatoria agora vale na candidatura: uma indicacao nao conta para vagas da empresa onde o indicador trabalha hoje junto com o candidato.

- `ineligibleForCompany()` em `src/referrals/eligibility.ts` e aplicado em `applyToJob` e na pagina da vaga.
- Indicador que trabalha hoje na empresa da vaga e candidato que tambem trabalha la (ou sem experiencias conhecidas) -> indicacao nao vale para aquela vaga.
- Ex-funcionario com saida confirmada -> vale. Indicacao vale normalmente para vagas de outras empresas.
- `excludeCurrentCoworkers()` em `src/lib/filters.ts` pertence ao motor antigo (`/motor`) e segue como estava.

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
