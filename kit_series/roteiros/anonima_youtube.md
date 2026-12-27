# Roteiro — Anônima (Instagram + TikTok Parte 1) — história 89 (Chad Hurley e Steven Chen / YouTube)

Modelo novo do Instagram (12/12/2026): abre direto na aposta mais forte (sem gancho falado), categoria mantida genérica (nunca "YouTube", "Google", "Chad Hurley", "Steven Chen", idades dos fundadores — reservados para a Parte 2), nada identificável em tela, SEM as 3 opções no Instagram. A Parte 1 do TikTok reaproveita as mesmas cenas e voz, só troca o final (opções A/B/C, ver `cenasKit.tsx: comCtaOpcoes`).

| # | Frase | Origem no `.md` | Palavras |
|---|---|---|---|
| 1 | Dois rapazes lançaram um site de paquera. | Fato Surpresa / O Problema ("Chad Hurley, 29 anos, e Steven Chen, 27, lançaram mais um site de relacionamentos."); nomes e idades generalizados (reservados para a Parte 2) | 7 |
| 2 | Em fevereiro de 2005, bastava um perfil com idade, interesse, e um vídeo seu de apresentação. | Fato Surpresa / O Problema ("O YouTube foi lançado em fevereiro de 2005... o usuário informava seu sexo, idade e interesse... as pessoas filmassem a si mesmas para se apresentar a possíveis parceiros") | 16 |
| 3 | O perfil também perguntava se a pessoa buscava homem ou mulher. | O Problema ("se tinha interesse em homem ou mulher"), frase de história acrescentada na etapa 3 para alcançar o mínimo de 51 s | 11 |
| 4 | Ninguém queria namorar por ali. O site de encontros não emplacou. | O Problema ("o site de encontros simplesmente não apresentava diferenciais. Não pegou.") | 11 |
| 5 | As pessoas achavam estranho procurar amor daquele jeito. | Elaboração do Problema (reação humana ao site não emplacar); frase de história acrescentada na etapa 3 | 8 |
| 6 | Só que uma peça da ferramenta funcionava bem demais. | A Virada ("a tecnologia de vídeos se revelou fantástica") | 9 |
| 7 | As pessoas adoravam gravar e compartilhar vídeos curtos, sem nenhuma ligação com namoro. | Versão Anônima do `.md` ("a ferramenta para postar vídeos já existia... sem nenhuma ligação com namoro"), elaborando a tecnologia de vídeo | 13 |
| 8 | Os dois criadores tiveram coragem de fazer o que ninguém esperava: jogaram o namoro fora. | A Virada ("os fundadores foram rápidos em abandonar a carreira de cupido e focar apenas no serviço de vídeos") | 15 |
| 9 | Foi a aposta mais arriscada da curta história da empresa. | Elaboração da Virada (o risco da decisão); frase de história acrescentada na etapa 3 | 10 |
| 10 | Focaram só nos vídeos e deixaram qualquer pessoa postar sobre qualquer assunto. | Versão Anônima do `.md` ("Ele aplicou o mesmo conceito na fábrica dele — mas para outro produto" / aqui: "deixaram qualquer pessoa postar sobre qualquer assunto", elaborando a virada para plataforma aberta) | 12 |
| 11 | Pouco mais de um ano depois, uma gigante de tecnologia pagou pelo site. | Resultado ("Pouco mais de um ano depois do lançamento, o Google pagava US$ 1,6 bilhão pelo site."); "Google" generalizado para "uma gigante de tecnologia" | 13 |
| 12 | O valor: 1 bilhão e 600 milhões de dólares. | Resultado (mesmo trecho, valor por extenso, regra de dinheiro falado) | 9 |
| 13 | Hoje, a plataforma é a maior empresa de mídia do mundo em faturamento. | DADOS ATUAIS (pesquisa web, ver `REVISAO.md`): YouTube ultrapassou a Disney em receita em 2025, tornando-se a maior empresa de mídia do mundo | 13 |
| 14 | Maior até que os gigantes do cinema e da televisão. | DADOS ATUAIS (mesma pesquisa), generalizando "Disney" (marca de terceiros) para "gigantes do cinema e da televisão", sem citar nenhuma marca | 10 |
| 15 | Comenta que eu te conto a resposta no direct. | CTA fixo (modelo novo do Instagram) | 9 |

**Total: 166 palavras** (137 originais + 3 frases de história acrescentadas na etapa 3 para alcançar o mínimo de 51 s: "O perfil também perguntava se a pessoa buscava homem ou mulher.", "As pessoas achavam estranho procurar amor daquele jeito." e "Foi a aposta mais arriscada da curta história da empresa."). `node scripts/checar_fatos.mjs 89 roteiros/anonima_youtube-falas.txt`: 2 avisos esperados — "600" (não bate literal porque o `.md` traz "US$ 1,6 bilhão" e a regra de dinheiro por extenso exige "1 bilhão e 600 milhões de dólares") e "DADO DATADO" na frase 13 ("hoje"), que é o dado pesquisado da regra DADOS ATUAIS, registrado no `REVISAO.md`.

Voz: 1ª geração (137 palavras) deu 43,3 s, abaixo do mínimo de 51 s. Segui o manual ("abaixo de 51 s prefira acrescentar uma frase de história a desacelerar"): acrescentei as 3 frases acima (todas elaborações de fatos já presentes no `.md`, sem inventar dado) e gerei a voz uma 2ª vez (977 caracteres) — resultado: 166 palavras, 53,4 s, dentro da faixa 51-56 s, sem precisar de ajuste de velocidade.

Dinheiro por extenso: "1 bilhão e 600 milhões de dólares" (nunca "US$ 1,6 bilhão", a voz lê errado).

Dado datado / DADOS ATUAIS: o `.md` só tem o valor histórico da venda ao Google (2006, sem posição de mercado "hoje"). Pesquisei na web (ver `REVISAO.md`) e a posição atual (YouTube é hoje a maior empresa de mídia do mundo em receita, ultrapassando a Disney em 2025) é usada na frase 10/11 como a trajetória "valor da venda em 2006 -> posição hoje", sem citar a marca de comparação (Disney) na Parte 1, só "gigantes do cinema e da televisão" — evita marca de terceiros identificável em tela/narração.

Categoria: mantive "site de paquera", "vídeo" e "site" (genéricos, não identificam a empresa sozinhos — vários concorrentes cabem nessa descrição); nunca "YouTube" nem "Google".

Nomes escondidos na Parte 1 (reservados para a Parte 2): Chad Hurley (29 anos), Steven Chen (27 anos), o nome "YouTube", a empresa compradora "Google", e o dado atualizado completo (YouTube ultrapassando a Disney).
