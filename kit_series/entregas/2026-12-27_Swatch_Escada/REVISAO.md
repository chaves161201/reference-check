# Revisão — Swatch (Escada), produção noturna 27/12/2026, sessão 02:11

## História e por quê
`node scripts/proxima_historia.mjs escada` indicou de primeira a história 13 (`13-swatch.md`, "Swatch: Como a Suíça Reinventou o Relógio e Salvou uma Indústria"): nos anos 1970-80, a indústria relojoeira suíça quase quebrou com a concorrência japonesa de relógios digitais baratos; duas rivais suíças se uniram, simplificaram o relógio (de 91 para 51 peças, aço por plástico) e, em vez de competir em preço, reinventaram o relógio como artigo de moda trocável (coleções sazonais). Marca muito conhecida no Brasil, feito curto e forte, pistas prontas no livro (faixa A). Não tinha saído em nenhum outro formato (conferido no `producao.json`, por empresa — a lista continha Boticário, Vespa, Ford, Harley, McDonald's, Xerox, Casas Bahia, Bombril, Microsoft, Lacoste, Magazine Luiza, Alka-Seltzer, Jacuzzi, Honda, Disney, Starbucks, Samsung, Lamborghini/Ferrari e Intel; Swatch não aparecia). 1ª tentativa, serviu de primeira.

Montei a jornada em 4 etapas a partir de "O Problema" e "A Virada" do `.md` 13: o fundo do poço (a crise com a concorrência japonesa, fábricas fechando) → a fusão que ninguém apostava (duas rivais se juntam, simplificam o relógio, trocam aço por plástico) → a virada de moda (a decisão de vender relógio como moda, coleções sazonais) → a corrida pelo próximo modelo (o resultado: virou objeto de colecionador, parcerias com artistas, filas pelo mundo). Cada etapa tem um lugar desenhável (a fábrica original, a fábrica fundida com mesa de projeto, a passarela improvisada com o varal de relógios coloridos, o globo com lojas e filas) dentro do mesmo mundo contínuo — câmera andando da esquerda pra direita e voltando no fim.

**Atenção para o Arthur**: o roteiro é inteiro em 2ª pessoa ("você"), então nenhum nome de fundador ou das empresas originais (ASUAG, SSIH, Hayek) precisou aparecer — nem antes nem depois da revelação, que cita só "a Swatch".

## Roteiro frase a frase
Ver `kit_series/roteiros/escada_swatch.md` (tabela completa, frase a frase, com a seção do `.md` 13 de origem de cada uma) e `-falas.txt` para o texto corrido. Resumo: 37 cenas, 235 palavras, 1.293 caracteres, narração de 73,4 s sem pausas (medida pela voz, `escada_swatch.mp3`). Pausas de 0,5 s nos pontos de virada: depois das frases 4 (gancho), 11 ("esse é o fundo do poço"), 17 ("essa é a fusão que ninguém apostava"), 23 ("essa é a virada de moda"), 26 (pergunta da falsa conclusão) e 31 ("essa é a corrida pelo próximo modelo"). `escada_swatch_p`: narração com pausas até 76,37 s.

## Dados pesquisados hoje (DADOS ATUAIS)
- **Frase do gancho**: "de quase 7 bilhões de francos suíços?" / **frase da revelação**: "Hoje, a empresa vende quase 7 bilhões de francos suíços por ano" (cartão na tela: "QUASE 7 BI DE FRANCOS SUÍÇOS/ANO").
- **Valor usado**: vendas líquidas (net sales) do Swatch Group em 2024, **CHF 6,735 bilhões** (6.735 milhões de francos suíços), divulgado no comunicado oficial de resultados da empresa de 13/02/2025, reproduzido por fontes de imprensa de negócios reconhecidas (fhs.swiss — federação suíça da indústria relojoeira, citando o release oficial da Swatch Group; e RTTNews, "Swatch Group FY24 Net Income Declines; Net Sales Down 12.2% At Constant Exchange Rates", https://www.rttnews.com/3507340/swatch-group-fy24-net-income-declines-net-sales-down-12-2-at-constant-exchange-rates.aspx). Pesquisado em 27/12/2026 via WebSearch (não consegui abrir swatchgroup.com nem fhs.swiss diretamente por WebFetch nesta sessão — hosts fora da rede permitida —, mas o valor apareceu consistente em várias fontes de imprensa de negócios que citam o release oficial).
- **Por que "quase 7" em vez de "quase 6"**: o valor real (6,735 bi) está logo abaixo de 7 bilhões, não de 6 — "quase 7" é a forma correta pela regra do manual (ex. 38,1 virou "quase 40").
- **Dado que pesquisei e não usei**: o valor de mercado (market cap) da Swatch Group, que variou muito entre fontes e datas em 2025 (de ~6,95 bi CHF em junho a ~8,89 bi CHF no fim do ano, conforme a fonte e a data) — sem uma leitura "de hoje" estável e confiável, preferi a receita anual (dado de balanço, oficial, estável), mesmo caminho já usado em Intel.
- Todo o resto (crise dos anos 1970-80, queda de participação de mercado, 80% de demissões no setor, a fusão de duas rivais suíças, a redução de 91 para 51 peças, a troca de aço por plástico, a decisão de vender como moda, as coleções sazonais, o resultado de 1 em cada 4 relógios vendidos no mundo em 1992, as parcerias com artistas que continuam até hoje) vem do `.md` 13.

## Mudanças em relação ao `.md`
- "Em seis anos, perde quase dois terços" (frase 9) é uma reformulação do Fato Surpresa do `.md` ("Em 6 anos, a Suíça perdeu mais de 65% do mercado de relógios para o Japão"): 65% ≈ dois terços, sem inventar número novo, só trocando "por cento" por fração falada (convenção já usada em outros episódios, ex. Honda "metade do mercado").
- "Oito em cada dez perdem o emprego" (frase 10) é a mesma conversão de "Mais de 80% dos trabalhadores do setor perderam emprego" (O Problema).
- "Esse é o fundo do poço" (rótulo da etapa 1) é dramatização da frase do `.md` "A indústria estava morrendo" — não é citação literal do livro, só a imagem usada para nomear a virada.
- Não usei nenhum nome de fundador, nem das duas empresas que se fundiram (ASUAG/SSIH), nem "Hayek" (não citados no `.md` nem no roteiro): o 2ª pessoa resolve isso sem precisar nomeá-los.
- Não encontrei nenhuma história já publicada em outro formato com a mesma empresa (Swatch não aparece em `producao.json` antes desta entrada).

## Pausas usadas
0,5 s depois das frases 4, 11, 17, 23, 26 e 31 (listadas acima). Sem pausa extra na revelação final (37). Duração da narração com pausas: 76,37 s.

## Checagem de fatos
`node scripts/checar_fatos.mjs 13 roteiros/escada_swatch-falas.txt` → acusou só "DADO DATADO" na frase "Hoje, a empresa vende quase 7 bilhões de francos suíços por ano." (dado pesquisado hoje, documentado acima; esperado pela regra DADOS ATUAIS). `checar_fatos.mjs` na legenda → acusou só "nome Tudo" (falso positivo: o script trata a palavra maiúscula que abre a frase "Tudo começou..." como nome próprio; não é um dado inventado).

## Escondido até a última frase
"Swatch" não aparece em nenhuma frase, cena, capa nem legenda antes da frase 37. Nenhum nome de fundador aparece em nenhum momento (roteiro todo em 2ª pessoa). Nenhum logotipo real, nenhuma cor ou forma que lembre a marca (os relógios desenhados são genéricos, com mostrador branco e pulseira colorida, sem nenhum "S" estilizado nem tipografia real da marca). Em tela usam-se só termos genéricos do enredo ("fábrica", "Japão" — concorrência que faz parte da história, permitido pelo manual —, "fusão", "coleção", "colecionável").

## Design (mundo contínuo)
`src/EscadaMundoSwatch.tsx`: da esquerda pra direita, a fábrica suíça original (com prateleira de relógios de precisão e o gráfico de vendas caindo na parede), a banca de digitais japoneses mais baratos entrando em cena ao lado, lojas vizinhas fechando, a fábrica rival fundida (parede que se abre, mesa de projeto com as peças diminuindo e o aço virando plástico), a passarela de moda (varal com relógios coloridos entrando como coleção sazonal), a falsa conclusão (checagens + interrogação gigante) e por fim um globo (meridianos + pinos que acendem, sem silhueta de continentes) com a vitrine da loja e a fila de clientes. No fechamento a câmera volta pela mesma paisagem (frases 34-35, "panorama" de volta) até a fábrica do início, agora com uma vitrine cheia de relógios, e revela o nome.
- **Problema encontrado e corrigido na primeira folha de contato** (`scripts/stills_multi.mjs`, 1 still por frase): a primeira versão usava `<Mundo>` (o wrapper genérico de `escadaLib.tsx`) com os rótulos de tela (`Sobre`/`Cartao`) dentro do `<svg>` — como são `<div>`, ficavam invisíveis (bug estrutural: overlays de tela precisam ser irmãos do `<svg>`, não filhos, igual ao padrão real do Boticário/Intel). Corrigido reestruturando o componente para `<AbsoluteFill><svg>...mundo...</svg>{rótulos}</AbsoluteFill>` na mão, sem o wrapper `<Mundo>`.
- **Dois problemas de sobreposição encontrados e corrigidos antes do render** (mesmo tipo de bug já visto em Lamborghini e Intel, conferido explicitamente desta vez): (1) os ícones de peças/plástico/preço da fusão (frases 14-16) apareciam atrás das pessoas, quase invisíveis, porque ficavam na mesma altura dos corpos — subi os ícones bem acima das cabeças (de -70 para -220/-320 unidades) e afastei "você" e o sócio (de 1450/1170 para 1570/1060) pra abrir espaço; (2) o varal de relógios coloridos da passarela de moda (frase 18 em diante) cruzava exatamente na altura da cabeça do personagem — subi o varal de y=760 para y=560.
- Conferi as 37 cenas em folha de contato (2 rodadas, depois das correções) e os quadros-chave do vídeo final renderizado (gancho, fim de cada pausa, falsa conclusão, revelação do número e do nome, card final) — todos bateram com a frase, sem sobreposição em personagem, legenda ou Marca, e sem o nome aparecendo cedo.

## Capa
`Pista`: "Empresa de quase / 7 bilhões de francos". Arte: o mundo congelado em 20,8 s (dentro da pausa da frase 11, "esse é o fundo do poço"), com a fábrica original, o gráfico caindo, a banca japonesa e as lojas fechando, sem a fusão, a passarela ou o nome. Faixa: "Fica até o final pra ver qual empresa".

## Legenda
Pergunta com o número, uma linha de curiosidade (fábrica à beira da falência) sem nomear a empresa nem a categoria (relógio/moda relojoeira), CTA de comentário, hashtags fixas + 5 do tema (moda, reinvenção, crise, virada de jogo, inovação — evitei "relógios"/"relojoaria", que entregariam a categoria) + `#AI` por último.

## Crédito de voz que sobrou
Antes desta história: 103.364 caracteres restantes. Depois desta produção: 102.799 caracteres restantes (de 155.671/mês, renova 07/01/2027; 1 geração só, sem ajuste de velocidade, 1.293 caracteres usados).

## Duração final
80,5 s (narração com pausas 76,37 s + 0,5 s + 0,3 s + 3 s de card, arredondado pra cima em 0,5 s), dentro do alvo de 70 a 90 s (e do máximo de 98 s) pedido pelo manual.

## Áudio não ouvido
Sessão automatizada, sem reprodução de som; o texto e os tempos de palavra foram conferidos pelo JSON gerado e pelas pausas, mas o Arthur deve ouvir a faixa final antes de postar.

## Pontos para o Arthur avaliar
1. **Bug estrutural do wrapper `<Mundo>` de `escadaLib.tsx`**: o molde `EscadaModelo.tsx` (e o próprio componente `Mundo`) incentivam colocar `<Sobre>` como filho de `<Mundo>`, mas isso quebra os rótulos (ficam dentro do `<svg>`, que não renderiza `<div>`). As produções reais (Boticário, Intel) não usam esse wrapper por isso. Pode valer a pena corrigir `EscadaModelo.tsx` ou documentar esse cuidado no `PRODUCAO_ESCADA.md`, pra próximas sessões não caírem na mesma armadilha.
2. Dado de mercado (market cap) descartado por inconsistência entre fontes/datas, igual ao critério já usado em Intel — usei a receita anual (balanço oficial) em vez disso.
3. WebFetch não conseguiu abrir os sites oficiais (swatchgroup.com, fhs.swiss, finance.yahoo.com) nesta sessão — rede fora do permitido; o dado foi confirmado por WebSearch com várias fontes de imprensa de negócios concordando entre si, mas vale uma conferência manual do release oficial se possível.
4. A jornada tem 4 etapas (uma a menos que o mínimo "natural" dos episódios com mais lugares físicos, como Boticário com 5); as etapas estão bem distintas fisicamente (fábrica, mesa de projeto, passarela, globo), então acho que cumpre o espírito do formato, mas fica registrado.
