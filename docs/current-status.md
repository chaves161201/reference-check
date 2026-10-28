# Status de Integração - Reference Check

## Teste Real: `/linkedin/user`

**Data:** 2026-10-28
**Status:** Sucesso
**Creditos consumidos:** 1

### Endpoint testado

- **Source:** linkedin
- **Category:** user
- **Endpoint:** user
- **Parametro principal:** `user` (aceita alias, URL do perfil ou URN)

### Campos retornados pela API

Campos de identificacao:
- `internal_id`, `urn`, `name`, `first_name`, `last_name`, `alias`, `url`

Campos de perfil:
- `headline`, `headlines[]`, `description`, `top_skills[]`
- `follower_count`, `connection_count`
- `image`, `background_image`, `frame`
- `location`, `country_code`, `country`, `city`
- `pronouns`, `custom_pronouns`
- `verified`, `is_premium`, `is_top_voice`
- `fetched_at`

Campos de historico (quando habilitados via params `with_*`):
- `experience[]` -> company (name, urn, url, alias, industry, employee_range, logo_url), position, work_type, employment, interval, start_date, end_date, period, location, description, medias[]
- `education[]` -> company (name, urn, url, alias, industry, employee_range, logo_url), major, interval, description
- `languages[]`, `certificates[]`, `honors[]`, `patents[]`, `skills[]`

### Parametros opcionais do endpoint

| Parametro | Tipo | Default | Efeito |
|---|---|---|---|
| `with_experience` | boolean | true | Inclui historico profissional |
| `with_education` | boolean | true | Inclui formacao |
| `with_honors` | boolean | true | Inclui premios |
| `with_certificates` | boolean | true | Inclui certificados |
| `with_languages` | boolean | true | Inclui idiomas |
| `with_patents` | boolean | true | Inclui patentes |
| `with_skills` | boolean | true | Inclui habilidades |
| `with_description_and_top_skills` | boolean | true | Inclui bio e top skills |
| `with_profile_details` | boolean | true | Inclui foto, banner, contagem de seguidores |
| `cache_max_age_days` | int/null | 180 | Idade maxima do cache em dias. null = sempre buscar ao vivo |

### Observacoes

- O endpoint aceita URL completa do perfil diretamente (nao precisa extrair alias antes)
- `discover()` e gratuito (0 creditos)
- `execute()` consome 1 credito por chamada
- O campo `experience[].company.urn` retorna URN da empresa, util para cruzamentos

---

## Teste Real: `/linkedin/search/users`

**Data:** 2026-10-28
**Status:** Falha parcial (auto-resolve incorreto)
**Creditos consumidos:** 1

### Endpoint testado

- **Source:** linkedin
- **Category:** search
- **Endpoint:** search_users
- **Parametros usados:** `{"current_company": "Conta Simples", "count": 10}`

### Resultado

O auto-resolve de `current_company: "Conta Simples"` **nao resolveu corretamente**. Retornou 10 pessoas em Brussels/EU (European Commission, NATO, Doctolib, Bloomberg) sem nenhuma conexao com a fintech brasileira Conta Simples.

### Campos retornados (search_users)

Resposta mais leve que `/linkedin/user`:
- `internal_id`, `urn` (como `fsd_profile`), `name`, `alias`, `url`
- `image`, `headline`, `location`, `open_to_work`

Campos **ausentes** vs `/linkedin/user`:
- Sem `experience[]`, `education[]`, `description`, `top_skills[]`
- Sem `follower_count`, `connection_count`
- Sem `country_code`, `country`, `city` separados

### Parametros disponíveis (via discover)

| Parametro | Tipo | Uso |
|---|---|---|
| `keywords` | string | Busca em todo o perfil |
| `first_name` | string | Nome exato |
| `last_name` | string | Sobrenome exato |
| `job_title` | string | Palavra exata no titulo |
| `company_keywords` | string | Palavra exata no nome da empresa |
| `school_keywords` | string | Palavra exata na escola |
| `current_company` | URN[] ou string | Empresa atual (auto-resolve por texto) |
| `past_company` | URN[] ou string | Empresa anterior (auto-resolve por texto) |
| `location` | URN[] ou string | Localizacao (auto-resolve) |
| `industry` | URN[] ou string | Industria (auto-resolve) |
| `education` | URN[] ou string | Instituicao (auto-resolve) |
| `profile_language` | string[] | Idioma do perfil (ISO 639-1) |
| `count` | int (max 500) | Maximo de resultados |

### Descoberta critica: auto-resolve e unreliable

O parametro `current_company` aceita texto e "auto-resolve" para URN. Mas para "Conta Simples", resolveu para outra empresa (provavelmente europeia).

**Solucao recomendada para o motor:**
1. Usar o URN da empresa obtido via `/linkedin/user` (campo `experience[].company.urn`)
2. Exemplo: a Conta Simples tem URN `company:12999304`
3. Passar como `current_company: [{"type": "company", "value": "12999304"}]`
4. Alternativa: usar `company_keywords: "Conta Simples"` (busca textual, sem resolve)

### Existe tambem: `search_sql_users`

Endpoint alternativo com filtros muito mais granulares:
- `current_company_id` (aceita ID numerico direto)
- `any_company_id` (qualquer empresa, atual ou passada)
- `past_company_id` (so empresas anteriores)
- `current_title`, `any_title`, `seniority`, `function`
- `country`, `location`, filtros de tenure, promotions, etc.
- `dry_run: true` para contar resultados sem consumir dados
- Max 1000 resultados

**Este endpoint e mais adequado para o fluxo de referencias** porque permite filtrar por empresa especifica via ID numerico (sem depender de auto-resolve).

---

## Incompatibilidades: API Real vs Tipos do Motor

### `ReferenceResult` vs resposta da API

| Campo do motor | Fonte na API | Status |
|---|---|---|
| `id: string` | `internal_id` ou `urn` | OK |
| `name: string` | `name` | OK |
| `role: string` | `experience[].position` | OK (requer `/linkedin/user`, nao vem no search) |
| `company: string` | `experience[].company.name` | OK (requer `/linkedin/user`) |
| `relationship: string` | NAO EXISTE | Precisa ser inferido por logica propria |
| `period: string` | `experience[].period` ou `interval` | OK (requer `/linkedin/user`) |
| `linkedinUrl?: string` | `url` | OK |

### Problemas identificados

1. **`relationship` nao existe na API.** Determinar "ex-lider", "par", "subordinado" exige cruzamento de datas, cargos e empresa. Requer Claude API ou heuristica.
2. **Search nao retorna historico.** O `/linkedin/search/users` retorna apenas headline e location. Para obter cargo, empresa e periodo, cada candidato precisa de uma chamada individual a `/linkedin/user` (1 credito cada).
3. **Auto-resolve de empresa e unreliable.** Nomes ambiguos ou em portugues podem resolver para empresas erradas. Usar URN numerico e obrigatorio para confiabilidade.
4. **Tipo `ReferenceResult` e insuficiente.** Falta: `headline`, `image`, `company.urn`, `follower_count`. Cards ricos de referencia precisam de mais campos.

---

## Fluxo recomendado para o motor (baseado nos testes)

```
1. Usuario envia URL do perfil
2. /linkedin/user (1 credito) -> extrai experience[].company.urn de cada empresa
3. Para cada empresa relevante:
   /linkedin/search/users com current_company URN (1 credito)
   OU /linkedin/search/sql/users com current_company_id (1 credito)
4. Filtrar resultados (remover o proprio usuario)
5. >>> excludeCurrentCoworkers() <<<  OBRIGATORIO (RN-001)
6. Para cada candidato aceito:
   /linkedin/user (1 credito) -> obter cargo, periodo, descricao
7. Claude API -> inferir tipo de relacao (lider/par/subordinado)
8. Retornar ReferenceResult[]
```

**Custo estimado por busca completa:** 1 + N_empresas + N_candidatos creditos

---

## Regra de Negocio Implementada: RN-001

**Exclusao de funcionarios da empresa atual** - implementada em `src/lib/filters.ts`

- Filtro obrigatorio em todos os caminhos, antes de scoring/ranking
- Vinculo atual confirmado -> excluido
- Vinculo ambiguo -> excluido
- Ex-funcionario com saida confirmada -> elegivel
- 9 testes automatizados cobrindo todos os cenarios
- Ver `docs/business-rules.md` para detalhes completos

---

## Proximos Testes Sugeridos

1. `/linkedin/search/users` com `current_company` via URN `company:12999304` (1 credito)
   Objetivo: validar que o URN resolve corretamente onde o texto falhou
2. Alternativamente: `search_sql_users` com `current_company_id: ["12999304"]` (1 credito)
   Objetivo: testar endpoint mais granular, sem depender de auto-resolve

---

## Controle de Creditos

| # | Chamada | Endpoint | Creditos | Acumulado |
|---|---|---|---|---|
| 1 | Perfil completo | `/linkedin/user` | 1 | 1/8 |
| 2 | Busca por empresa (auto-resolve falhou) | `/linkedin/search/users` | 1 | 2/8 |
| 3 | Busca Push Matcha (past_company_id) | `search_sql_users` | 1 | 3/8 |
| 4 | Busca Push Matcha (any_company_id) | `search_sql_users` | 1 | 4/8 |
| - | Restam 4 creditos | | | 4/8 |

---

## Teste Real: `any_company_id` vs `past_company_id`

**Data:** 2026-10-28
**Status:** Sucesso. Hipotese confirmada.

### Comparacao direta

| Metrica | `past_company_id` | `any_company_id` |
|---|---|---|
| Total de resultados | 10 | 45 |
| Bruno Rohlfs (fundador) | Ausente | Presente |
| Funcionarios atuais da Push Matcha | Nenhum | Sim (Gabriel Wanderley, Sarah Sant'Anna, Julia Loyola, Bruno Rohlfs, Luca Renofio) |
| Candidato (Arthur Chaves) | Ausente | Presente (requer auto-exclusao) |
| Novos candidatos alem dos 10 originais | - | ~30 pessoas adicionais |

### Conclusao

`any_company_id` e o parametro correto para o motor de referencias. `past_company_id` filtrava indevidamente:
1. Fundadores e funcionarios atuais que conheceram o candidato
2. O proprio candidato (util para validacao, precisa ser excluido)

A seguranca continua garantida por RN-001: o filtro `excludeCurrentCoworkers()` exclui quem trabalha na empresa **atual do candidato** (Conta Simples), nao na empresa pesquisada.

### Acoes necessarias no motor

1. Substituir `past_company_id` por `any_company_id` em toda busca de empresa anterior
2. Adicionar auto-exclusao: remover o proprio candidato dos resultados (por URN)
3. Manter RN-001 inalterado
