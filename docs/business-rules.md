# Regras de Negocio - Reference Check

## RN-001: Exclusao de funcionarios da empresa atual

**Status:** Implementada
**Prioridade:** Inegociavel (regra eliminatoria)
**Arquivo:** `src/lib/filters.ts` -> `excludeCurrentCoworkers()`

### Definicao

Uma pessoa que ainda trabalha na mesma empresa em que o candidato trabalha atualmente NUNCA pode ser apresentada como referencia.

### Regras detalhadas

1. A empresa atual do candidato e identificada a partir da experiencia vigente (sem `endDate`).
2. Cada candidato a referencia e verificado quanto ao vinculo atual com essa mesma empresa.
3. Vinculo atual confirmado com a mesma empresa -> **excluido sempre**, sem excecoes.
4. Essa exclusao acontece **antes** de scoring, ranking e apresentacao no frontend.
5. Nao pode ser compensada por pontuacao alta, cargo de lideranca, endorsements ou qualquer outra evidencia.
6. Vale para todos os tipos de referencia: ex-liderancas, pares e todas as relacoes.
7. A exclusao nao se limita a empresa buscada. Se uma pessoa e encontrada por qualquer caminho (outra empresa, escola, interacao) mas trabalha atualmente na empresa do candidato, e excluida.
8. Se nao for possivel determinar com seguranca se a pessoa ainda trabalha na empresa do candidato, ela **nao e apresentada** como referencia.
9. Ex-funcionarios sao elegiveis, desde que a saida da empresa esteja confirmada (`endDate` preenchido).
10. A comparacao de empresa usa URN (confiavel), alias e nome normalizado (fallback), tratando variacoes de grafia.

### Matching de empresa

A funcao `isSameCompany()` em `src/lib/company-match.ts` compara empresas em tres niveis:

| Nivel | Metodo | Confiabilidade |
|---|---|---|
| 1 | URN identico (`company:12999304`) | Alta |
| 2 | Alias identico (`contasimples`) | Alta |
| 3 | Nome normalizado (lowercase, sem acentos, sem especiais) | Media |

Quando nenhum metodo produz resultado, retorna `null` (indeterminado) e a referencia e excluida.

### Cenarios cobertos por testes

| # | Cenario | Resultado |
|---|---|---|
| 1 | Funcionario atual da mesma empresa | Excluido |
| 2 | Ex-funcionario que saiu da empresa | Aceito |
| 3 | Pessoa de outra empresa | Aceito |
| 4 | Vinculo atual ambiguo (sem empresa definida) | Excluido |
| 5 | Encontrado por outra pista mas atualmente na empresa do candidato | Excluido |
| 6 | Todas as experiencias encerradas (sem empresa atual) | Aceito |
| 7 | Variacao de nome da empresa (case, acentos) | Excluido |
| 8 | Candidato sem empresa atual definida | Nenhum filtro aplicado |
| 9 | Mix de resultados (aceitos + excluidos) | Separacao correta |

### Ponto de aplicacao no pipeline

```
POST /api/references
  1. Validar URL
  2. Buscar perfil do candidato
  3. Extrair empresa atual (extractCurrentCompany)
  4. Buscar candidatos a referencia (qualquer fonte)
  5. >>> excludeCurrentCoworkers() <<<  OBRIGATORIO
  6. Scoring e ranking
  7. Retornar resultados
```

### Limitacoes conhecidas

1. **Dependencia de dados da API:** Se a API nao retornar `endDate` para uma experiencia vigente, a funcao `extractCurrentCompany` pode nao identificar a empresa correta.
2. **Nomes ambiguos:** Empresas com nomes muito genericos (ex: "Digital", "Solutions") podem gerar falsos positivos no match por nome.
3. **Subsidiarias e marcas:** "Conta Simples" e "Conta Simples Pagamentos Ltda" serao tratadas como a mesma empresa pelo match por nome, mas subsidiarias com nomes totalmente diferentes (ex: "CS Pay") nao serao detectadas sem URN.
4. **Perfis incompletos:** Pessoas sem experiencia listada e sem empresa atual definida serao excluidas por ambiguidade, o que pode gerar falsos negativos.
