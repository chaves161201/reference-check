# Revisão - Boticário (modelo ESCADA, V2) - 15/12/2026

## Ajuste de ritmo (pedido do usuário)
Pausa de 0,5 s na voz depois dos pontos de virada, pra não ficar encavalado: "que eu te conto qual é", "Esse é o ponto que ninguém quer", "Essa é a sala de espera que vende", "Esse é o ponto impossível", "sem gastar com propaganda?", "Essa é a propaganda que voa" e "Essa é a franquia". Uma versão com pausas de 0,8 a 1 s ficou longa demais e foi descartada. Voz `escada_boticario_v2c` (mesma fala com silêncio inserido, tempos das palavras deslocados), vídeo de 82 s. Os rótulos ficam na tela durante a pausa. Áudio não ouvido.

## V2 (pedido do usuário: roteiro de passo a passo, 1 troca a cada ~2 s, história contínua)
- Roteiro novo em `roteiros/escada_boticario_v2.md` (aprovado pelo usuário): 41 frases curtas, 235 palavras, 1.319 caracteres de voz (Lucas 0,9, sem ajuste), narração até 74,8 s, vídeo de 78,5 s (composição `EscadaBoticarioV2`, ver `src/EscadaMundo.tsx` e `src/VideoEscadaBoticarioV2.tsx`).
- Design novo: UM mundo só (centro de Curitiba, morro, loja, aeroporto, mapa do Brasil) e uma câmera que anda. Cada frase é um movimento de câmera ou um objeto novo no mesmo cenário (a ladeira do começo é a mesma do fim; a loja do morro vira "casa de boneca" por dentro; o aeroporto fica ao lado do morro; o avião voa até o mapa). Rótulos "Esse é o..." em cada etapa.
- Capa: mundo congelado no fim da cena 12 (loja no morro com o pino), pista "Empresa de quase / 40 bilhões".
- Mudanças em relação ao roteiro do usuário: Curitiba e bioquímica (o `.md` diz isso, não Minas), "quase 40 bilhões" (o dado real é 38,1 bi), sem as "2.400 lojas em 24 países" (dado antigo e as fontes de hoje divergem).
- Áudio ainda não ouvido. Os quadros foram conferidos em stills (41 cenas) e no vídeo final.
- Dados e fontes: os da seção abaixo (vendas ao consumidor do Grupo Boticário em 2025, R$ 38,1 bi, pesquisado em 15/12/2026).

---
## V1 (substituída, só histórico)

## O que é
Teste do formato "escada" pedido pelo usuário (prompt do vídeo de etapas). Empresa secreta até a última frase, gancho com o maior número ("Como criar uma empresa que vende quase 40 bilhões de reais por ano?") e a linha "Fica até o final pra ver qual empresa a gente criou", narração em 2ª pessoa, 7 etapas com "Esse é o/a ...", falsa conclusão no meio ("Agora você finalmente tem tudo. Até que..."), revelação: "Pronto. Você acabou de criar O Boticário." Regras do modelo e adaptações: `MODELO_ESCADA.md`. Roteiro e tabela de cenas: `roteiros/escada_boticario.md`.

## ATENÇÃO: já existe outra versão do Boticário
A produção noturna de 15/12 entregou `entregas/2026-12-15_OBoticario_Anonima/` (Anônima Instagram) e `_OBoticario_TikTok/`, mesma história (id 47). Não postar as duas no Instagram em sequência: revelam a mesma empresa.

## Números
239 palavras, voz Lucas 0,9 sem ajuste, 1.351 caracteres, narração até 77,3 s, vídeo de 81,5 s (composição `EscadaBoticario`, cenas `src/cenasEscadaBoticario.tsx`, capa `CapaEscadaBoticario`). Sem CTA falado e sem resposta_direct (o nome da empresa sai no próprio vídeo). Por isso NÃO foi criada pasta em `posts/` (a rotina da Gaio precisa dos dois textos). Áudio ainda não ouvido.

## Dados e fontes
- Fonte principal `.md`: `47-o-boticario.md` (ponto na ladeira de Curitiba, manipulação, aeroporto, franquia, "2.400 lojas em 24 países" na época).
- Dado atual, pesquisado em 15/12/2026: Grupo Boticário com R$ 38,1 bi em vendas ao consumidor em 2025 (35,7 bi em 2024). Fontes: Seu Dinheiro (https://www.seudinheiro.com/2026/empresas/r-38-bilhoes-em-vendas-e-4-mil-lojas-a-estrategia-do-grupo-boticario-para-se-manter-relevante-aos-49-anos-e-ultrapassar-a-natura-kaes/), Forbes Brasil (https://forbes.com.br/forbes-money/2026/03/grupo-boticario-se-torna-maior-varejista-de-beleza-do-mundo-aponta-estudo/), Times Brasil. É venda ao consumidor (GMV) do GRUPO; a receita líquida foi de 9,9 bi. Por isso a narração diz "vendas ao consumidor" e o gancho "vende quase 40 bilhões". Fonte primária a confirmar: Relato Integrado 2025 do Grupo Boticário (não consegui abrir).
- Número de lojas e países de hoje variam entre as fontes, então NÃO foram usados. Só o dado datado do livro ("na época").
- `checar_fatos.mjs`: avisos apenas para 2025 e 38 (esperados, dado pesquisado).

## Escondido até o final
Nome da empresa, "Boticário", "O Boticário" (só na última cena, texto), logo real (não usado), marcas de produto. Aparece "farmácia de manipulação", "aeroporto" e "franquia" porque são o enredo.

## Capa
"Empresa de / quase 40 bilhões" (máx. 5 palavras com o número, sem o nome) sobre a cena "Esse é o ponto que ninguém quer" (ladeira, loja, duas pessoas) e faixa "Fica até o final pra ver qual empresa".

## Pontos para o usuário avaliar
- 81,5 s passa do limite de 60 s da regra do Instagram; o prompt do modelo permite até 90 s (decisão de 15/12). Duas pessoas e vários cartões na tela, ritmo de uma cena a cada 4 s.
- A cena final mostra só o texto "Você criou O BOTICÁRIO" (sem logo oficial).
