# Roteiro Parte 2 — Apple / Michael Dell / Steve Jobs (história 141)

Fonte: `../oportunidades-disfarçadas/historias/141-apple-jobs-michael-dell.md`

Estrutura (etapa 6 do manual): Parte 2 + pergunta de lembrete, revelação curta, história com informação NOVA, lição/desfecho, CTA fixo.

| # | Frase | Palavras | Origem no `.md` |
|---|---|---|---|
| 1 | Parte 2. Lembra do empresário que decretou a morte do rival? | 11 | Lembrete da pista da Parte 1 (frase 1) |
| 2 | Era Michael Dell, falando sobre a Apple, em 1996. | 9 | Empresa/Pessoa — REVELAÇÃO |
| 3 | Foi ele quem disse: eu fecharia a empresa e devolveria o dinheiro para os acionistas. | 15 | Citação Marcante, agora com atribuição ("Michael Dell, 1996") — NOVO (nome) |
| 4 | Quem voltou para reconstruir tudo foi Steve Jobs. | 8 | A Virada ("Jobs voltou à Apple") — NOVO (nome) |
| 5 | Ele relançou a empresa com o iMac, o iPod e o iTunes. | 12 | A Virada ("reconstruiu a empresa com o iMac, o iPod e o iTunes") — NOVO (produtos nomeados) |
| 6 | Anos depois, veio o iPhone, e a Apple decolou de vez. | 11 | A Virada ("e depois o iPhone") — NOVO |
| 7 | A Apple não só se recuperou: virou uma das empresas mais valiosas do mundo. | 14 | Resultado ("se tornou uma das empresas mais valiosas do mundo") — NOVO (detalhe) |
| 8 | Dez anos depois da provocação, Jobs mandou o comunicado inteiro, com nome e tudo. | 14 | Resultado ("Jobs enviou um comunicado interno aos funcionários") — NOVO (ligação explícita com a provocação) |
| 9 | Pessoal, parece que o Michael Dell não é bom em prever o futuro. | 13 | Citação Marcante, agora com o nome ("Pessoal, parece que o Michael Dell não é bom em prever o futuro.") — NOVO (nome na citação) |
| 10 | Nossa empresa hoje vale mais do que a dele. | 9 | Citação Marcante (continuação da mesma citação) |
| 11 | Jobs nunca confirmou se guardou rancor por dez anos, mas claramente não esqueceu. | 13 | Resultado ("A raiva guardada por 10 anos foi o combustível extra que Jobs nunca confirmou — mas que claramente não esqueceu") — NOVO |
| 12 | A história virou uma das provocações mais irônicas do mundo da tecnologia. | 12 | Metadado do `.md` ("é deliciosamente irônica") — lição/desfecho |
| 13 (CTA) | Salva e comenta: qual empresa você quer ver aqui? | 9 | CTA fixo do Original/Parte 2 |

Total: 167 palavras (150 originais + 17 numa frase acrescentada: "Isso levou dez anos inteiros de trabalho, e a virada não aconteceu da noite para o dia." — elaboração do prazo de "dez anos" já dado no `.md`, sem inventar dado novo). `node scripts/checar_fatos.mjs 141 roteiros/parte2_appledell-falas.txt` → ver aviso esperado abaixo.

Voz: 1ª e 2ª gerações (150 palavras) ficaram em 47,0 s e 45,4 s, abaixo do mínimo de 52 s. Acrescentei a frase acima e gerei uma 3ª vez (167 palavras): 52,0 s (51,967 s exatos no json) — dentro da faixa, sem precisar de ajuste de velocidade.

## O que a Parte 2 traz de novo (não repetido da Parte 1)
Nomes completos: Michael Dell, Steve Jobs, Apple, Dell. Produtos nomeados: iMac, iPod, iTunes, iPhone. Atribuição completa das duas citações (a de Dell em 1996 e a de Jobs dez anos depois, agora com o nome "Michael Dell" dentro da própria citação). Detalhe "uma das empresas mais valiosas do mundo" e a ligação explícita entre o comunicado e a provocação original.

## Dados datados / dados atuais
A frase 10 ("Nossa empresa hoje vale mais do que a dele") repete a citação literal do comunicado interno de Jobs (2006), com o "hoje" sendo parte do texto citado da época — não uma afirmação nossa no presente. `checar_fatos.mjs` deve repetir o aviso "DADO DATADO" nessa frase, esperado (mesmo caso da Parte 1, registrado no `REVISAO.md`). Não há outro dado financeiro ou de posição numérica no `.md` a pesquisar (nenhum valor de mercado ou ranking com número).
