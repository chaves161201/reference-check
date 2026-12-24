# Revisão — Honda (Escada), produção noturna 24/12/2026, sessão 02:11

## História e por quê
Seletor (`node scripts/proxima_historia.mjs escada`) sugeriu de primeira a história 35, Honda / cinquentinhas (`35-honda-cinquentinhas.md`), faixa A, reconhecimento alto, 165 de material, pistas prontas no livro. Serve ao formato Escada: jornada em 4 etapas com pontos de virada nomeáveis (o produto que ninguém queria → a moto que não podia vender → a aposta que ninguém esperava → a moto mais vendida do mundo), marca muito conhecida no Brasil (motos e carros), cada etapa desenhável num lugar (loja de motos grandes, garagem com as motos pequenas, painel de campanha, painel de resultado com a bandeira americana, globo). Não envolve política, saúde nem promessa financeira. Não tinha saído em nenhum outro formato ainda (conferido no `producao.json`). Nenhuma história foi descartada antes desta.

## Roteiro frase a frase
Ver `kit_series/roteiros/escada_honda.md` para a tabela completa frase a frase com a seção do `.md` de origem de cada uma, e `-falas.txt` para o texto corrido. Resumo: 36 cenas, 224 palavras, 1.282 caracteres, narração de 74,4 s sem pausas (medida pela voz). Pausas de 0,5 s nos pontos de virada: depois das frases 4 (gancho), 11 ("esse é o produto que ninguém queria"), 18 ("essa é a moto que não podia vender"), 23 ("essa é a aposta que ninguém esperava"), 27 (pergunta da falsa conclusão) e 32 ("essa é a moto mais vendida do mundo"). `escada_honda_p`: narração com pausas até 77,40 s.

## Dados pesquisados hoje (DADOS ATUAIS)
- **Frase do gancho/revelação**: "mais de 500 milhões de motos" / "Hoje, a marca já fabricou mais de 500 milhões de motos."
- **Por que não é dinheiro**: a linha de produto (a "cinquentinha"/Super Cub) não tem faturamento próprio divulgado, e o faturamento da Honda como um todo (carros, motos, produtos de força) é um número misto que não corresponde à história contada (só motocicletas). Em vez de converter ienes para reais com câmbio de hoje (o que não seria uma fonte confiável em reais), segui o mesmo caminho que Vespa e Jacuzzi usaram: um número de alcance/posição, mais forte e mais verificável.
- **Valor usado**: "mais de 500 milhões de motos" — marco oficial anunciado pela própria Honda em comunicado de imprensa: "Honda Reaches 500 Million-Unit Milestone in Cumulative Global Motorcycle Production", 22 de maio de 2025 (global.honda/en/newsroom/news/2025/c250522aeng.html), reproduzido também por veículos do setor (cyclenews.com, automotiveworld.com, barchart.com, motorcycles.honda.com.au/500million). Fonte oficial, de 2025 (dentro dos últimos 2 anos).
- **Dado que NÃO usei**: faturamento da Honda em dólares/ienes (fonte: Yahoo Finance, Nasdaq, relatório integrado 2025/2026 da Honda) — é da empresa inteira (carros, motos, geradores etc.), não apenas da linha de motos da história, e exigiria conversão cambial sem fonte direta em reais. Descartado pela regra DADOS ATUAIS (preferir o dado mais específico e verificável, sem estimar conversões).
- Todo o resto (1959, Estados Unidos, as motos de 250cc/350cc com defeito de embreagem e vazamento de óleo, a má fama dos produtos japoneses no pós-guerra, os vendedores usando as cinquentinhas Super Cub de uso interno para se locomover, o cliente interessado, a ligação do representante para a sede com "consegui pedidos, mas vendi as cinquentinhas", a campanha de diversão barata, os 50% do mercado americano em 4 anos) vem do `.md` 35.

## Mudanças em relação ao `.md`
- "Troca o catálogo pela moto pequena" (frase 20) e "A campanha promete diversão, não velocidade" (frase 21) são dramatização direta de "a Honda resolveu apostar no produto não planejado, associando a campanha à diversão barata" — sem fato novo.
- "O mesmo modelo continua sendo fabricado" / "Vira a motocicleta mais vendida da história" (frases 30-31) resumem a informação das "Pistas Progressivas" do próprio `.md` ("até hoje é a motocicleta mais produzida da história, com mais de 100 milhões de unidades" — atualizado para 500+ milhões pela pesquisa de hoje, ver acima).
- A pergunta da falsa conclusão ("os americanos vão aceitar algo tão pequeno de vez?", frases 26-27) é formulação própria a partir de "ninguém poderia imaginar que americanos — amantes de veículos grandes — se apaixonariam por motos tão pequenas" (seção "Versão Original" do `.md`).
- 4 etapas (dentro do intervalo de 3 a 6 pedido pelo manual): o material do `.md` sustenta uma trajetória com 4 pontos de virada distintos (produto errado, descoberta interna, aposta de marketing, resultado), mais do que a Jacuzzi (3) e perto do Boticário (5).

## Pausas usadas
0,5 s depois das frases 4, 11, 18, 23, 27 e 32 (listadas acima). Sem pausa extra na revelação final (36). Duração da narração com pausas: 77,40 s.

## Checagem de fatos
`node scripts/checar_fatos.mjs 35 roteiros/escada_honda-falas.txt` → acusou "número 500", "nome Estados", "nome Unidos" e "DADO DATADO" na frase "Hoje, a marca já fabricou mais de 500 milhões de motos." Todos esperados: "500" é o dado pesquisado hoje (documentado acima); "Estados"/"Unidos" é apenas o script não reconhecendo o nome do país no `.md` (que usa "mercado americano"/"EUA"), mesmo fato, não é dado inventado; a frase do dado atual é a esperada pela regra DADOS ATUAIS. `checar_fatos.mjs` na legenda → só acusou "número 500" (mesmo motivo).

## Escondido até a última frase
"Honda" não aparece em nenhuma frase, cena, capa nem legenda antes da frase 36. Em tela e na voz usam-se só "motos", "cinquentinhas" e termos genéricos do enredo (loja, garagem, campanha). Nenhum logotipo real, nenhuma cor ou forma de moto que identifique a marca.

## Design (mundo contínuo)
`src/EscadaMundoHonda.tsx`: da esquerda para a direita, a loja de motos grandes (vitrine com duas motos caras, uma delas com etiqueta "CARO" e vazamento de óleo), a garagem ao lado (duas motos pequenas de uso interno, etiqueta "USO INTERNO", um cliente curioso, você ao telefone com a sede e as tags "25 PEDIDOS"/"CINQUENTINHAS"), o painel da campanha (um X no catálogo antigo e uma pintura de alguém se divertindo na moto pequena), o painel do resultado (bandeira americana estilizada com medidor enchendo até 50%, troféu) e um globo estilizado (meridianos + pinos acendendo) representando a fabricação mundial. No fechamento a câmera volta pra loja/garagem (eco do início, agora com as motos pequenas em destaque e você feliz). "Você" e o "cliente" são sempre os mesmos dois personagens, com roupa e cor próprias, do início ao fim.
- Depois de ver as folhas de contato (`scripts/stills_multi.mjs`, 1 still por frase, em 2 rodadas): na 1ª rodada as duas motos grandes da loja ficavam coladas uma na outra (quase sobrepostas) e a etiqueta "CARO" ficava escondida atrás do personagem "você" — afastei as duas motos (de ±90 para ±170 em relação ao centro da loja), subi e desloquei a etiqueta "CARO" pra cima da moto da direita, e levei o destino da caminhada triste de "você" mais pra longe (de −230 para −380), pra não esbarrar na moto da esquerda. Na 2ª rodada conferi que as duas motos, a etiqueta e as tags "25 PEDIDOS"/"CINQUENTINHAS" ficaram todas visíveis e sem sobreposição.
- Conferi os quadros-chave do vídeo final (gancho, fim de cada pausa, falsa conclusão, revelação do número e revelação do nome) direto no `.mp4` renderizado, com `ffmpeg` tirando frames nesses instantes — todos bateram com a frase, sem sobreposição no personagem, na legenda ou na Marca.

## Capa
`Pista`: "Mais de 500 milhões / de motos fabricadas". Arte: o mundo congelado em 23 s (dentro da cena "esse é o produto que ninguém queria"), com a loja, as duas motos grandes e você triste, sem as cinquentinhas e sem nome. Faixa: "Fica até o final pra ver qual empresa".

## Legenda
Pergunta com o número, uma linha de curiosidade (o produto que a própria empresa não queria vender) sem nomear a empresa nem dizer "moto" nas hashtags de tema, CTA de comentário, hashtags fixas + 6 do tema (evitei "moto"/"motocicleta"/"honda" nas hashtags, que poderiam facilitar demais a resposta) + `#AI` por último.

## Crédito de voz que sobrou
Antes desta história (depois da Apple/Dell da sessão 00:23): 108.638 caracteres restantes. Depois desta produção: 108.074 caracteres restantes (de 155.671/mês, renova 07/01/2027; 1 geração só, sem ajuste de velocidade, voz reaproveitada para as pausas).

## Duração final
81,5 s (narração com pausas 77,40 s + 0,5 s + 0,3 s + 3 s de card), dentro do alvo de 70 a 90 s (e do máximo de 98 s) pedido pelo manual.

## Pontos para o Arthur avaliar
1. **Número do gancho não é dinheiro**: igual Vespa e Jacuzzi, usei "mais de 500 milhões de motos fabricadas" (marco mundial de produção, oficial da Honda, maio/2025) em vez de faturamento, porque o faturamento disponível é da empresa inteira (carros, motos, geradores), não da linha de produto da história, e eu não quis estimar conversão de câmbio sem fonte direta em reais. Vale conferir se o gancho soa forte o bastante, ou se prefere ajustar.
2. **"Estados Unidos" acusado pelo checar_fatos**: é só o `.md` falar em "mercado americano"/"EUA" em vez do nome por extenso — mesmo fato (o ano 1959 e o país batem com a "Versão Original" e o "O Problema" do `.md`), não é dado inventado, mas vale essa checagem rápida.
3. Áudio ainda não ouvido (sessão automatizada, sem reprodução de som); o texto e os tempos de palavra foram conferidos pelo JSON gerado e pelas pausas, mas o Arthur deve ouvir a faixa final antes de postar.
4. Esta é a Escada com mais objetos pequenos em cena (motos grandes, motos pequenas, telefone, cartaz pintado, bandeira/medidor, globo) — vale conferir no celular se tudo ainda lê bem em tela pequena, em especial as etiquetas "CARO" e "25 PEDIDOS"/"CINQUENTINHAS".
