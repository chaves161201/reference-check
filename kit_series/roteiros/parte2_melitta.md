# Roteiro Parte 2 (TikTok): Melitta (história 76)

## Tabela frase -> origem

| # | Frase | Palavras | Origem |
|---|---|---|---|
| 1 | Parte 2. Lembra da dona de casa que furou uma panela de tanto ouvir reclamação sobre o mesmo preparo de sempre? | 20 | Recap da Parte 1 |
| 2 | Era a Melitta. | 3 | Revelação |
| 3 | Ela se chamava Melitta Bentz e morava em Dresden, na Alemanha. | 11 | NOVO: nome completo e cidade (.md: "Na cidade de Dresden, Alemanha, vivia um casal", "a senhora Melitta") |
| 4 | O marido reclamava assim: hoje ficou forte, agora está fraco, põe menos água na próxima vez. | 15 | NOVO: citação exata e completa (.md: "'Hoje ficou forte', 'Agora está fraco', 'Põe menos água na próxima vez'"), que a Parte 1 só parafraseou resumidamente |
| 5 | Cansada, ela forrou o fundo da panela com papel mata-borrão, o mesmo tipo usado para secar tinta na época. | 19 | NOVO: o material exato (.md: "forrou com papel mata-borrão") e o uso comum do papel na época |
| 6 | Em 1908, registrou a invenção com o próprio nome, e a empresa nasceu dentro de casa. | 15 | .md ("em 1908") + NOVO: registrou com o próprio nome / nasceu dentro de casa |
| 7 | Em 2023, segundo a própria Melitta, o grupo faturou 2 bilhões e 149 milhões de euros. | 15 | DADOS ATUAIS (ver REVISAO.md) |
| 8 | Em 2025, esse número subiu para 2 bilhões e 530 milhões, um crescimento de 18%. | 14 | DADOS ATUAIS (ver REVISAO.md) |
| 9 | Hoje, são cerca de 5 mil e 500 funcionários, em quase 75 países. | 12 | DADOS ATUAIS (ver REVISAO.md) |
| 10 | A implicância de um marido virou uma das maiores empresas de alimentos e bebidas da Alemanha. | 15 | Lição/desfecho, ecoando o .md ("uma das 40 maiores empresas de alimentos e bebidas da Alemanha") |
| 11 (CTA) | Salva e comenta: qual empresa você quer ver aqui? | 9 | CTA fixo do Original/Parte 2 |

**Total: 148 palavras.**

## Checagem de fatos
`node scripts/checar_fatos.mjs 76 roteiros/parte2_melitta-falas.txt` apontou 9 itens, todos esperados:
- números 2023, 149, 2025, 530, 18, 500, 75: dados pesquisados hoje (DADOS ATUAIS), fontes no REVISAO.md.
- "hoje ficou forte, agora está fraco...": falso positivo, é a citação do marido (dado do `.md`), não uma afirmação de posição atual.
- "Hoje, são cerca de 5 mil e 500 funcionários, em quase 75 países.": uso legítimo de "hoje" pela regra DADOS ATUAIS (dado pesquisado, com fonte).

## O que a Parte 2 traz de novo (não repetido da Parte 1)
Nome completo (Melitta Bentz), cidade (Dresden), as três citações exatas do marido, o material exato do filtro (papel mata-borrão, usado para secar tinta), o registro da invenção com o próprio nome, e a trajetória financeira pesquisada (2023 -> 2025, crescimento de 18%, nº de funcionários).
