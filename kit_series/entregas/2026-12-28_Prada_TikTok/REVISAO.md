# Revisão — Prada / Miuccia Prada (história 16) — Produção noturna 2026-12-28 (sessão 00:23)

## História escolhida e por quê
`node scripts/proxima_historia.mjs anonima` retornou a história 16 (Miuccia Prada / Prada), faixa A, reconhecimento alto, material 136 palavras, pistas prontas no livro. Nenhuma história foi descartada antes desta.

## Roteiro Parte 1 (Instagram + TikTok Parte 1)
Arquivo: `roteiros/anonima_prada.md` / `roteiros/anonima_prada-falas.txt`. 173 palavras (160 na 1ª geração de voz, + 13 numa frase de elaboração acrescentada na 2ª geração para a duração do card do TikTok bater — sem dado novo, só reforça o fato já contado: rivais mais fortes e conhecidas). `checar_fatos.mjs`: tudo bate com `16-prada-miuccia.md`.

Modelo novo do Instagram (12/12/2026): abre direto na aposta ("Ela não entendia nada do próprio negócio."), categoria escondida (nunca "moda", "bolsa", "mochila", "couro", "grife"), sem as 3 opções, CTA "Comenta que eu te conto a resposta no direct.". Nunca revela: Miuccia Prada, a empresa Prada, Milão, 1913, o avô, Gucci, Hermès, a citação exata sobre couro, mochilas e bolsas.

Dados datados / DADOS ATUAIS: o `.md` não traz nenhum dado financeiro nem de posição de mercado com ano (só a avaliação qualitativa "uma das marcas mais cobiçadas do mundo", que não é um ranking numerado) — regra DADOS ATUAIS não se aplica a esta história; não houve pesquisa na web.

## Roteiro Parte 2 (TikTok)
Arquivo: `roteiros/parte2_prada-falas.txt`. 180 palavras (159 na 1ª geração, + 21 em duas frases de elaboração acrescentadas na 2ª geração, mesma lógica: sem dado novo). `checar_fatos.mjs`: tudo bate.

Informação nova em relação à Parte 1: nome da herdeira e da empresa (Miuccia Prada / Prada), que o nome da marca é o sobrenome da família, Milão, o ano de fundação (1913) pelo avô dela, as rivais nomeadas (Gucci e Hermès), a citação exata ("Por que brigar em couro, quando posso usar outros materiais?"), a nacionalidade do tecido (paraquedas militares italianos), o produto revelado (mochilas e bolsas de luxo) e a lição final (citação do livro/material de apoio: "Não saber as regras foi a maior vantagem competitiva dela.").

## Voz (ElevenLabs)
- Parte 1 (`anonima_prada`): 2 gerações. 1ª: 160 palavras, 49,6 s (abaixo do ideal p/ o card do TikTok). Acrescentei a frase "As rivais eram mais fortes, mais conhecidas, e dominavam o mercado fazia tempo." (13 palavras, elaboração sem dado novo) e gerei de novo: 173 palavras, 55,449 s. Sem ajuste de velocidade (fator 1).
- Parte 1 TikTok (`anonima_prada_tt`): `cta_tiktok.mjs` com `--clipe=cta_opcoes_tt --reusar` (sem gastar voz nova) gerou 56,85 s; `ajustar_tt.mjs` acelerou automaticamente em 1,0062x para 56,50 s (dentro do limite de 56,7 s).
- Parte 2 (`parte2_prada`): 2 gerações. 1ª: 159 palavras, 48,5 s. Acrescentei 2 frases de elaboração (21 palavras, sem dado novo) e gerei de novo: 180 palavras, 53,9 s — ainda abaixo do alvo para o card ficar entre 4,5 e 7 s (daria 7,3 s). Em vez de uma 3ª geração (limite do manual é 2), apliquei o AJUSTE DE DURAÇÃO (desaceleração, fator 0,9535, dentro do limite de 0,95) via `remotion ffmpeg atempo`, terminando em 56,5 s. Card final: 4,5 s.
- Crédito ElevenLabs gasto nesta história: Parte 1 (933 caracteres, 1ª geração) + Parte 1 2ª geração (1013 caracteres) + clipe CTA reaproveitado (sem custo) + Parte 2 (867 caracteres, 1ª) + Parte 2 2ª geração (990 caracteres) ≈ 3.803 caracteres no total (duas gerações cada, dentro do limite do manual). Saldo antes: 102.799. Saldo depois: 101.125 (renova em 07/01/2027).

## Opções (etapa 4A, só TikTok Parte 1)
`OPCOES_PRADA = ["Gucci", "Prada", "Versace"]`, correta = B (alternando da letra A usada na história anterior, YouTube). Duas grifes de luxo reais, conhecidas no Brasil, do mesmo setor e fama parecida — nada inventado sobre elas.

## Verificação visual (storyboard)
Still de cada cena da Parte 1 e da Parte 2 gerado e conferido em folha de contato. Encontrado e corrigido 1 problema: a etiqueta "Itália" na cena do náilon (Parte 2) estava sobre a área da legenda/selo "Parte 2" — reposicionada. Sem outros problemas de sobreposição, texto cortado, nome indevido ou expressão errada.

## Dúvidas / pontos de atenção para o usuário
- As duas frases de elaboração acrescentadas em cada parte (Parte 1 e Parte 2) são reforços de fatos já presentes no `.md` (ex.: "as rivais eram mais fortes, mais conhecidas"), não dados novos — mas vale conferir se o tom ficou natural.
- A Parte 2 usa desaceleração de voz (fator 0,9535) em vez de uma 3ª geração; o áudio ficou levemente mais lento que o padrão, mas dentro do limite do manual (até 0,95) — vale uma conferência de ouvido.
