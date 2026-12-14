# Revisão - Bic (produção noturna 2026-12-14)

## História escolhida
`scripts/proxima_historia.mjs anonima` indicou a história 84 (László Biró / Marcel Bich / Bic), faixa A, "marca muito conhecida + ideia que parece falsa + material para 1 min". Não foi descartada: não envolve política partidária nem promessa de saúde/financeira; a perseguição e a fuga da guerra são tratadas sem imagem gráfica e com respeito; o material do `.md` (84-bic.md) sobra para a Parte 2 (nome do inventor, nome do comprador, mecanismo completo, ano de lançamento pesquisado, lição final) sem repetir o que a Parte 1 usa. Não foi a 1ª tentativa de nenhuma outra história — serviu de primeira.

## Modelo seguido (decisão tomada sozinho, regra mais conservadora)
O prompt que disparou esta rotina pedia 3 opções A/B/C também no Instagram. O manual (`PRODUCAO_NOTURNA.md`, bloco "MODELO NOVO DO INSTAGRAM", 12/12/2026) diz explicitamente que essa regra **tem prioridade** sobre qualquer item anterior que mande usar 3 opções no Instagram, e que o Instagram passa a usar CTA direto sem opções, com as opções A/B/C ficando só para a Parte 1 do TikTok. O `kit_series/CLAUDE.md` confirma a mesma prioridade. As duas últimas produções na branch (Toyota/Lexus e Playboy, ver `producao.json`) já seguem esse modelo. Segui o modelo novo do manual (mais recente e explicitamente priorizado) em vez do texto do disparo da rotina, e registro aqui a decisão.

## Dados pesquisados hoje (regra DADOS ATUAIS, etapa 2 do manual)
O `.md` da história não traz nenhum número "atual" para a Bic (só conta a origem). Pesquisei dois dados:
- **"Mais de 100 bilhões de unidades da Bic Cristal vendidas"** (narração da Parte 1, cena 12, e card "100 BI"). Fonte: comunicado da própria Bic pelos 75 anos da Cristal, via ThisDay Live (Nigéria), 25/06/2025 ("BIC Reaffirms Commitment to Improving Learning, Flags Off 75th Anniversary of Cristal Pen" — cita "over 100 billion units sold globally"). Reuters/NZ Herald também registra o marco histórico de 100 bilhões (sem data exata, por volta de set/2006), mas usei a fonte de 2025 por ser a mais recente que reafirma o número.
- **"Em 1950, nascia a Bic Cristal"** (Parte 2, cena 11). Calculado a partir da mesma fonte: o comunicado de 2025 marca o "75º aniversário" da caneta Cristal, logo 2025 - 75 = 1950. Não é dado do livro (que só diz "na década de 1940" para a venda da patente, mantido assim na Parte 1).
Ambos aparecem como fato histórico datado ("em 1950", "hoje... segundo a Bic") e não entregam a empresa na Parte 1 (nenhum nome ou produto em tela nessas cenas). O aviso do `checar_fatos.mjs` para os números 100 e 1950 é esperado — é exatamente essa exceção da regra.

Não usei a conversão "equivalente a 23 milhões de euros hoje" que aparece no `.md` para o valor da patente: é uma estimativa do próprio livro (não pesquisada por mim agora) e a regra de dados datados pede não tratar como atual sem fonte própria. Fica só o valor histórico, "2 milhões de dólares", no passado, igual ao `.md`.

## Opções A/B/C (TikTok, etapa 4A)
Opções: A) Pilot, B) Bic (certa), C) Faber-Castell — três marcas de canetas reais e conhecidas no Brasil, de fama parecida, para ninguém acertar só por eliminação. Posição da certa: B, alternando da entrada anterior na `producao.json` (Playboy, correta A).

## Categoria escondida (Parte 1, Instagram e TikTok)
Nunca apareceu a palavra "caneta", "tinteiro" ou "escrever" na narração, legenda da tela ou legenda do post da Parte 1; usei "o que ele usava no trabalho", "objeto", "produto". Em tela: o objeto que vaza é um formato genérico (não uma caneta/caneta-tinteiro reconhecível), a "virada" é um esboço técnico abstrato (esfera + tubo, sem contorno de caneta), e o nome trocado (Bich -> Bic) aparece como uma placa com blocos tarjados + uma letra "H" caindo separada, nunca com "BIC" escrito. Só a cena e a legenda das 3 opções (TikTok) mostram marcas de verdade.

## Voz (ElevenLabs)
Parte 1: gerada 1x (`anonima_bic`, 49,55 s), ajustada com `atempo=0,92` para 53,86 s (dentro de 51-56,5 s). Parte 2: gerada 1x (`parte2_bic`, 51,32 s), ajustada com `atempo=0,95` para 54,02 s (dentro de 52-56,5 s). CTA do TikTok reaproveitou o clipe pronto `cta_opcoes_tt` (sem gastar voz nova), com `--atempo=0,92` (mesmo fator da Parte 1). Nenhum roteiro precisou de 2ª geração. Gasto total: 751 caracteres (de 24.137 para 24.888 usados; restam 130.783 de 155.671; renova em 2027-01-07).

## Verificação visual (storyboard)
Still de cada cena das 3 partes conferido em folha de contato antes do render. Dois bugs encontrados e corrigidos nessa checagem: (1) o barco da cena "Fugiu para a Argentina" não aparecia (componente `<g>` fora de um `<Svg>`) e (2) o objeto que vaza (cena 4) ficava escondido atrás da cabeça do personagem — movido para a mão dele com `frente`. Também reposicionei a etiqueta "Marcel Bich" (Parte 2, cena 13) e os cartões de "vendeu por US$ 2 MI" (Parte 1 e Parte 2) que encostavam na legenda/nas cabeças.

## Checagem de fatos (`checar_fatos.mjs`)
Avisos esperados (e só esses): número 100 e "DADO DATADO" na Parte 1 (dado pesquisado, ver acima); número 1950 na Parte 2 (idem); nomes "Pilot" e "Faber-Castell" na legenda do TikTok Parte 1 (marcas de comparação, não inventadas como fato da história); aviso de "nome Parte" na legenda da Parte 1 (esperado, citado no próprio manual). Nenhum outro aviso.

## Duração final
Parte 1 Instagram: 58,01 s. Parte 1 TikTok: 62,01 s (card de 5,5 s). Parte 2 TikTok: 62,01 s (card de 4,5 s, padrão).
