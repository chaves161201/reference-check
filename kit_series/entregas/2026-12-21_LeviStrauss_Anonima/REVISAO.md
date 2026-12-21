# Revisão — Levi Strauss / Levi's (Anônima), produção noturna 2026-12-21

## História escolhida e por quê

Seletor: `node scripts/proxima_historia.mjs anonima` → id 37, "Levi Strauss: O Tecido para Barracas que Virou a Roupa Mais Universal da História" (faixa A: marca muito conhecida, ideia que parece falsa, material suficiente para 1 min e para a Parte 2). Não descartada: sem política/saúde/promessa financeira, sem necessidade de inventar dado, dá para esconder a empresa sem citar marca de terceiros, e sobra informação nova para a Parte 2 (nome do fundador, nacionalidade, número de pessoas na Corrida do Ouro, citação completa do garimpeiro, citação de Yves Saint-Laurent, dado de "1 bilhão de peças por geração").

## Regra de prioridade aplicada (MODELO NOVO DO INSTAGRAM, 12/12/2026)

A instrução da rotina pedia 3 opções (A/B/C) na Parte 1. O manual `PRODUCAO_NOTURNA.md` tem uma regra mais recente (12/12/2026) que **tem prioridade explícita** e remove as 3 opções do Instagram (CTA simples "Comenta que eu te conto a resposta no direct."), mantendo as opções só na Parte 1 do TikTok. Decisão (regra mais conservadora = seguir o manual vigente): Instagram sem A/B/C, TikTok Parte 1 com A/B/C — as 3 opções pedidas aparecem, só que no lugar certo segundo a regra mais nova.

## Categoria escondida

Nenhuma palavra de categoria (calça, jeans, roupa, vestuário, moda, costura) na narração, nas cenas ou nas legendas da Parte 1 (Instagram e TikTok). "Lona"/"barracas" são o material de origem (a reviravolta da história), não a categoria final, e por isso podem aparecer. Opções A/B/C (TikTok) e Parte 2 podem revelar a empresa e a categoria.

## Dado atual pesquisado (regra de 10/12/2026)

- **Frase**: "Hoje, a marca fatura mais de seis bilhões de dólares por ano." (Parte 1) / "Hoje, a Levi Strauss & Co. fatura mais de 6 bilhões de dólares por ano." (resposta do direct).
- **Valor**: receita líquida (net revenues) de US$ 6,355 bilhões no ano fiscal de 2024 (encerrado em 1º/12/2024).
- **Fonte**: Levi Strauss & Co., comunicado oficial de resultados do 4º trimestre e do ano fiscal de 2024, via Business Wire, divulgado em 29/01/2025 ("Levi Strauss & Co. Reports Strong Fourth Quarter Results").
- A frase do `.md` ("1 bilhão de jeans vendidos por geração") não tem ano e não foi encontrada fonte confiável e datada para um número de unidades vendidas hoje; por isso ficou só como fato histórico do livro na Parte 2 ("a marca já chegou a vender..."), sem a palavra "hoje".
- A pesquisa também achou "~120 países" no site institucional da Levi Strauss & Co., mas sem data na página; não foi usado por falta de data confiável (regra: sem fonte datada, não vira dado "de hoje").

## Checagem de fatos

`node scripts/checar_fatos.mjs 37 <arquivo>` rodado nos roteiros e em todos os textos de entrega. Avisos esperados (conferidos à mão):
- "19" (século 19 vs. "XIX" no `.md`) e "1873" — ok, mesma informação.
- "6" / "seis bilhões de dólares" / "DADO DATADO" na frase do faturamento — dado atual pesquisado (ver acima), registrado aqui.
- "Levis" / "Lee" / "Wrangler" — nomes das 3 opções (Parte 1 TikTok) e da revelação (Parte 2); não aparecem literalmente no `.md` porque são o nome comercial da marca e duas concorrentes reais e conhecidas no Brasil (regra da etapa 4A), não dados inventados do livro.
- "Parte" (na legenda do TikTok) — falso positivo do checador (a palavra "Parte" do CTA "Parte 2", não é nome de empresa).
Nenhum aviso fora dessa lista.

## Opções A/B/C (TikTok Parte 1)

A) Levi's (correta) · B) Lee · C) Wrangler — três marcas de calças/jeans reais e conhecidas no Brasil, só o nome, nada inventado sobre as erradas. Posição da correta: A (a entrada mais recente do `producao.json` com `correta` preenchida usava B, antes disso C; alternando para não repetir).

## O que a Parte 2 traz de novo (não repetido da Parte 1)

Nome do protagonista (Levi Strauss) e nacionalidade (imigrante bávaro); escala da Corrida do Ouro (mais de 300 mil pessoas); citação completa do garimpeiro ("O senhor tem calças?..."); o ano 1873 é retomado só de passagem (já contado na Parte 1); fato de que a marca já chegou a vender mais de 1 bilhão de peças por geração (histórico, sem "hoje" — sem fonte datada para o dado atual, ver acima); citação completa de Yves Saint-Laurent; revelação do nome da marca (Levi's) e do produto (calças/jeans), proibidos na Parte 1.

## Roteiro Parte 1 (Instagram e TikTok)

Ver `roteiros/anonima_levistrauss.md` (tabela frase a frase com origem no `.md`, contagem de palavras e checagem). 148 palavras com o CTA provisório (152 com o CTA final de 13 palavras no TikTok); narração termina em 52,4 s (base) / 53,98 s (TikTok, CTA trocado).

## Roteiro Parte 2 (TikTok)

Falas em `roteiros/parte2_levistrauss-falas.txt`. 164 palavras; voz gerada 2 vezes (50,0 s na primeira, curta demais; 58,8 s na segunda, com uma frase extra sobre os estilistas) e depois ajustada por velocidade (fator 1,069, dentro do limite de 1,08) para 55,0 s, sem gastar uma 3ª geração de voz.

## Dúvidas / pontos de atenção para o usuário

1. Confirmar se a decisão de manter as 3 opções só no TikTok (e não no Instagram) está de acordo — é o que o manual vigente manda, mas a instrução da rotina pedia nas duas Partes 1.
2. A capa reaproveita a cena do alfaiate duvidando (frase-pista "Ele duvidou. / Virou um ícone.") — conferir se o personagem do alfaiate não parece genérico demais.
3. Pronúncia de "Levi Strauss" e "Yves Saint-Laurent" pela voz Lucas: ouvir com atenção (nomes estrangeiros).

## Crédito do ElevenLabs

Antes desta produção: 116.449 caracteres restantes. Depois (Parte 1 + Parte 2 + CTA do TikTok): 115.306 caracteres restantes (plano Creator, renova em 07/01/2027).
