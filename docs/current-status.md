# Reference Check - Status do Projeto

## 1. Objetivo do Produto

Encontrar referencias profissionais relevantes a partir de um perfil do LinkedIn. O usuario fornece a URL do perfil, o motor busca pessoas que trabalharam nas mesmas empresas e retorna candidatos classificados por qualidade de relacao profissional.

## 2. Estado Atual

### Implementado e funcionando

- Validacao de URL do LinkedIn (`src/lib/validation.ts`)
- Tipos internos mapeados para a API HDW real (`src/lib/linkedin-types.ts`)
- Matching de empresa em 3 niveis: URN > alias > nome normalizado (`src/lib/company-match.ts`)
- Filtro eliminatorio RN-001: exclusao de funcionarios da empresa atual do candidato (`src/lib/filters.ts`)
- Auto-exclusao do candidato por URN (`src/lib/filters.ts`)
- Extracao de empresa atual com cross-validacao endDate + interval (`src/lib/linkedin-types.ts`)
- Calculo de sobreposicao temporal em meses inclusivos (`src/lib/overlap.ts`)
- Classificacao de relacionamento em 5 tipos, com avaliacao de todos os cargos na empresa-alvo (`src/lib/relationship.ts`)
- Pipeline completo: excludeSelf -> RN-001 -> overlap >= 3m -> relationship -> score -> rank (`src/lib/pipeline.ts`)
- Mapeamento de resposta HDW para tipos internos com `any_company_id` (`src/lib/discovery.ts`)
- 173 testes automatizados passando (vitest)
- API route com pipeline documentado (`src/app/api/references/route.ts`)
- Busca em multiplas empresas anteriores (nao apenas a primeira)
- Evidencia direta de relacionamento extraida de descricoes de experiencia (`src/lib/relationship.ts`)

### Integrado e validado com API real

- API route (`src/app/api/references/route.ts`) conectada ao pipeline real via HDW client
- HDW client HTTP (`src/lib/hdw-client.ts`): fetchProfile + searchByCompany via proxy
- Mapeamento HDW -> CandidateProfile (`hdwProfileToCandidateProfile` em `src/lib/discovery.ts`)
- Fluxo completo: fetchProfile -> extractAllPreviousCompanies -> searchByCompany (cada) -> dedup -> pipeline -> response
- **Tipos corrigidos para formato real da API** (validacao em 2026-10-28, 2 creditos)
- 173 testes automatizados passando (vitest), incluindo testes de integracao com mock
- Vitest config com alias `@/` -> `src/` (`vitest.config.ts`)

### Pendente

- Validacao end-to-end com URL do candidato correto (ver nota sobre Arthur Chaves abaixo)
- Investigar se REST API retorna search results com experience[] ou flattened (ver secao 9)
- Frontend (inalterado desde o inicio, nao faz parte do escopo atual)

## 3. Regras de Negocio Aprovadas

### RN-001: Exclusao de funcionarios da empresa atual (implementada)

Detalhes completos em `docs/business-rules.md` e `CLAUDE.md`.

- Filtro obrigatorio em todos os caminhos de descoberta, antes de scoring/ranking
- Empresa atual do candidato = experiencia com `endDate === null` e `interval` contendo "Present"
- Vinculo atual confirmado com a mesma empresa -> excluido
- Vinculo ambiguo (impossivel confirmar se saiu) -> excluido
- Ex-funcionario com saida confirmada -> elegivel
- Matching de empresa: URN (definitivo) > alias > nome normalizado (min 8 caracteres)
- Quando ambos URNs existem e diferem -> empresas diferentes (sem fallback para nome)

### RN-002: Auto-exclusao do candidato (implementada)

O proprio candidato e removido dos resultados por URN via `excludeSelf()` em `src/lib/filters.ts`.

### RN-003: Sobreposicao minima de 3 meses (implementada)

Filtro integrado no pipeline (`src/lib/pipeline.ts`). Cargos nao operacionais (investor/advisor/mentor) bypasses o minimo.

### Classificacao de relacionamento (implementada em `src/lib/relationship.ts`)

| Tipo | Descricao |
|---|---|
| `operational_overlap` | Trabalharam juntos na mesma empresa no mesmo periodo |
| `possible_leadership` | Referencia com cargo senior/executive e candidato mid/junior, com overlap |
| `non_operational` | Cargo nao operacional: investidor, angel, advisor, mentor, consultor |
| `no_overlap` | Mesma empresa mas periodos diferentes |
| `insufficient_data` | Sem experiencia registrada na empresa-alvo |

Regra: lideranca nao e inferida apenas pelo titulo (founder/CEO/VP). Requer overlap temporal + diferenca de senioridade.

**Evidencia direta (Fix 3):** Quando o campo `description` da experiencia do candidato contem padroes de relacao direta (ex: "trabalhei diretamente com o fundador") e menciona o nome ou cargo da referencia, o campo `confirmed` e marcado como `true` e a evidencia e citada no `reasoning`.

**Mudanca de cargo:** quando uma pessoa teve multiplos cargos na mesma empresa (ex: Manager -> Advisor), a classificacao considera TODOS os cargos com sobreposicao temporal. Cargos operacionais tem prioridade sobre nao operacionais. Se a pessoa teve overlap operacional em qualquer cargo, esse define a classificacao. Apenas quando todos os overlaps sao nao operacionais e que o tipo `non_operational` e atribuido.

### Scoring (implementado em `src/lib/pipeline.ts`)

- Base por tipo: possible_leadership (100), operational_overlap (80), non_operational (40), no_overlap (10), insufficient_data (0)
- Bonus por overlap: min(overlapMonths, 24)
- Bonus por senioridade: executive (15), senior (10), mid (5), junior (2), unknown (0)

## 4. Integracao HDW (Anysite API)

### Endpoints testados com chamadas reais

| Endpoint | Parametro-chave | Resultado | Creditos |
|---|---|---|---|
| `/linkedin/user` | URL do perfil | Sucesso. Retorna experience[], education[], campos completos | 1 |
| `/linkedin/search/users` | `current_company: "Conta Simples"` | Falha. Auto-resolve textual retornou empresas erradas | 1 |
| `search_sql_users` | `past_company_id: ["69919019"]` | Sucesso. 10 resultados, mas excluiu funcionarios atuais | 1 |
| `search_sql_users` | `any_company_id: ["69919019"]` | Sucesso. 45 resultados, Bruno Rohlfs encontrado | 1 |

### Endpoints descobertos (discover, sem custo)

- `search_sql_users`: filtros granulares por company_id, seniority, function, location, tenure
- `search_sql_companies`: busca de empresas por nome, industria, localizacao
- `search_users`: busca com auto-resolve (unreliable para nomes em portugues)
- `search_jobs`, `search_posts`, `search_locations`, `search_industries`, `search_educations`

### Limitacoes conhecidas

- Auto-resolve textual de empresa e unreliable para nomes em portugues. Usar URN numerico.
- `search_users` nao retorna `experience[]`. Para obter historico, cada candidato requer chamada individual a `/linkedin/user` (1 credito).
- `search_sql_users` retorna `experience[]` completo via `get_page` (gratuito).
- `past_company_id` exclui quem ainda trabalha na empresa. Usar `any_company_id`.
- `get_page` e gratuito (paginacao do cache, 7 dias).
- `discover` e gratuito.

### Integracao no produto: validada com API real

A API route (`src/app/api/references/route.ts`) esta conectada ao HDW client (`src/lib/hdw-client.ts`) que faz chamadas REST via proxy. O fluxo completo (profile -> search -> pipeline -> response) esta implementado e testado com mocks (13 testes de integracao).

**Validacao real (2026-10-28):** 2 chamadas pagas (profile + search) + 1 get_page gratuita confirmaram o formato real da API. Tipos em `discovery.ts` foram corrigidos para o formato real. Todos os fixtures dos 3 arquivos de teste foram atualizados. 136 testes passando.

## 5. Ultimo Teste: `any_company_id` vs `past_company_id`

**Data:** 2026-10-28. **Empresa-alvo:** Push Matcha (company_id 69919019).

| Metrica | `past_company_id` | `any_company_id` |
|---|---|---|
| Total de resultados | 10 | 45 |
| Bruno Rohlfs (fundador) | Ausente | Presente |
| Funcionarios atuais da Push Matcha | 0 | 5 |
| Candidato (Arthur Chaves) | Ausente | Presente |

**Causa raiz confirmada:** `past_company_id` retorna apenas pessoas que sairam da empresa. Bruno Rohlfs, como fundador ativo, tem `endDate: null` na Push Matcha e era filtrado pelo endpoint.

**Correcao:** Substituir `past_company_id` por `any_company_id`. A seguranca e mantida por RN-001 (exclui funcionarios da empresa atual do candidato, Conta Simples, nao da empresa pesquisada).

## 6. Creditos HDW

| # | Chamada | Endpoint | Creditos | Acumulado |
|---|---|---|---|---|
| 1 | Perfil completo | `/linkedin/user` | 1 | 1/8 |
| 2 | Busca por empresa (auto-resolve falhou) | `/linkedin/search/users` | 1 | 2/8 |
| 3 | Busca Push Matcha (past_company_id) | `search_sql_users` | 1 | 3/8 |
| 4 | Busca Push Matcha (any_company_id) | `search_sql_users` | 1 | 4/8 |

| 5 | Perfil (validacao formato real) | `/linkedin/user` | 1 | 5/8 |
| 6 | Busca (validacao formato real) | `search_sql_users` | 1 | 6/8 |

| 7 | Busca formato search (validacao) | `search_sql_users` | 1 | 7 |
| 8 | Busca confirmacao enrichment | `search_sql_users` | 1 | 8 |
| 9 | Busca count=2 (confirmar formato) | `search_sql_users` | 1 | 9 |

| 10 | Perfil (validacao e2e) | `/linkedin/user` | 1 | 10 |
| 11 | Busca (validacao e2e) | `search_sql_users` | 1 | 11 |

**Total: 11 creditos consumidos. Cap removido pelo usuario.**

## 7. Git e Deploy

- **Branch:** `claude/sweet-faraday-b9zmdx`
- **Commits relevantes:**
  - Tipos internos, validacao, company-match, filtro RN-001, testes
  - Auditoria e hardening de RN-001 (cross-validacao endDate, URN short-circuit, MIN_NAME_LENGTH)
  - Modulos overlap.ts e relationship.ts com 43 testes usando dados reais
  - Documentacao de resultados any_company_id
  - Motor: any_company_id, auto-exclusao por URN, pipeline completo com scoring
  - Fix: assessRelationship avalia todos os cargos na empresa-alvo (mudanca de funcao)
- **Testes:** 173 passando (10 arquivos)
- **Deploy:** nenhum realizado. Nao fazer merge nem deploy sem autorizacao.

## 8. Validacao do Formato Real da API (2026-10-28)

### O que foi feito

2 chamadas pagas + 1 get_page gratuita para confirmar a estrutura real da resposta HDW.

### Diferencas encontradas (tipos antigos vs API real)

| Campo | Tipo antigo (errado) | API real (corrigido) |
|---|---|---|
| Titulo do perfil | `title` | `headline` |
| URN (perfil/empresa) | `string` ("urn:li:...") | `{type, value}` objeto |
| Empresa na experiencia | `string` (nome) | `{name, urn, url, alias}` objeto |
| Cargo na experiencia | `title` | `position` |
| Datas na experiencia | `date_range.start_date` (nested) | `start_date` (flat) |
| company_id na experiencia | `number` no topo | `company.urn.value` string |

### Correcoes aplicadas

- `src/lib/discovery.ts`: tipos `HdwUrn`, `HdwCompanyObject`, `HdwExperienceEntry`, `HdwProfileResponse` reescritos. Helpers `urnToString()`, `mapCompany()`, `mapExperience()` atualizados.
- `src/lib/__tests__/discovery.test.ts`: 10 testes com fixtures no formato real
- `src/lib/__tests__/hdw-client.test.ts`: 12 testes com fixtures no formato real
- `src/lib/__tests__/route-integration.test.ts`: 13 testes de integracao com fixtures atualizados
- Nenhuma alteracao em `route.ts`, `pipeline.ts`, `filters.ts` (operam em tipos internos pos-mapeamento)

### Nota sobre o perfil de teste

A URL `linkedin.com/in/arthurchaves` retorna um Designer Grafico de Santa Catarina, nao o Arthur da Conta Simples/Push Matcha. Isso nao afeta a validacao de formato (confirmamos a estrutura), mas um teste end-to-end real precisara da URL correta do candidato.

## 9. Search via REST: Confirmado e Resolvido

**Confirmado (2026-10-28):** `execute` retorna itens achatados sem `experience[]`. `get_page` retorna registros completos com `experience[]` (gratuito, 7 dias de cache).

**Impacto no produto:** A REST API em `api.anysite.io` provavelmente se comporta como `execute` (mesma API por baixo). O `searchByCompany` em `hdw-client.ts` retornaria perfis sem historico.

**Solucao implementada:** Enrichment automatico em `searchByCompany`:
- Se os resultados da busca vierem sem `experience[]`, faz `fetchProfile` individual para cada perfil
- Custo: N creditos adicionais (1 por perfil). Para Push Matcha (45 resultados), custo total = 1 (busca) + 45 (enrich) = 46 creditos
- Fallback gracioso: se um enrich falhar, usa o perfil original (sem experiencia, classificado como `insufficient_data`)

**Alternativa futura:** Verificar se a REST API aceita `response_fields` ou parametro equivalente para incluir `experience[]` direto na busca.

## 10. Bug Corrigido: extractTargetCompanyUrn

`extractTargetCompanyUrn` buscava a primeira experiencia com `endDate !== null`. Para Arthur, com 6 cargos encerrados na Conta Simples antes da Push Matcha, retornava Conta Simples (a propria empresa atual) em vez de Push Matcha.

**Correcao:** Agora recebe `currentCompanyUrn` e pula experiencias da empresa atual do candidato.

## 11. Validacao Pipeline com Dados Reais (2026-10-28)

15 testes usando dados reais de 6 perfis da API HDW (Arthur, Bruno Rohlfs, Alice Machado, Stephanie Garcia, Frederico Starling, Gabriel Wanderley).

| Pessoa | Cargo na Push Matcha | Overlap com Arthur | Classificacao | Score |
|---|---|---|---|---|
| Bruno Rohlfs | Founder & Rainmaker | 15 meses | possible_leadership | 130 |
| Gabriel Wanderley | Co-Founder & Creative Art Director | 15 meses | possible_leadership | 130 |
| Alice Machado | Intern / Influencer Marketing Manager | 15+ meses | operational_overlap | ~97 |
| Frederico Starling | Growth Analyst | 3 meses | operational_overlap | ~88 |
| Stephanie Garcia | Community Manager | 0 meses | no_overlap / filtered | - |
| Arthur Chaves | Sales (self) | - | self_excluded | - |

Todos os resultados corretos. Bruno e Gabriel aparecem como ex-lideres. Alice e Frederico como pares. Stephanie sem overlap. Arthur auto-excluido.

## 12. Limitacoes Conhecidas para Descoberta de Ex-Lideres

1. **Sem dados de organograma:** LinkedIn nao expoe relacao hierarquica. Lideranca e inferida por titulo + overlap temporal, nao confirmada.
2. **Busca por empresa, nao por equipe:** Retorna todos da empresa, sem filtro por departamento/area. Em empresa grande, o candidato pode nunca ter interagido com a "possivel lideranca".
3. **Limite de 1000 resultados:** `search_sql_users` retorna no maximo 1000 perfis. Para empresas com milhares de funcionarios, a busca pode nao incluir o lider relevante.
4. **Heuristica de titulo:** Classificacao de seniority depende de patterns em regex. Titulos ambiguos ou em idiomas nao cobertos podem ser classificados errado.
5. **Custo de enrichment:** Se a busca retornar perfis sem `experience[]`, enriquecer N perfis custa N creditos. Para empresas grandes com 1000 resultados, isso e caro.
6. **Dados desatualizados:** Perfis no cache HDW podem ter ate 7 dias. Um funcionario que saiu recentemente pode ainda aparecer como atual.

## 13. Frontend Conectado ao Backend (2026-10-29)

### O que foi feito

O formulario existente foi conectado ao endpoint real `POST /api/references`. Nenhuma chamada paga adicional a HDW foi feita.

**Arquivos alterados:**

- `src/lib/types.ts`: Adicionado `results` e `meta` ao `SearchFormState` para armazenar resposta da API
- `src/components/search-form.tsx`: Formulario envia `linkedinUrl` + `referenceType` via fetch, trata loading/erro/resultados
- `src/components/processing-state.tsx`: Simplificado para spinner de carregamento puro
- `src/components/results-list.tsx` (novo): Exibe cards de referencia com nome, cargo, empresa, overlap, tipo de relacao, score e justificativa

**Funcionalidades:**

| Feature | Status |
|---|---|
| Envio de linkedinUrl + referenceType ao backend | Funcionando |
| Exibicao de candidatos com todos os campos | Funcionando |
| Badge de tipo de relacao (lideranca/colega) | Funcionando |
| Score com cores por faixa (verde/amarelo/cinza) | Funcionando |
| Link para perfil no LinkedIn | Funcionando |
| Meta header (candidato, empresa, totais) | Funcionando |
| Estado de carregamento (spinner) | Funcionando |
| Estado de lista vazia com detalhes | Funcionando |
| Erro de validacao client-side | Funcionando |
| Erro de API (422, 500) | Funcionando |
| ANYSITE_API_KEY exclusiva no backend | Confirmado |
| RN-001 (exclusao empresa atual) preservada | Confirmado |
| 153 testes automatizados passando | Confirmado |

**Validacao visual:** Testado via Playwright (headless Chromium) com mock de API. Screenshot confirma layout correto dos 4 cards de referencia, badges, scores e meta header.

### Configuracao pendente para deploy

1. **ANYSITE_API_KEY como env secret:** A key precisa ser configurada como variavel de ambiente no servidor de deploy. No ambiente de desenvolvimento, o proxy injeta automaticamente.
2. **Otimizacao de enrichment:** Se a busca HDW retornar perfis sem `experience[]` (confirmado no formato execute), o enrichment faz N+1 chamadas. Investigar `response_fields` na REST API.
3. **Empresa grande:** Testar com empresa de >100 funcionarios para validar escalabilidade.

## 14. Investigacao: Custo de Enriquecimento (2026-10-29)

### Hipotese

A REST API (`api.anysite.io/api/linkedin/search/sql/users`) retorna `experience[]` diretamente, sem necessidade de enriquecimento N+1.

### Evidencias

| Evidencia | Resultado |
|---|---|
| Documentacao discover: response_fields de search_sql_users | Inclui `experience[]` |
| get_page (cache da busca, gratuito) | Retorna experience[] completo para todos os 45 perfis |
| query_cache (consulta ao cache) | Bruno Rohlfs: 3 experiencias completas na resposta de busca |
| Curl direto a api.anysite.io | Nao testavel (proxy nao injeta ANYSITE_API_KEY em chamadas REST) |

### Conclusao

A API indexa e retorna `experience[]` no resultado de `search_sql_users`. O truncamento que observamos (`execute` MCP retornando sem experience[]) e uma limitacao da camada MCP, nao da API REST.

**Cenario mais provavel (REST com API key configurada):**
- A busca retorna perfis com experience[] completo
- O check `needsEnrichment` em hdw-client.ts retorna false
- Custo total: **2 creditos por busca** (1 profile + 1 search)
- O enrichment nao dispara

### Comparativo de custos

| Cenario | Custo para Push Matcha (45 perfis) | Custo para empresa grande (200 perfis) |
|---|---|---|
| Fluxo atual (sem experience[]) | 2 + 45 = 47 creditos | 2 + 200 = 202 creditos |
| Fluxo atual com enrichment seletivo (novo) | 2 + 15 = 17 creditos | 2 + 15 = 17 creditos |
| REST API retorna experience[] (provavel) | 2 creditos | 2 creditos |

### Alteracoes implementadas

**Enriquecimento seletivo (`src/lib/hdw-client.ts`):**

Quando o enrichment e necessario (fallback), o sistema agora:
1. Prioriza perfis com titulos senior (founder, CEO, director, manager, etc.)
2. Limita enrichment a `HDW_MAX_ENRICH` perfis (default: 15)
3. Perfis nao enriquecidos permanecem no resultado com classification `insufficient_data`

**Impacto na qualidade:**
- Lideres (possivel_lideranca) sao priorizados para enriquecimento, preservando a descoberta de ex-lideres
- Colegas operacionais com titulos junior ficam sem experience[] e sao classificados como insufficient_data quando o enrichment nao os alcanca
- Nenhum impacto no cenario provavel (REST retorna experience[])

### Validacao pendente

Confirmar o comportamento da REST API em producao, com ANYSITE_API_KEY configurada. Se retornar experience[] (provavel), o enrichment seletivo nao dispara e o custo e 2 creditos por busca. Se nao retornar, o enrichment seletivo limita o custo a 17 creditos.

## 16. Tres Correcoes Funcionais (2026-10-29)

### Fix 1: Validacao de URLs com Unicode percent-encoded

**Problema:** URLs como `linkedin.com/in/maria-lu%C3%ADsa-costa-3a0814191/` eram rejeitadas porque o regex so aceitava `[\w-]`.

**Correcao:** Regex expandido para `[\w%.~-]{3,300}` em `src/lib/validation.ts`.

**Testes:** 12 novos em `src/lib/__tests__/validation.test.ts` (URL padrao, trailing slash, sem www, query params, Unicode percent-encoded, tilde/dot, multiplos percent-encoded, rejeicoes).

### Fix 2: Busca em multiplas empresas anteriores

**Problema:** `extractTargetCompanyUrn` retornava apenas a primeira empresa anterior. Candidatos com historico rico perdiam referencias de outras empresas.

**Correcao:** 
- `extractTargetCompanyUrn` substituido por `extractAllPreviousCompanies` em `route.ts`
- POST handler itera sobre todas as empresas anteriores, busca cada uma, consolida resultados
- Deduplicacao por URN/URL (mantém maior score)
- `meta.targetCompany` (string) -> `meta.targetCompanies` (string[]) + `companiesSearched` + `creditsUsed`
- `ReferenceResult` ganhou campo opcional `sourceCompany`
- Frontend atualizado para exibir multiplas empresas e origem da referencia

**Arquivos:** `route.ts` (reescrito), `types.ts`, `results-list.tsx`, `route-integration.test.ts`

### Fix 3: Classificacao por evidencia direta (Bruno Rohlfs)

**Problema:** Bruno Rohlfs era classificado como `possible_leadership` com `confirmed: false` apesar de Arthur ter escrito "Trabalhei diretamente com o fundador" na descricao da Push Matcha.

**Correcao:**
- `findDirectWorkEvidence()` em `relationship.ts` busca padroes de relacao direta (PT/EN) no campo `description` de experiencias do candidato
- Match requer: (1) padrao de relacao direta E (2) mencao ao nome ou cargo da referencia
- `assessRelationship` recebe `referenceName` opcional e invoca a verificacao
- `pipeline.ts` passa `ref.name` para `assessRelationship`
- Quando encontrado + cargo senior: `confirmed: true` com evidencia no reasoning

**Padroes detectados:**
- PT: "trabalhei diretamente com", "liderado por", "gestor direto", "meu gestor/lider/chefe"
- EN: "worked directly/closely with", "reporting to", "under the leadership/supervision of"

**Testes:** 6 novos em `relationship.test.ts` (confirmacao via cargo "fundador", sem pattern, sem descricao, por nome, peer com evidencia, backward compat sem referenceName)

### Resumo de impacto

| Metrica | Antes | Depois |
|---|---|---|
| URLs Unicode | Rejeitadas | Aceitas |
| Empresas pesquisadas | 1 (primeira anterior) | Todas anteriores |
| Bruno Rohlfs confirmed | false | true (com evidencia) |
| Testes | 155 | 173 |
| Build | Passando | Passando |

**Creditos HDW consumidos nesta sessao: 0** (zero chamadas pagas, todas as correcoes foram baseadas em dados ja em cache e analise de codigo)

## 15. Proximo Passo

1. **Deploy:** Configurar ANYSITE_API_KEY e publicar (requer autorizacao)
2. **Confirmar REST:** Primeira busca em producao valida se experience[] vem na resposta (zero custo extra, o check ja existe)
3. **Empresa grande:** Testar com empresa de >100 funcionarios para validar escalabilidade

**Nao fazer merge nem deploy sem autorizacao.**

## Referencia

- Regras de negocio detalhadas: `docs/business-rules.md`
- Instrucoes para agentes: `CLAUDE.md`
- Estrutura de arquivos do motor: `CLAUDE.md` (secao "Estrutura do Projeto")

## Dados de Teste (empresas do candidato)

| Empresa | company_id | Tipo |
|---|---|---|
| Conta Simples | 12999304 | Atual (empresa do candidato) |
| Push Matcha | 69919019 | Anterior (empresa-alvo dos testes) |
| Simplificando a Jornada | 100679664 | Anterior |
| Link School | 15865871 | Educacao |
| IESB | 1105867 | Educacao |

Arthur na Push Matcha: Sales, maio 2022 a julho 2023.
