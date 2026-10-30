# Reference Check: Arquitetura v2 - Especificacao Consolidada

> **Versao**: 2.0-draft
> **Data**: 2026-10-30
> **Status**: Aguardando aprovacao antes de implementacao
> **Escopo**: Especificacao das 3 camadas (Coleta, Interpretacao, Recomendacao)

---

## 1. Visao geral

### 1.1 Mudanca fundamental

O motor v1 usa uma formula unica ponderada (FC 35% + EV 30% + OV 20% + HP 15%) para produzir um score numerico que determina o ranking. Todas as pessoas passam pelo mesmo calculo, independente de por que foram encontradas ou que tipo de evidencia sustenta a relacao.

A v2 separa o processo em tres camadas independentes:

```
Camada 1: COLETA DE SINAIS
  LinkedIn profile data --> sinais estruturados e catalogados

Camada 2: INTERPRETACAO DE SINAIS
  Sinais estruturados --> interpretacoes contextuais adaptativas

Camada 3: RECOMENDACAO EXPLICAVEL
  Interpretacoes --> grupos de recomendacao com justificativa individual
```

**Principio central**: O score numerico deixa de ser o protagonista. Cada pessoa recebe uma justificativa individual explicando por que foi encontrada, quais sinais sustentam a relacao, o que e explicito vs inferido, e o que nao foi possivel confirmar.

### 1.2 O que muda e o que permanece

**Permanece (11 regras fundamentais):**

| # | Regra | Modulo atual | Status |
|---|-------|-------------|--------|
| R1 | Exclusao de colegas da empresa atual (RN-001) | `filters.ts` | Inegociavel, sem mudanca |
| R2 | Overlap minimo de 3 meses | `pipeline.ts` | Permanece como filtro eliminatorio |
| R3 | Tiers de evidencia (1-4) com ceilings | `evidence.ts` | Permanece como sinal coletado |
| R4 | Deteccao bidirecional de evidencia (P16) | `evidence-patterns.ts` | Permanece na coleta |
| R5 | Bonus de corroboracao (+3/fonte independente) | `evidence.ts` | Permanece na coleta |
| R6 | Modificador de densidade por tamanho da empresa | `density.ts` | Migra para sinal contextual |
| R7 | Floor por tier de evidencia (T1>=85, T2>=75) | `scoring.ts` | Migra para regra de interpretacao |
| R8 | Founder = direct_leadership para scoring (P15) | `relationship.ts` | Migra para interpretacao de hierarquia |
| R9 | Senior em area nao-relacionada = other_area_peer (P19) | `relationship.ts` | Migra para interpretacao de relacao |
| R10 | Bypass de overlap para non-operational | `pipeline.ts` | Permanece como regra eliminatoria |
| R11 | Exclusao conservadora (ambiguo = excluido) | `filters.ts` | Inegociavel, sem mudanca |

**Muda:**

| Aspecto | v1 | v2 |
|---------|----|----|
| Output principal | Score 0-100 | Grupo + justificativa |
| Formula | Unica, 4 pesos fixos | Adaptativa por contexto |
| Comparacao | Ranking global por score | Dentro de grupo similar |
| Protagonista | Numero | Explicacao |
| Avaliacao | Uniforme | Individual |

---

## 2. Camada 1: Coleta de sinais

### 2.1 Objetivo

Extrair e catalogar todos os sinais observaveis a partir dos dados disponiveis (perfil LinkedIn, experiencias, descricoes, connections). Cada sinal e armazenado com sua fonte, confiabilidade e se e explicito ou inferido.

### 2.2 Categorias de sinais

#### Cat-1: Identidade

Sinais que identificam unicamente a pessoa e permitem desambiguacao.

| Sinal | Onde encontrar | O que armazenar | Confiabilidade | Tipo |
|-------|---------------|-----------------|----------------|------|
| URN do perfil | `profile.urn` | string unica | Alta | Explicito |
| Nome completo | `profile.name` | string | Alta | Explicito |
| URL do perfil | `profile.url` | URL normalizada | Alta | Explicito |
| Headline | `profile.headline` | texto livre | Media | Explicito |
| Alias | `profile.alias` | slug do perfil | Alta | Explicito |

**Custo**: 0 creditos (vem na resposta de busca por empresa).
**Limitacoes**: Nome pode ter homonimos. Headline pode estar desatualizada.

#### Cat-2: Historico profissional

Sinais sobre a trajetoria da pessoa nas empresas relevantes.

| Sinal | Onde encontrar | O que armazenar | Confiabilidade | Tipo |
|-------|---------------|-----------------|----------------|------|
| Experiencias na empresa-alvo | `experience[]` filtrado por URN | position, startDate, endDate | Alta | Explicito |
| Experiencias em outras empresas | `experience[]` completo | idem | Alta | Explicito |
| Empresa atual | `experience[]` onde endDate=null | CompanyIdentifier | Alta (com ressalvas) | Inferido |
| Progressao de cargo | `experience[]` na mesma empresa | sequencia de positions | Media | Inferido |
| Tempo total na empresa-alvo | calculado de experience[] | meses (int) | Alta | Calculado |

**Custo**: 0 creditos (vem no profile base).
**Limitacoes**: Pessoas nem sempre atualizam datas de saida. Cargo pode ser titulo customizado (ex: "Ninja de Vendas").

#### Cat-3: Compatibilidade funcional

Sinais sobre a proximidade funcional entre candidato e referencia.

| Sinal | Onde encontrar | O que armazenar | Confiabilidade | Tipo |
|-------|---------------|-----------------|----------------|------|
| Area funcional do candidato | Classificacao do titulo | slug da area (ex: "sales") | Media-Alta | Inferido |
| Area funcional da referencia | Classificacao do titulo | slug da area | Media-Alta | Inferido |
| Subarea do candidato | Classificacao do titulo | slug da subarea | Media | Inferido |
| Subarea da referencia | Classificacao do titulo | slug da subarea | Media | Inferido |
| Score da matriz de compatibilidade | Lookup na matriz | 0-100 + regra utilizada | Alta (quando match exato) | Calculado |
| Nivel do match | Resultado do lookup | "exact_subarea" / "area_subarea" / "area_area" / "fallback" | Alta | Calculado |

**Custo**: 0 creditos (classificacao local).
**Limitacoes**: Titulos ambiguos ("Analyst" pode ser qualquer area). Subareas novas podem nao estar na matriz. Score de fallback e conservador por design.

#### Cat-4: Evidencia de relacao

Sinais textuais que indicam interacao direta entre candidato e referencia.

| Sinal | Onde encontrar | O que armazenar | Confiabilidade | Tipo |
|-------|---------------|-----------------|----------------|------|
| Padrao de trabalho direto | Descricoes de experiencia | hasDirectPattern, posicao, fonte | Media-Alta | Inferido |
| Padrao de participacao conjunta | Descricoes de experiencia | hasParticipationPattern, posicao, fonte | Media | Inferido |
| Mencao por nome | Descricoes de experiencia | mentionsName, em qual fonte | Alta | Explicito |
| Mencao por cargo | Descricoes de experiencia | mentionsRole, em qual fonte | Media | Inferido |
| Bidirecionalidade | Cruzamento das duas direcoes | boolean | Muito Alta | Calculado |
| Tier de evidencia | Classificacao combinada | 1-4 | Alta | Calculado |
| Score de evidencia | Classificacao + corroboracao | 0-100 | Alta | Calculado |
| Fontes independentes | Contagem de fontes unicas | count (int) | Alta | Calculado |
| Bonus de corroboracao | (fontes-1) * 3 | 0-N | Alta | Calculado |

**Custo**: 0 creditos (analise textual local).
**Limitacoes**: Depende de descricoes preenchidas. Descricoes genericas ("atuei na area de vendas") nao produzem evidencia. Padroes em portugues e ingles cobertos, outros idiomas nao.

#### Cat-5: Evidencia de colaboracao

Sinais adicionais que podem ser obtidos via enrichment.

| Sinal | Onde encontrar | O que armazenar | Confiabilidade | Tipo | Custo |
|-------|---------------|-----------------|----------------|------|-------|
| Endorsements mutuos | Profile enrichment | skills endorsadas, direcao | Media | Explicito | 1 credito/perfil |
| Posts/comentarios | Activity enrichment | interacoes publicas | Baixa-Media | Explicito | 1 credito/perfil |
| Connections em comum | Network enrichment | contagem, nomes | Media | Explicito | 1+ credito |

**Status atual**: Endorsements rebaixados para Tier 3 (decisao da auditoria v1). Posts e connections nao implementados.
**Limitacoes**: Endorsements reciprocos nao garantem trabalho conjunto. Posts publicos sao uma fracao das interacoes reais.

#### Cat-6: Estrutura organizacional

Sinais sobre a posicao hierarquica e o contexto organizacional.

| Sinal | Onde encontrar | O que armazenar | Confiabilidade | Tipo |
|-------|---------------|-----------------|----------------|------|
| Senioridade do candidato | Classificacao do titulo | executive/senior/mid/junior/unknown | Media | Inferido |
| Senioridade da referencia | Classificacao do titulo | executive/senior/mid/junior/unknown | Media | Inferido |
| E fundador? | Regex no titulo | boolean | Alta | Inferido |
| E cargo nao-operacional? | Regex no titulo | boolean | Alta | Inferido |
| Diferenca hierarquica | Comparacao de niveis | 0-3 (int) | Media | Calculado |
| Direcao hierarquica | ref acima/mesmo/abaixo do cand | "above" / "same" / "below" | Media | Calculado |

**Custo**: 0 creditos (classificacao local).
**Limitacoes**: "Director" pode ser C-level em startup e mid-management em multinacional. Senioridade e relativa ao contexto da empresa.

#### Cat-7: Contexto da empresa

Sinais sobre a empresa onde a relacao aconteceu.

| Sinal | Onde encontrar | O que armazenar | Confiabilidade | Tipo | Custo |
|-------|---------------|-----------------|----------------|------|-------|
| Tamanho da empresa | API HDW company | headcount (int) ou null | Media | Explicito | 1 credito |
| URN da empresa | experience[].company.urn | string | Alta | Explicito | 0 |
| Nome da empresa | experience[].company.name | string | Alta | Explicito | 0 |
| Alias da empresa | experience[].company.alias | string | Alta | Explicito | 0 |

**Limitacoes**: Tamanho pode nao estar disponivel. Headcount do LinkedIn e estimativa, nao exato.

#### Cat-8: Qualidade dos dados

Meta-sinais sobre a completude e confiabilidade dos dados disponveis.

| Sinal | Onde encontrar | O que armazenar | Confiabilidade | Tipo |
|-------|---------------|-----------------|----------------|------|
| Tem descricoes preenchidas? | experience[].description | boolean por experiencia | Alta | Calculado |
| Quantas experiencias na empresa-alvo? | experience[] | count | Alta | Calculado |
| Datas estao completas? | startDate/endDate presence | boolean | Alta | Calculado |
| Perfil e enriched? | flag de processamento | boolean | Alta | Sistema |
| Creditos utilizados | contagem do pipeline | int | Alta | Sistema |

### 2.3 Objeto de saida: CollectedSignals

```typescript
interface CollectedSignals {
  // Cat-1: Identidade
  identity: {
    urn: string;
    name: string;
    url: string;
    headline: string | null;
    alias: string | null;
  };

  // Cat-2: Historico
  history: {
    experiencesAtTarget: ExperienceEntry[];
    allExperiences: ExperienceEntry[];
    currentCompany: CompanyIdentifier | null;
    totalMonthsAtTarget: number;
    roleProgression: string[];  // titulos na empresa-alvo, cronologico
  };

  // Cat-3: Compatibilidade funcional
  functionalFit: {
    candidateArea: string | null;
    candidateSubarea: string | null;
    referenceArea: string | null;
    referenceSubarea: string | null;
    matrixScore: number;        // 0-100
    matrixRule: string;         // qual entrada da matriz
    matchLevel: "exact_subarea" | "area_subarea" | "subarea_area"
                | "area_area" | "related_fallback" | "default_fallback";
    roleCompatibility: RoleCompatibility;
  };

  // Cat-4: Evidencia de relacao
  relationEvidence: {
    tier: 1 | 2 | 3 | 4;
    score: number;              // 0-100 (com ceiling e corroboracao)
    items: EvidenceItem[];
    hasBidirectional: boolean;
    independentSources: number;
    corroborationBonus: number;
    floorEligible: boolean;
    reasoning: string;
  };

  // Cat-5: Evidencia de colaboracao (enrichment)
  collaborationEvidence: {
    endorsements: EndorsementSignal[] | null;  // null = nao consultado
    sharedConnections: number | null;
    publicInteractions: PublicInteraction[] | null;
  };

  // Cat-6: Estrutura organizacional
  orgStructure: {
    candidateSeniority: SeniorityLevel;
    referenceSeniority: SeniorityLevel;
    isFounder: boolean;
    isNonOperational: boolean;
    hierarchyDiff: number;      // 0-3
    hierarchyDirection: "above" | "same" | "below";
  };

  // Cat-7: Contexto da empresa
  companyContext: {
    companyUrn: string;
    companyName: string;
    companyAlias: string | null;
    companySize: number | null;
  };

  // Cat-8: Qualidade dos dados
  dataQuality: {
    hasDescriptions: boolean;
    descriptionCount: number;
    hasCompleteDates: boolean;
    isEnriched: boolean;
    experienceCountAtTarget: number;
  };
}
```

---

## 3. Camada 2: Interpretacao de sinais

### 3.1 Objetivo

Transformar sinais brutos em interpretacoes contextuais. Cada interpretacao responde a uma pergunta especifica sobre a relacao candidato-referencia. O sistema e adaptativo: as mesmas regras se aplicam a todos, mas o peso e a combinacao de interpretacoes variam conforme o contexto.

### 3.2 Principio da interpretacao adaptativa

Em vez de uma formula fixa `score = sum(peso * dimensao)`, cada interpretacao opera independentemente e produz seu proprio resultado. A recomendacao final combina as interpretacoes de forma qualitativa, nao aritmetica.

**Exemplo**: Uma referencia com overlap de 24 meses mas sem nenhuma evidencia textual (Tier 4) nao deveria ter o mesmo tratamento que uma com overlap de 6 meses mas evidencia bidirecional (Tier 1). Na formula fixa, o overlap alto compensa a falta de evidencia. Na interpretacao adaptativa, a falta de evidencia e um sinal negativo forte que nao e compensavel por tempo.

### 3.3 As 10 interpretacoes

#### I-01: Oportunidade de convivencia

**Pergunta**: Existiu periodo suficiente para que essas duas pessoas se conhecessem no contexto profissional?

**Sinais utilizados**: `history.totalMonthsAtTarget`, overlap calculado entre experiencias.

**Regras**:
- Overlap < 3 meses → **insuficiente** (eliminatorio, exceto non-operational)
- Overlap 3-6 meses → **minima** (convivencia possivel mas curta)
- Overlap 6-12 meses → **moderada** (tempo suficiente para interacao regular)
- Overlap 12-24 meses → **substancial** (alta probabilidade de interacao)
- Overlap > 24 meses → **extensa** (convivencia prolongada)

**Saida**:
```typescript
interface OverlapInterpretation {
  overlapMonths: number;
  classification: "insufficient" | "minimal" | "moderate"
                  | "substantial" | "extensive";
  isEliminatory: boolean;
  reasoning: string;
}
```

#### I-02: Compatibilidade funcional

**Pergunta**: A funcao da referencia permite que ela avalie com propriedade o trabalho do candidato?

**Sinais utilizados**: `functionalFit.*`

**Regras**:
- Mesma subarea exata → **alta** (pode falar com detalhamento tecnico)
- Lideranca direta da funcao → **alta** (gestor direto avalia desempenho)
- Mesma area, subareas adjacentes → **boa** (contexto proximo, sem detalhamento total)
- Areas relacionadas → **parcial** (perspectiva complementar, nao detalhada)
- Areas sem relacao → **baixa** (perspectiva limitada ao comportamental)

**Saida**:
```typescript
interface FunctionalFitInterpretation {
  classification: "high" | "good" | "partial" | "low" | "unknown";
  matrixScore: number;
  matchLevel: string;
  reasoning: string;
}
```

#### I-03: Evidencia de colaboracao direta

**Pergunta**: Existe evidencia concreta de que essas pessoas trabalharam juntas?

**Sinais utilizados**: `relationEvidence.*`

**Regras**:
- Tier 1 + bidirecional → **confirmada** (ambos descrevem trabalho conjunto)
- Tier 1 unidirecional → **forte** (um confirma, identidade verificada por nome)
- Tier 2 → **provavel** (indicios fortes mas identidade nao totalmente confirmada)
- Tier 3 → **possivel** (indicios indiretos, sem confirmacao de identidade)
- Tier 4 → **nao encontrada** (apenas coincidencia empresa/periodo)

**Saida**:
```typescript
interface CollaborationInterpretation {
  classification: "confirmed" | "strong" | "probable" | "possible" | "not_found";
  evidenceTier: 1 | 2 | 3 | 4;
  evidenceScore: number;
  hasBidirectional: boolean;
  independentSources: number;
  reasoning: string;
}
```

#### I-04: Evidencia de relacao profissional

**Pergunta**: Que tipo de relacao profissional existiu entre essas pessoas?

**Sinais utilizados**: `orgStructure.*`, `functionalFit.roleCompatibility`, `relationEvidence.*`

**Regras de classificacao** (preservam P15, P19, e todas as regras de relationship.ts):

1. **Non-operational**: referencia com cargo nao-operacional (investor, advisor, mentor, board member)
2. **Gestor direto**: fundador com evidencia OU lideranca direta da funcao OU senior da mesma area com evidencia
3. **Gestor indireto**: lideranca da area ou senior da mesma funcao, sem evidencia direta
4. **Subordinado**: candidato e senior/executive, referencia e mid/junior
5. **Par da mesma equipe**: mesma funcao, niveis proximos
6. **Colega de outra area**: areas diferentes

**Regras especificas preservadas**:
- **P15**: Fundador = direct_leadership para QUALQUER family funcional (na classificacao funcional, nao automaticamente direct_manager). Fundador COM evidencia → direct_manager. Fundador SEM evidencia → founder_executive.
- **P19**: Senior em area nao-relacionada → other_area_peer (NAO indirect_manager). O check de roleCompat DEVE vir antes da classificacao como indirect_manager.

**Saida**:
```typescript
interface RelationshipInterpretation {
  type: RelationshipType;  // mesmo enum atual
  scoringType: RelationshipTypeForScoring;
  candidateSeniority: SeniorityLevel;
  referenceSeniority: SeniorityLevel;
  isDirectRelationship: boolean;
  reasoning: string;
}
```

#### I-05: Proximidade hierarquica

**Pergunta**: A posicao hierarquica da referencia permite uma avaliacao relevante do candidato?

**Sinais utilizados**: `orgStructure.*`, resultado de I-04

**Regras**:
- Relacao direta (gestor/subordinado) → **direta** (a mais informativa)
- 1 nivel de diferenca → **proxima** (visibilidade regular)
- Mesmo nivel → **par** (perspectiva horizontal)
- 2+ niveis de diferenca → **distante** (visibilidade limitada)

**Saida**:
```typescript
interface HierarchyInterpretation {
  classification: "direct" | "close" | "peer" | "distant";
  hierarchyDiff: number;
  direction: "above" | "same" | "below";
  reasoning: string;
}
```

#### I-06: Intensidade/duracao da convivencia

**Pergunta**: Por quanto tempo e com que frequencia provavel essas pessoas interagiram?

**Sinais utilizados**: `history.totalMonthsAtTarget`, `companyContext.companySize`, resultado de I-01, resultado de I-02

**Regras**:
- Overlap extenso + funcoes proximas → **intensa** (interacao diaria provavel)
- Overlap moderado + funcoes proximas → **regular** (interacao semanal provavel)
- Overlap substancial + funcoes distantes → **ocasional** (interacao em projetos especificos)
- Overlap minimo + funcoes distantes → **esporadica** (poucos pontos de contato)

Aqui entra o modificador de densidade:
- Empresa pequena (<=30) amplifica a classificacao (mais provavel interacao frequente)
- Empresa grande (>2000) reduz a classificacao (menos provavel interacao frequente)

**Saida**:
```typescript
interface IntensityInterpretation {
  classification: "intense" | "regular" | "occasional" | "sporadic";
  overlapMonths: number;
  companySize: number | null;
  densityEffect: "amplifies" | "neutral" | "diminishes";
  densityModifier: number;
  reasoning: string;
}
```

#### I-07: Densidade organizacional

**Pergunta**: O tamanho da empresa afeta a probabilidade de convivencia real?

**Sinais utilizados**: `companyContext.companySize`, `relationEvidence.tier`

**Regras** (preservam a step function atual):
- 1-10 funcionarios: modifier 1.25 (quase certo que conviveram)
- 11-30: modifier 1.15
- 31-100: modifier 1.05
- 101-500: modifier 1.00 (neutro)
- 501-2000: modifier 0.90
- 2001-8000: modifier 0.80
- 8000+: modifier 0.75

**Gate**: So se aplica quando tier de evidencia <= 3. Tier 4 nao recebe modificador (nao ha evidencia para amplificar).

**Saida**:
```typescript
interface DensityInterpretation {
  companySize: number | null;
  modifier: number;
  applied: boolean;
  reasoning: string;
}
```

#### I-08: Continuidade da relacao

**Pergunta**: A relacao e recente ou distante no tempo?

**Sinais utilizados**: `history.experiencesAtTarget` (endDate), data atual

**Regras**:
- Saida ha < 1 ano → **recente** (memorias frescas, avaliacao atual)
- Saida ha 1-3 anos → **moderada** (memorias razoaveis, pessoa pode ter mudado)
- Saida ha 3-5 anos → **distante** (memorias menos confiaveis, muita mudanca)
- Saida ha > 5 anos → **muito distante** (valor reduzido como referencia)

**Nota**: Esta interpretacao NAO existia na v1. Foi proposta na auditoria estrategica mas removida como dimensao de score. Na v2, entra como interpretacao qualitativa sem impacto numerico, apenas como informacao para o consumidor da recomendacao.

**Saida**:
```typescript
interface RecencyInterpretation {
  yearsSinceDeparture: number | null;
  classification: "recent" | "moderate" | "distant" | "very_distant" | "unknown";
  reasoning: string;
}
```

#### I-09: Confiabilidade da informacao

**Pergunta**: Quao confiaveis sao os dados que sustentam esta avaliacao?

**Sinais utilizados**: `dataQuality.*`, `relationEvidence.*`, resultado de I-03

**Regras**:
- Evidencia bidirecional + descricoes completas → **alta**
- Evidencia unidirecional Tier 1-2 + datas completas → **boa**
- Evidencia Tier 3 + dados parciais → **moderada**
- Tier 4 + dados incompletos → **baixa**

**Saida**:
```typescript
interface ReliabilityInterpretation {
  classification: "high" | "good" | "moderate" | "low";
  factors: string[];
  reasoning: string;
}
```

#### I-10: Elegibilidade

**Pergunta**: Esta pessoa pode ser apresentada como referencia?

**Sinais utilizados**: resultado de todas as interpretacoes anteriores + regras eliminatorias

**Filtros eliminatorios** (aplicados ANTES da interpretacao, na coleta):
- E o proprio candidato → **excluido** (self)
- E colega atual → **excluido** (RN-001)
- Vinculo atual ambiguo → **excluido** (R11)

**Filtros eliminatorios** (aplicados na interpretacao):
- Overlap < 3 meses E nao e non-operational → **excluido** (R2)

**Resultado**:
- **elegivel**: passa em todos os filtros
- **excluida**: falhou em algum filtro (com razao)

**Saida**:
```typescript
interface EligibilityInterpretation {
  eligible: boolean;
  exclusionReason: string | null;
  exclusionRule: string | null;
}
```

### 3.4 Objeto de saida: InterpretedProfile

```typescript
interface InterpretedProfile {
  signals: CollectedSignals;
  interpretations: {
    overlap: OverlapInterpretation;           // I-01
    functionalFit: FunctionalFitInterpretation; // I-02
    collaboration: CollaborationInterpretation; // I-03
    relationship: RelationshipInterpretation;   // I-04
    hierarchy: HierarchyInterpretation;         // I-05
    intensity: IntensityInterpretation;         // I-06
    density: DensityInterpretation;             // I-07
    recency: RecencyInterpretation;             // I-08
    reliability: ReliabilityInterpretation;     // I-09
    eligibility: EligibilityInterpretation;     // I-10
  };
}
```

---

## 4. Camada 3: Recomendacao explicavel

### 4.1 Objetivo

Transformar os perfis interpretados em tres grupos de recomendacao, cada um com justificativa individual. O consumidor (UI, API, recrutador) recebe uma explicacao legivel, nao um numero.

### 4.2 Os tres grupos

#### Grupo A: Referencias recomendadas

**Criterio**: Evidencia forte de relacao profissional direta.

Para entrar neste grupo, a pessoa precisa de:
- Elegibilidade confirmada (I-10)
- Evidencia de colaboracao "confirmada" ou "forte" (I-03: Tier 1)
- OU evidencia "provavel" (I-03: Tier 2) E relacao direta (I-04: direct_manager, subordinate)

**O que comunica**: "Temos evidencia concreta de que essa pessoa trabalhou com o candidato e pode falar com propriedade sobre a experiencia."

#### Grupo B: Referencias possiveis

**Criterio**: Sinais contextuais relevantes sem evidencia direta forte.

Para entrar neste grupo, a pessoa precisa de:
- Elegibilidade confirmada (I-10)
- Nao se qualifica para o Grupo A
- Pelo menos um de:
  - Evidencia "provavel" (Tier 2) sem relacao direta
  - Evidencia "possivel" (Tier 3) com funcao compativel (I-02: "high" ou "good")
  - Relacao hierarquica proxima (I-05: "direct" ou "close") com overlap substancial (I-01: >= "moderate")

**O que comunica**: "Ha indicios relevantes de que essa pessoa pode ser uma boa referencia, mas a evidencia nao e tao forte. Vale investigar."

#### Grupo C: Outras referencias possiveis

**Criterio**: Atende aos criterios basicos de elegibilidade sem sinais fortes.

Para entrar neste grupo, a pessoa precisa de:
- Elegibilidade confirmada (I-10)
- Nao se qualifica para Grupo A nem B
- Overlap minimo de 3 meses

**O que comunica**: "Essa pessoa trabalhou na mesma empresa no mesmo periodo, mas nao encontramos evidencia especifica de interacao."

### 4.3 Ordenacao dentro de cada grupo

Dentro de cada grupo, a ordenacao usa um indicador interno (nao exposto ao usuario) para organizar as referencias de forma util. Este indicador NAO e o protagonista, e apenas uma ferramenta de ordenacao.

**Criterio de ordenacao** (prioridade decrescente):

1. **Evidencia mais forte primeiro**: Tier 1 antes de Tier 2, bidirecional antes de unidirecional
2. **Relacao mais proxima primeiro**: direct_manager antes de same_team_peer antes de other_area_peer
3. **Funcao mais compativel primeiro**: mesma subarea antes de mesma area antes de area relacionada
4. **Overlap mais longo primeiro**: desempate final

Para o indicador interno numerico (usado apenas para sort, nunca exposto):
```
sortKey = (evidenceTier <= 2 ? 50 : 0)
        + (isDirectRelationship ? 20 : 0)
        + (functionalFitClassification === "high" ? 15 : functionalFitClassification === "good" ? 10 : 0)
        + min(overlapMonths / 24, 1) * 15
```

**Importante**: Este sortKey e APENAS para ordenacao interna. Nunca e mostrado ao usuario. Duas pessoas com sortKey parecido nao devem ser comparadas diretamente se foram incluidas por razoes diferentes.

### 4.4 Justificativa individual

Cada pessoa recebe uma justificativa estruturada com 4 secoes:

```typescript
interface Justification {
  // Por que essa pessoa foi encontrada
  whyFound: string;

  // Sinais que sustentam a recomendacao
  supportingSignals: SupportingSignal[];

  // O que e explicito vs inferido
  evidenceQuality: {
    explicit: string[];    // fatos confirmados diretamente
    inferred: string[];    // conclusoes inferidas dos dados
  };

  // O que nao foi possivel confirmar
  limitations: string[];
}

interface SupportingSignal {
  category: string;       // ex: "evidencia_textual", "compatibilidade_funcional"
  description: string;    // texto legivel
  strength: "strong" | "moderate" | "weak";
  source: "explicit" | "inferred";
}
```

**Exemplo de justificativa (Grupo A)**:

```
whyFound: "Maria trabalhou como Gerente de Vendas na TechCorp no mesmo periodo
que o candidato (Jan 2022 - Jun 2023). Ambos mencionam trabalho conjunto em
suas descricoes de experiencia no LinkedIn."

supportingSignals: [
  {
    category: "evidencia_textual",
    description: "Candidato menciona 'Trabalhei diretamente com Maria na
    prospecção de clientes B2B' na descricao de experiencia.",
    strength: "strong",
    source: "explicit"
  },
  {
    category: "evidencia_textual",
    description: "Maria menciona 'Managed Candidato directly on outbound sales
    strategy' em sua descricao.",
    strength: "strong",
    source: "explicit"
  },
  {
    category: "compatibilidade_funcional",
    description: "Gerente de Vendas e lideranca direta da funcao de SDR.",
    strength: "strong",
    source: "inferred"
  },
  {
    category: "tempo_de_convivencia",
    description: "18 meses de sobreposicao na mesma empresa.",
    strength: "moderate",
    source: "explicit"
  }
]

evidenceQuality: {
  explicit: [
    "Ambos mencionam o outro por nome em suas descricoes",
    "Periodo de sobreposicao confirmado pelas datas de experiencia"
  ],
  inferred: [
    "Classificacao como gestora direta baseada no titulo 'Gerente de Vendas'
    vs 'SDR' (mesma family funcional)"
  ]
}

limitations: [
  "A estrutura hierarquica exata nao pode ser confirmada apenas pelo titulo"
]
```

### 4.5 Objeto de saida: RecommendationResult

```typescript
interface RecommendationResult {
  groups: {
    recommended: RecommendedReference[];   // Grupo A
    possible: RecommendedReference[];      // Grupo B
    other: RecommendedReference[];         // Grupo C
  };
  excluded: ExcludedReference[];
  filteredByOverlap: FilteredReference[];
  meta: {
    candidateName: string;
    targetCompany: string;
    totalAnalyzed: number;
    totalExcluded: number;
    totalFiltered: number;
    creditsUsed: number;
  };
}

interface RecommendedReference {
  // Identidade
  id: string;
  name: string;
  url: string;
  role: string;
  company: string;

  // Classificacao
  group: "recommended" | "possible" | "other";
  relationshipType: RelationshipType;
  relationshipLabel: string;

  // Justificativa
  justification: Justification;

  // Interpretacoes resumidas (para a UI)
  summary: {
    overlapClassification: string;
    functionalFitClassification: string;
    collaborationClassification: string;
    hierarchyClassification: string;
    intensityClassification: string;
    recencyClassification: string;
    reliabilityClassification: string;
  };

  // Indicadores internos (para ordenacao, nunca expostos na UI)
  _internal: {
    sortKey: number;
    evidenceTier: number;
    evidenceScore: number;
    overlapMonths: number;
    densityModifier: number;
  };
}
```

---

## 5. Comunicacao entre camadas

### 5.1 Fluxo de dados

```
INPUT: LinkedIn URL do candidato
  |
  v
[Filtros eliminatorios pre-coleta]
  - excludeSelf()        --> ExcludedReference[]
  - excludeCurrentCoworkers()  --> ExcludedReference[]
  |
  v
[CAMADA 1: Coleta]
  Para cada referencia aceita:
    collectSignals(candidate, reference, targetCompanyUrn)
      --> CollectedSignals
  |
  v
[CAMADA 2: Interpretacao]
  Para cada CollectedSignals:
    interpretSignals(signals)
      --> InterpretedProfile
  |
  v
[Filtro eliminatorio pos-interpretacao]
  - overlap < 3 meses E nao non-operational --> filteredByOverlap[]
  |
  v
[CAMADA 3: Recomendacao]
  Para todos os InterpretedProfile elegiveis:
    buildRecommendation(interpretedProfiles[])
      --> RecommendationResult
```

### 5.2 Contratos entre camadas

**Camada 1 -> Camada 2**: `CollectedSignals`

A camada 2 recebe sinais brutos e NUNCA acessa dados de LinkedIn diretamente. Todos os dados de que precisa ja foram extraidos e catalogados pela camada 1.

**Camada 2 -> Camada 3**: `InterpretedProfile`

A camada 3 recebe interpretacoes e NUNCA recalcula sinais. As decisoes de classificacao (tier, seniority, roleCompatibility) ja foram tomadas na camada 2.

**Camada 3 -> UI/API**: `RecommendationResult`

A UI recebe grupos com justificativas. Os campos `_internal` existem apenas para ordenacao e debugging, nunca sao renderizados.

### 5.3 Regra de imutabilidade

Cada camada PRODUZ seus objetos e nao os modifica retroativamente. Se a camada 3 precisa de um dado que a camada 1 nao coletou, o fix e na camada 1 (adicionar o sinal), nao na camada 3 (buscar o dado).

---

## 6. Estrutura tecnica dos modulos

### 6.1 Modulos propostos

```
src/lib/
  # Camada 0: Tipos e filtros (sem mudanca significativa)
  types.ts                    - Tipos da API (request/response) [ADAPTAR]
  linkedin-types.ts           - Tipos internos (perfil, empresa) [SEM MUDANCA]
  validation.ts               - Validacao de URL [SEM MUDANCA]
  company-match.ts            - Matching de empresa [SEM MUDANCA]
  filters.ts                  - Filtros eliminatorios (RN-001) [SEM MUDANCA]

  # Camada 1: Coleta de sinais
  signals/
    collector.ts              - Orquestrador da coleta [NOVO]
    identity.ts               - Extracao de sinais de identidade [NOVO, simples]
    history.ts                 - Extracao de historico profissional [EXTRAIR de pipeline.ts]
    functional-fit.ts         - Classificacao funcional [RENOMEAR/REFATORAR scoring.ts parcial]
    relation-evidence.ts      - Coleta de evidencia textual [RENOMEAR evidence.ts]
    evidence-patterns.ts      - Padroes de texto [SEM MUDANCA]
    org-structure.ts           - Classificacao hierarquica [EXTRAIR de relationship.ts]
    company-context.ts         - Contexto da empresa [EXTRAIR de density.ts]
    data-quality.ts            - Meta-sinais de qualidade [NOVO]
    signal-types.ts            - Interface CollectedSignals [NOVO]

  # Camada 2: Interpretacao
  interpretation/
    interpreter.ts             - Orquestrador das interpretacoes [NOVO]
    overlap-interp.ts          - I-01: Oportunidade de convivencia [NOVO]
    functional-interp.ts       - I-02: Compatibilidade funcional [NOVO]
    collaboration-interp.ts    - I-03: Evidencia de colaboracao [NOVO]
    relationship-interp.ts     - I-04: Relacao profissional [REFATORAR de relationship.ts]
    hierarchy-interp.ts        - I-05: Proximidade hierarquica [EXTRAIR de scoring.ts]
    intensity-interp.ts        - I-06: Intensidade da convivencia [NOVO]
    density-interp.ts          - I-07: Densidade organizacional [REFATORAR de density.ts]
    recency-interp.ts          - I-08: Continuidade da relacao [NOVO]
    reliability-interp.ts      - I-09: Confiabilidade [REFATORAR de scoring.ts::assessConfidence]
    eligibility-interp.ts      - I-10: Elegibilidade [NOVO]
    interpretation-types.ts    - Interface InterpretedProfile [NOVO]

  # Camada 3: Recomendacao
  recommendation/
    recommender.ts             - Orquestrador da recomendacao [NOVO]
    grouping.ts                - Logica de classificacao em grupos A/B/C [NOVO]
    sorting.ts                 - Ordenacao dentro de cada grupo [NOVO]
    justification.ts           - Geracao de justificativas [NOVO]
    recommendation-types.ts    - Interface RecommendationResult [NOVO]

  # Pipeline (adaptar)
  pipeline.ts                  - Orquestrador geral [REFATORAR]
  overlap.ts                   - Calculo de overlap [SEM MUDANCA]
  discovery.ts                 - Integracao HDW [SEM MUDANCA]
```

### 6.2 Mapeamento de migracoes

| Modulo atual | Destino na v2 | Tipo de mudanca |
|-------------|---------------|-----------------|
| `filters.ts` | Permanece como esta | Nenhuma |
| `evidence.ts` | `signals/relation-evidence.ts` | Rename + interface CollectedSignals |
| `evidence-patterns.ts` | `signals/evidence-patterns.ts` | Move de diretorio |
| `scoring.ts::classifyRoleCompatibility` | `signals/functional-fit.ts` | Extrair funcao |
| `scoring.ts::scoreFunctionalCompatibility` | `signals/functional-fit.ts` | Extrair funcao |
| `scoring.ts::scoreTemporalOverlap` | Removido (substituido por interpretacao) | Deletar |
| `scoring.ts::scoreHierarchicalProximity` | Removido (substituido por interpretacao) | Deletar |
| `scoring.ts::calculateScore` | Removido (substituido por pipeline adaptativo) | Deletar |
| `scoring.ts::assessConfidence` | `interpretation/reliability-interp.ts` | Refatorar |
| `relationship.ts::classifySeniority` | `signals/org-structure.ts` | Extrair funcao |
| `relationship.ts::isNonOperationalRole` | `signals/org-structure.ts` | Extrair funcao |
| `relationship.ts::assessRelationship` | `interpretation/relationship-interp.ts` | Refatorar (separar coleta de interpretacao) |
| `density.ts` | `interpretation/density-interp.ts` | Refatorar |
| `overlap.ts` | Permanece como esta | Nenhuma |
| `pipeline.ts` | Refatorar para usar 3 camadas | Grande refactoring |

---

## 7. Exemplos completos end-to-end

### 7.1 Exemplo 1: Gestor direto com evidencia forte (Grupo A)

**Contexto**: Arthur (SDR na TechCorp) e Maria (Gerente de Vendas na TechCorp)

**Camada 1 - Sinais coletados**:
```
identity: { name: "Maria Santos", ... }
history: { totalMonthsAtTarget: 36, experiencesAtTarget: [Gerente de Vendas, 2021-2024] }
functionalFit: { candidateArea: "sales", referenceArea: "sales",
  matrixScore: 100, roleCompatibility: "direct_leadership" }
relationEvidence: { tier: 1, score: 100, hasBidirectional: true,
  items: [candidato menciona Maria, Maria menciona candidato] }
orgStructure: { candidateSeniority: "junior", referenceSeniority: "senior",
  isFounder: false, hierarchyDirection: "above" }
companyContext: { companySize: 15 }
dataQuality: { hasDescriptions: true, descriptionCount: 2 }
```

**Camada 2 - Interpretacoes**:
```
overlap: { classification: "substantial", overlapMonths: 18 }
functionalFit: { classification: "high", matrixScore: 100 }
collaboration: { classification: "confirmed", evidenceTier: 1, hasBidirectional: true }
relationship: { type: "direct_manager" }
hierarchy: { classification: "direct", direction: "above" }
intensity: { classification: "intense", densityEffect: "amplifies" }
density: { modifier: 1.15, applied: true }
recency: { classification: "recent", yearsSinceDeparture: 0.5 }
reliability: { classification: "high" }
eligibility: { eligible: true }
```

**Camada 3 - Recomendacao**:
```
grupo: A (Referencia Recomendada)
justificativa:
  whyFound: "Maria Santos trabalhou como Gerente de Vendas na TechCorp durante
  18 meses no mesmo periodo que o candidato. Ambos descrevem trabalho conjunto
  em suas experiencias no LinkedIn."
  supportingSignals: [
    "Evidencia bidirecional: candidato e Maria mencionam trabalho direto" (strong, explicit),
    "Gerente de Vendas e lideranca direta de SDR" (strong, inferred),
    "18 meses de sobreposicao em empresa de ~15 pessoas" (strong, explicit)
  ]
  evidenceQuality: {
    explicit: ["Ambos se mencionam por nome", "Datas de experiencia confirmam sobreposicao"],
    inferred: ["Classificacao como gestora direta baseada nos titulos"]
  }
  limitations: ["Estrutura hierarquica exata nao confirmada alem do titulo"]
```

### 7.2 Exemplo 2: Founder sem evidencia (Grupo B)

**Contexto**: Arthur (Sales na Push Matcha) e Bruno (Founder na Push Matcha)

**Camada 1 - Sinais coletados**:
```
identity: { name: "Bruno Rohlfs", ... }
history: { totalMonthsAtTarget: 30+, roleProgression: ["Founder & Rainmaker"] }
functionalFit: { roleCompatibility: "direct_leadership" (founder) }
relationEvidence: { tier: 4, score: 30, hasBidirectional: false }
orgStructure: { referenceSeniority: "executive", isFounder: true }
companyContext: { companySize: 8 }
```

**Camada 2 - Interpretacoes**:
```
overlap: { classification: "substantial", overlapMonths: 15 }
functionalFit: { classification: "high", matrixScore: 100 }
collaboration: { classification: "not_found" }
relationship: { type: "founder_executive" }
hierarchy: { classification: "direct", direction: "above" }
intensity: { classification: "intense", densityEffect: "amplifies" }
density: { modifier: 1.25, applied: false (tier 4 = gate) }
recency: { classification: "moderate" }
reliability: { classification: "low" }
eligibility: { eligible: true }
```

**Camada 3 - Recomendacao**:
```
grupo: B (Referencia Possivel)
justificativa:
  whyFound: "Bruno Rohlfs e fundador da Push Matcha, empresa onde o candidato
  trabalhou por 15 meses. Em uma empresa de ~8 pessoas, e altamente provavel
  que tenham interagido diretamente."
  supportingSignals: [
    "Fundador da empresa" (strong, explicit),
    "15 meses de sobreposicao" (moderate, explicit),
    "Empresa de ~8 pessoas" (moderate, explicit)
  ]
  evidenceQuality: {
    explicit: ["Bruno e identificado como fundador pelo titulo"],
    inferred: ["Alta probabilidade de interacao dado o tamanho da empresa"]
  }
  limitations: [
    "Nenhuma evidencia textual de trabalho conjunto encontrada",
    "Classificacao como gestor direto nao pode ser confirmada sem evidencia"
  ]
```

**Nota**: Na v1, Bruno receberia score com floor de 75+ (Tier 4 nao tem floor, mas o founder_executive com 15 meses em empresa de 8 pessoas produziria ~62). Na v2, ele vai para Grupo B com justificativa clara de por que nao e Grupo A: falta evidencia textual.

### 7.3 Exemplo 3: Par de outra area sem evidencia (Grupo C)

**Contexto**: Arthur (Sales) e Ana (Designer), ambos na TechCorp, 12 meses de overlap

**Camada 1 - Sinais coletados**:
```
identity: { name: "Ana Designer", ... }
functionalFit: { candidateArea: "sales", referenceArea: "design",
  roleCompatibility: "unrelated_area", matrixScore: 20 }
relationEvidence: { tier: 4, score: 30 }
orgStructure: { candidateSeniority: "junior", referenceSeniority: "mid" }
companyContext: { companySize: null }
```

**Camada 2 - Interpretacoes**:
```
overlap: { classification: "moderate", overlapMonths: 12 }
functionalFit: { classification: "low" }
collaboration: { classification: "not_found" }
relationship: { type: "other_area_peer" }
hierarchy: { classification: "peer" }
intensity: { classification: "occasional" }
reliability: { classification: "low" }
eligibility: { eligible: true }
```

**Camada 3 - Recomendacao**:
```
grupo: C (Outra Referencia Possivel)
justificativa:
  whyFound: "Ana Designer trabalhou na TechCorp como Designer durante o
  mesmo periodo que o candidato (12 meses de sobreposicao)."
  supportingSignals: [
    "12 meses na mesma empresa" (weak, explicit)
  ]
  evidenceQuality: {
    explicit: ["Datas de experiencia confirmam sobreposicao"],
    inferred: []
  }
  limitations: [
    "Nenhuma evidencia de trabalho conjunto",
    "Design e Sales sao areas sem relacao funcional direta",
    "Tamanho da empresa desconhecido"
  ]
```

### 7.4 Exemplo 4: Excluido por empresa atual

**Contexto**: Joao trabalha atualmente na mesma empresa que o candidato

```
Camada 0 (pre-coleta): excludeCurrentCoworkers() --> excluido
Nao entra em nenhuma camada.
Resultado: ExcludedReference { reason: "current_coworker" }
```

---

## 8. Decisoes anteriores: o que permanece vs o que muda

### 8.1 Decisoes que permanecem validas

| Decisao | Fonte | Status |
|---------|-------|--------|
| Exclusao de colegas atuais (RN-001) | business-rules.md | Inegociavel |
| Exclusao conservadora (ambiguo = excluido) | business-rules.md | Inegociavel |
| 4 tiers de evidencia com ceilings | evidence-rules.md | Valida, migra para sinal |
| Deteccao bidirecional (P16) | audit-strategic-v1.md | Valida |
| Corroboracao por fonte independente | evidence-rules.md | Valida |
| Endorsements rebaixados para Tier 3 | audit-strategic-v1.md | Valida |
| Density como step function | audit-strategic-v1.md | Valida |
| Gate de density em Tier 4 | audit-strategic-v1.md | Valida |
| Founder = direct_leadership (P15) | audit-strategic-v1.md | Valida |
| Senior unrelated = other_area_peer (P19) | audit-strategic-v1.md | Valida |
| Non-operational bypass de overlap | business-rules.md | Valida |
| Empresa por URN, nao por texto | CLAUDE.md | Valida |
| Classificacao de 9 tipos de relacao | business-rules.md RN-005 | Valida |

### 8.2 Decisoes que precisam de adaptacao

| Decisao v1 | O que muda na v2 | Razao |
|-----------|------------------|-------|
| Score ponderado FC*0.35 + EV*0.30 + OV*0.20 + HP*0.15 | Substituido por interpretacoes independentes | Score unico nao deve ser protagonista |
| `scoreTemporalOverlap()` como funcao continua 0-100 | Substituido por classificacao qualitativa (I-01) | Overlap vira contexto, nao dimensao numerica |
| `scoreHierarchicalProximity()` como funcao 0-100 | Substituido por classificacao qualitativa (I-05) | Hierarquia vira contexto |
| `calculateScore()` com formula fixa | Removido. Grupos A/B/C substituem ranking numerico | Mudanca arquitetural central |
| Floor score (T1>=85, T2>=75) | Substituido por regra de grupo: T1/T2 com relacao direta = Grupo A | Floor era compensacao do score; com grupos, a logica e qualitativa |
| `assessConfidence()` como score 0-100 | Substituido por I-09 (classificacao qualitativa) | Confianca vira texto, nao numero |
| ReferenceResult com campo `score` prominente | Substituido por `group` + `justification` | UI-breaking change |
| Sorting global por score | Sorting dentro de grupo por criterios qualitativos | Nao se compara pessoas de grupos diferentes |

### 8.3 Decisoes que exigem mais investigacao

| Questao | Contexto | Impacto |
|---------|----------|---------|
| Fronteira exata entre Grupo A e B para Tier 2 | Tier 2 com relacao direta e Grupo A? E sem relacao direta? | Define se founder sem evidencia e A ou B |
| Founder em startup pequena sem evidencia | Bruno (fundador, 8 pessoas, Tier 4). E Grupo B ou A? | Founder em empresa minuscula quase certamente conviveu |
| Quantos sinais sao necessarios para Grupo B? | "pelo menos um de" e vago demais | Precisa de threshold mais preciso |
| Score numerico para a API | A UI nao mostra, mas consumidores programaticos precisam? | Se sim, manter como campo interno |
| Backward compatibility da API response | ReferenceResult muda significativamente | Frontend precisa ser atualizado junto |

---

## 9. Conflitos identificados

### 9.1 Conflito: Floor score vs Grupos

**v1**: Floor de 85 para Tier 1 e 75 para Tier 2 garante que evidencia forte nao resulte em score baixo.

**v2**: Nao ha score, entao nao ha floor. A garantia equivalente e: Tier 1 com relacao direta = Grupo A sempre. Mas e Tier 2 com funcao incompativel? Na v1, floor de 75 se aplica. Na v2, vai para Grupo B (nao A).

**Decisao proposta**: Tier 1 = Grupo A sempre (independente de funcao). Tier 2 = Grupo A SE relacao direta OU funcao alta/boa; caso contrario, Grupo B. Isso preserva o espirito do floor sem o mecanismo numerico.

### 9.2 Conflito: Density modifier sem score numerico

**v1**: Density multiplica o score de overlap temporal. Empresa pequena amplifica, grande reduz.

**v2**: Sem score de overlap numerico, density precisa de novo mecanismo.

**Decisao proposta**: Density entra como modificador da interpretacao de intensidade (I-06). Empresa pequena pode "promover" de "regular" para "intensa". Empresa grande pode "rebaixar" de "regular" para "ocasional". O efeito e qualitativo sobre a narrativa, nao numerico sobre um score.

### 9.3 Conflito: sortKey interno vs "score nao e protagonista"

**v2**: Precisa de algum criterio para ordenar dentro de cada grupo. Um sortKey numerico e inevitavel internamente.

**Decisao proposta**: sortKey existe como `_internal` e NUNCA e exposto na UI. A API pode incluir em um campo marcado como internal/debug. O frontend nao renderiza. A documentacao da API marca como "for internal sorting only, do not display".

---

## 10. Lacunas identificadas

### 10.1 Lacuna: Matriz de compatibilidade funcional nao implementada

A matriz de 180 entradas documentada em `functional-compatibility-matrix.md` nao esta implementada no motor. O modulo atual (`scoring.ts`) usa apenas 10 function families e relatedPairs hardcoded. A v2 precisa implementar o lookup completo conforme documentado (secao 6 da matriz).

**Impacto**: Classificacao funcional atual e muito grosseira. "Sales x Marketing" = 50, mas a matriz diferencia SDR x Demand Gen (65) de AE x Content (35).

**Proximo passo**: Implementar o lookup da matriz como modulo de dados (JSON) + logica de busca, conforme secao 6 da matriz.

### 10.2 Lacuna: Enrichment nao implementado

Sinais de Cat-5 (endorsements, connections, posts) nao sao coletados. O motor atual trabalha apenas com dados do profile base e busca por empresa.

**Impacto**: Evidencia de colaboracao limitada a descricoes textuais. Endorsements e connections poderiam elevar perfis de Grupo C para B.

**Proximo passo**: Implementar enrichment seletivo (max 15 perfis) como fase opcional da Camada 1.

### 10.3 Lacuna: Recency (I-08) e nova

Nenhuma logica de recency existe no motor atual. A interpretacao I-08 e inteiramente nova e precisa de implementacao.

**Impacto**: Baixo para MVP. Recency e informacao contextual, nao eliminatoria.

### 10.4 Lacuna: Justificativa em portugues

As justificativas devem ser geradas em portugues (mercado-alvo). Os padroes de evidencia cobrem PT e EN, mas a geracao de texto da justificativa precisa de templates em PT.

**Proximo passo**: Templates de justificativa em PT-BR para cada combinacao de grupo + tipo de relacao + evidencia.

### 10.5 Lacuna: Testes de regressao para migracoes

A migracoe de `scoring.ts` para o novo sistema quebra todos os testes que dependem de `calculateScore()`, `scoreTemporalOverlap()`, etc. Precisamos de testes de equivalencia que garantam que os mesmos inputs produzem resultados equivalentes (mesmo grupo, mesma ordem relativa).

**Proximo passo**: Antes de migrar, criar snapshot tests com os 12 cenarios atuais (C1-C12) mapeando resultado v1 -> grupo esperado v2.

---

## 11. Plano de implementacao sugerido

### Fase 1: Tipos e testes de regressao
- Criar interfaces TypeScript de todas as 3 camadas
- Criar snapshot tests mapeando C1-C12 para grupos esperados
- Nao alterar nenhum modulo existente

### Fase 2: Camada 1 (Coleta)
- Extrair funcoes existentes para novos modulos em `signals/`
- Manter funcoes originais como re-export para backward compat temporaria
- Adicionar testes unitarios por categoria de sinal
- Implementar `collector.ts` que orquestra a coleta

### Fase 3: Camada 2 (Interpretacao)
- Implementar cada uma das 10 interpretacoes como modulo independente
- Preservar TODAS as regras de `relationship.ts` (P15, P19, etc.)
- Implementar `interpreter.ts` que orquestra as interpretacoes
- Validar com os mesmos cenarios

### Fase 4: Camada 3 (Recomendacao)
- Implementar logica de agrupamento A/B/C
- Implementar geracao de justificativa
- Implementar ordenacao interna
- Adaptar `pipeline.ts` para usar as 3 camadas
- Adaptar `types.ts` (API response)
- Adaptar frontend

### Fase 5: Limpeza
- Remover funcoes de scoring nao mais utilizadas
- Remover backward compat temporaria
- Atualizar documentacao

---

## Apendice A: Referencia cruzada de regras

| Regra | Modulo v1 | Camada v2 | Modulo v2 |
|-------|-----------|-----------|-----------|
| RN-001 (empresa atual) | filters.ts | Pre-coleta | filters.ts (sem mudanca) |
| R2 (overlap min 3m) | pipeline.ts | I-10 | eligibility-interp.ts |
| R3 (tiers 1-4) | evidence.ts | Cat-4 | relation-evidence.ts |
| R4 (bidirecional P16) | evidence-patterns.ts | Cat-4 | evidence-patterns.ts |
| R5 (corroboracao) | evidence.ts | Cat-4 | relation-evidence.ts |
| R6 (density) | density.ts | I-07 | density-interp.ts |
| R7 (floor T1>=85) | scoring.ts | Grupo A criteria | grouping.ts |
| R8 (P15 founder) | relationship.ts | I-04 | relationship-interp.ts |
| R9 (P19 senior) | relationship.ts | I-04 | relationship-interp.ts |
| R10 (non-op bypass) | pipeline.ts | I-10 | eligibility-interp.ts |
| R11 (ambiguo=excluido) | filters.ts | Pre-coleta | filters.ts (sem mudanca) |

## Apendice B: Glossario

| Termo | Definicao |
|-------|-----------|
| Sinal | Dado observavel extraido dos dados de entrada |
| Interpretacao | Conclusao derivada de um ou mais sinais |
| Justificativa | Explicacao em linguagem natural de por que alguem foi recomendado |
| Tier | Nivel de evidencia textual (1=forte, 4=ausente) |
| Floor | Score minimo garantido por tier de evidencia (conceito v1, substituido por grupo na v2) |
| Density | Probabilidade de interacao baseada no tamanho da empresa |
| Grupo A | Referencias recomendadas (evidencia forte) |
| Grupo B | Referencias possiveis (sinais relevantes) |
| Grupo C | Outras referencias possiveis (criterios basicos) |
| sortKey | Indicador interno para ordenacao, nunca exposto |
| Non-operational | Cargo sem funcao operacional (investor, advisor, board member) |
