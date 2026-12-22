# REVISAO — Walt Disney / Mickey Mouse (história 129)

Produção noturna 2026-12-22 (sessão 00:23, formato Anônima).

## Decisão de processo registrada (prioridade das regras)
A rotina agendada pede 3 opções A/B/C também no Instagram, mas essa instrução cita a regra de 11/12/2026 (etapa 4A), anterior à "MODELO NOVO DO INSTAGRAM" (12/12/2026), que se declara explicitamente prioritária sobre qualquer item anterior que diga o contrário. Segui o manual atual e o precedente das duas últimas produções (Kleenex 12/17, Liquid Paper 12/18): Instagram Parte 1 SEM as 3 opções (CTA "Comenta que eu te conto a resposta no direct.", voz base direto, sem gerar `_opc`). TikTok Parte 1 mantém as 3 opções A/B/C (CTA "Comenta A, B ou C. A resposta está na Parte 2.").

## História escolhida e por quê
Seletor automático (`scripts/proxima_historia.mjs anonima`) indicou primeiro a história 72 (Charles Wilson / Holiday Inn), que foi DESCARTADA: o `.md` tinha só uns 200 palavras de fatos e a Parte 1 (isca, contexto, obstáculo, virada, o que ele fez, resultado) já esgotava todos eles, sem sobrar nome, número, citação ou desfecho novo para a Parte 2. Rodei o seletor de novo com `--pular=72` e veio a história 129 (Walt Disney / Mickey Mouse), faixa A, reconhecimento alto, com pistas prontas no livro. Ideia pouco conhecida mesmo sendo marca famosa: "o fato de Disney ter criado o Mickey durante uma viagem de trem, movido pela raiva, é pouco conhecido". Material do `.md` (182 palavras) suficiente para separar Parte 1 (sem nomes, cidades nem o nome do personagem) e Parte 2 (nome completo do criador, nome do coelho perdido, as duas cidades, o ano de estreia e o nome do império).

Observação sobre o formato: a "empresa" a adivinhar é a companhia por trás do personagem (The Walt Disney Company), não um produto físico; as 3 opções da cena final usam outros dois estúdios/distribuidoras de entretenimento muito conhecidos no Brasil (Warner Bros. e Universal Pictures) para a comparação ficar justa.

## Roteiro — Parte 1 (Instagram + TikTok)
Tabela completa com a origem de cada frase em `roteiros/anonima_disney.md`. 154 palavras (inclui o CTA fixo "Comenta que eu te conto a resposta no direct.", 9 palavras, já definitivo, conforme o MODELO NOVO). `checar_fatos.mjs 129`: 1 aviso esperado (número "94" fora do `.md`, é o dado DADOS ATUAIS, ver abaixo).

Categoria escondida: nunca usamos "animação", "desenho animado", "estúdio", "animador", "cinema" nem "Hollywood"; a narração mantém só os fatos em si (coelho, ratinho, personagem), que são o próprio fato surpresa da história. Nome do criador, nome do coelho (Oswald) e as duas cidades (Nova York e Kansas City) ficaram reservados para a Parte 2, por decisão conservadora (nenhuma delas aparece no `.md` como indispensável para a Parte 1 prender a atenção).

Pesquisa DADOS ATUAIS (WebSearch, 22/12/2026): o `.md` não traz nenhum dado financeiro ou de posição "atual" da Disney, só o resultado qualitativo ("base do império Disney"). Como a estrutura da etapa 2 pede um resultado com número, pesquisei a receita mais recente da The Walt Disney Company: 94,425 bilhões de dólares no ano fiscal encerrado em 27/09/2025 (fontes: Macrotrends "Disney Revenue 2012-2026", macrotrends.net/stocks/charts/DIS/walt-disney/revenue; e Fortune, ficha da empresa, fortune.com/company/disney/fortune500, ambas consultadas em 22/12/2026). Usei esse dado na narração ("fatura mais de 94 bilhões de dólares por ano"), sem revelar a empresa.

Duração da voz: 51,7 s na primeira geração (dentro da faixa 51–56 s, sem precisar de 2ª geração nem ajuste). Depois, para resolver o card da Parte 1 do TikTok (ver abaixo), apliquei o ajuste de duração sem gerar de novo (fator = 51,734/54,5 = 0,949, dentro de 0,92–1,08): áudio desacelerado para 54,5 s. O vídeo do Instagram foi re-renderizado com a voz ajustada; `total` passou de 56 s para 58,5 s (ainda dentro de 30–60 s).

## Opções (cena final do TikTok)
A) Warner Bros. · B) Universal Pictures · C) **Disney (correta)** — dois estúdios/distribuidoras de entretenimento muito conhecidos no Brasil, fama parecida, para ninguém acertar só por eliminação. Posição da correta alternada em relação à última produção Anônima (Liquid Paper, 2026-12-18, correta era "B"; antes disso, Kleenex, correta "A").

Geração da voz do TikTok: `cta_tiktok.mjs` com o clipe fixo `cta_opcoes_tt` (reaproveitado, sem gasto de crédito). Primeira tentativa (fator 1) deu card de 8,06 s (passou de 7 s, roteiro "curto" pelo critério da etapa 5). Em vez de reescrever o roteiro e gastar uma 3ª geração de voz, apliquei o próprio ajuste de duração da etapa 3 (fator 0,949, já usado para alinhar a faixa 51–56 s do Instagram) e recalculei a Parte 1 do TikTok: narração termina em 55,97 s, card final de 5,0 s — dentro de 4,5–7 s.

## Roteiro — Parte 2 (TikTok)
`roteiros/parte2_disney-falas.txt`, 180 palavras de narração + CTA fixo ("Salva e comenta..."). Informação nova (não usada na Parte 1): nome completo (Walter Elias Disney), nome do coelho perdido (Oswald), cidade da distribuidora (Nova York), cidade do quarto de ratos (Kansas City), o ano de estreia do personagem (1928, o mesmo da traição) e o nome do império (Disney). `checar_fatos.mjs 129`: 1 aviso esperado ("hoje" na frase do império — não é dado financeiro/de posição datado, é só o nome atual, permanente, da empresa).

Primeira geração deu 48,3 s (abaixo de 51 s, e a desaceleração máxima de 0,95 não alcançaria a faixa). Preferi, como manda a regra, acrescentar história em vez de só desacelerar: adicionei 2 frases com fatos do próprio `.md` ainda não usados (o "estúdio de animação" na garagem, hoje revelável, e o detalhe de que a distribuidora contratou os animadores dele "para substituí-lo no projeto"). Segunda geração: 180 palavras, 55,2 s — dentro da faixa 52–56,5 s.

## Checagem de fatos
`checar_fatos.mjs 129` nos textos finais: aviso "nome Warner, nome Bros, nome Universal, nome Pictures, nome Parte" na legenda do TikTok Parte 1 — esperado, são as duas opções erradas (estúdios reais, não vêm do `.md`) e a referência à "Parte 2". Aviso "DADO DATADO: 94" na resposta do direct — mesmo dado pesquisado da Parte 1, consistente. Nenhum outro aviso. Nenhum dado foi inventado; o único número usado além dos anos (1928) e da receita pesquisada é a receita de 94 bilhões de dólares.

## Ilustração e verificação por still
Cenas específicas por frase (mesa de desenho genérica, garagem com porta de madeira, coelho rabiscado, prédio alto da distribuidora, quarto de cama simples com vários ratinhos saindo de um buraco na parede, multidão reagindo com nojo, mesa de desenho com o ratinho feliz, cartão de faturamento), com personagens de `src/pessoasV2.tsx` — nunca o `Personagem` genérico em cenário vazio. Gerei um still de cada uma das 14 cenas da Parte 1 e das 16 da Parte 2, montei folhas de contato e corrigi, antes do render: (1) em 4 cenas (coelho de sucesso, distribuidora ficou com tudo, quarto de ratos, multidão com nojo) os personagens pequenos de fundo ficavam com a cabeça escondida atrás da faixa da legenda — subi todos para y ≈ 1150–1200, acima da faixa; (2) a cena do quarto de ratos estava vazia demais (só um rato quase invisível) — redesenhei com uma cama e 7 ratinhos bem visíveis saindo de um buraco na parede; (3) em duas cenas (gancho e "desenhando o ratinho") a cabeça do personagem cobria o desenho na mesa — reposicionei mesa e personagem lado a lado em vez de um atrás do outro. Repeti os stills depois de cada ajuste até ficarem limpos, e conferi frames do vídeo final aos 3 s, no meio e nos últimos 8 s.

## Dúvidas / pontos de atenção para o usuário
- Nenhuma discrepância bloqueante encontrada.
- A receita de 94 bilhões de dólares (Disney, ano fiscal 2025) foi pesquisada hoje e não está no `.md`; conferir a fonte (Macrotrends/Fortune) antes de postar, caso quEira atualizar com um número mais recente no dia da publicação.
- Risco de reconhecimento: baixo na Parte 1 (coelho e "ratinho" não entregam o estúdio específico até a cena de opções).

## Crédito ElevenLabs
Início da sessão: 40.925 usados / 155.671 (restavam 114.746). Fim: 42.503 usados (restam 113.168). Gasto total: 1.578 caracteres (2 gerações da Parte 1 — ajuste fino de duração — e 2 gerações da Parte 2 — acréscimo de história). O clipe de CTA do TikTok (`cta_opcoes_tt`) já existia no repositório e foi reaproveitado (`--reusar`), sem gasto.
