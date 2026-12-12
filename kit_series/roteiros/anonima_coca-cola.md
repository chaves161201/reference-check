# Roteiro Parte 1 — Anônima — Coca-Cola (a garrafa)

História: `oportunidades-disfarçadas/historias/65-garrafa-coca-cola.md`

## Estrutura (regra de 11/12/2026)
1. Gancho fixo
2. Isca de curiosidade
3. Quem/onde/o que queria
4. Obstáculo
5. Virada
6. O que fez de diferente
7. Resultado + CTA

## Tabela

| # | Frase (cena) | Palavras | Origem no .md |
|---|---|---|---|
| 1 | Duvido você adivinhar o nome dessa empresa. | 7 | Gancho fixo (regra do formato) |
| 2 | A garrafa mais famosa do mundo nasceu de um erro de biblioteca. | 12 | Fato Surpresa |
| 3 | Em 1917, nos Estados Unidos, uma fabricante de bebidas enfrentava 153 concorrentes vendendo garrafas parecidas. | 15 | O Problema ("1917... havia 153 marcas concorrentes... nos EUA") |
| 4 | O presidente da empresa queria algo impossível de confundir: | 9 | O Problema / Citação Marcante |
| 5 | uma garrafa reconhecível até no escuro. | 6 | Citação Marcante ("reconhecê-la mesmo no escuro") |
| 6 | Encomendou o design a uma fábrica de vidro, em Indiana. | 10 | A Virada ("Root Glass Company, de Indiana" — nome omitido na Parte 1) |
| 7 | A fábrica decidiu basear o formato nas plantas que davam nome à bebida. | 13 | A Virada ("basear o design nas plantas que davam nome ao produto") |
| 8 | Só que ninguém sabia como essas plantas eram. | 8 | A Virada ("ninguém na empresa fazia a menor ideia da aparência") |
| 9 | Mandaram um assistente pesquisar na biblioteca da cidade. | 7 | A Virada ("enviaram um assistente à biblioteca da cidade") |
| 10 | Ele não entendia nada de botânica e voltou com o desenho errado: | 12 | A Virada / Fato Surpresa |
| 11 | um cacau, no lugar da planta certa. | 7 | A Virada ("pegou a ilustração de um cacau em vez da noz de cola") |
| 12 | O designer usou aquele desenho mesmo assim, bojudo e cheio de gomos. | 12 | A Virada ("a forma do cacau, bojuda e recortada em gomos") |
| 13 | O cliente e os donos aprovaram. | 6 | A Virada ("passou pelo designer, pelos donos... e também pelo cliente, que aprovou") |
| 14 | Ninguém notou o engano. | 4 | A Virada |
| 15 | Hoje a garrafa é um dos ícones mais famosos do design. | 11 | Resultado ("um dos maiores ícones do design de todos os tempos") |
| 16 | Virou obra de arte pop, exposta num museu de Nova York. | 11 | Resultado ("ilustra um quadro de Andy Warhol... MoMA de Nova York"); nome do artista omitido na Parte 1 (dica forte demais — ver nota abaixo) |
| 17 | Comenta que eu te conto a resposta no direct. | 9 | CTA provisório (trocado pelo cta_tiktok.mjs / clipe cta_opcoes_ig) |

Total: 159 palavras.

## Checagem de fatos
`node scripts/checar_fatos.mjs 65 roteiros/anonima_coca-cola-falas.txt` apontou 3 itens, todos conferidos à mão e OK:
- "nome Estados", "nome Unidos": o .md diz "nos EUA" (seção O Problema); "Estados Unidos" é a mesma informação, por extenso.
- "DADO DATADO" em "Hoje a garrafa é um dos ícones mais famosos do design.": não é dado financeiro/de posição (regra de dados datados), é fato de design/museu que o próprio .md já trata como permanente ("exposição permanente" no MoMA). Não há dado de ranking, faturamento ou "maior" nesta história.

## Dados atuais pesquisados na web
Não aplicável: a história não traz dado financeiro (faturamento, lucro, valor de mercado) nem de posição (ranking, nº de lojas, países) que precise de atualização. É uma história de origem de design, não de métrica de negócio.

## Nunca revelado na Parte 1
Nome da empresa (Coca-Cola), do produto, da Root Glass Company e de Asa Candler não aparecem. Andy Warhol foi deliberadamente OMITIDO do roteiro falado (decisão desta sessão, 12/12/2026): mencionar o pintor junto da garrafa seria uma dica forte demais, já que a série de quadros de garrafas de Coca-Cola de Warhol é conhecimento popular — quebraria a graça do "chute". Ficou "obra de arte pop" e "museu em Nova York" (sem nome do museu também, para não apontar ao MoMA + Warhol + garrafa). Nome da empresa só aparece na cena/legenda das 3 opções.
