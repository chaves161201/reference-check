# Revisão - Ford (Edsel/Mustang), formato ESCADA - 16/12/2026

## O que é
Produção noturna automática, sessão 02:11 (formato Escada, só Instagram), seguindo `PRODUCAO_ESCADA.md`. História escolhida pelo seletor (`node scripts/proxima_historia.mjs escada`): id 85, "Ford Edsel e Mustang" (`oportunidades-disfarçadas/historias/85-ford-edsel-mustang.md`).

## Por que a história serve ao Escada
(a) Jornada em 4 etapas com virada nomeável: "o carro que não pode falhar" -> "o fracasso que ninguém esquece" -> "a sala que virou o plano" -> "o carro que todo mundo queria". (b) Marca muito conhecida no Brasil, resultado grande com número verificável hoje (receita recorde). (c) Reconhecimento alto. (d) Cada etapa desenha num lugar diferente (estúdio de projeto, salão de lançamento, sala de reunião, fábrica nova).

## Dados e fontes (DADOS ATUAIS)
- Receita total da Ford em 2024: US$ 184.992 bilhões (US$ 184.992.000.000), o maior ano da história da empresa em receita, segundo o próprio resultado financeiro da Ford (10-K / press release do 4º trimestre de 2024, divulgado em fevereiro de 2025). Fonte: [Ford Q4 2024 Earnings Press Release](https://s205.q4cdn.com/882619693/files/doc_news/2025/Feb/Ford-Q4-2024-Earnings-Press-Release.pdf) e cobertura: [Ford Reports Record 2024 Revenue](https://www.dbusiness.com/daily-news/ford-reports-record-2024-revenue-makes-leadership-changes/). Pesquisado em 16/12/2026.
- No roteiro: "quase 185 bilhões de dólares" (184,992 é "quase 185", nunca arredondado pra cima sem o "quase") "em receita", dito com a moeda por extenso (dólares, não reais, pois a fonte é da Ford nos EUA em dólares). Ano citado: 2024.
- Dado extra pesquisado, NÃO usado no roteiro (fica só aqui, de contexto): o Mustang segue sendo o esportivo mais vendido do mundo em 2024/2025, segundo a própria Ford. Fonte: [Ford Mustang Roars to Another Year of Global Sales Dominance](https://at.ford.com/us/en/home/news-media/news/2025/4/mustang-sales-dominance.html). Não entrou no vídeo pra não alongar o roteiro além de 39 frases; fica registrado caso o Arthur queira numa próxima versão.
- Restante do roteiro (1957, Edsel, controle de qualidade, nome do filho do fundador, 1964, 22 mil unidades no primeiro dia) sai só do `.md` (`85-ford-edsel-mustang.md`).
- `checar_fatos.mjs`: avisos apenas para "185" e "2024" (esperados, dados atuais documentados acima).

## Escondido até a última frase
"Ford", "Edsel", "Mustang", qualquer logo, grade ou emblema identificável. O enredo usa só palavras genéricas do setor: "carro", "salão de lançamento", "sala de reunião", "fábrica". A frase 10 ("com o nome do seu herdeiro") usa o fato do livro sem nomear ninguém.

## Roteiro (passo a passo, 39 frases, 211 palavras)
`roteiros/escada_ford.md` (tabela completa frase a frase, com a seção de origem no `.md` de cada fato) e `roteiros/escada_ford-falas.txt`. Narração Lucas 0,9, 1121 caracteres, 64,6 s sem pausas. 6 pausas de 0,5 s (`scripts/pausas.mjs`, `--apos=4,11,19,23,30,35`: depois do gancho, de cada rótulo de virada e da pergunta da falsa conclusão) -> narração termina em 67,551 s. `checar_fatos.mjs`: avisos só para "185" e "2024" (dados atuais, ver seção acima).

## Vídeo e capa
- Composição `EscadaFord` (`src/VideoFordEscada.tsx`), mundo `src/EscadaMundoFord.tsx` (não alterei `EscadaMundo.tsx` nem `escadaLib.tsx`; copiei peças de lá). Mundo contínuo: estúdio de projeto -> salão de lançamento -> sala de reunião -> fábrica nova, com a mesma câmera andando da esquerda pra direita e voltando num panorama no fechamento. 1 frase = 1 movimento de câmera.
- `total` = 67,551 (última fala) + 0,5 + 0,3 + 3 (card) = 71,351 -> 71,5 s. Vídeo final confirmado em 71,5 s (dentro de 70 a 90 s).
- Verifiquei os 39 stills (`scripts/stills_multi.mjs`, folhas de contato) e corrigi 3 sobreposições encontradas: o carimbo "RUIM" cobrindo o nome do salão, a lâmpada cobrindo o nome da sala de reunião, e dois rótulos de virada ("esse é o carro que não pode falhar" e "esse é o carro que todo mundo queria") estourando a borda direita da tela por causa do tamanho da fonte — reduzi a fonte desses rótulos (42-46) e as pausas entre o cartão "22 mil no 1º dia" e o rótulo seguinte para não aparecerem sobrepostos. Conferi também os quadros finais do vídeo renderizado (gancho, cada pausa, falsa conclusão, revelação e card) com `ffmpeg`.
- Capa (`src/CapasFordEscada.tsx`, modelo `CapasEscadaBoticario.tsx`): mundo congelado no salão de lançamento (carro no pedestal, cena 12-13), frase-pista "Empresa de quase / 185 bilhões" (sem o nome), faixa "Fica até o final pra ver qual empresa". Conferida nos dois recortes (9:16 e grade 4:5): nenhum rótulo, pino ou marca d'água vazando (os rótulos somem na capa por causa do `SemChrome`).

## Escondido até a última frase
"Ford", "Edsel", "Mustang", qualquer logo, grade ou emblema identificável, em nenhum quadro, na capa nem na legenda (a legenda só nomeia a Ford na linha de fonte, depois do pedido de adivinhação, igual ao modelo do Boticário). O enredo usa só palavras genéricas do setor: "carro", "salão de lançamento", "sala de reunião", "fábrica".

## Crédito de voz
Usados 32.320 de 155.671 caracteres do plano Creator (gasto desta história: ~1.300). Restam 123.351 caracteres; renova em 07/01/2027.

## Pontos para o Arthur avaliar
- Áudio ainda não ouvido por mim (não tenho como tocar o mp3 nesta sessão) — por favor confira a leitura de "1957", "22 mil" e "185 bilhões de dólares" e se as 6 pausas de 0,5 s ficaram naturais.
- O rótulo "ESTÚDIO DE PROJETO" (cenas 5 a 11) fica parcialmente atrás da cabeça do personagem em alguns quadros (ex.: still da cena 5); é só uma etiqueta genérica de cenário (sem nome de empresa), mas se incomodar visualmente dá pra eu abaixar o personagem ou encurtar o texto numa próxima rodada.
- O carro da etapa de fracasso é cinza/roxo-acinzentado e o carro novo é vermelho vivo — troquei a cor de propósito pra marcar a virada; não é a cor real de nenhum carro específico, mas avise se quiser outra paleta.
- Gancho e fechamento usam "dólares" (não "reais"), porque a fonte é o resultado financeiro da própria Ford nos EUA; achei mais fiel do que converter pra reais com uma cotação que fica defasada.
- Vídeo com 71,5 s, dentro da janela aprovada (70 a 90 s, máx. 98 s) mas perto do mínimo.
