# REVISÃO — Monopoly / Charles Darrow (Produção noturna 2026-12-29, sessão 00:23/03:23)

## História escolhida e por quê
Seletor (`node scripts/proxima_historia.mjs anonima`) sugeriu primeiro a história 14 (Richard e Maurice McDonald), **descartada** antes do roteiro: o material exclusivo que sobraria para a Parte 2 (nomes dos irmãos e que Ray Kroc era vendedor de máquinas de milk-shake) somava uns 40-50 palavras, bem abaixo do mínimo de ~100 palavras novas exigido pelo manual (registrado em `producao.json`, pulando com `--pular=14`).

Segunda sugestão: história 02 (Charles Darrow / Parker Brothers, Monopoly), faixa A, marca muito conhecida, ideia que parece falsa (um desempregado rejeitado 52 vezes criou o jogo mais vendido do mundo). Material do `.md` deu para separar bem o que a Parte 1 usa (a mecânica de rejeição → produção caseira → sucesso) do que fica de informação nova para a Parte 2 (nomes de Darrow e da Parker Brothers, a cidade de Philadelphia, e o fato de as ruas do tabuleiro serem de uma cidade real da costa leste dos EUA — mantive a mesma imprecisão do `.md`, que não nomeia a cidade).

## Roteiros (ver tabela frase a frase completa em `roteiros/anonima_monopoly.md` e `roteiros/parte2_monopoly.md`)
- Parte 1: 147 palavras, voz ajustada (fator 0,9408) para 54,0 s. Hook só etiqueta na tela ("Duvido você adivinhar a empresa"), categoria escondida (nunca "tabuleiro", "Monopoly", "Parker Brothers", "Darrow", "Philadelphia" nem "Atlantic City"), sem as 3 opções no vídeo do Instagram (CTA "Comenta que eu te conto a resposta no direct.").
- Parte 2: 154 palavras, voz ajustada (fator 0,9563) para 54,0 s. Revela Charles Darrow, Monopoly, Parker Brothers e Philadelphia (já estava no `.md`, guardado de propósito). NÃO nomeei "Atlantic City": o `.md` (Pistas Progressivas #3) só diz "uma cidade americana da costa leste", sem nomear — mantive a mesma imprecisão da fonte em vez de completar com conhecimento externo que não vem do `.md`.

## Checagem de fatos
`node scripts/checar_fatos.mjs` rodado nos dois roteiros e nos 4 textos finais. Avisos esperados (todos conferidos à mão):
- "Estados"/"Unidos" — paráfrase de "EUA", que está no `.md`.
- Linha com "hoje" + número (dado pesquisado — ver DADOS ATUAIS abaixo).
- "Vida"/"War"/"Parte" na legenda do TikTok — nomes das opções B/C e do rótulo "Parte 2", não é erro.
- Nenhum dado fora do `.md`, exceto os marcados como pesquisa abaixo.

## DADOS ATUAIS (pesquisa de hoje, 29/12/2026)
O `.md` diz "jogado em 80 países por mais de 500 milhões de pessoas", sem ano (dado de posição). Pesquisei hoje:
- **Fonte**: declaração da Hasbro citada pela Malay Mail, "Hasbro Marks Monopoly's 90th Anniversary with Malaysia-themed Edition and Three Fast-Paced Expansion Packs" (08/05/2025) — https://malaymail.com/news/life/2025/05/08/hasbro-marks-monopolys-90th-anniversary-with-malaysia-themed-edition-and-three-fast-paced-expansion-packs-video/176044
- Dados usados: mais de 275 milhões de cópias vendidas desde 1935, mais de 1 bilhão de jogadores cumulativos (confirmado pela Hasbro em jan/2025), publicado em 47 idiomas e jogado em mais de 100 países.
- Parte 1 usa a trajetória de jogadores/países ("na época, mais de 500 milhões, em 80 países" → "hoje, mais de 1 bilhão, em mais de 100 países"). Parte 2 usa a trajetória de cópias vendidas e idiomas ("+275 milhões de cópias, em 47 idiomas").
- NÃO usei o nome "Hasbro" (atual dona da marca, comprou a Parker Brothers em 1991): é um dado de propriedade societária, não um dos tipos de dado datado listados no manual (faturamento, lucro, valor de mercado, ranking, lojas, países, clientes, frota, unidades), e não está no `.md` — fiquei só com os dados de posição pesquisados, que são a exceção válida.

## O que a Parte 2 traz de novo
Nomes de Charles Darrow e da Parker Brothers (a editora que rejeitou e depois comprou o jogo), a cidade de Philadelphia (onde ele vendia de porta em porta — já estava no `.md`, não usado na Parte 1 de propósito), o fato de as ruas do tabuleiro serem de uma cidade real da costa leste dos EUA, os dados atuais de cópias vendidas/idiomas, e uma frase de lição.

## 3 opções (TikTok Parte 1)
Opções: A) Jogo da Vida, B) Monopoly (correta), C) War — todos jogos de tabuleiro clássicos e conhecidos no Brasil, de fama parecida, para não dar para acertar só por eliminação. Posição da certa alternada: a entrada mais recente com `correta` registrada era Sony (A, 2026-12-26) e Melitta (C, 2026-12-25); usei B desta vez.

## Capas
Capa do Instagram (e cópia para `Parte1_capa.png` do TikTok): cena real do vídeo (a editora ligando de volta e comprando o jogo), frase-pista "Recusado 52x. / Virou milionário.", sem nome de marca. Capa da Parte 2: cena do tabuleiro genérico ("não eram inventadas"), frase-pista "Rejeitado 52x. / As ruas eram reais.", sem nome.

## Render
Instagram: 58,0 s (dentro de 30-60 s). TikTok Parte 1: 62,0 s. TikTok Parte 2: 62,0 s. Todos com loudnorm (-16 LUFS) e compressão final (CRF 29, ~5-5,4 MB cada, dentro do limite de 10 MB do Drive).

## Dúvidas / decisões conservadoras
- Mantive "uma cidade de verdade, na costa leste dos Estados Unidos" sem nomear Atlantic City, porque o `.md` não nomeia a cidade (só nas Pistas Progressivas, de forma genérica). É conhecimento comum que as ruas do Monopoly são de Atlantic City, mas isso não está no arquivo da história, e a regra do manual é "todo dado sai do `.md`, sem exceção" (fora da exceção de DADOS ATUAIS pesquisados).
- Não usei o nome "Hasbro" pelo mesmo motivo de cautela (ver seção DADOS ATUAIS acima).

## Crédito ElevenLabs
`NODE_USE_ENV_PROXY=1 node scripts/credito_elevenlabs.mjs`: 55.073 → 55.816 caracteres usados nesta história (743 caracteres gastos: voz da Parte 1 e da Parte 2; os CTAs com opções reaproveitaram os clipes prontos `cta_opcoes_tt`, sem gasto extra). Restam 99.855 de 155.671 (plano Creator, renova em 2027-01-07).
