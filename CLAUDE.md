# CLAUDE.md - Reference Check

## Projeto
Plataforma que recebe URLs de perfis LinkedIn e identifica potenciais referências profissionais.

## Stack
- Next.js 16.4.3 (App Router), TypeScript strict, Tailwind CSS v4
- Vitest para testes
- HDW/Anysite API para dados LinkedIn (REST, auth via header `access-token`)
- Antes de escrever código Next.js, consultar `node_modules/next/dist/docs/`

## Status atual
- **Fase 1 concluída**: motor funciona exclusivamente com dados mockados (`MockDataProvider`)
- **Integração real com HDW não foi validada**: nenhuma chamada paga foi executada
- 72 testes passando (mock data), 0 falhas

## Regras de negócio aprovadas

### Scoring
- `Total = Identity * 1 + Professional * 1.5 + Relationship * 3` (max 22.5)
- R=0 limita total a max 7.5 (compatibilidade profissional sozinha não ranqueia alto)
- Título de liderança NÃO entra no score profissional
- Separação clara: Identity = visibilidade, Professional = co-presença, Relationship = conexão real

### Classificação (5 níveis, com evidência mínima obrigatória)
| Nível | Condições |
|---|---|
| confirmed-leader | pista explícita + título liderança + overlap >= 3m |
| likely-leader | título + overlap >= 3m + (pista OU strong >= 1) |
| same-team | overlap >= 3m + (strongModerate >= 2 OU (strongModerate >= 1 + pista)) |
| same-company | overlap >= 3m |
| insufficient-data | não atende critérios acima |

### Força de interação
- **strong**: comment, mention
- **moderate**: endorsement
- **weak**: reaction, post-interaction (nunca qualifica para same-team sozinha)

### Categorias de evidência
- **verified**: interações strong, dados confirmados de perfil
- **explicit-clue**: nome mencionado no texto do perfil-alvo
- **inferred**: interações moderate/weak, títulos de liderança
- **missing**: dados ausentes ou incompletos

### Overlap
- Mínimo 3 meses para considerar relação relevante
- `periodDescription` mostra interseção real: max(startA, startB) a min(endA, endB)
- Datas year-only = overlap não confirmado

### Investigação (5 estágios, ordem obrigatória)
1. Profile analysis: extrai pistas e identifica empresas
2. Evidence collection: endorsements, posts do alvo
3. Clue resolution: busca específica por nomes mencionados
4. **Clue validation**: valida candidatos de pistas ANTES da busca ampla
5. Company search expansion: busca genérica por empresa

Regra: investigação do perfil e pistas específicas sempre precedem busca ampla.

### Budget
- Max 36 créditos por query, típico 9-10
- `discover` = gratuito, `execute` = 1 crédito por chamada

## Segurança e autorizações
- `ANYSITE_API_KEY` exclusivamente via `process.env` (server-side)
- Nunca expor chave em frontend, logs ou mensagens de erro
- **Nenhuma chamada paga sem autorização explícita do usuário**
- **Nenhum merge ou deploy sem autorização explícita do usuário**

## HDW endpoints

**Status: descobertos via `discover` (gratuito). Nenhum foi testado com chamadas reais.**

Os endpoints abaixo foram confirmados como existentes na API via chamadas `discover` gratuitas. Isso NÃO significa que estão validados em produção. A validação real ocorrerá na Fase 2, com autorização explícita para consumo de créditos.

| Endpoint | Params chave | Status |
|---|---|---|
| /linkedin/user | user (alias/URL/URN) | descoberto |
| /linkedin/user/endorsers | urn (fsd_profile), count | descoberto |
| /linkedin/user/posts | urn, count, posted_after | descoberto |
| /linkedin/user/comments | urn, count | descoberto |
| /linkedin/user/reactions | urn, count | descoberto |
| /linkedin/search/users | first_name, last_name, current_company, count | descoberto |
| /linkedin/company | company (alias/URL/URN) | descoberto |
| /linkedin/post/comments | urn (activity), count | descoberto |
| /linkedin/post/reactions | urn (activity), count | descoberto |
| /linkedin/search/posts | keywords, mentioned, count | descoberto |

## Branch
- Desenvolvimento: `claude/eloquent-edison-u3a1gi`
- PR: chaves161201/reference-check#1

## Estrutura do motor
```
src/lib/engine/
  types.ts, interfaces.ts, date-utils.ts, budget.ts,
  profile-analyzer.ts, evidence-collector.ts, clue-resolver.ts,
  candidate-validator.ts, adaptive-expander.ts, investigation.ts,
  mock-provider.ts
  __tests__/ (72 testes, 4 suites)
```

## Fases
- [x] Fase 1: Motor com mock data (auditado, 72 testes passando)
- [ ] Fase 2: Substituir MockDataProvider por HdwDataProvider (requer autorização para chamadas pagas)
- [ ] Fase 3: Conectar motor ao frontend
- [ ] Fase 4: Integrar Claude API para NLP

## Instruções para agente
1. Ler este arquivo antes de cada tarefa
2. Consultar apenas arquivos necessários para a tarefa atual
3. Não recriar relatórios já documentados
4. Sinalizar conflitos com regras aprovadas antes de alterar código
5. Uma tarefa por vez, com escopo explícito
6. Sem chamadas pagas, merge ou deploy sem autorização
