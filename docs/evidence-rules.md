# Evidencia de Conexao Profissional - Especificacao

## 1. Visao geral

### O que esta dimensao mede

A dimensao **Evidencia de conexao profissional** mede o grau de comprovacao publica de que o candidato e a referencia realmente trabalharam juntos, baseando-se exclusivamente em fontes encontradas (perfis, publicacoes, endorsements), nunca em declaracoes fornecidas pelo usuario durante a pesquisa.

### Por que e critica (peso: 30%)

O sistema atual classifica relacoes por inferencia estrutural: mesmo cargo, mesma empresa, sobreposicao temporal. Mas duas pessoas podem ter trabalhado na mesma empresa por 12 meses sem nunca interagir. A evidencia de conexao transforma inferencia em comprovacao, separando referencias que realmente conhecem o candidato de coincidencias de empresa/periodo.

### Como difere do sistema atual

| Aspecto | Sistema atual | Sistema proposto |
|---|---|---|
| Estrutura | Boolean `confirmed` + `evidenceSource` | Score continuo 0-100 com 4 tiers |
| Fontes | Apenas `experience[].description` do candidato | Descricoes (candidato + referencia), posts, endorsers, comentarios, artigos |
| Output | `true/false` + excerpt | Tier (1-4) + score + reasoning + fontes utilizadas |
| Impacto no score | Multiplica `relationshipStrength` por 0.7 se nao confirmado | Dimensao propria com peso 30% |
| Granularidade | Tudo ou nada | 4 niveis com scores intermediarios |

### Nova distribuicao de pesos

| Dimensao | Peso anterior | Peso novo |
|---|---|---|
| Compatibilidade funcional | 30% (roleCompatibility) | 35% |
| **Evidencia de conexao** | **25% (relationshipStrength)** | **30%** |
| Sobreposicao temporal | 20% | 20% |
| Proximidade hierarquica | 15% | 15% |
| Recencia | 10% | **Removida** |

A dimensao `relationshipStrength` (baseada no tipo de relacao) e absorvida pela combinacao de `compatibilidade funcional` (que ja captura a relacao estrutural) e `evidencia de conexao` (que captura a comprovacao real).

---

## 2. Fontes de evidencia disponiveis

### 2.1 Descricoes de experiencia (`experience[].description`)

- **Endpoint:** Ja incluido em `/linkedin/user` com `with_experience: true`
- **Custo adicional:** 0 creditos (ja buscado no fluxo atual)
- **Campos:** `description` (texto livre) em cada `ExperienceEntry`
- **Tipos de evidencia:**
  - Mencao direta a nome de colega ("Trabalhei com Bruno na estrategia comercial")
  - Mencao a cargo ("Trabalhei diretamente com o fundador")
  - Mencao a equipe/projeto ("Participei do time de go-to-market")
- **Confiabilidade:** Alta quando ha padroes diretos + nome ou cargo. Media quando so menciona equipe/area.
- **Prioridade:** 1 (primeira fonte a consultar, custo zero)
- **Direcionalidade:** Bidirecional. Checar descricoes do candidato E da referencia.

### 2.2 Publicacoes (`/linkedin/user/posts`)

- **Endpoint:** `user_posts`
- **Custo:** 1 credito por perfil consultado
- **Campos relevantes:**
  - `text` - conteudo completo do post
  - `mentioned[]` - array de pessoas mencionadas/tagueadas (URN + nome)
  - `posted_at` - data da publicacao
  - `num_likes`, `num_comments` - engajamento (irrelevante para evidencia)
- **Tipos de evidencia:**
  - Mencao direta via `mentioned[]` (pessoa tagueada no post) - evidencia forte
  - Mencao por nome no texto ("Parabens ao Bruno pela conquista") - evidencia forte
  - Descricao de projeto conjunto ("Lancamos o produto com a equipe de...") - evidencia media
  - Anuncio de contratacao/saida mencionando colega - evidencia forte
- **Confiabilidade:** Alta para `mentioned[]` (identidade confirmada por URN). Media para mencoes textuais (requer match de nome).
- **Prioridade:** 2 (alto valor por credito, mencoes sao explicitas)

### 2.3 Endorsers (`/linkedin/user/endorsers`)

- **Endpoint:** `user_endorsers`
- **Custo:** 1 credito por perfil consultado
- **Campos relevantes:**
  - Lista deduplicada de pessoas que endossaram skills do perfil
  - Cada endorser: nome, URN, headline
  - Skills endossadas (quando disponivel)
- **Tipos de evidencia:**
  - Endorsement unidirecional: pessoa A endossou skill de pessoa B - confirma conhecimento profissional
  - Endorsement reciproco: A endossou B e B endossou A - conexao profissional forte
  - Relevancia da skill: endorsement em skill relacionada ao trabalho compartilhado aumenta confianca
- **Confiabilidade:** Media-alta. Endorsement confirma que as pessoas se conhecem profissionalmente, mas nao prova trabalho direto (endorsements podem ser dados por conexoes superficiais).
- **Prioridade:** 3 (bom custo-beneficio, dados estruturados faceis de processar)

### 2.4 Comentarios (`/linkedin/user/comments`)

- **Endpoint:** `user_comments`
- **Custo:** 1 credito por perfil consultado
- **Campos relevantes:**
  - `text` - conteudo do comentario
  - `post_author` - autor do post comentado (quando disponivel)
  - `posted_at` - data
- **Tipos de evidencia:**
  - Comentario no post de um colega - confirma conexao ativa
  - Conteudo do comentario referenciando trabalho conjunto - evidencia forte
  - Simples "parabens" ou emoji - evidencia fraca
- **Confiabilidade:** Media. Comentarios confirmam interacao social mas nem sempre profissional.
- **Prioridade:** 5 (menor valor por credito, muitos comentarios sao ruido)

### 2.5 Artigos (`/linkedin/user/articles`)

- **Endpoint:** `user_articles`
- **Custo:** 1 credito por perfil consultado
- **Campos relevantes:**
  - `title` - titulo do artigo
  - `text` ou `content` - conteudo completo
  - `posted_at` - data
- **Tipos de evidencia:**
  - Mencao a colegas por nome no artigo
  - Descricao de case/projeto com referencia a equipe
  - Co-autoria (ambos escreveram sobre o mesmo projeto)
- **Confiabilidade:** Media-alta (artigos sao mais elaborados que posts, menos propensos a mencoes superficiais).
- **Prioridade:** 4 (bom conteudo mas volume baixo, maioria dos perfis nao tem artigos)

### 2.6 Cross-reference entre descricoes

- **Endpoint:** Nenhum adicional (usa dados ja buscados)
- **Custo:** 0 creditos
- **Metodo:** Comparar descricoes de experiencia do candidato com descricoes da referencia na mesma empresa
- **Tipos de evidencia:**
  - Ambos mencionam o mesmo projeto - evidencia indireta
  - Um menciona o outro por nome ou cargo - evidencia direta
  - Ambos descrevem a mesma equipe/iniciativa - evidencia indireta
- **Confiabilidade:** Alta quando bidirecional (ambos mencionam o outro). Media quando unidirecional.
- **Prioridade:** 1 (custo zero, executar junto com 2.1)

### Resumo de prioridade de consulta

| Prioridade | Fonte | Custo | Valor tipico |
|---|---|---|---|
| 1 | Descricoes de experiencia (candidato + referencia) | 0 | Alto |
| 1 | Cross-reference de descricoes | 0 | Alto |
| 2 | Posts (`user_posts`) | 1 credito | Alto |
| 3 | Endorsers (`user_endorsers`) | 1 credito | Medio-alto |
| 4 | Artigos (`user_articles`) | 1 credito | Medio |
| 5 | Comentarios (`user_comments`) | 1 credito | Baixo |

---

## 3. Classificacao de evidencia (4 tiers)

### Tier 1: Evidencia direta com identidade correspondente (95-100)

**Definicao:** Existe comprovacao explicita de que o candidato e a referencia trabalharam juntos, com identidade da referencia confirmada sem ambiguidade.

**Score:** 95-100
- 100: Mencao mutua (ambos se referenciam) OU mencao por nome + tag (@mention) com URN confirmado
- 98: Mencao por nome completo em descricao + cargo correspondente
- 95: Mencao por primeiro nome + cargo correspondente + sobreposicao temporal confirmada

**Criterios (todos obrigatorios):**
1. Existe texto explicitamente descrevendo trabalho conjunto (padrao direto)
2. A identidade da referencia pode ser estabelecida sem ambiguidade (nome, cargo unico, ou URN)
3. Ha sobreposicao temporal confirmada na mesma empresa

**Exemplos:**

| Cenario | Evidencia | Score |
|---|---|---|
| Candidato escreve "Trabalhei diretamente com o fundador" + referencia e o unico founder da empresa | Descricao + cargo unico | 98 |
| Candidato tagueou referencia em post "Parabens @Bruno pelo lancamento" + `mentioned[]` contem URN da referencia | Post com URN confirmado | 100 |
| Referencia escreve "Liderou o time de vendas com Arthur" em descricao + candidato e Arthur, Sales na mesma empresa/periodo | Cross-reference bidirecional | 100 |
| Candidato escreve "Trabalhei com Bruno na estrategia comercial" + Bruno Rohlfs e Founder & Rainmaker na mesma empresa | Nome + cargo + overlap | 98 |

**Confianca:** Muito alta. Evidencia verificavel publicamente.

### Tier 2: Evidencia forte com pequena ambiguidade (80-94)

**Definicao:** Existe comprovacao de conexao profissional, mas com alguma ambiguidade na identidade ou no contexto da interacao.

**Score:** 80-94
- 90-94: Endorsement reciproco + sobreposicao na mesma empresa
- 85-89: Mencao a cargo (nao nome) quando cargo e quase unico + padrao direto
- 80-84: Endorsement unidirecional + sobreposicao temporal significativa (12+ meses)

**Criterios (pelo menos um):**
1. Padrao direto mencionando cargo, mas cargo nao e 100% unico (ex: "meu gestor" quando havia 2 gerentes na area)
2. Endorsement reciproco (ambos endossaram skills um do outro) + mesma empresa + overlap
3. Referencia endossou candidato em skill diretamente relacionada ao trabalho compartilhado + overlap significativo
4. Mencao em post sem tag (nome no texto, mas sem URN no `mentioned[]`)

**Exemplos:**

| Cenario | Evidencia | Score |
|---|---|---|
| Candidato escreve "trabalhei com o time de vendas liderado pelo gerente" + referencia e Gerente de Vendas + nao havia outro gerente | Cargo quase unico | 88 |
| Candidato e referencia se endossaram mutuamente em 3+ skills | Endorsement reciproco | 92 |
| Referencia endossou candidato em "Strategic Sales" + ambos na mesma empresa por 14 meses | Endorsement + overlap longo | 84 |
| Candidato postou "Grande aprendizado com o time da Push Matcha, especialmente o Bruno" (sem @tag) | Nome em texto sem URN | 85 |

**Confianca:** Alta, mas com margem de erro na atribuicao de identidade.

### Tier 3: Evidencia indireta (50-79)

**Definicao:** Existem sinais de que as pessoas se conhecem ou trabalharam no mesmo contexto, mas sem comprovacao explicita de interacao direta.

**Score:** 50-79
- 70-79: Ambos descrevem o mesmo projeto/iniciativa na mesma empresa
- 60-69: Endorsement unidirecional simples + overlap moderado (6-12 meses)
- 50-59: Mesmo time/departamento inferido por descricoes + overlap

**Criterios (pelo menos um):**
1. Endorsement unidirecional sem contexto adicional
2. Ambos mencionam o mesmo projeto, equipe ou iniciativa em suas descricoes (sem referenciar um ao outro)
3. Candidato descreve trabalho com "o time de marketing" e referencia era do marketing
4. Comentario generico no post do outro (sem mencao de trabalho conjunto)
5. Ambos participaram do mesmo evento/programa descrito em seus perfis

**Exemplos:**

| Cenario | Evidencia | Score |
|---|---|---|
| Candidato descreve "participei do go-to-market do produto X" + referencia descreve "liderei o go-to-market do produto X" | Projeto compartilhado | 75 |
| Referencia endossou candidato em 1 skill generica ("Sales") | Endorsement simples | 60 |
| Candidato trabalhou em "equipe de growth" + referencia era Growth Analyst na mesma empresa/periodo | Area compartilhada | 55 |
| Referencia comentou "otimo artigo!" no post do candidato | Interacao social | 52 |

**Confianca:** Media. Sugere conexao mas nao comprova interacao direta.

### Tier 4: Coincidencia de empresa e periodo (0-49)

**Definicao:** Candidato e referencia trabalharam na mesma empresa com sobreposicao temporal, mas nao ha evidencia textual ou social de interacao.

**Score:** 0-49
- 40-49: Mesma empresa, overlap 12+ meses, mesma area funcional inferida
- 25-39: Mesma empresa, overlap 6-12 meses, areas diferentes
- 10-24: Mesma empresa, overlap 3-6 meses, areas diferentes
- 0-9: Overlap minimo (<3 meses) ou empresa grande sem sinais de proximidade

**Criterios:**
1. Sobreposicao temporal confirmada
2. Nenhuma das fontes (descricoes, posts, endorsers, comentarios, artigos) produziu evidencia de conexao
3. Classificacao baseada apenas em overlap + area funcional

**Exemplos:**

| Cenario | Evidencia | Score |
|---|---|---|
| Mesma empresa por 18 meses, ambos em vendas, nenhuma mencao mutua | Apenas overlap + area | 45 |
| Mesma empresa por 8 meses, areas diferentes, nenhuma evidencia | Apenas overlap | 30 |
| Mesma empresa por 4 meses, areas diferentes, empresa com 500+ funcionarios | Overlap minimo | 15 |
| Mesma empresa por 2 meses, nenhuma evidencia | Abaixo do minimo | 5 |

**Confianca:** Baixa. Pode ser coincidencia sem interacao real.

### Tabela resumo dos tiers

| Tier | Range | Descricao curta | Confianca |
|---|---|---|---|
| 1 | 95-100 | Identidade confirmada + trabalho direto comprovado | Muito alta |
| 2 | 80-94 | Conexao forte com pequena ambiguidade | Alta |
| 3 | 50-79 | Sinais indiretos de conexao | Media |
| 4 | 0-49 | Apenas coincidencia de empresa/periodo | Baixa |

---

## 4. Algoritmos de deteccao

### 4.1 Descricoes de experiencia (candidato + referencia)

#### 4.1.1 Padroes de trabalho direto (expansao do DIRECT_WORK_PATTERNS atual)

O sistema atual usa 8 regex patterns em `relationship.ts`. A expansao proposta:

```
Padroes atuais (manter):
- trabalh(ei|ou|amos) diretamente/junto com/ao
- report(ed|ing) to/directly
- worked directly/closely with
- under the leadership/supervision/direction of
- subordinado a/ao/a
- liderado por
- gestor direto
- meu gestor/lider/chefe/supervisor

Novos padroes a adicionar:
- parceria com / em parceria com
- ao lado de / trabalhando ao lado
- em conjunto com / em colaboracao com
- fui mentorado por / mentorei
- contratado por / recrutado por
- respondia para / reportava para / reportava a
- my manager / my lead / my director
- hired by / recruited by
- collaborated with / partnered with
- managed by / supervised by
- worked under
- minha equipe incluia / no meu time
- fiz parte da equipe de/do/da
```

#### 4.1.2 Name matching

Algoritmo de correspondencia de nome:

1. Extrair palavras do nome da referencia (ex: "Bruno Rohlfs" -> ["Bruno", "Rohlfs"])
2. Filtrar palavras com 2 ou menos caracteres (preposicoes, iniciais)
3. Para cada descricao do candidato na empresa-alvo:
   - Buscar case-insensitive por cada palavra do nome
   - **Match por primeiro nome:** se `descricao.includes("Bruno")` -> match parcial
   - **Match por sobrenome:** se `descricao.includes("Rohlfs")` -> match parcial
   - **Match completo:** ambos presentes -> match forte

**Regras de seguranca:**
- Nomes com 3 ou menos caracteres (ex: "Ana", "Leo") requerem contexto adicional (padrao direto + cargo) para evitar falsos positivos
- Nome comum (frequencia alta no idioma) requer match de sobrenome ou cargo para confirmar
- Match de nome sozinho (sem padrao direto) nao e suficiente para Tier 1

#### 4.1.3 Role/title matching

Quando a descricao menciona um cargo em vez de nome:

| Padrao na descricao | Cargo da referencia | Match |
|---|---|---|
| "o fundador" / "the founder" | Founder, Co-Founder | Sim |
| "o CEO" / "the CEO" | CEO, Chief Executive | Sim |
| "meu gestor" / "my manager" | Gerente/Manager na mesma funcao | Sim (com verificacao de funcao) |
| "o head de vendas" | Head of Sales, Head Comercial | Sim |
| "o diretor" | Diretor/Director (qualquer) | Ambiguo (ver secao 6) |
| "a equipe de marketing" | Marketing Manager | Indireta (Tier 3) |

#### 4.1.4 Project/team matching

Buscar mencoes a projetos ou equipes nas descricoes de ambos:

1. Extrair termos de projeto: "go-to-market", "lancamento do produto X", "migracao de sistema"
2. Normalizar: lowercase, remover acentos, remover artigos
3. Comparar entre descricoes do candidato e da referencia
4. Match de projeto compartilhado = Tier 3 (70-79)
5. Match de projeto + padrao direto = upgrade para Tier 2 ou 1

#### 4.1.5 Bidirecionalidade

**Regra fundamental:** checar AMBAS as direcoes.

```
Direcao 1: candidato.descricao -> menciona referencia (nome, cargo, projeto)
Direcao 2: referencia.descricao -> menciona candidato (nome, cargo, projeto)

Se ambas direcoes produzem match -> Tier 1 (100)
Se apenas uma direcao -> score baseado na forca da evidencia encontrada
```

A implementacao atual (`findDirectWorkEvidence`) so checa a direcao 1. A expansao deve incluir direcao 2.

### 4.2 Publicacoes (posts)

#### 4.2.1 Campo `mentioned[]`

O campo `mentioned[]` contem pessoas tagueadas no post com URN resolvido.

**Algoritmo:**
1. Para cada post do candidato: verificar se `mentioned[].urn` contem o URN da referencia
2. Para cada post da referencia: verificar se `mentioned[].urn` contem o URN do candidato
3. Match por URN = identidade confirmada -> Tier 1 (100)
4. Se bidirecional (ambos se mencionaram) -> Tier 1 (100)

#### 4.2.2 Analise textual de posts

Quando `mentioned[]` nao contem match:

1. Buscar nome da referencia no texto do post do candidato (e vice-versa)
2. Aplicar mesmas regras de name matching da secao 4.1.2
3. Avaliar contexto do post:
   - **Elogio/reconhecimento:** "Parabens ao Bruno" -> evidencia forte (Tier 2, 85)
   - **Anuncio:** "Bem-vindo ao time, Bruno!" -> evidencia forte (Tier 2, 88)
   - **Projeto:** "Lancamos com a equipe..." -> evidencia media (Tier 3, 70)
   - **Compartilhamento generico:** sem mencao de pessoas -> sem evidencia

#### 4.2.3 Relevancia temporal

Posts tem data (`posted_at`). Usar para ponderar:

| Periodo do post | Ajuste |
|---|---|
| Durante o overlap na mesma empresa | Sem ajuste (relevancia maxima) |
| Ate 6 meses apos o overlap | -5 pontos |
| 6-24 meses apos o overlap | -10 pontos |
| Mais de 24 meses apos | -15 pontos |

Posts durante o periodo de trabalho conjunto sao mais valiosos que posts nostalgicos anos depois.

### 4.3 Endorsers

#### 4.3.1 Endorsement direto

**Algoritmo:**
1. Buscar endorsers do candidato
2. Verificar se algum endorser tem URN da referencia
3. Se sim -> confirma que a referencia conhece o candidato profissionalmente
4. Buscar endorsers da referencia (se disponivel)
5. Verificar se algum endorser tem URN do candidato

**Scoring:**
- Endorsement reciproco (ambos endossaram um ao outro) -> Tier 2 (90-92)
- Endorsement unidirecional -> Tier 2 (80-84) se overlap 12+ meses, Tier 3 (60-65) se overlap menor

#### 4.3.2 Relevancia da skill

Quando disponivel, a skill endossada adiciona contexto:

| Skill endossada | Relacao com trabalho compartilhado | Bonus |
|---|---|---|
| Skill especifica da area de overlap ("Strategic Sales" para vendedores) | Forte | +5 |
| Skill generica ("Leadership", "Communication") | Fraca | 0 |
| Skill de area diferente | Nenhuma | 0 |

### 4.4 Comentarios e artigos

#### 4.4.1 Comentarios

- Menor confiabilidade entre todas as fontes
- Muitos comentarios sao genericos ("Otimo!", emoji)
- Algoritmo: buscar nome do candidato/referencia no texto do comentario + verificar se `post_author` e o candidato/referencia
- Comentario com mencao de trabalho conjunto -> Tier 3 (65-70)
- Comentario generico em post do outro -> Tier 3 (50-55)
- Simples "curtir" ou emoji -> nao conta como evidencia

#### 4.4.2 Artigos

- Artigos sao mais substanciais que posts
- Buscar mencoes a nome/cargo nas mesmas regras de 4.1.2 e 4.1.3
- Artigo descrevendo case com mencao a colega -> Tier 2 (85)
- Artigo sobre projeto com mencao a equipe -> Tier 3 (70)
- Volume baixo: maioria dos perfis nao tem artigos, entao prioridade menor

---

## 5. Regras de deduplicacao

### 5.1 Principio geral

Cada tipo de evidencia (descricao, post, endorsement, comentario, artigo) e uma **fonte** independente. Dentro da mesma fonte, multiplas instancias contam como uma unica evidencia. Entre fontes diferentes, evidencias distintas se somam (com cap).

### 5.2 Regras especificas

| Cenario | Regra |
|---|---|
| Mesma evidencia em descricao + post | Conta como fonte mais forte. Ex: se descricao tem Tier 1 e post confirma, mantem Tier 1 (nao soma) |
| Endorsement + mencao em descricao | Conta ambos (fontes diferentes). Endorsement pode elevar Tier 3 para Tier 2 |
| Multiplos posts mencionando mesma pessoa | Uma unica instancia de evidencia "posts". Usar o post mais forte |
| Post + comentario no mesmo contexto | Conta como uma unica interacao social |
| Descricao do candidato + descricao da referencia | Bidirecionalidade e um upgrade, nao duplicacao. Ambas direcoes = Tier 1 |

### 5.3 Algoritmo de selecao da evidencia mais forte

Quando multiplas fontes produzem evidencia, o score final da dimensao e determinado assim:

```
1. Coletar todas as evidencias encontradas, cada uma com seu tier e score
2. Ordenar por score (maior primeiro)
3. Score base = score da evidencia mais forte
4. Para cada evidencia adicional (fonte DIFERENTE):
   - Se confirma a evidencia principal (mesma relacao): +3 pontos (corroboracao)
   - Se adiciona informacao nova (relacao diferente): +5 pontos
5. Cap em 100
```

**Exemplo:**
- Descricao: "Trabalhei com o fundador" + referencia e founder -> 98 (Tier 1)
- Endorsement: referencia endossou candidato -> +3 (corroboracao)
- Post: candidato tagueou referencia -> +3 (corroboracao)
- Score final: min(98 + 3 + 3, 100) = 100

---

## 6. Regra de ambiguidade (multiplos candidatos)

### 6.1 Principio

**"Nao presumir identidade quando houver varios fundadores ou pessoas que poderiam corresponder a descricao."**

Quando uma descricao menciona um cargo generico (nao um nome), e existe mais de uma pessoa que poderia corresponder, a evidencia e rebaixada.

### 6.2 Algoritmo de desambiguacao

```
1. Candidato descreve: "Trabalhei diretamente com o fundador"
2. Buscar na empresa: quantos founders existem?
   a. 1 founder -> match unico -> Tier 1 (se demais criterios OK)
   b. 2+ founders -> ambiguidade -> rebaixar

3. Para rebaixamento por ambiguidade:
   a. Se ha 2 pessoas possiveis -> Tier 2 (max 85)
   b. Se ha 3+ pessoas possiveis -> Tier 3 (max 70)
   c. Se nao e possivel determinar quantos existem -> Tier 3 (max 65)
```

### 6.3 Cenarios de ambiguidade

| Descricao | Situacao real | Resultado |
|---|---|---|
| "o fundador" | 1 founder na empresa | Sem ambiguidade - atribuir normalmente |
| "o fundador" | 2 co-founders na empresa | Ambiguidade - max Tier 2 (85) para qualquer um deles |
| "meu gestor" | 1 gerente na funcao do candidato | Sem ambiguidade - atribuir |
| "meu gestor" | 2 gerentes na mesma funcao | Ambiguidade - max Tier 2 (85) |
| "o diretor" | 3 diretores na empresa | Alta ambiguidade - max Tier 3 (70) |
| "Bruno" (nome) | 1 Bruno na empresa | Sem ambiguidade - atribuir |
| "Bruno" (nome) | 2+ Brunos na empresa | Ambiguidade - verificar sobrenome/cargo para desambiguar |

### 6.4 Como contar candidatos possiveis

A contagem de pessoas que correspondem a um cargo mencionado depende do contexto:

1. **Founders:** Contar todos com cargo Founder/Co-Founder na empresa (buscados + candidato ja conhecido)
2. **Gestores por funcao:** Contar gerentes/heads/diretores na mesma funcao do candidato
3. **Gestores genericos ("meu gestor"):** Contar todos os gestores senior na empresa
4. **Nomes:** Contar pessoas com o mesmo primeiro nome na empresa

Se a contagem nao for possivel (dados insuficientes sobre a empresa), assumir ambiguidade e aplicar rebaixamento conservador.

### 6.5 Excecoes ao rebaixamento

O rebaixamento por ambiguidade NAO se aplica quando:
- A descricao menciona o nome completo da pessoa
- A descricao menciona o nome + cargo especifico
- Ha match por URN (ex: `mentioned[]` em post)
- A evidencia vem de endorsement (URN confirmado)

---

## 7. Integracao com o score

### 7.1 Novos pesos

```typescript
const WEIGHTS = {
  functionalCompatibility: 0.35,   // era roleCompatibility 0.30
  evidenceScore: 0.30,              // NOVA (absorve relationshipStrength 0.25)
  temporalOverlap: 0.20,            // mantido
  hierarchicalProximity: 0.15,      // mantido
  // recency: REMOVIDA (era 0.10)
} as const;
```

### 7.2 Mapeamento tier -> score da dimensao

O score da dimensao "evidencia" (0-100) e determinado pelo tier + ajustes:

| Tier | Range base | Formula |
|---|---|---|
| 1 | 95-100 | Score base da evidencia mais forte + bonus corroboracao |
| 2 | 80-94 | Score base da evidencia + bonus corroboracao |
| 3 | 50-79 | Score base da evidencia + bonus corroboracao |
| 4 | 0-49 | Calculado por overlap + area (sem evidencia encontrada) |

Para Tier 4 (sem evidencia), o score e calculado automaticamente:

```
tier4Score = baseOverlapScore + areaBonus

baseOverlapScore:
  overlap >= 24 meses -> 35
  overlap >= 12 meses -> 25
  overlap >= 6 meses  -> 15
  overlap >= 3 meses  -> 8
  overlap < 3 meses   -> 0

areaBonus:
  mesma funcao       -> +10
  area correlata     -> +5
  area diferente     -> 0
```

### 7.3 Calculo do score total

```
scoreTotal = min(
  functionalCompatibility * 0.35 +
  evidenceScore * 0.30 +
  temporalOverlap * 0.20 +
  hierarchicalProximity * 0.15,
  100
)
```

### 7.4 Eliminacao de double-counting

Riscos de double-counting e como evitar:

| Risco | Mitigacao |
|---|---|
| Overlap temporal conta em "evidence" E em "temporalOverlap" | Evidence usa overlap apenas para Tier 4 (quando nao ha evidencia real). Nos tiers 1-3, o overlap temporal ja nao influencia o score de evidencia |
| Compatibilidade funcional influencia evidence (area compartilhada -> Tier 3) | Para Tier 3+, a area so aparece como contexto de busca, nao como score. A pontuacao vem da evidencia encontrada, nao da area |
| Role compatibility e hierarchical proximity | Sao dimensoes independentes: uma mede "o cargo e relevante?", outra mede "a hierarquia facilita a referencia?" |

### 7.5 Incremento por evidencia direta/forte

Para referencias que atingem Tier 1 ou 2, o sistema aplica um incremento que reflete a maior confiabilidade:

```
Se tier == 1:
  evidenceScore = max(evidenceScore, 95)  // garante minimo 95

Se tier == 2:
  evidenceScore = max(evidenceScore, 80)  // garante minimo 80

// O incremento nao e somado ao total diretamente
// Ele ja esta embutido no peso da dimensao (30%)
// Nao ha bonus adicional alem do peso
```

O "incremento relevante" que o usuario pediu se materializa assim:
- Uma referencia com Tier 1 (evidence=95-100) ganha ate 30 pontos no total via peso 30%
- Uma referencia com Tier 4 (evidence=0-30) ganha ate 9 pontos no total via peso 30%
- Diferenca maxima entre Tier 1 e Tier 4: ~21 pontos no score final

---

## 8. Custo e estrategia de consulta

### 8.1 Budget por busca de referencias

Fluxo atual (por candidato):
- 1 credito: `fetchProfile` do candidato
- N creditos: `searchByCompany` por empresa (1 por busca)
- 15 creditos max: enrichment dos top 15 resultados

Fluxo proposto (adicional ao atual):

| Etapa | Creditos | Condicao |
|---|---|---|
| Descricoes (candidato + referencia) | 0 | Sempre (ja buscado) |
| Posts do candidato | 1 | Sempre (uma vez por busca) |
| Posts das top 10 referencias | 10 | Apos ranking inicial |
| Endorsers do candidato | 1 | Sempre (uma vez por busca) |
| Endorsers das top 5 referencias | 5 | Quando Tier < 2 apos posts |
| Artigos (seletivo) | 0-3 | Quando Tier < 2 apos endorsers |
| Comentarios (seletivo) | 0-2 | Ultimo recurso, top 2 referencias |

**Budget maximo adicional por busca:** ~22 creditos
**Budget tipico adicional por busca:** ~12 creditos (posts do candidato + posts top 10 + endorsers do candidato)

### 8.2 Estrategia de consulta progressiva

O sistema deve parar de consultar fontes adicionais quando ja tem evidencia suficiente:

```
Para cada referencia:
  1. Checar descricoes (custo 0)
     -> Se Tier 1: PARAR. Score definido.
  
  2. Checar posts do candidato (custo 1, ja buscado)
     -> Se encontrou mencao com URN: Tier 1. PARAR.
     -> Se encontrou mencao por nome: Tier 2. Continuar se quiser confirmar.
  
  3. Checar endorsers do candidato (custo 1, ja buscado)
     -> Se endorsement reciproco: Tier 2. Pode PARAR.
     -> Se endorsement unidirecional: melhorou score. Continuar.
  
  4. Checar posts da referencia (custo 1)
     -> Se encontrou mencao: melhora tier. Avaliar se suficiente.
  
  5. Checar endorsers da referencia (custo 1)
     -> Se reciproco: Tier 2. PARAR.
  
  6. Checar artigos (custo 1, seletivo)
     -> Ultimo recurso para melhorar tier.
  
  7. Se nenhuma fonte produziu evidencia: Tier 4.
```

### 8.3 Batch vs. seletivo

| Fonte | Estrategia |
|---|---|
| Posts do candidato | Batch (buscar uma vez, checar contra todas as referencias) |
| Endorsers do candidato | Batch (buscar uma vez, checar contra todas as referencias) |
| Posts de referencias | Seletivo (so top 10 apos ranking inicial) |
| Endorsers de referencias | Seletivo (so top 5 quando tier < 2) |
| Artigos | Seletivo (so top 3 quando nenhuma fonte anterior produziu tier 1-2) |
| Comentarios | Seletivo (so top 2 em ultimo recurso) |

---

## 9. Limitacoes e riscos

### 9.1 Privacidade

- Todas as fontes usadas sao publicas (perfis LinkedIn, posts publicos, endorsements publicos)
- O sistema NAO acessa mensagens privadas, conexoes privadas ou dados restritos
- Descricoes de experiencia sao informacao publica do perfil
- Posts e artigos sao publicacoes abertas
- O usuario deve ser informado de que a avaliacao usa fontes publicas

### 9.2 Declaracoes do usuario

**"Nao utilizar declaracoes fornecidas pelo usuario durante a pesquisa."**

- O input do usuario e apenas a URL do LinkedIn do candidato
- Nenhuma declaracao textual do usuario sobre relacoes e aceita como evidencia
- O sistema busca evidencia apenas em fontes encontradas pela API
- Se o usuario disser "Bruno e o gestor direto", isso NAO conta como evidencia para scoring
- O campo de busca no frontend nao influencia o score de evidencia

### 9.3 Falsos positivos

| Risco | Mitigacao |
|---|---|
| Nomes comuns ("Maria", "Ana") | Exigir match de nome + contexto (cargo, padrao direto) |
| Descricoes vagas ("trabalhei com a equipe") | Classificar como Tier 3, nao Tier 1 |
| Endorsements superficiais | Endorsement sozinho = max Tier 2. Nao sobe para Tier 1 |
| Posts genericos ("parabens a todos") | Exigir mencao especifica (nome ou @tag) |
| Homonimos na mesma empresa | Aplicar regra de ambiguidade (secao 6) |

### 9.4 Falsos negativos

| Risco | Impacto |
|---|---|
| Perfil sem descricao | Tier 4 mesmo que relacao fosse real. Mitigacao: posts e endorsers podem compensar |
| Perfil privado/restrito | API pode nao retornar posts/endorsers. Score conservador |
| Pessoa nao usa LinkedIn ativamente | Pouca ou nenhuma evidencia social. Tier 4 |
| Descricao em idioma nao detectado | Padroes sao PT/EN. Outros idiomas nao detectados |

### 9.5 Rate limits e custos

- Cada busca de posts/endorsers/artigos/comentarios custa 1 credito
- Estrategia progressiva mitiga custo (parar quando tier suficiente)
- Budget maximo controlado: ~22 creditos adicionais por busca completa
- Se creditos esgotarem, manter Tier 4 para referencias nao avaliadas (nunca bloquear a busca)

### 9.6 Dados desatualizados

- Descricoes podem ter sido escritas anos atras e nunca atualizadas
- Posts antigos podem referenciar relacoes que ja nao existem
- Endorsements nao tem data (nao e possivel saber quando foram dados)
- Mitigacao: usar sobreposicao temporal como pre-requisito para todas as evidencias

---

## 10. Exemplos completos

### Exemplo 1: Bruno Rohlfs (Tier 1 - Descricao direta com cargo unico)

**Input:**
- Candidato: Arthur, Sales na Push Matcha (2022-05 a 2023-07)
- Descricao do candidato: "Empresa de bens de consumo com foco em bebidas energeticas e bem-estar. Trabalhei diretamente com o fundador, auxiliando na tomada de decisoes relacionadas a estrategias de go to market, novos produtos, estrategia de vendas e contratacoes."
- Referencia: Bruno Rohlfs, Founder & Rainmaker na Push Matcha (2021-02 a presente)

**Deteccao:**
1. Descricao do candidato: padrao "Trabalhei diretamente com" + mencao "o fundador"
2. Cargo da referencia: "Founder & Rainmaker" -> match com "fundador"
3. Verificacao de unicidade: Bruno e o unico founder da Push Matcha
4. Sobreposicao: 15 meses confirmados

**Classificacao:** Tier 1
**Score evidencia:** 98 (padrao direto + cargo unico + overlap longo)

**Reasoning output:**
"Evidencia direta: candidato declarou 'Trabalhei diretamente com o fundador' em descricao de experiencia. Bruno Rohlfs e o unico Founder & Rainmaker da Push Matcha. Sobreposicao de 15 meses confirmada."

**Score total (exemplo):**
- Compatibilidade funcional: 100 (direct_leadership) * 0.35 = 35.0
- Evidencia de conexao: 98 * 0.30 = 29.4
- Sobreposicao temporal: 80 (15 meses) * 0.20 = 16.0
- Proximidade hierarquica: 90 (1 nivel) * 0.15 = 13.5
- **Total: 93.9 -> 94**

### Exemplo 2: Gabriel Mecchi (Tier 4 - Sem evidencia)

**Input:**
- Candidato: Arthur, Sales na Push Matcha (2022-05 a 2023-07)
- Descricao do candidato: (mesma do exemplo 1, menciona fundador mas nao Gabriel)
- Referencia: Gabriel Mecchi, Finance & Operations Analyst na Push Matcha (2022-01 a 2023-01)

**Deteccao:**
1. Descricao do candidato: padrao "Trabalhei diretamente com" existe, mas referencia o fundador, nao Gabriel
2. Nome "Gabriel" nao aparece na descricao
3. Cargo "Finance & Operations Analyst" nao e mencionado
4. Nenhum post, endorsement ou artigo verificado (custo zero ate aqui)

**Classificacao:** Tier 4
**Score evidencia:** 35 (overlap 9 meses = 15 base, area diferente = 0, mas overlap razoavel em empresa pequena)

**Reasoning output:**
"Sem evidencia direta de conexao. Overlap de 9 meses na Push Matcha. Areas funcionais diferentes (Sales vs Finance). Score baseado apenas em coincidencia temporal."

**Score total (exemplo):**
- Compatibilidade funcional: 50 (related_area: finance <-> operations) * 0.35 = 17.5
- Evidencia de conexao: 35 * 0.30 = 10.5
- Sobreposicao temporal: 55 (9 meses) * 0.20 = 11.0
- Proximidade hierarquica: 70 (mesmo nivel mid) * 0.15 = 10.5
- **Total: 49.5 -> 50**

### Exemplo 3: Referencia com endorsement reciproco (Tier 2)

**Input:**
- Candidato: Maria, Product Manager na TechCorp (2021-01 a 2023-06)
- Referencia: Carlos, Engineering Manager na TechCorp (2020-06 a 2023-12)
- Descricoes: Nenhuma menciona o outro por nome
- Endorsers do candidato: Carlos aparece como endorser de "Product Strategy" e "Agile"
- Endorsers da referencia: Maria aparece como endorser de "Technical Leadership" e "Software Architecture"

**Deteccao:**
1. Descricoes: nenhuma evidencia direta
2. Endorsers: reciproco! Carlos endossou Maria E Maria endossou Carlos
3. Skills relevantes: "Product Strategy" e "Agile" sao relevantes para Product <-> Engineering
4. Sobreposicao: 30 meses

**Classificacao:** Tier 2
**Score evidencia:** 92 (endorsement reciproco + skills relevantes + overlap longo)

**Reasoning output:**
"Endorsement reciproco confirmado: Carlos endossou Maria em 'Product Strategy' e 'Agile'; Maria endossou Carlos em 'Technical Leadership' e 'Software Architecture'. Skills relevantes para colaboracao Product-Engineering. Sobreposicao de 30 meses na TechCorp."

### Exemplo 4: Mencao em post com @tag (Tier 1)

**Input:**
- Candidato: Pedro, Growth Analyst na StartupX (2022-03 a 2024-01)
- Referencia: Ana, Head of Marketing na StartupX (2021-09 a 2024-06)
- Post do candidato (2023-05): "Muito feliz com os resultados do Q1! @Ana Souza liderou uma estrategia incrivel de aquisicao. Obrigado por todo o mentoring!"
- `mentioned[]`: [{ urn: "member:12345", name: "Ana Souza" }]
- URN da referencia: "member:12345"

**Deteccao:**
1. Post do candidato: `mentioned[]` contem URN da referencia -> identidade confirmada
2. Texto do post: mencao explicita de mentoring e lideranca
3. Data do post (2023-05): dentro do periodo de overlap
4. Sobreposicao: 22 meses

**Classificacao:** Tier 1
**Score evidencia:** 100 (URN confirmado + contexto de trabalho + durante overlap)

**Reasoning output:**
"Evidencia direta: candidato mencionou Ana Souza (@tag com URN confirmado) em publicacao de mai/2023, durante periodo de trabalho conjunto. Contexto: reconhecimento de mentoring e lideranca em estrategia de aquisicao. Sobreposicao de 22 meses na StartupX."

### Exemplo 5: Ambiguidade de co-founders (Tier 2 rebaixado)

**Input:**
- Candidato: Julia, BDR na FinanceCo (2023-01 a 2024-03)
- Descricao: "Reportava diretamente para o fundador, participando de reunioes de pipeline semanais."
- Referencia A: Lucas, Co-Founder & CEO na FinanceCo (2020-01 a presente)
- Referencia B: Marcos, Co-Founder & CTO na FinanceCo (2020-01 a presente)

**Deteccao:**
1. Descricao: padrao "Reportava diretamente para" + mencao "o fundador"
2. Verificacao: existem 2 co-founders na empresa
3. Regra de ambiguidade: "o fundador" com 2 candidatos -> rebaixar para max Tier 2 (85)
4. Contexto: "reunioes de pipeline" sugere area comercial, mais provavel CEO que CTO
5. Mas: sugestao nao e certeza. Manter rebaixamento.

**Classificacao:** Tier 2 (rebaixado de potencial Tier 1)
**Score evidencia para ambos:** 85 (max permitido com ambiguidade de 2 candidatos)

**Reasoning output (para Lucas - CEO):**
"Evidencia forte: candidata declarou reportar diretamente para 'o fundador'. Ambiguidade: empresa tem 2 co-founders (Lucas e Marcos). Contexto sugere CEO (reunioes de pipeline, area comercial) mas nao e conclusivo. Score limitado a 85 por ambiguidade."

### Exemplo 6: Evidencia indireta por projeto (Tier 3)

**Input:**
- Candidato: Fernando, Software Engineer na BigTech (2022-01 a 2024-06)
- Descricao do candidato: "Participei da migracao do monolito para microservicos, trabalhando com Go e Kubernetes."
- Referencia: Patricia, DevOps Engineer na BigTech (2021-06 a 2024-12)
- Descricao da referencia: "Liderei a infraestrutura da migracao para microservicos, implementando CI/CD pipelines e orquestracao com Kubernetes."
- Nenhum se mencionou por nome
- Nenhum post ou endorsement encontrado

**Deteccao:**
1. Cross-reference de descricoes: ambos mencionam "migracao" + "microservicos" + "Kubernetes"
2. Match de projeto compartilhado: forte (mesmos termos tecnicos)
3. Nenhuma mencao direta ao outro por nome ou cargo
4. Sobreposicao: 30 meses

**Classificacao:** Tier 3
**Score evidencia:** 75 (projeto compartilhado confirmado por descricoes independentes, overlap longo)

**Reasoning output:**
"Evidencia indireta: ambos descrevem participacao na migracao para microservicos com Kubernetes na BigTech. Descricoes independentes confirmam trabalho no mesmo projeto. Sem mencao direta entre os profissionais. Sobreposicao de 30 meses."

---

## 11. Migracao do sistema atual

### 11.1 Estado atual

```typescript
// relationship.ts
interface DirectEvidenceResult {
  found: boolean;                                              // -> sera substituido por tier + score
  source: "candidate_description" | "reference_description";  // -> sera expandido com novas fontes
  excerpt: string | null;                                      // -> mantido como prova textual
}

// scoring.ts
function scoreRelationshipStrength(relType, confirmed): number {
  // base score por tipo * 0.7 se nao confirmado
  // -> sera substituido por evidenceScore com tiers
}

// scoring.ts
interface ScoreDimensions {
  roleCompatibility: number;      // -> functionalCompatibility
  relationshipStrength: number;   // -> evidenceScore
  temporalOverlap: number;        // -> mantido
  hierarchicalProximity: number;  // -> mantido
  recency: number;                // -> REMOVIDO
}
```

### 11.2 Novo estado proposto

```typescript
// evidence.ts (NOVO arquivo)
interface EvidenceResult {
  tier: 1 | 2 | 3 | 4;
  score: number;                    // 0-100
  sources: EvidenceSource[];        // todas as evidencias encontradas
  primarySource: EvidenceSource;    // evidencia mais forte
  reasoning: string;                // explicacao em portugues
  ambiguityApplied: boolean;        // se houve rebaixamento por ambiguidade
}

interface EvidenceSource {
  type: "description" | "post" | "endorser" | "comment" | "article" | "cross_reference";
  direction: "candidate_to_reference" | "reference_to_candidate" | "bidirectional";
  excerpt: string | null;
  matchType: "name" | "role" | "project" | "urn" | "endorsement";
  confidence: number;               // 0-100, confianca na atribuicao
}

// scoring.ts (ATUALIZADO)
interface ScoreDimensions {
  functionalCompatibility: number;  // renomeado + peso 35%
  evidenceScore: number;            // NOVO, peso 30%
  temporalOverlap: number;          // mantido, peso 20%
  hierarchicalProximity: number;    // mantido, peso 15%
  // recency removido
}
```

### 11.3 Plano de migracao

| Etapa | Descricao | Impacto |
|---|---|---|
| 1 | Criar `src/lib/evidence.ts` com tipos e funcoes de deteccao | Nenhum (codigo novo) |
| 2 | Expandir `findDirectWorkEvidence` para suportar novos padroes e bidirecionalidade | Backward-compatible (retorno expande) |
| 3 | Criar funcoes para consultar posts e endorsers via HDW | Nenhum (codigo novo) |
| 4 | Atualizar `ScoreDimensions` (renomear campos, remover recency) | **Breaking** - atualizar todos os consumidores |
| 5 | Atualizar `WEIGHTS` para novos pesos | **Breaking** - scores mudam |
| 6 | Atualizar `calculateScore` para usar `evidenceScore` | **Breaking** - logica de scoring muda |
| 7 | Atualizar pipeline para chamar evidence antes de scoring | Integracao |
| 8 | Atualizar frontend (ScoreBar com 4 dimensoes) | UI muda |
| 9 | Atualizar API route (novos campos no response) | API response muda |

### 11.4 Testes a atualizar

| Arquivo | O que muda |
|---|---|
| `src/lib/__tests__/relationship.test.ts` | `confirmed: boolean` -> `evidenceTier` + `evidenceScore`. Todos os testes de `findDirectWorkEvidence` |
| `src/lib/__tests__/scoring.test.ts` | Novos pesos, novo campo `evidenceScore`, remocion de `recency`. Todos os testes de `calculateScore` |
| `src/lib/__tests__/pipeline.test.ts` | Pipeline passa a chamar evidence collection. Mock dos novos endpoints HDW |
| Novos testes | `src/lib/__tests__/evidence.test.ts` para cobertura dos 4 tiers, deduplicacao, ambiguidade |

### 11.5 Backward compatibility

- A API response atual retorna `scoreDimensions` com 5 campos. O frontend le esses campos.
- Migracao deve ser atomica: atualizar backend + frontend no mesmo deploy.
- Nao e necessario manter backward compatibility com versoes anteriores (produto em desenvolvimento, sem consumidores externos).
- O campo `confirmed` em `RelationshipAssessment` pode ser removido e substituido por `evidenceTier >= 2` para logicas que dependem de confirmacao binaria.

---

## Apendice A: Glossario

| Termo | Definicao |
|---|---|
| **Tier** | Nivel de classificacao da evidencia (1 = mais forte, 4 = mais fraco) |
| **Padrao direto** | Expressao textual que indica trabalho conjunto (regex match) |
| **URN** | Identificador unico do LinkedIn (ex: `member:12345`, `company:69919019`) |
| **Endorsement** | Validacao de skill feita por outro usuario do LinkedIn |
| **Cross-reference** | Comparacao entre descricoes do candidato e da referencia |
| **Ambiguidade** | Situacao onde mais de uma pessoa pode corresponder a uma mencao |
| **Corroboracao** | Bonus de score quando multiplas fontes independentes confirmam a mesma evidencia |
| **Evidencia bidirecional** | Quando ambos (candidato e referencia) fazem referencia um ao outro |

## Apendice B: Decisoes de design

1. **Por que 4 tiers em vez de score continuo?** Tiers fornecem interpretabilidade. O usuario (e o desenvolvedor) entende "Tier 1 = comprovado" melhor que "score 87". O score continuo existe dentro de cada tier para ranking fino.

2. **Por que nao usar comentarios como fonte primaria?** Volume de ruido e alto. "Otimo post!" nao comprova trabalho conjunto. Comentarios so sao uteis quando contem mencao explicita de colaboracao.

3. **Por que parar de consultar ao atingir Tier 1?** Custo-beneficio. Se ja temos comprovacao maxima, gastar creditos adicionais nao melhora o resultado. A estrategia progressiva respeita o budget.

4. **Por que remover Recency como dimensao?** A recencia de quando a pessoa saiu da empresa tem baixa correlacao com a qualidade da referencia. Alguem que trabalhou com o candidato ha 5 anos pode ser uma referencia melhor que alguem que saiu ha 6 meses mas nao teve contato direto. A evidencia de conexao captura isso de forma mais precisa.

5. **Por que manter overlap temporal como dimensao separada?** Overlap continua relevante independente de evidencia. 24 meses de trabalho conjunto e estruturalmente mais significativo que 3 meses, mesmo que ambos tenham Tier 1 de evidencia. O overlap complementa a evidencia sem duplica-la.
