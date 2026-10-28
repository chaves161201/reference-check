# Reference Check - Status Atual

**Atualizado em:** 2026-10-28
**Branch:** `claude/eloquent-edison-u3a1gi`
**PR:** chaves161201/reference-check#1

## Concluído

### Fase 1: Motor com dados mockados
- Motor de investigação implementado com 5 estágios sequenciais
- Fórmula de scoring auditada e aprovada (ver regras em `CLAUDE.md`)
- 7 pontos de correção da auditoria aplicados (commit `89045b3`)
- 72 testes passando em 4 suites (validator, investigation, date-utils, budget)
- 3 cenários simulados com `MockDataProvider`: empresa pequena, grande e múltiplas empresas
- 10 endpoints HDW descobertos via chamadas `discover` gratuitas

**Importante:** Fase 1 opera exclusivamente com dados mockados. Nenhuma chamada paga à API HDW foi executada. Os endpoints foram descobertos mas não validados em produção.

## Pendências

- [ ] Autorização do usuário para iniciar Fase 2 (chamadas pagas)
- [ ] Criação do `HdwDataProvider` (substitui `MockDataProvider`)
- [ ] Validação real dos 10 endpoints com dados de produção
- [ ] Conexão do motor ao frontend (Fase 3)
- [ ] Integração Claude API para NLP (Fase 4)

## Próximo passo

**Fase 2:** Criar `HdwDataProvider` implementando a interface `DataProvider`, substituindo os mocks por chamadas reais à API HDW/Anysite. Requer autorização explícita para consumo de créditos.

## Restrições ativas

- Nenhuma chamada paga sem autorização explícita
- Nenhum merge ou deploy sem autorização explícita
- `ANYSITE_API_KEY` somente via `process.env` (server-side)

## Referências

- Regras de negócio e decisões: `CLAUDE.md` (raiz do projeto)
- Código do motor: `src/lib/engine/`
- Testes: `src/lib/engine/__tests__/`
- Mock data: `src/lib/engine/mock-provider.ts`
