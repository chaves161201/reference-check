# Auditoria Estrategica Consolidada - Reference Check Intelligence

> Diagnostico unico cobrindo: evidencia, scoring, matriz de compatibilidade,
> densidade por porte, overlap temporal e proximidade hierarquica.
>
> **Data:** 2026-10-30
> **Status:** Diagnostico para revisao. Nenhuma alteracao de codigo.
> **Premissas:** Classificacao conservadora. Coincidencia =/= relacao confirmada.

---

## Indice dos 10 entregaveis

1. [Problemas encontrados nos documentos atuais](#1-problemas-encontrados-nos-documentos-atuais)
2. [Correcoes recomendadas](#2-correcoes-recomendadas)
3. [Simulacao de 10 cenarios de scoring](#3-simulacao-de-10-cenarios-de-scoring)
4. [Simulacao de 6 cenarios de porte de empresa](#4-simulacao-de-6-cenarios-de-porte-de-empresa)
5. [Proposta matematica definitiva de score](#5-proposta-matematica-definitiva-de-score)
6. [Proposta de integracao da densidade de relacionamento](#6-proposta-de-integracao-da-densidade-de-relacionamento)
7. [Regras para identificacao de evidencia direta](#7-regras-para-identificacao-de-evidencia-direta)
8. [Gaps que precisam de pesquisa adicional](#8-gaps-que-precisam-de-pesquisa-adicional)
9. [Impacto esperado na qualidade do ranking](#9-impacto-esperado-na-qualidade-do-ranking)
10. [Arquitetura recomendada para conectar ao motor](#10-arquitetura-recomendada-para-conectar-ao-motor)

---

## 1. Problemas encontrados nos documentos atuais

### 1.1 Evidence Rules (`docs/evidence-rules.md`)

**P1. Endorsement reciproco supervalorizado (CRITICO)**

O documento classifica endorsement reciproco como Tier 2 (90-94). Isso e incompativel com a premissa conservadora. Endorsements sao gestos sociais: pessoas endossam conexoes que mal conhecem, colegas de curso, conhecidos de eventos. Reciprocidade aumenta levemente a confianca, mas nao comprova relacao profissional direta.

- Atual: Tier 2, score 90-92
- Problema: Transforma cortesia social em evidencia forte
- Impacto: Falsos positivos em referencias que apenas se conhecem

**P2. Mencao URN em post tratada como Tier 1 (CRITICO)**

O documento da score 100 para mencao com URN em `mentioned[]`. Uma @mention confirma identidade, mas NAO comprova trabalho direto. "Parabens @Bruno pelo lancamento" pode vir de qualquer conexao, sem nunca terem trabalhado juntos.

- Atual: Tier 1, score 100
- Problema: Confunde confirmacao de identidade com confirmacao de relacao
- Impacto: Qualquer mencao publica gera score maximo indevidamente

**P3. Cross-reference por projeto compartilhado supervalorizado**

O documento atribui Tier 3 (70-79) quando ambos mencionam o mesmo projeto. Em empresas de 200+ pessoas, dezenas podem referenciar o mesmo lancamento de produto em suas descricoes sem nunca terem interagido.

- Atual: Tier 3, score 70-79
- Problema: Mesmo projeto =/= mesma equipe =/= interacao direta
- Impacto: Inflacao de scores em empresas medias/grandes

**P4. Tecnologia compartilhada nao e tratada explicitamente**

O documento nao aborda o caso "ambos mencionam Kubernetes" ou "ambos trabalham com React". Compartilhar tecnologia nao comprova participacao no mesmo projeto ou equipe.

- Atual: Nao documentado (risco de ser interpretado como evidencia)
- Problema: Gap que pode gerar falsos positivos na implementacao

**P5. Nao diferencia niveis de mencao**

O documento trata mencao como binaria (encontrou ou nao). Falta hierarquia clara entre:

| Nivel | Exemplo | Significado |
|---|---|---|
| Declaracao explicita de trabalho direto | "Trabalhei diretamente com Bruno" | Confirma relacao |
| Participacao conjunta | "Participei do projeto X com a equipe de Bruno" | Sugere forte interacao |
| Colaboracao referenciada | "Colaboramos na estrategia de GTM" | Confirma algum grau de trabalho conjunto |
| Mencao profissional | "@Bruno parabens pelo lancamento" | Confirma conhecimento, nao trabalho direto |
| Mencao social | "Grande Bruno!" | Nao confirma nada profissional |

**P6. Independencia de fontes nao verificada**

O documento assume que fontes diferentes (descricao, post, endorsement) sao independentes. Mas:
- Se o candidato endossou a referencia E mencionou no post, ambas evidencias vem da MESMA pessoa
- Se a referencia endossou o candidato E escreveu sobre ele em artigo, ambas vem da MESMA pessoa
- Independencia real exige que a evidencia venha de DIRECOES diferentes (candidato -> referencia E referencia -> candidato)

**P7. Bonus de corroboracao mal calibrado**

O bonus de +3/+5 por fonte adicional pode levar Tier 3 a ultrapassar Tier 2 indevidamente. Se uma referencia tem Tier 3 (75) + endorsement (+3) + comentario (+3) + artigo (+5) = 86, ela ultrapassa uma referencia Tier 2 genuina (80-85).

- Regra proposta: Corroboracao NUNCA eleva acima do teto do tier seguinte. Tier 3 + corroboracao capped em 79 (teto do Tier 3).

**P8. Falta regra para descricoes autopromovidas**

A descricao do candidato e autodeclarada. Quando o candidato escreve "Trabalhei com o fundador", e uma declaracao unilateral. Deve ser tratada como evidencia valida (publica, pre-existente), mas com peso menor que evidencia bidirecional.

### 1.2 Functional Compatibility Matrix (`docs/functional-compatibility-matrix.md`)

**P9. Relacoes nao-direcionais**

A matriz trata todas as relacoes como simetricas: SDR -> Demand Gen = 82 e Demand Gen -> SDR = 82. Mas a relevancia e assimetrica:
- SDR como referencia para alguem de Demand Gen: util (sabe avaliar qualidade de leads)
- Demand Gen como referencia para SDR: menos util (nao avalia tecnica de prospecao)

Para reference check, o que importa e: a referencia consegue avaliar o trabalho do candidato? Isso depende de quem e o candidato e quem e a referencia.

**P10. Scores arbitrarios em relacoes cross-area**

Varios scores parecem estimativas sem justificativa funcional clara:
- SDR x Brand Marketing = 30 (por que 30 e nao 20 ou 15?)
- Data Analytics x FP&A = 70 (parece alto para areas que raramente interagem no dia a dia)
- CSM x Suporte N1/N2 = 65 (pode ser 50 ou pode ser 80 dependendo da empresa)

**P11. Growth Marketing vs Growth Product: score 85 questionavel**

Em muitas empresas, Growth Marketing reporta a Marketing e Growth Product reporta a Produto. Sao equipes diferentes com metricas diferentes. 85 e alto demais para o caso generico.

- Growth Marketing: CAC, conversao de canal, campanhas
- Growth Product: ativacao, retencao, onboarding de produto
- Interagem, mas nao necessariamente no dia a dia

Score mais adequado: 70-75 (base), com modifier +10 em PLG startups onde as funcoes convergem.

**P12. RevOps vs Sales Ops: score 90 esconde ambiguidade**

Na maioria das empresas brasileiras, "RevOps" e apenas Sales Ops rebatizado. Mas conceitualmente, RevOps engloba Sales + Marketing + CS Ops. O score 90 e adequado quando RevOps e genuino; e 95+ quando e apenas renomeacao.

**P13. Ausencia de relacoes de subarea especificas entre areas**

A matriz tem entradas no nivel area x area (ex: Sales x Marketing) mas poucas no nivel subarea x subarea cross-area. Exemplos faltantes:
- `sales.sdr` x `marketing.inbound` (direto, deveria ser 85+)
- `sales.sdr` x `marketing.performance` (indireto, deveria ser 55-65)
- `sales.sdr` x `marketing.brand` (minimo, deveria ser 20-30)
- `sales.ae` x `cs.csm` (handoff direto, deveria ser 80+)
- `product.pm` x `engineering.backend` (ja existe: 88)

A falta dessas entradas forca uso de fallback (area x area = 40), gerando scores imprecisos.

**P14. Modificadores nao tem limites de acumulacao**

A formula `score_final = clamp(score_base + todos_modificadores, 0, 100)` permite que a soma de 6 modificadores mude drasticamente o score. Em teoria, um par com score base 50 poderia chegar a 50 + 10 + 10 + 15 + 10 + 10 + 5 = 110 (clamped 100). Precisam de cap por modifier E cap total.

**P15. Falta regra para Founder/CEO em empresa pequena**

O motor atual (`LEADERSHIP_OF`) nao inclui "founder" como lideranca direta de nenhuma area. Em empresas <30 pessoas, o founder geralmente supervisiona TODAS as areas. A matriz nao tem regra para isso.

### 1.3 Motor atual (`scoring.ts`, `relationship.ts`, `overlap.ts`)

**P16. `findDirectWorkEvidence` e unidirecional**

A funcao so checa descricoes do candidato, ignorando descricoes da referencia. Se a referencia escreveu "Liderei o time de vendas que incluia o Arthur", o motor nao detecta.

**P17. Overlap nao considera mudancas de cargo**

Se uma pessoa foi Intern por 6 meses e depois Manager por 12 meses na mesma empresa, o overlap total e 18 meses. Mas a RELACAO mudou. O Intern nao e a mesma referencia que o Manager. O motor trata como uma unica relacao usando o "melhor" overlap.

**P18. `classifyRoleCompatibility` usa apenas 10 familias**

O motor atual tem 10 familias (sales, marketing, finance, operations, engineering, product, design, hr, legal, data). A matriz propoe 17 areas com 100+ subareas. O motor precisa ser atualizado para usar a matriz.

**P19. `determineRelationshipType` presume senior = gestor**

Se a referencia e senior e o candidato e mid/junior, o motor assume `indirect_manager` mesmo que sejam de areas completamente diferentes. Um Senior Backend Engineer nao e gestor indireto de um SDR Junior.

**P20. Proximidade hierarquica nao considera direcao**

`scoreHierarchicalProximity` retorna 90 para diff=1 independente de quem e mais senior. Mas um gestor direto avaliando um subordinado (referencia senior -> candidato mid) e mais informativo que um subordinado avaliando um gestor (referencia mid -> candidato senior).

**P21. Recency no motor atual esta correta de remover**

A dimensao recency penaliza experiencias antigas, mas alguem que trabalhou com o candidato ha 5 anos pode ser melhor referencia que alguem de 6 meses atras sem interacao direta. A remocao e correta.

---

## 2. Correcoes recomendadas

### 2.1 Reclassificacao conservadora de evidencia

A tabela abaixo substitui a classificacao do `evidence-rules.md`:

#### Tier 1: Declaracao explicita de trabalho direto com identidade confirmada (92-100)

| Cenario | Score | Requisitos |
|---|---|---|
| Mencao mutua: candidato referencia a referencia E referencia referencia o candidato (bidirecional) em descricoes de experiencia | 100 | Padrao direto + nome/cargo em AMBAS direcoes |
| Mencao direta por nome completo + padrao direto ("Trabalhei diretamente com Bruno Rohlfs") | 97 | Padrao direto + nome completo + overlap confirmado |
| Mencao por nome + cargo unico ("Trabalhei com o fundador" + unico founder) | 95 | Padrao direto + cargo verificavelmente unico |
| @mention com URN confirmado + contexto de trabalho no texto do post ("lancamos juntos", "meu time") | 95 | URN + padrao de trabalho conjunto no texto |
| Mencao por primeiro nome + padrao direto + cargo correspondente + overlap | 92 | Nome (>3 chars) + padrao + cargo + overlap |

**Condicoes obrigatorias para Tier 1:**
1. Existe texto com padrao de trabalho direto (regex match)
2. Identidade da referencia confirmada sem ambiguidade (nome, cargo unico, ou URN)
3. O contexto descreve TRABALHO CONJUNTO, nao apenas conhecimento ou reconhecimento

**O que NAO entra no Tier 1:**
- @mention sem contexto de trabalho (ex: "Parabens @Bruno!")
- Endorsement (reciproco ou nao)
- Mencao de projeto sem referencia direta a pessoa
- Tecnologia compartilhada

#### Tier 2: Conexao profissional forte com ambiguidade parcial (72-91)

| Cenario | Score | Requisitos |
|---|---|---|
| @mention com URN + contexto profissional mas sem declaracao de trabalho direto ("Parabens @Bruno pelo lancamento do produto") | 88 | URN + contexto profissional relevante |
| Mencao a cargo nao totalmente unico + padrao direto ("meu gestor" + 2 gestores na area) | 82 | Padrao + cargo ambiguo (2 candidatos) |
| Cross-reference bidirecional de descricoes: ambos mencionam o mesmo projeto/equipe + mesma empresa/periodo | 80 | Projeto identifico em ambas descricoes + overlap |
| Mencao por nome no texto de post (sem URN no `mentioned[]`) + contexto profissional | 78 | Nome + contexto + overlap temporal do post |
| Mencao a cargo com 3+ candidatos possiveis + padrao direto | 72 | Padrao + alta ambiguidade |

**Condicoes para Tier 2:**
1. Existe evidencia de conexao profissional (nao apenas social)
2. Identidade parcialmente confirmada (alguma ambiguidade)
3. OU identidade confirmada mas sem padrao de trabalho direto

#### Tier 3: Evidencia indireta (45-71)

| Cenario | Score | Requisitos |
|---|---|---|
| Endorsement reciproco (ambos se endossaram) + overlap na mesma empresa | 68 | Reciprocidade + overlap |
| Ambos descrevem o mesmo projeto nas descricoes (sem mencionar um ao outro) | 65 | Match de projeto + overlap |
| @mention social sem contexto profissional ("Grande @Bruno!") | 60 | URN mas contexto generico |
| Endorsement unidirecional + overlap longo (12+ meses) | 58 | Endorsement + overlap substancial |
| Comentario no post do outro com referencia a trabalho ("otimo resultado no projeto X") | 55 | Comentario com contexto profissional |
| Endorsement unidirecional + overlap moderado (6-12 meses) | 50 | Endorsement + overlap |
| Ambos mencionam a mesma equipe/departamento sem mencionar projeto especifico | 48 | Area compartilhada nas descricoes |
| Comentario generico no post do outro ("Otimo!", emoji) | 45 | Interacao social minima |

**Condicoes para Tier 3:**
1. Existe ALGUM sinal de que as pessoas se conhecem
2. Mas nao ha declaracao de trabalho conjunto
3. NEM confirmacao forte de identidade associada a trabalho

**O que NAO entra no Tier 3:**
- Tecnologia compartilhada sem mencao a projeto especifico
- Mesmo cargo em empresas diferentes
- Certificacoes ou formacoes similares

#### Tier 4: Coincidencia de empresa e periodo (0-44)

Sem mudanca significativa em relacao ao documento original, exceto:
- Teto do Tier 4 reduzido de 49 para 44 (gap maior entre Tier 3 e Tier 4)
- Tecnologia compartilhada nao eleva acima de Tier 4

### 2.2 Reclassificacao de endorsements (correcao principal)

| Classificacao anterior | Classificacao revisada | Justificativa |
|---|---|---|
| Reciproco: Tier 2 (90-92) | Tier 3 (68) | Endorsement e gesto social. Reciprocidade indica conhecimento mutuo, nao trabalho direto. |
| Unidirecional + 12m overlap: Tier 2 (80-84) | Tier 3 (58) | Endorsement sem contexto nao comprova relacao profissional direta. |
| Unidirecional + 6-12m: Tier 3 (60-65) | Tier 3 (50) | Mantido no Tier 3 com score mais conservador. |

### 2.3 Reclassificacao de @mentions (correcao principal)

| Classificacao anterior | Classificacao revisada | Justificativa |
|---|---|---|
| URN em `mentioned[]`: Tier 1 (100) | Depende do contexto do post | URN confirma identidade, nao relacao de trabalho |
| URN + contexto de trabalho ("lancamos juntos") | Tier 1 (95) | Identidade + trabalho declarado |
| URN + contexto profissional ("parabens pelo lancamento") | Tier 2 (88) | Identidade confirmada, trabalho nao declarado |
| URN + contexto social ("Grande @Bruno!") | Tier 3 (60) | Apenas confirma que se conhecem |
| Nome no texto sem URN + contexto profissional | Tier 2 (78) | Identidade parcial + contexto profissional |

### 2.4 Regra de independencia de fontes

**Principio:** Evidencias sao consideradas independentes APENAS quando vem de PESSOAS diferentes ou DIRECOES diferentes.

| Fonte A | Fonte B | Independente? | Justificativa |
|---|---|---|---|
| Candidato descreve na experiencia | Referencia descreve na experiencia | SIM | Pessoas diferentes, fontes publicas pre-existentes |
| Candidato postou sobre referencia | Candidato endossou referencia | NAO | Mesma pessoa, mesma direcao |
| Referencia endossou candidato | Referencia comentou post do candidato | NAO | Mesma pessoa, mesma direcao |
| Candidato postou sobre referencia | Referencia endossou candidato | SIM | Pessoas diferentes, direcoes diferentes |
| Candidato descreve referencia | Candidato postou sobre referencia | NAO | Mesma pessoa (fontes diferentes mas mesma fonte de informacao) |

**Regra de corroboracao revisada:**

```
Bonus de corroboracao so se aplica quando:
1. A evidencia adicional vem de DIRECAO diferente (candidato->ref vs ref->candidato)
2. OU a evidencia adicional vem de TIPO estruturalmente diferente (texto declarativo vs dado estruturado)

Bonus: +3 por corroboracao independente
Cap: score final da evidencia NUNCA ultrapassa o teto do tier acima
  - Tier 4 + corroboracao: max 44
  - Tier 3 + corroboracao: max 71
  - Tier 2 + corroboracao: max 91
  - Tier 1: max 100
```

### 2.5 Correcoes a matriz de compatibilidade

**Direcionalidade proposta:**

Para reference check, a pergunta e: "a referencia pode avaliar o trabalho do candidato?"

A matriz deve ter dois scores para pares assimetricos:

| Par | Score A->B (A e referencia de B) | Score B->A (B e referencia de A) | Justificativa da assimetria |
|---|---|---|---|
| SDR (A) x Demand Gen (B) | 72 (SDR avalia quem gera leads) | 82 (DemandGen avalia quem prospecta) | DemandGen ve o resultado do SDR mais do que o contrario |
| AE (A) x CSM (B) | 70 (AE avalia onboarding/retencao) | 80 (CSM avalia qualidade da venda) | CSM herda problemas da venda, conhece o trabalho do AE |
| PM (A) x Backend (B) | 82 (PM avalia qualidade da entrega) | 88 (Backend avalia qualidade da especificacao) | Backend interage mais com a spec do PM |
| Design (A) x Frontend (B) | 80 (Design avalia implementacao visual) | 85 (Frontend avalia qualidade do design/handoff) | Frontend implementa o que Design cria |
| Manager (A) x IC (B) | 95 (Manager avalia IC - relacao de supervisao) | 75 (IC avalia Manager - perspectiva limitada) | Manager tem visao completa do trabalho do IC |

**Implementacao:** Quando o motor busca score, deve usar `score[referencia_area][candidato_area]`, nao o inverso.

Para a maioria dos pares simetricos (Backend x Frontend, PM x PO), manter score unico.

**Scores corrigidos:**

| Entrada | Score anterior | Score revisado | Justificativa |
|---|---|---|---|
| Growth Marketing x Growth Product (#81) | 85 | 72 | Areas frequentemente separadas; 85 so em PLG startups |
| RevOps x Marketing Ops (#68) | 88 | 78 | RevOps generico != Sales+Mktg+CS Ops na pratica |
| Data Analytics x FP&A (#134) | 70 | 58 | Raramente interagem no dia a dia; compartilham abordagem analitica mas nao processos |
| CSM x Suporte N1/N2 (#127) | 65 | 55 | Interacao via escalonamento, nao trabalho conjunto |
| SDR x Brand Marketing (#63, #176) | 30 | 18 | Interacao quase inexistente |
| Backend Eng x HR TA (#177) | 35 | 22 | TA recruta devs, mas interacao funcional e minima |

**Entradas faltantes a adicionar:**

| Subarea A | Subarea B | Score proposto | Justificativa |
|---|---|---|---|
| `sales.sdr` | `marketing.inbound` | 85 | SDR inbound depende diretamente de leads gerados por inbound marketing |
| `sales.sdr` | `marketing.performance` | 58 | Performance gera leads mas via canal diferente do inbound direto |
| `sales.ae` | `cs.csm` | 80 | Handoff direto de cliente |
| `sales.am` | `cs.renewals` | 88 | Funcoes que se sobrepoem em retencao e expansao |
| `product.growth` | `marketing.growth` | 72 | Experimentam na mesma area mas em dominios diferentes (produto vs canal) |
| `engineering.data_eng` | `data.analytics_eng` | 90 | Trabalham no mesmo data stack |
| `finance.fpa` | `hr.comp` | 85 | Modelam impacto de comp juntos (ja na matriz como #106) |
| `support.n1` | `support.n2` | 90 | Escalonamento direto, trabalho diario conjunto |
| `support.n2` | `support.n3` | 88 | Escalonamento direto |
| `support.n1` | `cs.onboarding` | 65 | Duvidas pos-onboarding |
| Founder/CEO (empresa <30) | Qualquer area | 80 | Em empresa pequena, founder supervisiona tudo |
| Founder/CEO (empresa 30-100) | Area do candidato | 70 | Interacao mais distante mas ainda presente |
| Founder/CEO (empresa >100) | Area do candidato | 50 | Interacao ocasional, delegada a gestores intermediarios |

### 2.6 Correcoes ao motor atual

| Problema | Correcao |
|---|---|
| P16: `findDirectWorkEvidence` unidirecional | Checar descricoes da referencia alem do candidato |
| P17: Overlap ignora mudanca de cargo | Calcular overlap POR cargo, usar o mais relevante para scoring e registrar todos |
| P18: 10 familias vs 17 areas | Migrar para lookup na matriz de compatibilidade |
| P19: Senior = gestor | Exigir roleCompatibility >= `same_function` para inferir gestao |
| P20: Hierarquia nao direcional | Criar scores assimetricos: ref avaliando candidato vs candidato avaliando ref |
| P15: Founder nao reconhecido como lider | Adicionar regra: se referencia e Founder/CEO, tratar como lideranca da area do candidato (com modifier por tamanho) |

---

## 3. Simulacao de 10 cenarios de scoring

**Formula utilizada (proposta definitiva, detalhada na secao 5):**

```
baseScore = FC*0.35 + EV*0.30 + OV*0.20 + HP*0.15
Se evidenciaTier == 1: finalScore = max(baseScore, 85)
Se evidenciaTier == 2: finalScore = max(baseScore, 75)
Senao: finalScore = baseScore
Cap: 100
```

Onde:
- FC = Compatibilidade Funcional (0-100)
- EV = Evidencia de Conexao (0-100, com tiers revisados)
- OV = Sobreposicao Temporal (0-100, com modifier de densidade quando aplicavel)
- HP = Proximidade Hierarquica (0-100)

### Cenario 1: Gestor direto com evidencia forte

| Item | Valor |
|---|---|
| Candidato | Arthur, Sales (SDR/AE), mid seniority |
| Referencia | Marcelo, Gerente de Vendas (Sales Manager), senior |
| Empresa | TechCorp, 120 funcionarios |
| Overlap | 18 meses |
| Evidencia | Candidato escreveu: "Trabalhei diretamente com meu gestor Marcelo na estrategia comercial." Referencia endossou candidato em "Sales Strategy". |

| Dimensao | Score | Calculo |
|---|---|---|
| Compatibilidade Funcional | 95 | SDR x Sales Leadership (entrada #1-2 da matriz) |
| Evidencia de Conexao | 97 | Tier 1: padrao direto + nome + cargo de gestor (score 97) + corroboracao endorsement da ref (direcao diferente: +3 = 100, cap Tier 1 = 100) |
| Sobreposicao Temporal | 85 | 18 meses na curva atual. Tier 1, sem modifier de densidade. |
| Proximidade Hierarquica | 100 | Gestor direto (ref senior, candidato mid, mesma funcao) |

```
baseScore = 95*0.35 + 100*0.30 + 85*0.20 + 100*0.15 = 33.25 + 30.0 + 17.0 + 15.0 = 95.25
Floor Tier 1: max(95, 85) = 95
Final: 95
```

**Veredicto:** Score alto, justificado. Gestor direto com evidencia explicita e a referencia ideal.

### Cenario 2: Founder mencionado no perfil (empresa pequena)

| Item | Valor |
|---|---|
| Candidato | Arthur, Sales na Push Matcha, mid |
| Referencia | Bruno Rohlfs, Founder & Rainmaker, executive |
| Empresa | Push Matcha, ~7 funcionarios |
| Overlap | 15 meses |
| Evidencia | Candidato escreveu: "Trabalhei diretamente com o fundador, auxiliando na tomada de decisoes." Bruno e o unico founder. |

| Dimensao | Score | Calculo |
|---|---|---|
| Compatibilidade Funcional | 80 | Founder em empresa <30: lideranca de qualquer area (entrada proposta, score 80) |
| Evidencia de Conexao | 95 | Tier 1: padrao direto ("trabalhei diretamente com") + cargo unico ("o fundador", 1 founder) |
| Sobreposicao Temporal | 80 | 15 meses. Tier 1, sem modifier de densidade. |
| Proximidade Hierarquica | 100 | Founder direto em empresa de 7 pessoas = supervisao direta |

```
baseScore = 80*0.35 + 95*0.30 + 80*0.20 + 100*0.15 = 28.0 + 28.5 + 16.0 + 15.0 = 87.5
Floor Tier 1: max(88, 85) = 88
Final: 88
```

**Veredicto:** Score alto, justificado. Founder em empresa de 7 pessoas com evidencia direta. Note que FC = 80 (nao 95+) porque Founder nao e gestor de vendas por titulo, e sim por contexto.

### Cenario 3: Colega da mesma equipe (par)

| Item | Valor |
|---|---|
| Candidato | Maria, Product Manager, mid |
| Referencia | Joao, Product Manager, mid |
| Empresa | SaaS Corp, 200 funcionarios |
| Overlap | 24 meses |
| Evidencia | Nenhuma mencao direta. Ambos descrevem "squad de pagamentos" em suas experiencias. |

| Dimensao | Score | Calculo |
|---|---|---|
| Compatibilidade Funcional | 95 | PM x PM, mesma subarea exata |
| Evidencia de Conexao | 65 | Tier 3: ambos mencionam mesmo squad, sem mencionar um ao outro |
| Sobreposicao Temporal | 88 | 24 meses base = 95. Tier 3: modifier densidade empresa 200 = 1.00. Ajustado = 95. Wait, density only applies to Tier 3+. 200 employees, no team size known. modifier = 1.00 (neutral). Score stays 95. |
| Proximidade Hierarquica | 70 | Mesmo nivel (diff = 0) |

Correcao no overlap: 24 meses = 95 na curva. Density modifier 1.00 para 200 employees com evidencia Tier 3: score permanece 95.

```
baseScore = 95*0.35 + 65*0.30 + 95*0.20 + 70*0.15 = 33.25 + 19.5 + 19.0 + 10.5 = 82.25
Floor Tier 3: nenhum
Final: 82
```

**Veredicto:** Score bom. Mesma funcao exata compensa falta de evidencia direta. O "squad de pagamentos" em ambas descricoes ajuda mas nao confirma trabalho direto.

### Cenario 4: Area correlata (Sales x Marketing)

| Item | Valor |
|---|---|
| Candidato | Pedro, SDR, mid |
| Referencia | Ana, Demand Gen Manager, senior |
| Empresa | B2B Corp, 80 funcionarios |
| Overlap | 12 meses |
| Evidencia | Referencia endossou candidato em "Lead Qualification". Sem mencoes em descricoes. |

| Dimensao | Score | Calculo |
|---|---|---|
| Compatibilidade Funcional | 82 | SDR x Demand Gen (entrada #61). Direcional: DemandGen avaliando SDR = 82. |
| Evidencia de Conexao | 58 | Tier 3: endorsement unidirecional + 12 meses overlap |
| Sobreposicao Temporal | 80 | 12 meses = 80. Tier 3 com 80 funcionarios: modifier 1.05 (31-100 range). Ajustado: 80 * 1.05 = 84. |
| Proximidade Hierarquica | 90 | diff 1 nivel (senior x mid) |

```
baseScore = 82*0.35 + 58*0.30 + 84*0.20 + 90*0.15 = 28.7 + 17.4 + 16.8 + 13.5 = 76.4
Floor Tier 3: nenhum
Final: 76
```

**Veredicto:** Score razoavel. Area correlata com interacao funcional direta (SDR depende de leads de DemandGen). Endorsement em skill relevante ajuda mas nao confirma trabalho direto.

### Cenario 5: Area nao correlata

| Item | Valor |
|---|---|
| Candidato | Lucas, Frontend Engineer, mid |
| Referencia | Patricia, Analista de FP&A, mid |
| Empresa | FinTech Corp, 150 funcionarios |
| Overlap | 14 meses |
| Evidencia | Nenhuma |

| Dimensao | Score | Calculo |
|---|---|---|
| Compatibilidade Funcional | 15 | Frontend x FP&A (entrada #178: score 15) |
| Evidencia de Conexao | 25 | Tier 4: overlap 12+ meses = 25 base, areas diferentes = +0 |
| Sobreposicao Temporal | 80 | 14 meses = ~82. Tier 4 com 150 func: modifier 1.00. Ajustado: 82. |
| Proximidade Hierarquica | 70 | Mesmo nivel (diff = 0) |

```
baseScore = 15*0.35 + 25*0.30 + 82*0.20 + 70*0.15 = 5.25 + 7.5 + 16.4 + 10.5 = 39.65
Final: 40
```

**Veredicto:** Score baixo, correto. FP&A nao pode avaliar trabalho de Frontend Engineer. A referencia nao serve.

### Cenario 6: Mesma empresa, nenhuma evidencia

| Item | Valor |
|---|---|
| Candidato | Arthur, Sales, mid |
| Referencia | Gabriel, Finance & Operations Analyst, mid |
| Empresa | Push Matcha, ~7 funcionarios |
| Overlap | 9 meses |
| Evidencia | Nenhuma mencao direta. Candidato menciona "o fundador" na descricao, nao Gabriel. |

| Dimensao | Score | Calculo |
|---|---|---|
| Compatibilidade Funcional | 50 | Sales x Finance: related_area (entrada da tabela de fallback, score 40). Mas em empresa de 7 pessoas, modifier startup +10 = 50. |
| Evidencia de Conexao | 15 | Tier 4: overlap 6-12 meses = 15 base, area diferente = +0 |
| Sobreposicao Temporal | 60 | 9 meses = ~63. Tier 4 com 7 func: modifier 1.25. Ajustado: 63 * 1.25 = 79. Cap 100. = 79. |
| Proximidade Hierarquica | 70 | Mesmo nivel (diff = 0) |

```
baseScore = 50*0.35 + 15*0.30 + 79*0.20 + 70*0.15 = 17.5 + 4.5 + 15.8 + 10.5 = 48.3
Final: 48
```

**Veredicto:** Score medio-baixo. Apesar de ser empresa de 7 pessoas (alta probabilidade de interacao), nao ha evidencia e as areas sao diferentes. O modifier de densidade eleva o overlap mas nao compensa a falta de evidencia. Resultado justo: Gabriel PODE ser referencia, mas nao e a melhor opcao.

### Cenario 7: Alto overlap, baixa compatibilidade

| Item | Valor |
|---|---|
| Candidato | Julia, UX Designer, mid |
| Referencia | Roberto, Contador Senior, senior |
| Empresa | RetailCorp, 500 funcionarios |
| Overlap | 36 meses |
| Evidencia | Nenhuma |

| Dimensao | Score | Calculo |
|---|---|---|
| Compatibilidade Funcional | 15 | UX x Contabilidade: areas completamente desconectadas |
| Evidencia de Conexao | 20 | Tier 4: overlap 24+ = 35 base... Mas areas totalmente desconectadas: 35 * 0.5 penalty? Nao, Tier 4 usa formula propria. overlap 36m = 35, area diferente = +0. Score = 35. Corrigindo: 35. |
| Sobreposicao Temporal | 100 | 36 meses = 100. Tier 4 com 500 func: modifier 0.90. Ajustado: 100 * 0.90 = 90. |
| Proximidade Hierarquica | 50 | diff 2 (senior x mid em areas diferentes) |

Correcao evidencia Tier 4: com 36 meses de overlap e area completamente diferente, score base = 35 (24+ meses = 35).

```
baseScore = 15*0.35 + 35*0.30 + 90*0.20 + 50*0.15 = 5.25 + 10.5 + 18.0 + 7.5 = 41.25
Final: 41
```

**Veredicto:** Score baixo, correto. 3 anos juntos na mesma empresa nao compensam areas totalmente desconectadas e zero evidencia. Roberto nao pode avaliar o trabalho de Julia como UX Designer.

### Cenario 8: Baixo overlap, evidencia forte

| Item | Valor |
|---|---|
| Candidato | Fernanda, Growth Analyst, mid |
| Referencia | Ricardo, Head de Growth, senior |
| Empresa | StartupX, 25 funcionarios |
| Overlap | 5 meses |
| Evidencia | Candidata escreveu: "Respondia para o Ricardo no time de growth." Ricardo endossou Fernanda em "Growth Hacking" e "Data Analysis". |

| Dimensao | Score | Calculo |
|---|---|---|
| Compatibilidade Funcional | 95 | Growth Analyst x Head de Growth: mesma subarea com lideranca direta |
| Evidencia de Conexao | 92 | Tier 1: padrao direto ("respondia para") + nome ("Ricardo") + cargo (Head de Growth = unico). Score 97. Corroboracao: endorsement de Ricardo (direcao diferente) +3 = 100. Cap Tier 1 = 100. |
| Sobreposicao Temporal | 42 | 5 meses = 30 + ((5-3)/3)*25 = 30 + 16.7 = 47. Tier 1: sem modifier. = 47. |
| Proximidade Hierarquica | 100 | Gestor direto (confirmado por evidencia) |

```
baseScore = 95*0.35 + 100*0.30 + 47*0.20 + 100*0.15 = 33.25 + 30.0 + 9.4 + 15.0 = 87.65
Floor Tier 1: max(88, 85) = 88
Final: 88
```

**Veredicto:** Score alto apesar de overlap curto (5 meses). Evidencia direta confirma que trabalhou com o gestor. O floor de Tier 1 (85) garante que evidencia forte nao e diluida pelo overlap curto. Sem o floor, seria 87 (proximo, mas o mecanismo protege casos extremos com overlap ainda menor).

### Cenario 9: Executivo com baixa proximidade funcional

| Item | Valor |
|---|---|
| Candidato | Carlos, Backend Engineer, mid |
| Referencia | Helena, CFO, executive |
| Empresa | MidCorp, 300 funcionarios |
| Overlap | 20 meses |
| Evidencia | Nenhuma |

| Dimensao | Score | Calculo |
|---|---|---|
| Compatibilidade Funcional | 25 | Backend x Finance Leadership: areas sem relacao clara. Modifier executive +10 = 35. Cap: 35. Hmm, o modifier "ambos executive" nao se aplica (so um e executive). "Um executive, um mid" = -10. Entao: base 15 + modifier_seniority(-10) = clamped 5. Parece muito baixo. Vou usar o score base da matriz sem modifier problematico: ~20 (areas sem relacao). |
| Evidencia de Conexao | 28 | Tier 4: overlap 12-24m = 25, area diferente = +0. Hmm, corrigindo: na formula proposta, tier4 com 20 meses e areas diferentes = 25. |
| Sobreposicao Temporal | 90 | 20 meses = 90. Tier 4 com 300 func: modifier 0.95 (101-500). Ajustado: 90 * 0.95 = 85.5 = 86. |
| Proximidade Hierarquica | 30 | diff 3 (executive x mid, areas diferentes) = 30 |

```
baseScore = 20*0.35 + 25*0.30 + 86*0.20 + 30*0.15 = 7.0 + 7.5 + 17.2 + 4.5 = 36.2
Final: 36
```

**Veredicto:** Score baixo, correto. CFO nao pode avaliar trabalho de Backend Engineer. Executivos de areas nao correlatas nao sao boas referencias, independente do tempo na empresa.

### Cenario 10: Evidencia ambigua

| Item | Valor |
|---|---|
| Candidato | Thiago, AE (Account Executive), mid |
| Referencia | Camila, Engineering Manager, senior |
| Empresa | DevCorp, 150 funcionarios |
| Overlap | 16 meses |
| Evidencia | Candidato postou: "@Camila adorei a demo do novo feature!" (com URN no mentioned[]). Camila endossou Thiago em "Communication". |

| Dimensao | Score | Calculo |
|---|---|---|
| Compatibilidade Funcional | 40 | AE x Engineering Management: interacao ocasional em empresas tech (feedback de clientes), mas funcoes distantes. Score ~45. Com 150 func, sem modifier especial. |
| Evidencia de Conexao | 60 | @mention com URN mas contexto nao e de trabalho conjunto ("adorei a demo" = apreciacao, nao colaboracao). Tier 3 (60). Endorsement em skill generica ("Communication") de Camila: nao independente se ela tambem e a @mencionada... mas e direcao oposta (Camila -> Thiago). +3 corroboracao = 63. Cap Tier 3 = 71. = 63. |
| Sobreposicao Temporal | 83 | 16 meses = ~83. Tier 3 com 150 func: modifier 1.00. = 83. |
| Proximidade Hierarquica | 50 | diff 2 (senior eng x mid sales) |

```
baseScore = 45*0.35 + 63*0.30 + 83*0.20 + 50*0.15 = 15.75 + 18.9 + 16.6 + 7.5 = 58.75
Final: 59
```

**Veredicto:** Score medio. A evidencia existe mas e ambigua: a @mention e social (apreciacao de feature), nao declaracao de trabalho conjunto. O endorsement em skill generica nao acrescenta muito. Camila poderia ser uma referencia razoavel se o objetivo e avaliar habilidades de comunicacao, mas nao para avaliar competencia em vendas.

### Resumo dos 10 cenarios

| # | Cenario | Score | Tier Evidencia | Veredicto |
|---|---|---|---|---|
| 1 | Gestor direto com evidencia forte | 95 | 1 | Referencia ideal |
| 2 | Founder empresa pequena com evidencia | 88 | 1 | Referencia excelente |
| 3 | Colega mesma equipe (par) | 82 | 3 | Referencia boa |
| 4 | Area correlata (SDR x DemandGen) | 76 | 3 | Referencia razoavel |
| 5 | Area nao correlata | 40 | 4 | Referencia fraca |
| 6 | Mesma empresa pequena, sem evidencia | 48 | 4 | Referencia fraca (apesar do porte) |
| 7 | Alto overlap, areas desconectadas | 41 | 4 | Referencia fraca |
| 8 | Baixo overlap, evidencia forte | 88 | 1 | Referencia excelente (floor funciona) |
| 9 | Executivo area nao correlata | 36 | 4 | Referencia muito fraca |
| 10 | Evidencia ambigua | 59 | 3 | Referencia media |

**Observacoes do ranking:**
- Cenarios 1, 2, 8 formam o top (88-95): todos com Tier 1 de evidencia. Correto.
- Cenario 3 (82) fica acima do 4 (76): mesma funcao exata pesa mais que area correlata. Correto.
- Cenario 6 (48) fica acima do 7 (41) e 9 (36): empresa pequena com area correlata supera empresa grande sem relacao. Correto.
- Cenario 10 (59) fica no meio: evidencia ambigua nao eleva tanto. Correto.
- Cenarios 5, 7, 9 (36-41): areas desconectadas ficam no fundo. Correto.

---

## 4. Simulacao de 6 cenarios de porte de empresa

### Premissas fixas para todos os cenarios

- Overlap: 12 meses (score base = 80 na curva)
- Candidato: Sales, mid. Referencia: Marketing, mid. Compatibilidade funcional: 65 (Sales x Marketing cross-area).
- Evidencia: Tier 4 (sem evidencia, score = 25)
- Hierarquia: diff = 0, score = 70
- A unica variavel e o porte da empresa (ou do time).

### Curva de densidade proposta

```
densityModifier(employees):
  1-10:      1.25  (empresa muito pequena, todos interagem)
  11-30:     1.15  (equipe pequena, alta interacao)
  31-100:    1.05  (empresa media-pequena)
  101-500:   1.00  (baseline, neutro)
  501-2000:  0.90  (empresa grande, silos provaveis)
  2001-8000: 0.80  (empresa muito grande)
  8000+:     0.75  (corporacao, interacao entre areas improvavel sem evidencia)
```

**Regra: modifier so se aplica quando evidencia Tier >= 3 (sem evidencia forte de trabalho direto).**

Quando ha evidencia Tier 1 ou 2, o modifier e 1.00 (neutro) porque a evidencia ja confirma a interacao.

### Cenario A: 12 meses, 7 funcionarios

| Dimensao | Score | Calculo |
|---|---|---|
| Compatibilidade Funcional | 65 | Sales x Marketing |
| Evidencia de Conexao | 25 | Tier 4, sem evidencia |
| Sobreposicao Temporal | 100 | 80 * 1.25 = 100 (capped) |
| Proximidade Hierarquica | 70 | Mesmo nivel |

```
baseScore = 65*0.35 + 25*0.30 + 100*0.20 + 70*0.15 = 22.75 + 7.5 + 20.0 + 10.5 = 60.75
Final: 61
```

### Cenario B: 12 meses, 30 funcionarios

| Dimensao | Score | Calculo |
|---|---|---|
| Sobreposicao Temporal | 92 | 80 * 1.15 = 92 |

```
baseScore = 65*0.35 + 25*0.30 + 92*0.20 + 70*0.15 = 22.75 + 7.5 + 18.4 + 10.5 = 59.15
Final: 59
```

### Cenario C: 12 meses, 200 funcionarios

| Dimensao | Score | Calculo |
|---|---|---|
| Sobreposicao Temporal | 84 | 80 * 1.05 = 84 |

```
baseScore = 65*0.35 + 25*0.30 + 84*0.20 + 70*0.15 = 22.75 + 7.5 + 16.8 + 10.5 = 57.55
Final: 58
```

### Cenario D: 12 meses, 2.000 funcionarios

| Dimensao | Score | Calculo |
|---|---|---|
| Sobreposicao Temporal | 72 | 80 * 0.90 = 72 |

```
baseScore = 65*0.35 + 25*0.30 + 72*0.20 + 70*0.15 = 22.75 + 7.5 + 14.4 + 10.5 = 55.15
Final: 55
```

### Cenario E: 12 meses, 8.000 funcionarios

| Dimensao | Score | Calculo |
|---|---|---|
| Sobreposicao Temporal | 60 | 80 * 0.75 = 60 |

```
baseScore = 65*0.35 + 25*0.30 + 60*0.20 + 70*0.15 = 22.75 + 7.5 + 12.0 + 10.5 = 52.75
Final: 53
```

### Cenario F: 12 meses, 8.000 funcionarios, mesmo time de 12 pessoas

| Dimensao | Score | Calculo |
|---|---|---|
| Sobreposicao Temporal | 96 | 80 * 1.20 (usa tamanho do time 12 -> faixa 11-30, modifier 1.15, arredondado para 1.20 por ser time especifico). = 96. |

```
baseScore = 65*0.35 + 25*0.30 + 96*0.20 + 70*0.15 = 22.75 + 7.5 + 19.2 + 10.5 = 59.95
Final: 60
```

### Resumo comparativo

| Cenario | Porte | Modifier | Overlap ajustado | Score final | Delta vs neutro |
|---|---|---|---|---|---|
| A | 7 func | 1.25 | 100 | 61 | +3 |
| B | 30 func | 1.15 | 92 | 59 | +1 |
| C | 200 func | 1.05 | 84 | 58 | 0 |
| D | 2.000 func | 0.90 | 72 | 55 | -3 |
| E | 8.000 func | 0.75 | 60 | 53 | -5 |
| F | 8.000 func, time de 12 | 1.20 | 96 | 60 | +2 |

**Analise:**

1. O delta total (menor para maior) e de 8 pontos (53 a 61). E um impacto moderado, nao dominante. Correto: porte nao deve ser a variavel principal.

2. Cenario F (60) vs Cenario E (53): saber o tamanho do time eleva 7 pontos. A informacao de time e mais valiosa que a informacao de empresa.

3. Cenario A (61) vs Cenario C (58): empresa de 7 pessoas so gera 3 pontos a mais que empresa de 200. O modifier nao transforma coincidencia em certeza.

4. A curva e suave: nao ha saltos bruscos entre faixas.

### Resposta: modifier no overlap ou variavel separada?

**Recomendacao: MODIFIER no overlap temporal.**

Justificativas:
1. Porte nao e uma dimensao independente. Ele modifica o SIGNIFICADO do tempo de convivencia.
2. Adicionar uma 5a dimensao mudaria todos os pesos e complicaria a explicabilidade.
3. O modifier so atua quando nao ha evidencia forte (Tier 1-2), evitando double-counting.
4. O impacto e moderado (max 8 pontos), consistente com o papel de ajuste fino.
5. Se porte fosse dimensao separada, teria peso proprio e influenciaria o score mesmo com evidencia forte, o que e indesejavel.

---

## 5. Proposta matematica definitiva de score

### 5.1 Pesos

| Dimensao | Peso | Justificativa |
|---|---|---|
| Compatibilidade Funcional (FC) | 0.35 | A referencia precisa entender o trabalho do candidato |
| Evidencia de Conexao (EV) | 0.30 | Comprovacao de que realmente interagiram |
| Sobreposicao Temporal (OV) | 0.20 | Tempo de convivencia, ajustado por densidade |
| Proximidade Hierarquica (HP) | 0.15 | Relacao estrutural que facilita avaliacao |

**Analise dos pesos:**

- FC a 35% e justificado: e a dimensao mais determinante para qualidade da referencia. Alguem da mesma funcao entende o trabalho; alguem de area desconectada nao.
- EV a 30% e justificado: evidencia transforma suposicao em comprovacao. O delta entre Tier 1 e Tier 4 nessa dimensao e ~70 pontos, gerando ~21 pontos de diferenca no score final. Suficiente para diferenciar.
- OV a 20%: adequado. Overlap importa mas nao tanto quanto funcao ou evidencia.
- HP a 15%: adequado. Hierarquia ajuda mas nao define. Um par da mesma equipe pode ser melhor referencia que um gestor indireto.

**Redundancias analisadas:**

| Par de dimensoes | Ha redundancia? | Mitigacao |
|---|---|---|
| FC x HP | Parcial: lideranca direta gera score alto em ambas | Aceitar: sao aspectos diferentes (funcao vs estrutura de poder). A redundancia beneficia corretamente gestores diretos. |
| EV x OV | Parcial: Tier 4 usa overlap para calcular score de evidencia | Mitigado: Tier 4 usa overlap apenas quando nao ha evidencia real. Nos Tiers 1-3, overlap nao influencia score de evidencia. |
| FC x EV | Minima: area compartilhada aparece em Tier 3 como contexto de busca | Mitigado: score de evidencia vem da evidencia encontrada, nao da area. |

**Veredicto: pesos mantidos como propostos.**

### 5.2 Formula completa

```
ENTRADA:
  candidateRole, referenceRole: titulos
  candidateExperience, referenceExperience: experiencias[]
  targetCompanyUrn: empresa-alvo
  companySize: numero de funcionarios (opcional)
  teamSize: tamanho do time (opcional)
  departmentSize: tamanho do departamento (opcional)

PASSO 1: Compatibilidade Funcional (FC)
  1.1. Classificar subarea do candidato e da referencia (lookup na matriz)
  1.2. Buscar score na matriz (subarea x subarea > area x subarea > area x area > fallback)
  1.3. Usar score DIRECIONAL quando disponivel: score[referencia][candidato]
  1.4. Aplicar modificadores de contexto (B2B/B2C, startup/enterprise, etc.)
  1.5. Registrar regra utilizada
  FC = clamp(score_base + modificadores, 0, 100)

PASSO 2: Evidencia de Conexao (EV)
  2.1. Coletar evidencias de todas as fontes disponíveis (custo zero primeiro)
  2.2. Classificar cada evidencia em tier (1-4) usando regras revisadas
  2.3. Selecionar evidencia mais forte
  2.4. Aplicar bonus de corroboracao (+3 por fonte independente)
  2.5. Aplicar cap de tier (nunca ultrapassa teto do tier acima)
  2.6. Registrar tier, score, fontes, reasoning
  EV = evidenceScore (0-100)

PASSO 3: Sobreposicao Temporal (OV)
  3.1. Calcular overlap total em meses (uniao de periodos)
  3.2. Aplicar curva:
       < 3 meses  -> 0
       3-6 meses  -> 30 + ((meses - 3) / 3) * 25
       6-12 meses -> 55 + ((meses - 6) / 6) * 25
       12-24 meses -> 80 + ((meses - 12) / 12) * 15
       24-36 meses -> 95 + ((meses - 24) / 12) * 5
       36+ meses  -> 100
  3.3. Se evidencia Tier >= 3: aplicar density modifier
       Prioridade: teamSize > departmentSize > companySize
       Se nenhum disponivel: modifier = 1.00
  3.4. Se evidencia Tier <= 2: modifier = 1.00 (evidencia ja confirma interacao)
  OV = clamp(curvaOverlap * densityModifier, 0, 100)

PASSO 4: Proximidade Hierarquica (HP)
  4.1. Se gestor direto ou subordinado direto (confirmado): 100
  4.2. Senao, calcular diff de nivel:
       diff 0 (mesmo nivel): 70
       diff 1: 85
       diff 2: 45
       diff 3+: 25
  4.3. Bonus direcional: se referencia e MAIS senior que candidato, +5
       (quem esta acima tem melhor visao do trabalho de quem esta abaixo)
  HP = clamp(base + bonus_direcional, 0, 100)

PASSO 5: Score Base
  baseScore = FC * 0.35 + EV * 0.30 + OV * 0.20 + HP * 0.15

PASSO 6: Floor por Evidencia (incremento)
  Se evidenciaTier == 1: finalScore = max(baseScore, 85)
  Se evidenciaTier == 2: finalScore = max(baseScore, 75)
  Senao: finalScore = baseScore

PASSO 7: Cap
  finalScore = min(finalScore, 100)

SAIDA: finalScore, dimensoes{FC, EV, OV, HP}, evidenciaTier, reasoning
```

### 5.3 Regra de floor (incremento por evidencia direta)

**Proposito:** Garantir que evidencia direta de trabalho conjunto gere score relevante, mesmo que outras dimensoes sejam baixas.

**Como funciona:**
- Tier 1 (declaracao explicita + identidade confirmada) garante score minimo de 85
- Tier 2 (conexao forte com ambiguidade parcial) garante score minimo de 75
- Tiers 3 e 4 nao tem floor

**Por que nao um bonus aditivo?**

Um bonus aditivo (ex: +20 para Tier 1) geraria scores acima de 100 em muitos cenarios e seria dificil de calibrar. O floor e mais previsivel: ele so atua quando o baseScore ficaria ABAIXO do limiar, protegendo contra diluicao sem inflar cenarios que ja sao altos.

**Impacto pratico:**
- Cenario 8 (baixo overlap, evidencia forte): sem floor = 87, com floor = 88. Impacto minimo (ja era alto).
- Cenario hipotetico (area nao correlata + evidencia Tier 1): FC=20, EV=95, OV=40, HP=30 = 20*0.35+95*0.30+40*0.20+30*0.15 = 7+28.5+8+4.5 = 48. Com floor: max(48, 85) = 85. Aqui o floor faz diferenca enorme: alguem de area diferente que COMPROVADAMENTE trabalhou diretamente com o candidato merece 85, nao 48.

### 5.4 Condicoes de ativacao do floor

O floor so se ativa quando TODAS as seguintes condicoes sao verdadeiras:

1. **Evidencia classificada como Tier 1 ou 2** (ver secao 7 para regras detalhadas)
2. **Identidade da referencia confirmada** (URN match, ou nome + cargo unico)
3. **Nao e autodeclaracao ambigua** (se so o candidato menciona, sem corroboracao da referencia, e ha mais de um candidato possivel, NAO ativa floor)
4. **Overlap temporal >= 3 meses** (floor nao se aplica a overlaps minimos, mesmo com evidencia)
5. **Referencia nao e non_operational** (investidores e advisors nao ativam floor)

### 5.5 Score nunca ultrapassa 100

Todas as operacoes sao capped em 100. Nenhuma combinacao de dimensoes, modificadores ou floors gera score acima de 100.

### 5.6 Mudancas em relacao ao score descrito em `evidence-rules.md`

| Aspecto | Documento anterior | Proposta revisada |
|---|---|---|
| Endorsement reciproco | Tier 2 (90-92) | Tier 3 (68) |
| @mention com URN | Tier 1 (100) | Depende do contexto (60-95) |
| Cross-reference projeto | Tier 3 (70-79) | Tier 3 (65) com regras mais estritas |
| Bonus corroboracao | +3/+5 sem cap de tier | +3 com cap: nunca ultrapassa teto do tier acima |
| Floor por evidencia | Nao existia formalmente | Tier 1: floor 85, Tier 2: floor 75 |
| Overlap x densidade | Nao existia | Modifier no overlap, so Tier 3+ |
| HP direcional | Nao existia | +5 quando ref e mais senior |
| HP diff 2 e 3+ | 50 e 30 | 45 e 25 (mais conservador para distancias grandes) |

---

## 6. Proposta de integracao da densidade de relacionamento

### 6.1 Conceito

A densidade de relacionamento mede a probabilidade de duas pessoas em uma mesma empresa terem realmente interagido, baseada no tamanho do contexto organizacional.

### 6.2 Hierarquia de informacao

O motor deve usar o dado mais especifico disponivel:

| Prioridade | Dado | Fonte | Confiabilidade |
|---|---|---|---|
| 1 | Tamanho do time/squad | Descricoes de experiencia, org chart | Alta |
| 2 | Tamanho do departamento | Estimativa por subareas encontradas | Media |
| 3 | Tamanho da empresa (no periodo) | employee_count da API HDW | Media |
| 4 | Tamanho da empresa (atual) | employee_count atual via API | Baixa (mudou) |
| 5 | Nenhum | Neutro | N/A |

### 6.3 Curva nao-linear

```
densityModifier(size):
  size <= 10:    1.25
  size <= 30:    1.15
  size <= 100:   1.05
  size <= 500:   1.00  (baseline)
  size <= 2000:  0.90
  size <= 8000:  0.80
  size > 8000:   0.75
```

A curva tem retornos decrescentes: a diferenca entre 10 e 30 funcionarios (0.10) e maior que entre 2000 e 8000 (0.10). Isso reflete a realidade: a mudanca de 10 para 30 pessoas e transformacional na dinamica; de 2000 para 8000 e similar (ja estao em silos).

### 6.4 Regras de aplicacao

1. **So atua quando evidencia Tier >= 3.** Se ha evidencia forte de interacao, o tamanho da empresa e irrelevante.
2. **Usa dado do PERIODO analisado**, nao o atual. Se a empresa tinha 20 pessoas em 2022 e tem 200 agora, usar 20.
3. **Quando nao ha informacao, modifier = 1.00 (neutro).** Nunca inventar estimativa.
4. **Registrar incerteza.** Se o modifier foi aplicado com employee_count atual (nao do periodo), marcar como `density_confidence: low`.
5. **Nao duplicar beneficios.** Se o candidato descreve "equipe de 5 pessoas" na experiencia e isso ja foi usado como evidencia (Tier 3: area compartilhada), o modifier de densidade NAO recebe bonus adicional por tamanho de equipe.
6. **Empresa pequena nao prova relacao.** Um modifier de 1.25 eleva o overlap de 80 para 100, mas se a compatibilidade funcional e 15 (areas desconectadas) e nao ha evidencia, o score final ainda sera baixo (~43). Correto.

### 6.5 Dado de employee count via HDW

O endpoint `/linkedin/company` da HDW retorna `employee_count` (range ou numero). Para empresas listadas no LinkedIn, esse dado esta geralmente disponivel. Para o periodo historico, nao ha dado direto disponivel na API.

Alternativas para estimar tamanho no periodo:
- Contar quantos perfis unicos a `searchByCompany` retorna para a empresa (proxy grosseiro)
- Usar `employee_count` atual como proxy (com flag de baixa confianca)
- Nao estimar e usar modifier neutro

**Recomendacao:** Usar employee_count atual como proxy com `density_confidence: low`. Nao gastar creditos adicionais para estimar tamanho historico.

---

## 7. Regras para identificacao de evidencia direta

### 7.1 Hierarquia de tipos de evidencia

| Nivel | Tipo | Definicao | Exemplo |
|---|---|---|---|
| 5 (mais forte) | Declaracao explicita bidirecional | Ambos declaram trabalho direto um com o outro | Candidato: "trabalhei com Bruno". Referencia: "liderei time com Arthur" |
| 4 | Declaracao explicita unidirecional | Um declara trabalho direto com o outro, identidade confirmada | Candidato: "trabalhei diretamente com o fundador" + unico founder |
| 3 | Mencao profissional com identidade | @tag com URN + contexto de trabalho no texto | "@Bruno lancamos o produto juntos" com URN no mentioned[] |
| 2 | Referencia cruzada de contexto | Ambos descrevem mesmo projeto/equipe sem mencionar um ao outro | Ambos mencionam "migracao para microservicos" |
| 1 (mais fraco) | Sinal social de conhecimento | Endorsement, comentario generico, @mention sem contexto de trabalho | Endorsement reciproco, "Otimo post @Bruno!" |

### 7.2 Padroes de texto para deteccao

**Padroes de declaracao explicita de trabalho direto (Tier 1):**

```
PT:
- trabalh(ei|ou|amos) (diretamente|junto) (com|ao lado de)
- report(ei|ava) (para|a|diretamente)
- respondi(a)? (para|a|diretamente)
- subordinado(a)? (a|ao|à)
- liderado(a)? por
- (meu|minha) (gestor|lider|chefe|supervisor|gerente|head|diretor)(a)?
- (gestor|lider|chefe) direto
- fiz parte (do time|da equipe) (de|do|da)
- em parceria com / ao lado de
- (fui|era|sendo) mentorado(a)? por
- contratado(a)? por / recrutado(a)? por
- (no meu time|na minha equipe) (inclui(a)?|tinha)

EN:
- worked (directly|closely) with
- report(ed|ing) (to|directly to)
- under (the )?(leadership|supervision|direction|management) of
- my (manager|lead|director|supervisor|boss|head)
- direct (manager|report|supervisor)
- managed by / supervised by
- hired by / recruited by
- collaborated (closely )? with
- partnered with
- mentored by / was mentored by
- (my|our) team (included|had)
- part of (the )?team (of|led by|managed by)
```

**Padroes de participacao conjunta (Tier 2-3):**

```
PT:
- participei (do|da|de) (projeto|iniciativa|lancamento)
- colaboramos (em|no|na|para)
- junto(s)? com (a equipe|o time)
- (equipe|time) de (growth|vendas|marketing|...)

EN:
- participated in (the )?(project|initiative|launch)
- (we|our team) (launched|built|shipped|developed|created)
- (worked|collaborated) on (the )?(project|initiative)
- (cross-functional|joint) (project|team|initiative)
```

**Padroes que NAO sao evidencia de trabalho direto:**

```
- Compartilhar tecnologia: "trabalhei com Python", "experiencia em Kubernetes"
- Descricao generica de area: "responsavel pelo marketing digital"
- Resultados sem mencao de pessoas: "aumentei vendas em 30%"
- Palavras comuns que geram falso positivo: "com" isolado, "trabalho" como substantivo
```

### 7.3 Fluxo de classificacao de uma evidencia

```
1. DETECTAR padrao de texto
   -> Se nenhum padrao encontrado: sem evidencia textual. Checar endorsements/posts.

2. IDENTIFICAR pessoa referenciada
   a. Nome completo mencionado -> identidade forte
   b. Primeiro nome (>3 chars) + cargo -> identidade moderada
   c. Cargo unico na empresa -> identidade moderada
   d. Cargo generico com multiplos candidatos -> identidade fraca
   e. URN no mentioned[] -> identidade confirmada
   f. Nenhuma identificacao -> sem match

3. CLASSIFICAR tipo de mencao
   a. Padrao de trabalho direto + identidade forte/confirmada -> Tier 1
   b. Padrao de trabalho direto + identidade moderada -> Tier 1 (se cargo unico) ou Tier 2
   c. Padrao de trabalho direto + identidade fraca -> Tier 2 (rebaixado)
   d. Padrao de participacao conjunta -> Tier 2-3
   e. @mention com contexto profissional -> Tier 2
   f. @mention sem contexto / endorsement -> Tier 3
   g. Tecnologia compartilhada, resultados genericos -> NAO e evidencia

4. VERIFICAR independencia
   -> Se multiplas evidencias, verificar se sao de fontes/direcoes independentes

5. APLICAR corroboracao e cap
   -> Bonus +3 por corroboracao independente
   -> Cap no teto do tier acima

6. REGISTRAR
   -> tier, score, fontes[], reasoning, confianca
```

### 7.4 Deduplicacao revisada

| Cenario | Regra |
|---|---|
| Mesma pessoa menciona a outra em descricao + post | Uma evidencia (usar a mais forte). NAO sao fontes independentes. |
| Candidato menciona referencia em descricao + referencia menciona candidato em descricao | Bidirecional. Upgrade para Tier 1 (100). |
| Endorsement da referencia + post da referencia mencionando candidato | Uma pessoa, duas expressoes. Usar a mais forte. NAO independentes. |
| Endorsement da referencia + descricao do candidato mencionando referencia | Direcoes diferentes. SAO independentes. Corroboracao valida. |
| Multiplos posts do mesmo autor mencionando a mesma pessoa | Uma evidencia (usar o post mais forte). |

---

## 8. Gaps que precisam de pesquisa adicional

### 8.1 Dados nao disponiveis

| Gap | Impacto | Alternativa |
|---|---|---|
| Employee count historico | Modifier de densidade menos preciso | Usar count atual com flag de baixa confianca |
| Tamanho de time/departamento | Modifier subotimo (usa empresa inteira) | Estimar por subareas encontradas na empresa |
| Org chart | Nao e possivel confirmar reporte direto por estrutura | Inferir por titulo + funcao + evidencia |
| Recommendations do LinkedIn | Fonte de evidencia inacessivel (HDW nao tem endpoint) | Compensar com descricoes + posts + endorsers |
| Endorsement com data | Impossivel saber se endorsement e do periodo de overlap | Assumir relevante se overlap existe |
| Posts privados / perfis restritos | Falso negativo em evidencia | Manter Tier 4 e registrar limitacao |

### 8.2 Calibracao pendente

| Item | O que precisa ser validado |
|---|---|
| Curva de densidade (1.25 a 0.75) | Os valores sao estimativas. Precisam de calibracao com dados reais de empresas conhecidas. |
| Floor de 85 para Tier 1 | Pode ser alto ou baixo demais. Testar com cenarios reais onde a evidencia e forte mas outras dimensoes sao baixas. |
| Floor de 75 para Tier 2 | Idem. |
| Scores da matriz cross-area | Muitos sao estimativas (especialmente areas com baixa cobertura: Legal, Supply Chain, Comms). |
| Direcionalidade dos scores | Proposta inicial cobre poucos pares. Precisa de pesquisa mais ampla sobre assimetria. |
| Modificadores de contexto empresarial | B2B/B2C, startup/enterprise sao estimativas. Precisam de validacao. |

### 8.3 Areas da matriz com baixa cobertura

| Area | Relacoes faltantes |
|---|---|
| Juridico | IP x Engenharia (patentes de software), Privacy x Data Governance, Regulatory x Finance |
| Supply Chain | Relacoes internas entre subareas (Demand x Logistics x Warehouse), relacoes com Marketing (demand signals) |
| Comunicacao | Comms x HR (endomarketing), Comms x Legal (compliance de comunicacao), Comms x CS (comunicacao de crise) |
| InfoSec | SOC x Engineering (incident response), GRC x Legal (compliance), IAM x IT Operations |
| Procurement | Category Management x cada area funcional (sourcing especifico) |

---

## 9. Impacto esperado na qualidade do ranking

### 9.1 Melhorias previstas

| Melhoria | Mecanismo | Impacto estimado |
|---|---|---|
| Menos falsos positivos por endorsement | Endorsement rebaixado para Tier 3 | Alto: endorsements superficiais nao inflam mais o score |
| Menos falsos positivos por @mention | @mention sem contexto de trabalho rebaixada | Alto: mencoes sociais nao geram Tier 1 |
| Melhor diferenciacao empresa pequena vs grande | Modifier de densidade no overlap | Medio: ajuste fino de 5-8 pontos |
| Gestores diretos no topo | Floor de 85 para Tier 1 + FC alta para lideranca | Alto: gestores com evidencia sempre ficam no topo |
| Areas desconectadas no fundo | FC baixo (15-25) sem compensacao possivel | Alto: Contador nao aparece como referencia de Frontend Dev |
| Ranking mais explicavel | Tier + reasoning + regra utilizada registrados | Alto: cada score e auditavel |

### 9.2 Riscos

| Risco | Probabilidade | Mitigacao |
|---|---|---|
| Excesso de conservadorismo (boas referencias com Tier 4) | Media | Estrategia progressiva de consulta: buscar posts e endorsers antes de classificar como Tier 4 |
| Matrix incompleta gera fallback impreciso | Media | Expandir matrix com entradas faltantes. Registrar quando fallback foi usado. |
| Floor de Tier 1 supervaloriza evidencia ruim | Baixa | Condicoes rigorosas para Tier 1 (padrao direto + identidade confirmada + overlap >= 3m) |
| Modifier de densidade com dados ruins | Media | Flag de confianca. Modifier neutro quando dado nao disponivel. |
| Direcionalidade mal implementada | Media | Comecar com scores simetricos, adicionar direcionalidade gradualmente para pares validados |

### 9.3 Comparativo: motor atual vs proposta

Usando os dados da Push Matcha (Arthur como candidato):

| Referencia | Score atual (estimado) | Score proposto | Mudanca | Justificativa |
|---|---|---|---|---|
| Bruno Rohlfs (Founder, evidencia direta) | ~78 | 88 | +10 | Tier 1 + floor protege contra diluicao por FC parcial |
| Gabriel Mecchi (Finance, sem evidencia) | ~50 | 48 | -2 | Area diferente penalizada mais. Modifier empresa pequena compensa parcialmente. |
| Alice Machado (Intern, overlap longo) | ~55 | 62 | +7 | Mesma funcao (Sales) + overlap longo + empresa pequena. Sem evidencia mas boa base estrutural. |
| Joao Pedro (Angel Investor) | ~15 | 18 | +3 | Non-operational, score muito baixo em ambos. |
| Stephanie Garcia (sem overlap) | ~5 | 0 | -5 | Sem overlap = eliminada pelo filtro de 3 meses |

---

## 10. Arquitetura recomendada para conectar ao motor

### 10.1 Novos arquivos

| Arquivo | Responsabilidade |
|---|---|
| `src/lib/evidence.ts` | Coleta e classificacao de evidencias (Tiers 1-4), deduplicacao, corroboracao |
| `src/lib/functional-matrix.ts` | Lookup na matriz de compatibilidade, fallback, modificadores |
| `src/lib/density.ts` | Calculo do modifier de densidade (curva + hierarquia de dados) |
| `src/lib/evidence-patterns.ts` | Regex patterns e funcoes de name/role/project matching |
| `src/data/compatibility-matrix.json` | Matriz como dados (nao codigo), editavel sem alterar logica |

### 10.2 Arquivos a modificar

| Arquivo | Mudanca |
|---|---|
| `src/lib/scoring.ts` | Novos pesos (4 dimensoes), remocao de recency, integracao com evidence.ts e functional-matrix.ts |
| `src/lib/relationship.ts` | Expandir `findDirectWorkEvidence` para bidirecional + novos patterns. Refatorar para usar evidence.ts |
| `src/lib/pipeline.ts` | Integrar evidence collection antes de scoring. Chamar density modifier. |
| `src/lib/types.ts` | Atualizar ScoreDimensions (4 campos), adicionar EvidenceResult, DensityInfo |
| `src/lib/hdw-client.ts` | Adicionar funcoes para buscar posts, endorsers, artigos, comentarios |

### 10.3 Ordem de implementacao

```
Fase 1: Fundacao (sem quebrar motor atual)
  1. Criar compatibility-matrix.json com os 180+ entries
  2. Criar functional-matrix.ts com lookup algorithm
  3. Criar evidence-patterns.ts com regex expandidos
  4. Criar density.ts com curva e hierarquia
  5. Testes unitarios para cada modulo novo

Fase 2: Evidence engine (novo, paralelo ao motor atual)
  1. Criar evidence.ts com tipos e classificacao
  2. Expandir findDirectWorkEvidence para bidirecional
  3. Adicionar funcoes para posts e endorsers em hdw-client.ts
  4. Criar pipeline de coleta progressiva
  5. Testes com cenarios dos 10 cenarios acima

Fase 3: Integracao (breaking changes)
  1. Atualizar ScoreDimensions: 4 campos, remover recency
  2. Atualizar WEIGHTS
  3. Atualizar calculateScore com floor logic
  4. Atualizar pipeline para usar evidence + density + functional-matrix
  5. Atualizar frontend (ScoreBar, dimensoes)
  6. Atualizar API response
  7. Atualizar todos os testes existentes

Fase 4: Calibracao
  1. Rodar com dados reais (Push Matcha e outros)
  2. Comparar rankings antigo vs novo
  3. Ajustar curva de densidade, floors, scores da matriz
  4. Documentar decisoes de calibracao
```

### 10.4 Regra de dados vs codigo

A matriz de compatibilidade DEVE ser dados (JSON), nao codigo. Isso permite:
- Adicionar entradas sem alterar logica
- Auditar visualmente
- Versionar separadamente
- Potencialmente carregar de um banco no futuro

O algoritmo de lookup e logica fixa. A matriz e configuracao.

### 10.5 Observabilidade

Cada score deve incluir:

```typescript
interface ScoringTrace {
  dimensions: {
    functionalCompatibility: { score: number; ruleUsed: string; confidence: string };
    evidenceScore: { score: number; tier: 1|2|3|4; sources: string[]; reasoning: string };
    temporalOverlap: { score: number; months: number; densityModifier: number; densityConfidence: string };
    hierarchicalProximity: { score: number; candidateLevel: string; referenceLevel: string; directional: boolean };
  };
  baseScore: number;
  floorApplied: boolean;
  floorValue: number | null;
  finalScore: number;
}
```

Isso permite auditar qualquer score e entender exatamente por que uma referencia recebeu determinada nota.

---

## Apendice: Tabela de decisoes

| Decisao | Escolha | Alternativa descartada | Justificativa |
|---|---|---|---|
| Endorsement reciproco | Tier 3 (68) | Tier 2 (90-92) original | Endorsement e gesto social, nao prova de trabalho direto |
| @mention URN sem contexto | Tier 3 (60) | Tier 1 (100) original | URN confirma identidade, nao relacao |
| Tecnologia compartilhada | Nao e evidencia | Tier 3 | Mesma tecnologia =/= mesmo projeto |
| Floor por evidencia | Tier 1: 85, Tier 2: 75 | Bonus aditivo (+20) | Floor e mais previsivel, nao gera scores > 100 |
| Density modifier | No overlap temporal | 5a dimensao separada | Porte modifica significado do overlap, nao e sinal independente |
| Direcionalidade da matriz | Implementar para pares assimetricos | Scores simetricos para tudo | Reference check e intrinsecamente direcional |
| Recency | Removida | Manter com peso 10% | Tempo desde a saida nao indica qualidade da referencia |
| Corroboracao cap | Nunca ultrapassa teto do tier acima | Sem cap (documento anterior) | Evita inflacao: 3 evidencias fracas nao devem simular 1 forte |
| HP diff 1 | 85 (antes 90) | Manter 90 | Um nivel de diferenca com areas diferentes nao justifica 90 |
| HP diff 2+ | 45/25 (antes 50/30) | Manter | Mais conservador para distancias hierarquicas grandes |

---

> **Versao**: 1.0
> **Data**: 2026-10-30
> **Status**: Diagnostico para revisao. Nenhuma alteracao de codigo feita.
> **Proximo passo**: Revisao pelo usuario. Apos aprovacao, implementacao na ordem descrita na secao 10.3.
