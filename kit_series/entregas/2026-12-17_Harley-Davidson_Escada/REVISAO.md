# Revisão - Harley-Davidson / Vaughn Beals, formato ESCADA - 17/12/2026

## O que é
Produção noturna automática, sessão 02:11 (formato Escada, só Instagram), seguindo `PRODUCAO_ESCADA.md`. História escolhida pelo seletor (`node scripts/proxima_historia.mjs escada`): id 42, "Harley-Davidson: A Montadora que se Salvou Ouvindo Motoqueiros em Encontros" (`oportunidades-disfarçadas/historias/42-harley-davidson.md`).

## Por que a história serve ao Escada
(a) Jornada em 4 etapas com virada nomeável: "o fundo do poço" (crise de qualidade e concorrência) -> "o encontro que virou o jogo" (o CEO ouve os clientes nos encontros de motoqueiros) -> "a customização de fábrica" (industrializa o que os clientes já faziam) -> "o clube que virou fonte de receita" (Harley Owners Group, 1983). (b) Marca muito conhecida no Brasil, resultado grande com número verificável hoje (receita anual). (c) Reconhecimento alto. (d) Cada etapa desenha num lugar diferente (fábrica, estrada com encontro de motoqueiros, oficina, sede do clube).

## Dados e fontes (DADOS ATUAIS)
- Receita total da Harley-Davidson, Inc. em 2025: US$ 4.473 milhões (US$ 4,473 bilhões), queda de 14% frente aos US$ 5.187 milhões de 2024. Fonte: comunicado de resultados do 4º trimestre e do ano fiscal de 2025 da própria empresa, divulgado em fevereiro de 2026 (PR Newswire / Harley-Davidson Q4 and Full Year 2025 Financial Results). Pesquisado em 17/12/2026.
- No roteiro: "quase quatro bilhões e meio de dólares" (4,473 é "quase 4,5", nunca arredondado pra cima sem o "quase"; optei por "bilhões e meio" por extenso em vez de "4,5" falado como dígitos, pra voz ficar natural). Dito com a moeda por extenso (dólares, não reais, pois a fonte é da própria empresa nos EUA, em dólares). No cartão da tela, o símbolo abreviado "US$ 4,5 BI" fica, como o padrão permite.
- Dado extra pesquisado, NÃO usado no roteiro (só de contexto): o valor de mercado (market cap) da Harley-Davidson hoje varia muito entre fontes e datas diferentes (entre ~US$ 2,7 bi e ~US$ 3,75 bi, conforme a fonte e o dia), então NÃO usei esse dado — as fontes de hoje divergem, regra do manual. Também não achei um número atual confiável de membros do Harley Owners Group hoje (o site oficial fala da estrutura atual do "H-D Membership", sem total de membros); por isso o número de membros e de anuidades (600 mil, US$ 21 milhões) ficou só como dado HISTÓRICO do livro, no passado, sem dizer que vale hoje.
- Restante do roteiro (crise de 1980 com Honda e Kawasaki, vazamento de óleo e barulho, o CEO Vaughn Beals indo aos encontros de motoqueiros, a industrialização das customizações, a criação do Harley Owners Group em 1983, 600 mil membros e US$ 21 milhões em anuidades) sai só do `.md` (`42-harley-davidson.md`).
- `checar_fatos.mjs`: avisos apenas para "4,5" (interpretado como "45" sem a vírgula) e para a frase "Hoje, essa empresa fatura..." (dado datado), ambos esperados — são o dado pesquisado hoje, documentado acima.

## Escondido até a última frase
"Harley", "Harley-Davidson", "Harley Owners Group", "HOG", qualquer logo, escudo (bar and shield), pintura de tanque com marca ou emblema identificável real. O enredo usa só palavras genéricas do setor: "moto", "fábrica", "oficina", "clube", "encontro de motoqueiros". O emblema do clube (cenas 29 em diante) é um círculo genérico com asas, sem texto nem cor laranja/preta característica da marca. A frase 39 revela o nome pela primeira vez, na voz e no cartão final.

## Roteiro (passo a passo, 39 frases, 229 palavras)
`roteiros/escada_harley.md` (tabela completa frase a frase, com a seção de origem no `.md` de cada fato) e `roteiros/escada_harley-falas.txt`. Narração Lucas 0,9, 1282 caracteres, 73,5 s sem pausas (dentro do alvo de 70-85 s, não precisou de ajuste nem de segunda geração). 6 pausas de 0,5 s (`scripts/pausas.mjs`, `--apos=4,12,19,22,28,35`: depois do gancho, de cada rótulo de virada e da pergunta da falsa conclusão) -> narração termina em 76,468 s.

## Vídeo e capa
- Composição `EscadaHarley` (`src/VideoHarleyEscada.tsx`), mundo `src/EscadaMundoHarley.tsx` (não alterei `EscadaMundo.tsx` nem `escadaLib.tsx`; copiei e adaptei a estrutura de `EscadaMundoFord.tsx`). Mundo contínuo: fábrica em crise -> estrada com encontro de motoqueiros (barraca, bandeirolas, motos customizadas estacionadas) -> oficina que industrializa a customização -> sede do clube com fila de novos membros, com a mesma câmera andando da esquerda pra direita e voltando num panorama no fechamento. 1 frase = 1 movimento de câmera.
- `total` = 76,468 (última fala) + 0,5 + 0,3 + 3 (card) = 80,268 -> 80,5 s. Vídeo final confirmado em 80,5 s (dentro de 70 a 90 s).
- Verifiquei os 39 stills (`scripts/stills_multi.mjs`, folhas de contato) e corrigi, antes do render final: (1) a placa "FÁBRICA"/"OFICINA"/"CLUBE" cobria a cabeça dos personagens — subi a placa bem acima do prédio (de `chao-h-20` para `chao-h-130`); (2) o desenho da moto, na primeira versão, ficava ilegível (parecia um carrinho/abajur) — redesenhei com tanque e banco como uma peça sólida única, rodas maiores, e aumentei a escala e o espaçamento entre motos nas cenas 7-8, 14-19 e 23-28; (3) o emblema do clube (cena 29 em diante) sobrepunha o texto da placa "CLUBE" — subi o emblema; (4) o cartão final "HOJE, A EMPRESA FATURA / US$ 4,5 BI" começava a aparecer ainda sobre o rótulo "Esse é o clube que virou fonte de receita" — atrasei o início do cartão pra depois do rótulo sumir. Depois dessas correções, revi os stills de novo e conferi os quadros do vídeo final renderizado (gancho, cada pausa, falsa conclusão, revelação e card) com `ffmpeg`.
- Capa (`src/CapasHarleyEscada.tsx`, modelo `CapasEscadaBoticario.tsx`/`CapasFordEscada.tsx`): mundo congelado no encontro de motoqueiros (cena 18, motos customizadas em fila), frase-pista "Empresa de quase / 4,5 bilhões" (sem o nome), faixa "Fica até o final pra ver qual empresa". Conferida nos dois recortes (9:16 e grade 4:5): nenhum rótulo, pino ou marca d'água vazando (os rótulos somem na capa por causa do `SemChrome`).

## Crédito de voz
Usados ~1.282 caracteres desta história (nenhuma segunda geração precisou ser feita). Saldo antes: 122.549 de 155.671 (plano Creator, renova em 07/01/2027).

## Pontos para o Arthur avaliar
- Áudio ainda não ouvido por mim (não tenho como tocar o mp3 nesta sessão) — por favor confira a leitura de "1983", "600 mil", "21 milhões" e principalmente "quatro bilhões e meio de dólares" (escrevi por extenso, sem o dígito "4,5", pra evitar que a voz lesse errado; confirme se soou natural) e se as 6 pausas de 0,5 s ficaram naturais.
- O desenho da moto é uma ilustração própria, estilo ícone (tanque, banco, rodas grandes, guidão), sem nenhuma marca ou logotipo — não tentei reproduzir o desenho real de nenhuma moto específica.
- O número de membros do clube hoje não foi usado por falta de fonte confiável atual (site oficial não traz total); se quiser, posso tentar uma nova pesquisa numa próxima rodada.
- Gancho e fechamento usam "dólares" (não "reais"), porque a fonte é o resultado financeiro da própria empresa nos EUA.
- Vídeo com 80,5 s, dentro da janela aprovada (70 a 90 s, máx. 98 s).
