# Revisão — Starbucks (os três fundadores) — Produção noturna 2026-12-14 (2ª sessão da noite)

## Resumo da sessão
Segunda sessão agendada da noite. Passo 0 do manual seguido: `git fetch origin`, `git checkout -B producao origin/producao`, `git merge --no-edit origin/main` (already up to date) e `git merge --no-edit origin/claude/focused-cray-8iubm7` (already up to date — a branch producao já tinha tudo). `producao.json` da 1ª sessão (Bic, história 84) já estava na branch; o seletor pulou a Bic automaticamente.

## Escolha da história (etapa 1)
`node scripts/proxima_historia.mjs anonima` devolveu de primeira a **história 77 — "Jerry Baldwin, Gordon Bowker, Zev Siegl / Starbucks"** (os três professores fundadores, em Seattle, 1971), faixa A, material 225 palavras, potencial/reconhecimento altos. Nenhum critério de descarte da etapa 1 se aplicou (não é tema sensível, dá para o formato, não exige inventar dado, dá para esconder a empresa, sobra bastante informação nova para a Parte 2 — nomes, cidade, valores, origem do nome, etc.). Não precisei tentar outra história (1ª tentativa já serviu).

**NOTA EDITORIAL IMPORTANTE para o usuário revisar:** esta é a **segunda história de Starbucks** na série — a história 100 (Howard Schultz, a chegada dele e o crescimento da rede) já está com produção "final" (entregue em 2026-12-12). A 77 conta a fundação em 1971 pelos três professores; a 100 conta a entrada de Schultz em 1987 e o crescimento. São histórias/ângulos diferentes e o livro as trata como capítulos separados (ids diferentes em `formatos.json`), e o seletor automático não tem regra de "empresa repetida" — só pula o que já foi produzido com o mesmo id. Decisão conservadora que tomei: segui em frente, já que nenhuma regra escrita do manual manda descartar por esse motivo, mas **sinalizo aqui para você decidir se quer espaçar a publicação das duas** (por exemplo, não postar esta logo em seguida da de Schultz), já que o "Qual é a marca?" vai repetir a resposta "Starbucks" para quem acompanha os dois.

## Roteiro Parte 1 (Instagram + TikTok, modelo novo de 12/12/2026)
Arquivo: `kit_series/roteiros/anonima_starbucksorigem.md` (tabela completa frase a frase com origem no `.md`) e `-falas.txt`.
- 159 palavras (150 de história + CTA direto de 9 palavras), narração terminou em 54,06 s — dentro da faixa (51–56 s), **sem precisar de ajuste de velocidade**.
- Seguido o modelo novo do Instagram (hook só como etiqueta na tela, categoria escondida — nunca "café", "chá", "cafeteira", "Seattle" nem "Starbucks" na narração/tela da Parte 1 —, nada identificável em tela, sem as 3 opções, CTA "Comenta que eu te conto a resposta no direct.").
- `checar_fatos.mjs 77`: 1 aviso esperado — "DADO DATADO" / número 41 fora do `.md` na frase do dado atual (ver abaixo).

### DADOS ATUAIS pesquisados (regra de 10/12/2026)
- **Dado:** "Hoje, são mais de 41 mil pontos espalhados pelo mundo" (Parte 1) / "mais de 41 mil lojas" (contexto).
- **Valor:** 41.118 lojas Starbucks no mundo, ao fim do trimestre encerrado em 28/12/2025 (Q1 do ano fiscal de 2026).
- **Fonte:** Starbucks Investor Relations, "Starbucks Reports Q1 Fiscal Year 2026 Results" — investor.starbucks.com/news/financial-releases/news-details/2026/Starbucks-Reports-Q1-Fiscal-Year-2026-Results/default.aspx — pesquisado via WebSearch em 14/12/2026.
- Esse dado é mais recente que o usado na história 100 (Starbucks/Schultz, 40.990 lojas, fonte de 12/12/2026); mantive os dois porque são pesquisas de datas diferentes, ambas documentadas.

### Reformatação de valores (NÃO é dado inventado)
`checar_fatos.mjs` também avisou "número 1350" e "número 5000" no roteiro da Parte 2. O `.md` de origem escreve os valores como "US$ 1,35 mil" e "US$ 5 mil"; escrevi por extenso como "1.350 dólares" e "5.000 dólares" (mesma regra de "nunca falar o símbolo US$/R$", etapa 2 do manual) — mesmo valor, só reformatado para a voz ler certo. Nenhum valor foi inventado.

## Roteiro Parte 2 (TikTok, revelação)
Arquivo: `kit_series/roteiros/parte2_starbucksorigem-falas.txt`. 160 palavras. Narração original saiu em 57,03 s (acima da faixa de 52–56,5 s do manual) — apliquei o AJUSTE DE DURAÇÃO (etapa 3): fator = 57,028/55,5 = 1,0275 (dentro de 0,92–1,08), acelerei o áudio com `remotion ffmpeg atempo` e dividi todos os tempos do json pelo fator. Resultado: narração termina exatamente em 55,50 s.
Informação nova da Parte 2 (não usada na Parte 1): nomes dos três fundadores e profissões (Jerry Baldwin, professor de inglês; Gordon Bowker, escritor; Zev Siegl, professor de história), a cidade (Seattle), o país/cidade do grão (Vancouver, Canadá), os valores exatos, o nome do romance (Moby Dick) e do marinheiro (Starbuck), o nome completo da empresa (Starbucks Coffee, Tea and Spice), a lição final. **Não usei o nome "Howard Schultz"** nesta Parte 2, mesmo sendo historicamente o que vem a seguir, porque esse nome não está no `.md` da história 77 (está no `.md` da história 100) — troquei por uma frase genérica ("essa parte ainda estava por vir"), para não misturar dado de uma história com a outra.

## Opções A/B/C (TikTok, etapa 4A)
`producao.json`: a entrada mais recente (Bic, id 84) tinha `correta: "B"`. Alternei para **C**. Opções: A) Fran's Café, B) Octavio Café, C) Starbucks (correta). Duas marcas reais, conhecidas no Brasil, do mesmo segmento (cafeterias/redes de café), sem nenhum dado inventado sobre elas — só o nome.

## Ilustração e padrão de qualidade
Modelos novos (`pessoasV2`), 3 personagens próprios (Jerry, Gordon, Zev) com roupa/cabelo/cor diferentes, nenhuma cena com boneco genérico em cenário vazio. Conferi still de cada cena (Parte 1 e Parte 2) antes do render; corrigi 2 problemas encontrados na conferência:
- Cena 3 da Parte 1 ("Anos 1960"): o prédio do meio ficava colado/sobreposto ao personagem, parecendo um "retrato emoldurado" — movi os prédios para os lados.
- Cena 2 da Parte 2 (nomes dos três fundadores): as etiquetas de nome colidiam entre si e com a etiqueta "Parte 2" — reposicionei em uma linha só, mais abaixo.
- Capa da Parte 2: aumentei o saco de grãos (ilustração) que estava pequeno demais dentro do painel.

## Render e verificação
Um render por vez, em segundo plano, como manda a regra. Conferência de frames:
- Parte 1 Instagram (58,01 s): frames aos 3 s, 29 s e 54 s — ok, cenas batem com a voz, sem nome/produto em tela, CTA e card finais corretos.
- Parte 1 TikTok (62,01 s): frames aos 52 s, 53,3 s e 58 s — cena das 3 opções (A/B/C) e "Parte 2!" corretas e legíveis.
- Parte 2 TikTok: ver nota de render abaixo.

## Crédito ElevenLabs
Saldo antes desta história: 130.783 caracteres (ver `credito_elevenlabs.mjs`, conferido no início da sessão, sem código 4). Gasto desta história: roteiro Parte 1 (935 caracteres) + Parte 2 (943 caracteres) = 1.878 caracteres. Sem geração extra (só 1 geração por parte, nenhum teste de voz). CTAs reaproveitaram os clipes prontos `cta_opcoes_ig`/`cta_opcoes_tt` — nenhum gasto extra aí.

## Dúvidas para o usuário
1. Ver nota sobre a repetição de empresa (Starbucks já tem uma história "final" na série) — decidir se quer espaçar as publicações.
2. Pronúncia de "Starbuck" (o marinheiro) e "Vancouver" pela voz Lucas — conferir no áudio.
