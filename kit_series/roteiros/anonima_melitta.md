# Roteiro Anônima: Melitta (história 76)

Fonte: `oportunidades-disfarçadas/historias/76-melitta.md`. Modelo novo do Instagram (12/12/2026): hook direto na aposta, categoria escondida, sem as 3 opções no Instagram.

## Tabela frase -> origem

| # | Frase | Palavras | Origem no .md |
|---|---|---|---|
| 1 | Um marido chato mudou o mundo. | 6 | Isca (resumo da virada: "ao chato do marido") |
| 2 | Ele não sabia, mas aquela implicância ia virar um produto usado em quase toda cozinha do planeta. | 17 | Isca (resultado: "uma das 40 maiores empresas de alimentos... em 17 países") |
| 3 | No início do século 20, numa cidade alemã, uma mulher repetia a mesma receita todos os dias. | 17 | Problema ("Na cidade de Dresden, Alemanha, vivia um casal...", "Usavam o mesmo grão, a mesma quantidade de água e açúcar") — categoria (café) escondida |
| 4 | Mesmos ingredientes, mesma quantidade, mas o resultado nunca saía igual. | 10 | Problema ("Usavam o mesmo grão, a mesma quantidade... mas o resultado era sempre diferente") |
| 5 | Ainda assim, o marido reclamava todo santo dia. | 8 | Problema ("o marido reclamava — especialmente do café") |
| 6 | Hoje ficou forte. | 3 | Fato Surpresa / Problema (citação literal: "Hoje ficou forte") |
| 7 | Amanhã, fraco. | 2 | Problema (citação literal: "Agora está fraco", parafraseada) |
| 8 | Cansada, ela foi atrás do motivo. | 6 | Problema ("A mulher perdeu a paciência e resolveu estudar as causas") |
| 9 | O problema era o pano reaproveitado para coar. | 8 | Problema ("o culpado era o coador de pano") — "café" trocado por termo genérico |
| 10 | Ele guardava resíduos do preparo anterior e mudava o sabor toda vez. | 12 | Problema ("por ser usado várias vezes, o tecido guardava resíduos do pó de café e alterava o sabor") |
| 11 | Pegou uma panela velha, fez furos no fundo e forrou com papel. | 12 | Virada ("pegou uma panela, fez furos embaixo, forrou com papel mata-borrão") |
| 12 | Deixou a água passar uma vez só, sem reaproveitar. | 9 | Virada ("colocou café moído e despejou água quente"; "descartável") |
| 13 | Funcionou. | 1 | Virada ("O resultado agradou") |
| 14 | O marido aprovou, e o mundo inteiro aprovou depois dele. | 10 | Virada ("ao chato do marido e, posteriormente, ao mundo inteiro") |
| 15 | Era 1908. | 2 | Resultado ("em 1908") |
| 16 | Na época, a empresa já estava entre as 40 maiores da Alemanha, presente em 17 países. | 15 | Resultado ("uma das 40 maiores empresas de alimentos e bebidas da Alemanha, presente em 17 países") — sem ano no .md, tratado como "na época" (regra de dados datados) |
| 17 | Hoje, são mais de 75. | 5 | DADOS ATUAIS pesquisados (ver REVISAO.md): Melitta Group hoje opera em cerca de 75 países |
| 18 (CTA) | Comenta que eu te conto a resposta no direct. | 9 | CTA fixo (modelo novo do Instagram) |

**Total: 153 palavras.** Dentro de 140-160.

## Checagem de fatos
`node scripts/checar_fatos.mjs 76 roteiros/anonima_melitta-falas.txt` apontou 4 itens, todos esperados/explicados:
- "número 20" (século 20): aproximação de época, consistente com 1908 citado depois na mesma narração.
- "DADO DATADO: Hoje ficou forte." e "Amanhã, fraco.": falso positivo — são as citações do marido reclamando dia a dia, não uma afirmação de posição atual da empresa (igual ao caso do apóstrofo do McDonald's).
- "número 75" e "DADO DATADO: Hoje, são mais de 75.": dado pesquisado hoje (regra DADOS ATUAIS), fonte no REVISAO.md.

## Fatos usados pela Parte 1 (a Parte 2 NÃO repete)
Notinha/reclamação do marido, a investigação, a causa (pano reaproveitado), a invenção (panela com furos + papel), o ano 1908, a posição "na época" (40 maiores da Alemanha, 17 países) e o dado atualizado (75 países).

## Fatos reservados para a Parte 2 (revelação)
Nome completo da inventora (Melitta Bentz), a cidade exata (Dresden), as citações exatas do marido ("Hoje ficou forte", "Agora está fraco", "Põe menos água na próxima vez"), o material exato do filtro (papel mata-borrão), e o dado atualizado com mais detalhe/fonte.
