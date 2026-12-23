# Revisão — Jacuzzi (Escada), produção noturna 23/12/2026, sessão 02:11

## História e por quê
Seletor (`node scripts/proxima_historia.mjs escada`) sugeriu primeiro a história 109, Hub Beardsley / Alka-Seltzer (`109-alka-seltzer.md`). **Descartei** essa opção pela regra de descarte do manual (política partidária, **saúde** ou promessa financeira): a história é sobre a descoberta de um remédio para gripe/problemas estomacais/ressaca, ou seja, conteúdo de saúde. Registrei o descarte em `producao.json` (`etapa: "descartada"`) e rodei o seletor de novo com `--pular=109`.

A segunda sugestão foi a história 115, Família Jacuzzi (`oportunidades-disfarçadas/historias/115-jacuzzi.md`), faixa A, reconhecimento alto, 178 de material. Serve ao formato Escada: jornada em 3 etapas com pontos de virada nomeáveis (a cura que já estava na oficina → a banheira que virou tratamento → a banheira que vira negócio), marca muito conhecida, cada etapa desenhável num lugar (oficina da família, banheiro de casa, fábrica + mapa-múndi). O produto (banheira de hidromassagem) não é a empresa em si — várias marcas fazem banheiras —, então usar a palavra genérica "banheira" não entrega a resposta antes da hora. Não tinha saído em nenhum outro formato ainda (conferido no `producao.json`).

## Roteiro frase a frase
Ver `kit_series/roteiros/escada_jacuzzi.md` para a tabela completa frase a frase com a seção do `.md` de origem de cada uma, e `-falas.txt` para o texto corrido. Resumo: 36 cenas, 229 palavras, 1.235 caracteres, narração de 68,1 s sem pausas. Pausas de 0,5 s nos pontos de virada: depois das frases 4 (gancho), 12 ("essa é a cura que já estava na oficina"), 20 ("essa é a banheira que virou tratamento"), 24 (pergunta da falsa conclusão) e 32 ("essa é a banheira que vira negócio"). `escada_jacuzzi_p`: narração com pausas até 70,58 s.

## Dados pesquisados hoje (DADOS ATUAIS)
- **Frase do gancho/revelação**: "mais de 100 países" / "Hoje, a marca chega a mais de 100 países pelo mundo."
- **Por que não é dinheiro**: a Jacuzzi Group é uma empresa privada (dona atual: Investindustrial, desde 2019). Não publica faturamento. Busquei estimativas de terceiros (LeadIQ, ZoomInfo, Prospeo, Similarweb, Zippia, Seamless.AI) e os valores DIVERGEM muito (de 16 milhões a mais de 900 milhões de dólares, nenhum é balanço oficial) — pela regra DADOS ATUAIS, quando as fontes divergem e não há fonte confiável, não se inventa nem estima. Por isso NÃO usei nenhum valor financeiro no gancho, e troquei por um número de posição/alcance (mesma solução que a Vespa usou com "unidades produzidas" em vez de dinheiro).
- **Valor usado**: "mais de 100 países" — vem das próprias páginas oficiais da marca (jacuzzi.com, seções "our brand" em inglês-americano, inglês-canadense e inglês-britânico, todas convergindo no mesmo número), reforçado por um comunicado de um parceiro de fabricação (Helios Technologies, via CB Insights) que também cita "mais de 100 países". Uma página regional (Áustria) cita "mais de 60 países", divergência que registro aqui mas não usei (parece desatualizada ou específica de uma linha de produto, e a maioria das fontes da própria marca, inclusive as mais recentes, converge em 100+).
- **Atenção**: nesta sessão o WebFetch não conseguiu abrir jacuzzi.com nem outras páginas da marca diretamente (hosts fora da rede liberada para a sessão) — o número vem do resumo agregado do WebSearch, que leu essas páginas oficiais, não de uma leitura direta. Vale o Arthur conferir diretamente em jacuzzi.com antes de postar.
- **Dado que NÃO usei**: nenhuma estimativa de faturamento (ver acima, fontes divergentes e não oficiais).
- Todo o resto (1956, Califórnia, fábrica de hélices de avião e bombas de irrigação, o parente com artrite grave, a clínica cara e distante, a adaptação da bomba na banheira, o alívio nas pernas e o relaxamento dos músculos nas costas, o sucesso e a virada em produto comercial para hotéis, spas e residências) vem do `.md` 115.

## Mudanças em relação ao `.md`
- "Então você decide ir além" (frase 25) e a ideia de "linha de fábrica" (frase 27) são dramatização direta de "a família Jacuzzi teve muito sucesso com a invenção" / "transformaram o invento caseiro num produto comercial" — sem fato novo.
- "O alívio de um parente vira item de luxo" (frase 31) é resumo da trajetória já contada pelo `.md` (uso doméstico → símbolo de luxo em hotéis, spas e residências), formulação própria.
- "Por que não vender isso pra todo mundo?" (frase 24, pergunta da falsa conclusão) é formulação própria para abrir a etapa seguinte, a partir do resultado descrito no `.md`.
- Só 3 etapas (não 4 a 6): o material do `.md` é mais enxuto que o do Boticário/Magazine Luiza (é uma história de invenção pontual, não uma trajetória longa de expansão), mas ainda assim sustenta 3 pontos de virada nomeáveis distintos, dentro do mínimo pedido pelo manual.

## Pausas usadas
0,5 s depois das frases 4, 12, 20, 24 e 32 (listadas acima). Sem pausa extra na revelação final (36). Duração da narração com pausas: 70,58 s.

## Checagem de fatos
`node scripts/checar_fatos.mjs 115 roteiros/escada_jacuzzi-falas.txt` → só acusou "número 100" (dado pesquisado hoje, documentado acima) e "DADO DATADO" na frase "Hoje, a marca chega a mais de 100 países pelo mundo." (esperado: é a frase da regra DADOS ATUAIS, com o número pesquisado hoje, não um dado do livro no presente). `checar_fatos.mjs` na legenda → só acusou "número 100" (mesmo motivo).

## Escondido até a última frase
"Jacuzzi" não aparece em nenhuma frase, cena, capa nem legenda antes da frase 36. Em tela e na voz usa-se só "banheira" (categoria genérica, igual "farmácia"/"aeroporto" no Boticário) — nunca "banheira de hidromassagem" nem o nome popularizado da marca como substantivo comum.

## Design (mundo contínuo)
`src/EscadaMundoJacuzzi.tsx`: oficina da família à esquerda (hélices de avião penduradas na parede + bombas de irrigação empilhadas), a casa ao lado (parente com artrite, depois o banheiro com a banheira), a fábrica mais à direita (linha de produção com banheiras saindo em série) e, por fim, um globo estilizado (meridianos + pinos que vão se acendendo, nunca um mapa em blob) com hotel e spa se acendendo ao redor. Câmera anda da oficina para a casa, para a banheira, para a fábrica, para o globo, e volta pra casa/banheira no fechamento (eco do início, parente aliviado). "Você" e o "parente" são sempre os mesmos dois personagens, com roupa e cor próprias, do início ao fim.
- Depois de ver as folhas de contato (`scripts/stills_multi.mjs`, 1 still por frase, em 2 rodadas): na 1ª rodada a bomba fixada na banheira ficava escondida atrás do personagem "você", que estava parado bem em cima dela — reposicionei a bomba para o centro de trás da banheira (longe das duas pessoas, que ficam nas pontas) e aumentei o tamanho. Também os jatos de água quase não apareciam (traço fino, cor parecida com o fundo da banheira); troquei por um traço em zigue-zague mais grosso, branco com contorno turquesa, que sai bem acima da borda da banheira e é visível mesmo no still pequeno.
- Troquei o formato da banheira de uma "cápsula" arredondada demais para uma cuba com pezinhos (silhueta clara de banheira), seguindo a regra de nunca usar formas genéricas que não leiam como o objeto da frase.
- Conferi os quadros-chave do vídeo final (gancho, fim de cada pausa, falsa conclusão, a revelação do número e a revelação do nome) direto no `.mp4` renderizado, com `ffmpeg` tirando frames nesses instantes — todos bateram com a frase e sem sobreposição no personagem, na legenda ou na Marca.

## Capa
`Pista`: "Empresa em mais / de 100 países". Arte: o mundo congelado pouco antes da cena 13 (fim do rótulo "essa é a cura que já estava na oficina"), com a oficina, a casa e o parente com dor, sem a banheira e sem nome. Faixa: "Fica até o final pra ver qual empresa".

## Legenda
Pergunta com o número, uma linha de curiosidade (bomba de irrigação + banheira de garagem) sem nomear a empresa nem a categoria do produto final, CTA de comentário, hashtags fixas + 6 do tema (evitei "spa"/"hidromassagem"/"banheira" nas hashtags, que poderiam entregar a categoria de forma óbvia) + `#AI` por último.

## Crédito de voz que sobrou
Antes desta história (depois da Magazine Luiza): 111.459 caracteres restantes. Depois desta produção: 110.916 caracteres restantes (de 155.671/mês, renova 07/01/2027; 1 geração só, sem ajuste de velocidade, voz reaproveitada para as pausas).

## Duração final
74,5 s (narração com pausas 70,58 s + 0,5 s + 0,3 s + 3 s de card), dentro do alvo de 70 a 90 s (e do máximo de 98 s) pedido pelo manual.

## Pontos para o Arthur avaliar
1. **Número do gancho não é dinheiro**: diferente da maioria das Escadas anteriores (que usam "quase N bilhões de reais"), esta usa "mais de 100 países", porque a Jacuzzi Group é privada e as estimativas de faturamento de terceiros divergem muito (16 milhões a mais de 900 milhões de dólares) — nenhuma é confiável o bastante pela regra DADOS ATUAIS. Segui o mesmo caminho que a Vespa (unidades produzidas em vez de dinheiro). Vale conferir se "100+ países" soa forte o bastante como gancho, ou se prefere outra história numa próxima sessão.
2. **Fonte do dado não verificada diretamente**: o WebFetch desta sessão não conseguiu abrir jacuzzi.com (fora da rede liberada), então o número vem do resumo agregado do WebSearch, que leu as páginas oficiais da marca — mas vale conferir diretamente em jacuzzi.com antes de postar.
3. Áudio ainda não ouvido (sessão automatizada, sem reprodução de som); o texto e os tempos de palavra foram conferidos pelo JSON gerado e pelas pausas, mas o Arthur deve ouvir a faixa final antes de postar.
4. Esta é a Escada com menos etapas até agora (3, contra 4 a 5 das anteriores), porque o material da história 115 é mais curto (uma invenção pontual, não uma trajetória longa de expansão) — mas ainda cumpre o mínimo de 3 etapas com pontos de virada nomeáveis pedido pelo manual.
