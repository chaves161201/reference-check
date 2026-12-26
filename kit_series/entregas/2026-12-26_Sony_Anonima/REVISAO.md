# REVISAO — Sony / Akio Morita (Walkman), história 136

## História escolhida e por quê
Seletor indicou id 117 (Coca-Cola/Candler) primeiro; descartei porque o `.md` é muito curto e já esgota
praticamente todo o material na Parte 1, sem sobrar ~100 palavras de fatos novos para a Parte 2 (ver
`producao.json`). Em seguida o seletor indicou id 136 (Sony/Walkman): marca muito conhecida, virada
dramática (presidente aposta o cargo), citações diretas no livro e material de sobra (3 citações, nomes,
números) para separar bem Parte 1 (anônima) e Parte 2 (revelação).

## Correção feita antes do render final
A primeira versão da frase 11 da Parte 1 dizia "Lançou o aparelho com dois fones de saída, para duas
pessoas ouvirem juntas" — um detalhe de design real do Walkman (dois jacks de fone), mas que **não está
no `.md` desta história**. Antes de gastar o 2º (e último) render de voz, removi a frase e a cena, e
troquei por um fato que está de fato no `.md`: "a equipe percebeu que não era só teimosia, mas a visão de
um líder certo" (conferido por `checar_fatos.mjs`, ok). A cena da capa também mudou (de "dois fones" para
a cena da estrela sobre o presidente).

## Pesquisa DADOS ATUAIS (regra de 10/12/2026)
Dado de posição verificado: total histórico de unidades do Walkman vendidas. Fontes encontradas (Wikipedia,
imprensa) divergem bastante: ~385 milhões até mar/2009, ~400 milhões até mar/2010, "mais de 420 milhões"
sem data. Pela regra de dados datados/dados atuais: quando as fontes divergem, NÃO atualizo — mantive o
número do livro ("mais de 300 milhões", sem dizer que ainda vale hoje), no passado. A Parte 2 soma a
informação nova do ano da chegada do iPod (2001) sem reafirmar o total atualizado.

## Checagem de fatos
`node scripts/checar_fatos.mjs 136 roteiros/anonima_sony-falas.txt roteiros/parte2_sony-falas.txt` → ok nos
dois arquivos. Legenda da Parte 1 do TikTok dá o aviso esperado de "nome Parte" (regra do manual) e não
acha "Panasonic"/"Philips" no `.md` (esperado: são as 2 opções erradas, marcas reais e conhecidas, nunca
inventadas como fato da história).

## O que a Parte 2 traz de novo (não usado na Parte 1)
Nome do presidente (Akio Morita), nome da empresa (Sony) e do produto (Walkman); o contexto da indústria
("radiogravadores"); duas citações diretas ainda não usadas ("Fiquei constrangido..." e "Acredito tanto no
sucesso..."); o fato de que o presidente nunca precisou cumprir a promessa de renunciar; o ano da chegada
do iPod (2001); e a lição/citação final sobre "andar convencido do próprio caminho".

## Opções (etapa 4A, só TikTok Parte 1)
A) Sony (correta) B) Panasonic C) Philips. Alternei a posição da certa: a entrada anterior mais recente
(Melitta, 2026-12-25) tinha a certa em C; aqui pus em A.

## Capa — frase-pista
Instagram/TikTok Parte 1: "Apostou o cargo. / Venceu o mundo." (cena da virada: a equipe vendo a visão do
presidente, com a estrela). Parte 2: "Ele não queria gravar. / Chegou a 300 milhões." (cena da prateleira
de radiogravadores concorrentes, sem nomear a empresa).

## Pronúncia
Nenhum nome estrangeiro de pronúncia incerta além de "Akio Morita" (Parte 2) — nome japonês comum, sem
grafia alternativa a registrar.

## Crédito ElevenLabs
Ver saldo exato na seção "Crédito ElevenLabs" do fechamento (passo 8.7).
