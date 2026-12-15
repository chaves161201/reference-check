# REVISAO - Gillette (história 73, Anônima) - Produção noturna 2026-12-15 (2ª sessão)

## História escolhida e por quê

Selecionada pelo seletor `node scripts/proxima_historia.mjs anonima` (id 73, King Camp Gillette /
Gillette, faixa A, "Marca muito conhecida e ideia que parece falsa, cabe no Anônima"). Único
candidato nesta sessão: não foi preciso descartar nenhuma outra história antes de chegar nela
(a 1ª sessão da noite já tinha produzido O Boticário, id 47, e descartado Tupperware id 61,
Coca-Cola/Eisenhower id 123 e Botox id 67 — ver `producao.json`).

Material suficiente para a Parte 2: o `.md` (`73-gillette.md`) traz, além do que a Parte 1 usa
(vendedor de rolhas, conselho do amigo rico, o corte, o esboço, 5 anos, vendeu milhões nos EUA),
fatos novos reservados para a Parte 2 — o nome do protagonista (King Camp Gillette), o nome e a
citação completa do amigo (William Painter), a revelação do produto (navalha/lâmina de barbear) e
o detalhe "perdia o fio com facilidade" / "lâmina de aço fina" que a Parte 1 não usa.

## Roteiros

Tabelas completas com a origem de cada frase no `.md`: `roteiros/anonima_gillette.md` (Parte 1,
143 palavras na 1ª geração de voz / regerada para 166 palavras — ver abaixo) e
`roteiros/parte2_gillette.md` (Parte 2, 155 palavras).

## Checagem de fatos

`node scripts/checar_fatos.mjs 73 roteiros/anonima_gillette-falas.txt roteiros/parte2_gillette-falas.txt`
e nos textos de entrega: nenhum problema real. Avisos esperados (falsos positivos ou exceção
documentada):
- "número 19" (Parte 1 e resposta do direct): é o século 19 ("final do século 19"), não um dado numérico solto.
- "número 100", "número 2005", "número 57", "nome Procter", "nome Gamble": DADO ATUAL pesquisado
  hoje na web (ver seção abaixo), não está no `.md` por definição.
- "nome Achou" (Parte 2): falso positivo do script (palavra maiúscula após ponto final).
- "nome Bic", "nome Prestobarba", "nome Parte" (legenda TikTok Parte 1): nomes das opções erradas
  (regra das 3 opções) e "Parte 2", não é dado inventado da história.

## Dado atual pesquisado na web (regra DADOS ATUAIS, 10/12/2026)

- **Frase:** "Em 2005, a Procter e Gamble comprou a Gillette por 57 bilhões de dólares" (Parte 2,
  narração e resposta do direct).
- **Fonte:** registros públicos da Procter & Gamble na SEC (formulários 8-K e 10-K de 2005) e
  cobertura da época; valor de aproximadamente 57 bilhões de dólares com base no preço de fechamento
  das ações da P&G em 27/01/2005 (o acordo foi fechado em 01/10/2005 por cerca de 53,5 bilhões de
  dólares em valor contábil — ficamos com o valor de anúncio, mais citado, e registramos a diferença
  aqui para transparência).
- **Pesquisa feita em:** 2026-12-15 (WebSearch, nesta sessão).
- Não foi encontrado um valor confiável e específico de faturamento atual só da marca Gillette (a
  Procter & Gamble reporta a marca dentro do segmento "Grooming", sem abrir o número da Gillette
  isoladamente, e as fontes secundárias encontradas divergiam) — por isso a Parte 2 usa o fato
  histórico datado (a compra de 2005), e não um "hoje é a maior/fatura tanto", seguindo a regra de
  não inventar nem estimar quando a fonte não é confiável ou específica o bastante.

## O que a Parte 2 traz de novo (não usado na Parte 1)

Nome do protagonista (King Camp Gillette) e do produto (lâmina de barbear descartável); nome e
citação completa do amigo William Painter; o detalhe de que a navalha antiga "perdia o fio com
facilidade"; a revelação visual da lâmina de aço; e o dado atual pesquisado (compra pela Procter &
Gamble em 2005, por 57 bilhões de dólares).

## Opções (3 opções, Parte 1 do TikTok)

A) Gillette (correta) B) Bic C) Prestobarba — três marcas de lâminas/aparelhos de barbear
descartáveis conhecidas no Brasil, mesmo setor e fama parecida. Posição da certa: A (a entrada
anterior mais recente, O Boticário, usou B; esta alterna para A).

## Ajuste de duração (sem gerar voz de novo)

- Parte 1: 1ª geração ficou em 44,6 s (abaixo do mínimo de 51 s) — em vez de só acelerar/desacelerar
  fora da faixa permitida (fator calculado ficaria em 0,826, fora de 0,92-1,08), acrescentei frases
  de história (de 143 para 166 palavras) e gerei a voz de novo (2ª e última geração permitida).
  Resultado: 51,9 s. Depois, para a Parte 1 do TikTok não estourar o card (ficaria em 7,5 s, acima do
  limite de 7 s), desacelerei a voz inteira em 0,95x (dentro da faixa permitida) com
  `npx remotion ffmpeg ... atempo=0.95`, sem gastar geração nova: Parte 1 Instagram passou a terminar
  em 54,603 s (vídeo de 58,5 s) e a Parte 1 TikTok (CTA com as 3 opções) em 56,08 s, com card de 5 s.
- Parte 2: a única geração ficou em 51,5 s, perto do piso da faixa-alvo (52-56,5 s). Desacelerei em
  0,945x (dentro da faixa permitida) para 54,547 s, deixando o card do TikTok em 6,5 s (dentro de
  4,5-7 s).

## Crédito do ElevenLabs

Usados antes desta história: 27.693 caracteres. Usados após a Parte 1 (2 gerações) e a Parte 2
(1 geração): 28.863. Restam 126.808 de 155.671 (renova em 2027-01-07).

## Bug encontrado e corrigido (Parte 2)

Na 1ª renderização da Parte 2, a cena 1 ("Recap") juntava duas frases da voz ("Parte 2." + "Lembra
do vendedor...") num único quadro visual, mas `palavrasPorFrase`/`destaque` tinham uma entrada para
cada frase separadamente (13 entradas para 12 quadros falados). Isso desalinhava a contagem de
quadros com os tempos da voz e fazia o vídeo cortar para tela preta a partir de ~56 s (o card final
não cobria até os 62 s). Corrigido somando as duas contagens de palavras num só item (2+10=12) em
`src/VideoGilletteP2.tsx`, re-renderizado e conferido quadro a quadro (3 s, 20 s, 40 s, 54 s, 56 s,
58 s, 60 s e 61,5 s): sem tela preta, card final cobrindo até o fim.

## Dúvidas / pontos de atenção para o usuário

- Confira a pronúncia de "William Painter" e "Procter e Gamble" na voz gerada (nomes estrangeiros).
- A frase "Procter e Gamble" foi escrita por extenso (sem "&") no roteiro falado para a voz não ler
  o símbolo errado; nos textos escritos (legenda, resposta do direct) mantive "Procter & Gamble".
