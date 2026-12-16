# REVISAO — McDonald's / Ronald McDonald (história 51)

Produção noturna 2026-12-16 (sessão 00:23, formato Anônima).

## História escolhida e por quê
Selecionada pelo seletor automático (`scripts/proxima_historia.mjs anonima`): história 51, "Ronald McDonald: o palhaço mais famoso do mundo nasceu por acidente numa filial". Faixa A, reconhecimento alto no Brasil, potencial alto no Instagram, ideia passa como falsa, com material suficiente (208 palavras) para dividir em Parte 1 (sem revelar a empresa) e Parte 2 (com informação nova: nome da empresa, do personagem, do ator, do programa cancelado e do desfecho do ator como apresentador de TV).

Nenhum critério de descarte se aplicou (sem política/saúde/promessa financeira, sem necessidade de inventar dado, dá para esconder a empresa sem vazar por outra via, e sobra material de sobra para a Parte 2).

## Roteiro — Parte 1 (Instagram + TikTok)
Tabela completa com a origem de cada frase em `roteiros/anonima_mcdonalds.md`. 153 palavras de narração + CTA (9 palavras provisórias, trocadas pelo clipe fixo na versão TikTok). `checar_fatos.mjs 51` deu "ok".

Categoria escondida: nunca usamos "lanchonete", "hambúrguer" ou "fast food"; usamos "estabelecimento" e "loja". Nenhuma marca, logotipo ou produto identificável em tela, exceto a cena de opções do TikTok.

Duração da voz: 53,7 s na primeira geração (dentro de 51–56 s), sem precisar de ajuste de velocidade (fator 1). 2 gerações de voz usadas no total para a Parte 1 (a primeira ficou curta, 47,0 s, por isso a segunda geração com o roteiro ampliado).

## Opções (cena final do TikTok)
A) Burger King · B) **McDonald's (correta)** · C) Bob's — três redes de fast food conhecidas no Brasil, fama parecida. Posição da correta alternada em relação à última produção (Starbucks, 2026-12-12, correta era "A").

## Roteiro — Parte 2 (TikTok)
`roteiros/parte2_mcdonalds-falas.txt`, 166 palavras de narração + CTA fixo ("Salva e comenta..."). Informação nova (não usada na Parte 1): nome da empresa (McDonald's), nome do personagem (Ronald McDonald), nome do programa cancelado (O Circo do Bozo), nome e idade do ator (Willard Scott, 25 anos), o fato de ele ter voltado à fama como apresentador de previsão do tempo na TV americana, e a citação completa do diálogo.

Voz gerada em 59,5 s — acima do alvo (52–56,5 s) — e ajustada por `npx remotion ffmpeg atempo=1.072072` (fator = 59,5/55,5), terminando em 55,49 s. Fator anotado para referência futura.

## Checagem de fatos
`checar_fatos.mjs` aponta "nome McDonalds" em todos os textos que citam a marca — é falso positivo: o script remove o apóstrofo de "McDonald's" ao normalizar a palavra testada, mas não remove o apóstrofo do texto-fonte, então a comparação falha mesmo a grafia batendo exatamente com a do `.md`. Conferido manualmente, sem problema real. Na legenda do TikTok Parte 1 o aviso "nome Parte" é esperado (citado no manual). Os nomes "Burger King" e "Bob's" aparecem só na cena de opções (não vêm do `.md`, são marcas reais conhecidas usadas como alternativas erradas, conforme a regra das 3 opções).

Nenhum dado financeiro ou de posição (faturamento, ranking, nº de lojas) foi usado nesta história — o `.md` não traz esse tipo de número, então a regra "DADOS ATUAIS" (pesquisa na web) não se aplicou.

## Dúvidas / pontos de atenção para o usuário
- Nenhuma pendência bloqueante.
- A cena "Comparação de fama" (Parte 1, quadro 12) usa um cartão de pesquisa sem número exato (o `.md` só diz que uma pesquisa mostrou o personagem "mais conhecido", sem percentual) — texto mantido fiel ao livro, sem inventar número.

## Crédito ElevenLabs
Início da sessão: 30.616 usados / 155.671 (restavam 125.055). Fim: 31.827 usados (restam 123.844). Gasto total: 1.211 caracteres (2 gerações da Parte 1 + 1 geração da Parte 2; o clipe de opções do TikTok foi reaproveitado do repositório, sem gasto).
