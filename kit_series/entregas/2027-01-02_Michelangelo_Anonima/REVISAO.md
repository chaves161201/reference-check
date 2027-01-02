# Revisão — Michelangelo / Capela Sistina (história 128)

Produção noturna automática, sessão 03:23 (2027-01-02). Mesma entrega serve à pasta `Michelangelo_Anonima` (Instagram) e `Michelangelo_TikTok` (Parte 1 + Parte 2).

## História escolhida e por quê

`scripts/proxima_historia.mjs anonima` devolveu a história 128 (Michelangelo Buonarroti / Capela Sistina), faixa C ("resposta não é empresa, é uma obra e um artista" — mesma adaptação já usada no MASP, história 127). Nenhuma outra história foi descartada antes desta (primeira tentativa da sessão serviu).

**Atenção declarada**: o material do `.md` (128-michelangelo-capela-sistina.md) é enxuto — só uns 140 palavras de fatos ao todo, no limite do critério mínimo do passo 1 ("pelo menos uns 100 palavras de fatos que a Parte 1 não vai usar"). Decidi seguir em frente porque: (1) a pesquisa DADOS ATUAIS rendeu um dado novo e legítimo para a Parte 2 (visitantes dos Museus do Vaticano); (2) o `.md` tinha um detalhe ainda não explorado (ele temia manchar a própria imagem ao exigir compensação), usado na Parte 2; (3) os nomes e o local, reservados da Parte 1, já constituem revelação genuína na Parte 2. Mesmo assim, registro aqui a ressalva para o usuário avaliar se o padrão ficou fino demais.

Não há tragédia, morte, acidente, política partidária nem promessa financeira nesta história — nenhum critério de exclusão da etapa 1 se aplica.

## Resumo dos roteiros (origem frase a frase)

- Parte 1 (Instagram + TikTok): `roteiros/anonima_michelangelo.md` — tabela completa com a origem de cada frase no `.md`.
- Parte 2 (TikTok): `roteiros/parte2_michelangelo.md` — tabela completa, com a seção "Informação nova desta Parte 2" destacando o que não foi usado na Parte 1.

## Pesquisa DADOS ATUAIS

O `.md` só traz a pista vaga "visitada por milhões de pessoas por ano" (Pistas Progressivas), sem número nem ano. Pesquisei em 02/01/2027: o ranking anual do **The Art Newspaper** (dados de 2025, divulgado dez/2026, citado por artlyst.com e roadgenius.com) registra **6.933.822 visitantes nos Museus do Vaticano em 2025** (alta de 2% sobre 2024; recuperação total acima do nível pré-pandemia de 6,88 milhões em 2019). Não há estatística separada só da Capela Sistina — ela é o destino final do circuito dos Museus do Vaticano, por onde passa praticamente todo visitante; tratei isso como aproximação razoável e registrei a ressalva no roteiro. Usei "mais de 6 milhões" (arredondado para baixo, conservador). Sem dado antigo equivalente no `.md` para montar uma trajetória completa ("em [ano] era X, hoje é Y"), por isso a Parte 1 e a Parte 2 citam só o dado de hoje.

## Checagem de fatos

`node scripts/checar_fatos.mjs 128 <arquivo>` rodado em todos os roteiros e textos de entrega. Avisos, todos esperados:
- "DADO DATADO" nas frases com o dado de visitantes (Parte 1 e Parte 2): regra DADOS ATUAIS, fonte acima.
- "nome Museus": nome da fonte pesquisada (Museus do Vaticano), fora do `.md`.
- "nome Mona, nome Lisa, nome Vênus" na legenda do TikTok Parte 1: são as 2 opções erradas (marcas/obras conhecidas), não fatos da história.
- "nome Parte" na legenda da Parte 1: esperado (palavra "Parte" de "Parte 2").

Nenhum outro aviso em nenhum arquivo.

## O que a Parte 2 traz de novo

Os nomes Michelangelo Buonarroti e Papa Júlio II (escondidos na Parte 1), o fato de o convite original ser para um mausoléu (não um afresco), o nome e o local da obra (Capela Sistina, dentro do Vaticano), o fato de ele nunca ter pintado um afresco antes, o detalhe de que ele temia manchar sua própria imagem ao exigir compensação (novo, do `.md`, não usado na Parte 1), e a elaboração do dado atual (fonte: Museus do Vaticano).

## As 3 opções (etapa 4A, só TikTok)

A) Capela Sistina (correta) · B) Mona Lisa · C) O Nascimento de Vênus — três obras de fama equivalente no Brasil, para não dar para acertar só por eliminação. Posição da certa: A (alternando de B, usada na entrada anterior registrada em `producao.json`, Fogo de Chão).

## Ilustração específica

Cenas com personagens de `src/pessoasV2.tsx` (ARTISTA, AUTORIDADE, CONSELHEIRO1/2), objetos próprios (bloco de mármore com talhadeira e martelo, pincel genérico, esboço de mausoléu, fachada dos Museus do Vaticano) — nada de boneco genérico em cenário vazio. Dois erros visuais corrigidos antes do render final: a cena "um tipo bem diferente de trabalho" (bloco de mármore ficou pouco legível na 1ª versão, redesenhado maior e mais claro) e a cena "recusar ofenderia quem mandava" (o balão de pensamento não aparecia, por estar fora do wrapper `<Svg>`; corrigido).

## Dúvidas para o usuário

- O padrão do material desta história é mais fino que o normal (ver ressalva acima). Vale a pena conferir se a Parte 2 ficou interessante o suficiente, ou se esta história deveria ter sido descartada.
- O dado de "6 milhões de visitantes" é dos Museus do Vaticano como um todo, não exclusivamente da Capela Sistina (ver Pesquisa DADOS ATUAIS acima).

## Crédito ElevenLabs

60.783 caracteres usados (restam 94.888 de 155.671; renova em 2027-01-07). Gasto nesta história: Parte 1 ~1.006 caracteres (1 geração) + Parte 2 ~977 caracteres (2 gerações: a 1ª ficou curta, 48,6 s; acrescentei uma frase nova do `.md` em vez de desacelerar além do permitido). CTAs com opções reaproveitaram os clipes prontos (`cta_opcoes_ig`, `cta_opcoes_tt`), sem gasto extra.
