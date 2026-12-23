# Roteiro Anônima — Sadia / Transbrasil (história 142)

Fonte: `../oportunidades-disfarçadas/historias/142-sadia-transbrasil.md`

Modelo novo do Instagram (12/12/2026): sem gancho falado, abertura direta na aposta mais forte, categoria escondida (nunca "carne", "frios", "linguiça", "toucinho"), nada identificável em tela, SEM 3 opções no Instagram (CTA único "Comenta que eu te conto a resposta no direct."). Mesmo roteiro serve à Parte 1 do TikTok (etapa 5), que adiciona as 3 opções só no áudio/cena final via `cta_tiktok.mjs`.

| # | Frase | Palavras | Origem no `.md` |
|---|---|---|---|
| 1 | Uma fábrica criou a própria companhia aérea. | 7 | Fato Surpresa / Resultado (virou 3ª maior cia aérea) |
| 2 | Quase ninguém sabia o motivo: um problema de entrega. | 9 | Fato Surpresa (nasceu de um problema logístico) |
| 3 | Anos 1950, no Sul do Brasil. A fábrica precisava abastecer São Paulo com seus produtos. | 15 | O Problema (Anos 1950, abastecer SP com produção do Sul) |
| 4 | As estradas eram péssimas, sem caminhões frigoríficos, e tudo chegava estragado. | 11 | O Problema (estradas péssimas, sem caminhões frigoríficos, carne estragava) |
| 5 | Os clientes do Sudeste reclamavam, e a fábrica perdia dinheiro a cada entrega. | 13 | Inferência direta do Problema (produto estragado = reclamação/prejuízo); momento humano de conflito |
| 6 | O dono olhou para o mapa e teve uma ideia ousada: ir pelo ar. | 14 | O Problema / Citação Marcante ("Se pelo chão não dá, por que não ir pelo ar?") sem nome do presidente |
| 7 | Em 1952, alugou um DC-3 e passou a entregar tudo fresco, 3 vezes por dia. | 15 | A Virada (1952, DC-3 alugado da Panair, 2 a 3 viagens/dia) |
| 8 | 2 anos depois, já eram 3 aviões fazendo esse trajeto todos os dias. | 13 | A Virada (Em 1954, duas novas aeronaves arrendadas = 3 no total) |
| 9 | Deu tão certo que viraram uma companhia aérea de verdade. | 10 | A Virada (criaram a Sadia Transportes Aéreos) |
| 10 | Quando as estradas melhoraram, a empresa virou negócio de passageiros, voando até Nova York e Londres. | 16 | Resultado (estradas melhoraram, redirecionou para passageiros, voou a Miami/NY/Londres etc.) |
| 11 | Chegou a ser a terceira maior companhia aérea do Brasil. | 10 | Resultado (chegou a ser a 3ª maior companhia aérea do país) |
| 12 (CTA provisório) | Comenta que eu te conto a resposta no direct. | 9 | CTA fixo do modelo novo (Instagram final; base da voz para a Parte 1 do TikTok) |

Total: 142 palavras. `node scripts/checar_fatos.mjs 142 roteiros/anonima_sadia_transbrasil-falas.txt` → **ok**.

## Fatos usados na Parte 1 (não repetir na Parte 2)
Fábrica do Sul, anos 1950, abastecer São Paulo; estradas péssimas/sem caminhão frigorífico; produto estragava; reclamação de clientes; decisão de alugar avião; 1952, DC-3, 3 viagens/dia; 1954, 3 aviões; virou companhia aérea própria; estradas melhoraram; virou passageiros; voou a Nova York e Londres; chegou a ser a 3ª maior do Brasil.

## Fatos reservados para a Parte 2 (informação nova)
Nome da empresa (Sadia) e da companhia aérea (Transbrasil); nome do presidente Omar Fontana; nome da empresa da qual alugou o avião (Panair); citação completa com atribuição; o ano de fundação formal da Transbrasil (1972); o slogan "Pelo ar, para o seu lar"; a causa específica da melhora das estradas (investimentos de Juscelino Kubitschek nos anos 1960); os demais destinos internacionais ainda não citados (Miami, Washington, Viena, Buenos Aires, Amsterdã).

## Dados datados / dados atuais
Não há dado financeiro ou de posição "de hoje" nesta história: a Transbrasil encerrou operações (não existe mais), então todo número (3ª maior, destinos, datas) é tratado como fato histórico, sempre no passado e com o ano, sem pesquisa de dado atual (regra DADOS ATUAIS não se aplica: não há posição/valor atual da empresa extinta a atualizar).

## Observação de pronúncia
"DC-3" (modelo do avião): ouvir a leitura da voz gerada; se soar estranho, registrar no `REVISAO.md`.
