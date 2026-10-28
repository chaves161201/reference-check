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

## Incompatibilidades: API Real vs Tipos do Motor

Ver secao abaixo.

---

## Proximos Testes Planejados

- `/linkedin/search/users` com filtro por empresa (Conta Simples)
- Custo estimado: 1 credito
- Objetivo: validar busca de colegas/ex-colegas para o fluxo de referencias

---

## Controle de Creditos

| Chamada | Endpoint | Creditos | Acumulado |
|---|---|---|---|
| 1 | `/linkedin/user` (perfil completo) | 1 | 1/8 |
| - | Proximo: `/linkedin/search/users` | ~1 (estimado) | 2/8 |
