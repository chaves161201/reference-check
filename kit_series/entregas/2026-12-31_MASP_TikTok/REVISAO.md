# Revisão — MASP / Francisco de Assis Chateaubriand, o Chatô (história 127) — Produção noturna 2026-12-31 (sessão 00:23)

## História escolhida e por quê
`node scripts/proxima_historia.mjs anonima` devolveu primeiro a história 135 (TAM / tapete vermelho) e depois a 12 (Açúcar União); ambas foram descartadas antes do roteiro por material fino demais: sem número no resultado e sem fatos suficientes para sustentar uma Parte 2 (mesmo padrão do caso Ford/Toyota-Kaizen já descartado em sessões anteriores). Registrado em `producao.json` com `--pular=135,12`.

A história 127 (Francisco de Assis Chateaubriand / MASP), faixa C ("resposta não é empresa, só entra com adaptação"), foi aceita: material rico (275 palavras), com números, citação marcante, nomes e desfecho de sobra para as duas partes. A "empresa" aqui é uma instituição (museu), adaptação já prevista e aceita pela classificação do próprio `formatos.json`. Nenhuma outra história foi descartada depois desta.

## Roteiro Parte 1 (Instagram + TikTok Parte 1)
Arquivo: `roteiros/anonima_masp.md` / `roteiros/anonima_masp-falas.txt`. 159 palavras (154 na 1ª geração de voz, deu 50,8 s, abaixo do mínimo de 51 s; acrescentei a frase curta "Pareceu loucura, mas ele seguiu." de elaboração da virada, sem dado novo, e gerei de novo: 159 palavras, 53,7 s). `checar_fatos.mjs`: bate com `127-masp-chateaubriand.md`, com os 3 avisos esperados da regra DADOS ATUAIS (ver abaixo).

Modelo novo do Instagram (12/12/2026): abre direto na aposta ("Em 1945, ele atravessou a Europa, inteira destruída pela guerra."), categoria escondida (nunca "museu", "arte", "quadros", "pinturas", "jornalista"), sem as 3 opções, CTA "Comenta que eu te conto a resposta no direct.". Nunca revela: Francisco de Assis Chateaubriand, o Chatô, o MASP, São Paulo, Pietro Maria Bardi, os nomes dos artistas comprados, a revista Time por nome.

Dados datados / DADOS ATUAIS: o `.md` afirma (sem ano) que "o Brasil possui hoje o maior e mais importante museu de arte da América Latina" — claim não datada do livro, não pode ser tratada como retrato atual. Pesquisei na web (WebSearch, 2026-12-31): o site oficial do museu (https://masp.org.br/sobre) afirma hoje ser "o museu de arte mais importante do Hemisfério Sul", com acervo de mais de 11 mil obras (https://masp.org.br/acervo também cita "cerca de 10.000 peças"; usei o número maior, "mais de 11 mil", da página "Sobre"). Não encontrei a expressão "maior museu da América Latina" confirmada por fonte atual, por isso troquei pela descrição que o próprio site usa hoje. Usado na narração da Parte 1 (sem nomear a instituição) e da Parte 2 (já nomeando).

## Roteiro Parte 2 (TikTok)
Arquivo: `roteiros/parte2_masp.md` / `roteiros/parte2_masp-falas.txt`. 159 palavras, 1 geração só, 56,3 s (dentro de 52-56,5 s, sem ajuste de velocidade). `checar_fatos.mjs`: bate, com os mesmos 3 avisos esperados (DADOS ATUAIS).

Informação nova em relação à Parte 1: o nome completo e o apelido de Chatô, que era jornalista paraibano, o nome do grupo de comunicação (Diários Associados), São Paulo, o aliado italiano (Pietro Maria Bardi), a lista de artistas comprados (Renoir, Rembrandt, Rodin, Goya, Modigliani, Cézanne), o valor pago a Matisse (13 mil dólares, não usado na Parte 1), o nome da revista (Time) e a citação completa do apelido ("Pirata da Paraíba: o homem que rouba Cézannes dos ricos para dar aos pobres", dividida em duas frases), o nome da instituição (MASP) e mais dois nomes de artistas do acervo (Picasso, Velásquez).

## Voz (ElevenLabs)
- Parte 1 (`anonima_masp`): 2 gerações. 1ª: 154 palavras, 50,8 s (abaixo do mínimo de 51 s; o fator de desaceleração ficaria abaixo do limite de 0,95, então segui a preferência do manual e acrescentei uma frase em vez de desacelerar). Acrescentei "Pareceu loucura, mas ele seguiu." (5 palavras) e gerei de novo: 159 palavras, 53,7 s. Sem ajuste de velocidade.
- Parte 1 TikTok (`anonima_masp_tt`): `cta_tiktok.mjs` com `--clipe=cta_opcoes_tt --reusar` (sem gastar voz nova) gerou 55,05 s, já dentro do limite de 56,7 s; `ajustar_tt.mjs` confirmou que não precisava de ajuste.
- Parte 2 (`parte2_masp`): 1 geração só, 159 palavras, 56,3 s, dentro da faixa 52-56,5 s.
- Crédito ElevenLabs: saldo antes desta história 98.544 caracteres restantes; saldo depois 97.347 (renova em 07/01/2027).

## Opções (etapa 4A, só TikTok Parte 1)
`OPCOES_MASP = ["Pinacoteca de São Paulo", "Instituto Inhotim", "MASP"]`, correta = C (alternando das letras A e B usadas nas duas histórias anteriores, YouTube e Prada). Duas instituições de arte reais, conhecidas no Brasil, de fama parecida ao MASP, nada inventado sobre elas.

## Verificação visual (storyboard)
Still de cada cena da Parte 1 (16) e da Parte 2 (15) gerado e conferido em folha de contato. Problemas encontrados e corrigidos: (1) na Parte 1, a etiqueta do gancho sobrepunha a etiqueta "1945, Europa" na cena 1 (mantida só a do gancho); (2) a etiqueta "Londres" sobrepunha o balão de fala na cena do restaurante (reposicionadas); (3) o cavalo da carroça ficou abstrato demais (redesenhado em formato mais simples e reconhecível) e o hotel ultrapassava a margem direita seguro (reposicionado); (4) os dois cartões de valores (14 mil / 45 mil dólares) ultrapassavam a margem direita de ~940 px (encolhidos e reposicionados); (5) um personagem na cena das doações ficava perto demais da borda direita (reposicionado); (6) na Parte 2, o cartão "Aliado Bardi Italiano" cobria a cabeça do segundo personagem (subido). Troquei também o tipo do personagem do CTA de "fabricante" (parecia cozinheiro) para "cliente" nas duas partes. Sem outros problemas de sobreposição, texto cortado, nome indevido ou expressão errada.

## Dúvidas / pontos de atenção para o usuário
- Esta história tem uma adaptação do formato: a "resposta" é uma instituição (museu), não uma empresa comercial. Segue a categorização de faixa C do próprio `formatos.json` ("resposta não é empresa... só entra com adaptação"). As 3 opções do TikTok também são instituições de arte, não empresas.
- O dado "museu de arte mais importante do Hemisfério Sul" veio da pesquisa de hoje (masp.org.br/sobre); o `.md` original trazia "maior museu de arte da América Latina", sem ano, por isso não usei essa frase do livro como retrato atual.
- Nomes estrangeiros a conferir a pronúncia: "Chateaubriand", "Velásquez" (grafados como no `.md`/padrão em português).
