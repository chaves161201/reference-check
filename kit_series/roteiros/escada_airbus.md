# Escada Airbus (30/12/2026)

História 29 (`oportunidades-disfarçadas/historias/29-airbus.md`). Regra: 1 frase curta = 1 troca de imagem (~2 s), tom de passo a passo ("você"), cenário contínuo dentro de cada etapa.

41 cenas, 229 palavras, ~80 s de voz (+ pausas nas viradas).

## GANCHO
_cenário: hangar pequeno na Europa, o número gigante sobe por cima dele_

1. Como criar uma empresa — (gancho fixo)
2. de quase 70 bilhões de euros? — (DADOS ATUAIS: receita Airbus 2024, ver REVISAO.md)
3. Fica até o final do vídeo — (gancho fixo)
4. que eu te conto qual é. — (gancho fixo)

## ETAPA 1: o inimigo errado
_cenário: hangar pequeno na Europa, anos 60; ao fundo, a silhueta de um avião gigante americano domina o céu com "90%" marcado_

5. Anos 60. Você fabrica aviões pequenos. — O Problema
6. Um gigante americano domina o céu. — O Problema (Boeing, 90% do mercado — não nomeado)
7. Ele tem 90% do mercado. — O Problema
8. Sobra só brigar com o vizinho. — O Problema (fabricantes europeias brigavam entre si)
9. Mas seu vizinho também é pequeno. — O Problema
10. Juntos, nem chegam perto do gigante. — O Problema
11. Esse é o inimigo errado. — rótulo de virada (inferência direta do "O Problema": brigavam entre si em vez de enfrentar o gigante comum)

## ETAPA 2: a aliança improvável
_cenário: a câmera sai do hangar, atravessa um mapa da Europa e chega a uma mesa de reunião com quatro bandeiras_

12. Então você engole o orgulho. — A Virada ("engoliu o orgulho, buscou os adversários")
13. Liga pros seus rivais europeus. — A Virada
14. Propõe parar de brigar. — A Virada ("propôs o impensável: deixar as rivalidades de lado")
15. Unir forças contra o gigante de verdade. — A Virada ("se unir para enfrentar o verdadeiro inimigo")
16. França, Alemanha, Espanha e Reino Unido. — A Virada (países das 4 fabricantes; nomes das empresas omitidos de propósito, ver REVISAO.md)
17. Quatro países, uma única mesa. — A Virada
18. Essa é a aliança improvável. — rótulo de virada

## FALSA CONCLUSÃO
_cenário: a mesa de reunião, as quatro bandeiras já juntas, um "?" paira sobre a mesa_

19. Pronto, agora vocês têm escala. — (falsa conclusão, inferência: a união por si não bastava)
20. Até que surge a dúvida: — (falsa conclusão)
21. como virar isso numa empresa só, — (falsa conclusão)
22. sem que ninguém perca o controle? — (falsa conclusão)

## ETAPA 3: a sociedade que virou empresa
_cenário: a mesa de reunião vira mesa de assinatura; quatro mãos assinam um documento; nasce um símbolo geométrico discreto, sem nome_

23. Em 1970, vocês assinam juntos. — A Virada ("Em 1970 ... anunciaram uma joint venture")
24. Nasce uma sociedade entre os quatro. — A Virada
25. Cada país entra com sua fábrica. — A Virada (inferência direta: 4 fabricantes, 4 países)
26. Juntos, vocês finalmente têm escala. — Resultado ("Com mais escala, puderam investir em inovação")
27. Essa é a sociedade que virou empresa. — rótulo de virada

## ETAPA 4: a reconquista
_cenário: as fábricas das quatro bandeiras produzindo aviões; aeroportos europeus com aviões pousando, companhias aéreas voltando_

28. Com mais escala, você inova. — Resultado
29. Seus aviões ficam mais modernos. — Resultado ("produtos mais competitivos")
30. Em poucos meses, a Europa volta. — Resultado ("em poucos meses, reconquistaram companhias aéreas europeias")
31. Você reconquista o continente perdido. — Resultado
32. Essa é a reconquista. — rótulo de virada

## ETAPA 5: a virada nos Estados Unidos
_cenário: o mapa se expande sobre o Atlântico até os EUA; aviões cruzando o oceano_

33. Mas o continente só vai até ali. — (ponte, inferência direta do Resultado: expansão continua)
34. Em 1980, você cruza o oceano. — Resultado ("Em 1980 entraram nos EUA")
35. Entra no mercado dos próprios americanos. — Resultado
36. No terreno do próprio gigante. — Resultado (o gigante da Etapa 1, sem nomear)
37. Essa é a virada nos Estados Unidos. — rótulo de virada

## FECHAMENTO E REVELAÇÃO
_cenário: volta ao hangar do início, agora com fábricas das quatro bandeiras e aviões modernos; só na última frase aparece o nome_

38. Em 2024, a empresa faturou — DADOS ATUAIS (ver REVISAO.md)
39. quase 70 bilhões de euros. — DADOS ATUAIS (ver REVISAO.md)
40. Tudo nasceu da união de rivais. — fechamento (retoma a Etapa 2)
41. Pronto. Você acabou de criar a Airbus. — revelação

## Palavras por frase (para pausas.mjs e palavrasPorFrase)
4,6,6,6, 6,6,5,6,6,6,5, 5,5,4,7,6,5,5, 5,5,6,6, 5,6,6,5,7, 5,5,6,5,4, 7,6,6,5,7, 5,5,6,7

## Pausas (0,5 s) após as frases
4 (fim do gancho), 11, 18, 22 (pergunta da falsa conclusão), 27, 32, 37. A revelação final (41) não leva pausa extra.

## Checagem de fatos
Rodar `node scripts/checar_fatos.mjs 70 roteiros/escada_airbus-falas.txt`. Avisos esperados sobre "2024", "70", "1970", "1980", "90" e "quatro": todos vêm do `.md` de origem ou de dado atual com fonte no `REVISAO.md`.
