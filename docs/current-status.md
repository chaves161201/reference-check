# Reference Check - Status do Projeto

## 1. Objetivo do Produto

Encontrar referencias profissionais relevantes a partir de um perfil do LinkedIn. O usuario fornece a URL do perfil, o motor busca pessoas que trabalharam nas mesmas empresas e retorna candidatos classificados por qualidade de relacao profissional.

## 2. Estado Atual

### Implementado e funcionando

- Validacao de URL do LinkedIn (`src/lib/validation.ts`)
- Tipos internos mapeados para a API HDW real (`src/lib/linkedin-types.ts`)
- Matching de empresa em 3 niveis: URN > alias > nome normalizado (`src/lib/company-match.ts`)
- Filtro eliminatorio RN-001: exclusao de funcionarios da empresa atual do candidato (`src/lib/filters.ts`)
- Extracao de empresa atual com cross-validacao endDate + interval (`src/lib/linkedin-types.ts`)
- Calculo de sobreposicao temporal em meses inclusivos (`src/lib/overlap.ts`)
- Classificacao de relacionamento em 5 tipos (`src/lib/relationship.ts`)
- 75 testes automatizados passando (vitest)
- API route stub com pipeline documentado (`src/app/api/references/route.ts`)

### Pendente

- Substituir `past_company_id` por `any_company_id` na logica de busca
- Adicionar auto-exclusao do candidato por URN
- Criar funcao `apiResponseToReferenceCandidate()` para mapear resposta HDW para tipos internos
- Implementar scoring/ranking usando overlap + relationship
- Integrar overlap e relationship no pipeline da API route
- Validar integracao real end-to-end no fluxo do produto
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

### RN-002: Auto-exclusao do candidato (aprovada, nao implementada)

O proprio candidato deve ser removido dos resultados por URN.

### RN-003: Sobreposicao minima de 3 meses (aprovada, nao implementada no pipeline)

Logica de calculo implementada em `src/lib/overlap.ts`, mas ainda nao integrada como filtro no pipeline.

### Classificacao de relacionamento (implementada em `src/lib/relationship.ts`)

| Tipo | Descricao |
|---|---|
| `operational_overlap` | Trabalharam juntos na mesma empresa no mesmo periodo |
| `possible_leadership` | Referencia com cargo senior/executive e candidato mid/junior, com overlap |
| `non_operational` | Cargo nao operacional: investidor, angel, advisor, mentor, consultor |
| `no_overlap` | Mesma empresa mas periodos diferentes |
| `insufficient_data` | Sem experiencia registrada na empresa-alvo |

Regra: lideranca nao e inferida apenas pelo titulo (founder/CEO/VP). Requer overlap temporal + diferenca de senioridade.

### Scoring (ainda nao implementado)

Criterios previstos: overlap em meses, tipo de relacionamento, senioridade relativa. Logica ainda nao definida.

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

### Integracao real no produto: ainda nao validada

A API route (`src/app/api/references/route.ts`) tem o pipeline documentado em comentarios mas a integracao com HDW ainda nao esta conectada. Os testes reais foram feitos via chamadas diretas ao MCP.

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

**Saldo: 4 creditos restantes de 8. Nenhuma chamada paga sem autorizacao explicita.**

## 7. Git e Deploy

- **Branch:** `claude/sweet-faraday-b9zmdx`
- **Ultimo commit:** `7028078` - Document any_company_id test results
- **Commits relevantes:**
  - Tipos internos, validacao, company-match, filtro RN-001, testes
  - Auditoria e hardening de RN-001 (cross-validacao endDate, URN short-circuit, MIN_NAME_LENGTH)
  - Modulos overlap.ts e relationship.ts com 43 testes usando dados reais
  - Documentacao de resultados any_company_id
- **Mudancas pendentes:** nenhuma (working tree limpa)
- **Deploy:** nenhum realizado. Nao fazer merge nem deploy sem autorizacao.

## 8. Proximo Passo

Implementar tres alteracoes no motor:

1. Substituir `past_company_id` por `any_company_id` na busca de empresas anteriores
2. Adicionar auto-exclusao do candidato por URN nos resultados
3. Integrar overlap (minimo 3 meses) e relationship no pipeline de scoring

Adicionar testes automatizados para as tres alteracoes.

**Aguardar autorizacao antes de qualquer chamada paga, merge ou deploy.**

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
