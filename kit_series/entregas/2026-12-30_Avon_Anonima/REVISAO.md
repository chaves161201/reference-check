# Revisão — Avon / David McConnell (Anônima + TikTok)

Produção noturna 2026-12-30 (sessão 00:23/03:23). História escolhida pelo seletor: id 09, "David McConnell / Avon" (`oportunidades-disfarçadas/historias/09-avon-mcconnell.md`).

## Descartadas antes desta (registradas em `producao.json`)
- **01 — Xerox / Anne Mulcahy**: sem informação nova suficiente para a Parte 2 (os fatos do `.md` — dívida de 17 bilhões de dólares, queda de 90% nas ações, Anne Mulcahy, "maior reviravolta corporativa do século XXI" — cabem quase todos na Parte 1; sem citação, sem número ou nome extra para a Parte 2).
- **07 — Cadillac**: mesmo problema (Grande Depressão, aumento de exclusividade, abertura às consumidoras negras antes ignoradas pela segregação, +70% em 2 anos — tudo cabe na Parte 1, nada sobra).

## Por que a Avon serviu
O `.md` tem fato humano concreto (McConnell, 16 anos, enciclopédias, o insight do brinde) para a Parte 1, e a pesquisa DADOS ATUAIS (ver abaixo) deu um giro real e verificável para a Parte 2, sem precisar inventar nada.

## Roteiros e checagem de fatos
Detalhes frase a frase em `roteiros/anonima_avon.md` e `roteiros/parte2_avon.md`. `checar_fatos.mjs` rodado nos dois roteiros e nos 4 textos finais; avisos e por quê:
- "Estados"/"Unidos": paráfrase de "EUA", que está no `.md` (Pistas Progressivas).
- "Natura"/"Mary Kay": as 2 opções erradas da Parte 1 do TikTok (não vêm do `.md`, são só distratores conhecidos do setor).
- "Parte": aviso esperado na legenda da Parte 1 (menciona "Parte 2").
- Na Parte 2: "David", "McConnell", "Avon" (revelação, não usados na Parte 1), "2025", "Europa", "África", "Ásia", "América", "Latina" (dado pesquisado, ver DADOS ATUAIS).

## DADOS ATUAIS (pesquisa, 30/12/2026)
Dado de posição sem ano no `.md` ("a empresa está em dezenas de países"). Pesquisei hoje: a controladora da Avon concluiu, em 31/12/2025 (fato relevante enviado à CVM, anunciado 02/01/2026), a venda integral da Avon International — operações na Europa, África e Ásia — ficando só com a América Latina (a Rússia foi vendida à parte, em fevereiro de 2026). Fontes (todas de 2026, convergentes em data/comprador/escopo): Seu Dinheiro (02/01/2026), GP1 (02/01/2026), ADVFN (01/2026), hpcmagmea.com (08/01/2026), Money Report. NÃO usei: (1) o valor exato da venda — uma fonte cita 1 libra esterlina (~R$ 7), outra descreve US$ 1 mais US$ 22 milhões, fontes divergentes; (2) o número atual de representantes — fontes citam 1,6 milhão para o grupo todo (sem isolar Brasil) e uma queda de 4,9% na base de consultoras no 4º trimestre, nada específico e confiável o bastante para substituir o dado do livro (350 mil no Brasil, que ficou só no passado, "chegou a ter"); (3) os nomes da controladora atual (Natura) e do comprador (fundo Regent LP) — são dados de propriedade societária, fora das categorias de DADOS ATUAIS do manual (faturamento, lucro, valor de mercado, ranking, lojas, países, clientes, frota, unidades) e fora do `.md`, mesmo critério já usado na Parte 2 do Monopoly (que não nomeou a Hasbro).

## As 3 opções (etapa 4A, só na Parte 1 do TikTok)
A) Avon (certa) B) Natura C) Mary Kay. Correta: **A** (alternando da letra B usada na entrada mais recente, Monopoly).

## Capas
- Instagram/Parte 1 TikTok: cena real do vídeo (fecha a maleta de enciclopédias para sempre, abre só a de frascos), pista "Vendia errado. / Criou um império.".
- Parte 2 TikTok: cena real do vídeo (mapa encolhendo para a América Latina), pista "Vendia errado. / Hoje, só 1 região.", sem nomear a empresa.

## Qualidade visual
Personagens de `src/pessoasV2.tsx` (McConnell e as clientes), cenário de rua do fim do século 19 (calçamento, poste a gás, casas geminadas), maleta com livros/frascos, frasco genérico (vidro com rolha, nunca com bico de perfumaria) na Parte 1; categoria revelada só na Parte 2 (frasco com borrifador, batom, mapa-múndi com continentes). Still de cada cena conferido (contact sheet), 1 ajuste de sobreposição feito na Parte 1 (etiqueta "o frasco" colidindo com a legenda) e 1 na Parte 2 (etiqueta "Europa, África, Ásia" vazando a borda direita) — ambos corrigidos antes do render final.

## Durações
- Instagram: 57,5 s (narração 53,507 s, fator de ajuste 0,92).
- Parte 1 TikTok: 62,0 s (narração 54,74 s).
- Parte 2 TikTok: 62,0 s (narração 53,204 s, fator de ajuste 0,92).

## Crédito ElevenLabs
55.816 → 56.552 caracteres usados (736 gastos nesta história: a Parte 1 e a Parte 2 reaproveitaram os clipes de CTA prontos, `cta_opcoes_ig`/`cta_opcoes_tt`, sem gasto extra). Restam 99.119 de 155.671, renova em 2027-01-07.

## Dúvidas para o usuário
Nenhuma pendência bloqueante. Vale conferir se a pronúncia de "McConnell" na voz soou natural (nome estrangeiro).
