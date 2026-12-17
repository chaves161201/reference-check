# REVISAO — Kimberly-Clark / Kleenex (história 88)

Produção noturna 2026-12-17 (sessão 00:23, formato Anônima).

## Decisão de processo registrada (prioridade das regras)
A rotina agendada pede 3 opções A/B/C também no Instagram, mas essa instrução é anterior à regra "MODELO NOVO DO INSTAGRAM" (12/12/2026), que se declara explicitamente prioritária sobre qualquer item anterior que diga o contrário. Segui o manual atual: Instagram Parte 1 SEM as 3 opções (CTA "Comenta que eu te conto a resposta no direct.", voz base direto, sem gerar `_opc`). TikTok Parte 1 mantém as 3 opções A/B/C (CTA "Comenta A, B ou C. A resposta está na Parte 2.").

## História escolhida e por quê
Seletor automático (`scripts/proxima_historia.mjs anonima`) indicou primeiro a história 110 (Louis Vuitton), que descartei: o `.md` não tem fatos suficientes (sem ano de fundação, números ou citação) para sustentar uma Parte 2 com informação nova, e a regra DADOS ATUAIS não cobre dados biográficos/históricos básicos (só financeiro/posição). Registrado em `producao.json` como `"etapa": "descartada"`.
Segunda tentativa: história 88 (Kimberly-Clark / Kleenex), faixa A, reconhecimento alto, ideia passa como falsa ("o lenço de papel mais famoso do mundo não foi criado para o nariz"), material suficiente para separar Parte 1 (sem nome) e Parte 2 (nome, "Cellucoton", local/quantidade do relançamento, razão psicológica da rejeição, citação do slogan, lição).

**Risco registrado de propósito (julgamento, não bloqueante):** "Kleenex" é uma marca genericizada no Brasil (sinônimo popular de "lenço de papel"), então contar o fato central da história (produto usado para assoar o nariz) pode entregar a resposta a boa parte do público antes do fim. Decidi seguir mesmo assim porque (a) é o fato central da história — sem ele não há "Fato Surpresa" nenhum para contar; (b) o seletor automático já classifica esta história como apta ao formato Anônima (faixa A), o que indica que o sistema de categorização do projeto já pesou esse risco; e (c) o rascunho "Versão Anônima" do próprio `.md` usa o mesmo grau de revelação ("usavam para assoar o nariz... Qual produto é esse?"). Não é um caso de "a empresa só pode ser escondida entregando o nome por outra via" (critério de descarte), porque dá para contar toda a história sem citar texto/produto/marca algum — o risco é de reconhecimento pelo próprio conteúdo da piada, não de vazamento visual ou textual direto.

## Roteiro — Parte 1 (Instagram + TikTok)
Tabela completa com a origem de cada frase em `roteiros/anonima_kleenex.md`. 146 palavras (inclui o CTA fixo "Comenta que eu te conto a resposta no direct.", 9 palavras, já definitivo — não provisório, conforme o MODELO NOVO). `checar_fatos.mjs 88` deu 1 aviso: "DADO DATADO" na frase "Hoje, é um sucesso mundial." — falso positivo revisado manualmente: não é um dado financeiro ou de posição numérica (faturamento, ranking, nº de lojas) sujeito a ficar desatualizado, é a mesma afirmação qualitativa que o próprio `.md` já faz no "Resultado" ("se tornou um dos mais vendidos do mundo"), sem ano associado no livro. Mantive como está.

Categoria escondida: nunca usamos "lenço", "papel", "tecido", "Cellucoton", "Kleenex" ou "Kimberly-Clark"; usamos "produto", "material" e "substituto". Nenhuma marca, logotipo ou produto identificável em tela, exceto a cena de opções do TikTok.

Pesquisa DADOS ATUAIS: busquei "Kleenex vendido em quantos países hoje" antes de escrever o roteiro. Não há número confiável específico do Kleenex (as fontes falam do conjunto de marcas da Kimberly-Clark — mais de 175 países — ou de uma joint-venture de 2025 com a Suzano — mais de 70 mercados —, não do Kleenex isoladamente). Como a regra manda não inventar quando a fonte não é específica/confiável, mantive só a frase qualitativa do livro ("um dos mais vendidos do mundo"), sem número novo.

Duração da voz: 51,2 s na primeira (e única) geração, dentro de 51–56 s — sem precisar de ajuste de velocidade (fator 1, sem segunda geração).

## Opções (cena final do TikTok)
A) **Kleenex (correta)** · B) Scott · C) Snob — três marcas de produtos de papel descartável conhecidas no Brasil, fama parecida. Posição da correta alternada em relação à última produção (McDonald's, 2026-12-16, correta era "B").

## Roteiro — Parte 2 (TikTok)
`roteiros/parte2_kleenex-falas.txt`, 158 palavras de narração + CTA fixo ("Salva e comenta..."). Informação nova (não usada na Parte 1): nome da empresa (Kimberly-Clark) e do produto (Kleenex), nome original do material (Cellucoton), local e quantidade do relançamento (Estados Unidos, caixas de 100 unidades), a razão psicológica da rejeição nas lojas (desperdício no pós-guerra) e a citação completa do slogan de lançamento ("Não ponha um resfriado no bolso. Use Kleenex.").

Voz gerada em 51,78 s — dentro da faixa (~52–56,5 s, levemente abaixo por 0,22 s, sem necessidade de ajuste) — sem segunda geração.

## Checagem de fatos
`checar_fatos.mjs 88` nos textos finais: aviso "nome Scott, nome Snob" na legenda do TikTok Parte 1 — esperado, são as duas opções erradas (marcas reais, não vêm do `.md`, conforme a regra das 3 opções). Aviso "nome Parte" na legenda do TikTok Parte 1 — esperado (citado no manual). Aviso "nome Estados, nome Unidos" no roteiro da Parte 2 — falso positivo: o `.md` usa a abreviação "EUA", a narração usa a forma por extenso "Estados Unidos" (mesmo fato, grafia equivalente). Aviso "DADO DATADO" repetido nos textos que citam "Hoje, é um sucesso mundial" / "um dos mais usados do mundo" — mesma revisão acima (claim qualitativo do livro, sem número ou ranking específico).

Nenhum dado financeiro ou de posição numérica (faturamento, ranking, nº de lojas) foi inventado; os únicos números usados (1920, 100 unidades) vêm literalmente do `.md`.

## Dúvidas / pontos de atenção para o usuário
- Ver o risco de reconhecimento pela genericização da marca "Kleenex" no Brasil, descrito acima — não bloqueante, mas o usuário pode preferir pular esta história numa próxima rodada se achar o desafio fácil demais.
- Capa da Parte 1 ajustada (pista "Virou sucesso" em vez de "Virou sucesso mundial") porque a frase original quebrava em 3 linhas e sobrepunha o painel da cena.
- Duas cenas corrigidas após a verificação por still (Parte 1, cena 4 "substituto macio": elemento flutuante confuso e bandeira cortada na borda direita, substituídos por um rolo de tecido na mão do personagem e uma lâmpada de ideia; Parte 2, cena 5 "caixas de 100": caixas ficaram escondidas atrás da legenda, reposicionadas mais acima).

## Crédito ElevenLabs
Início da sessão: 32.320 usados / 155.671 (restavam 123.351). Fim: 33.122 usados (restam 122.549). Gasto total: 802 caracteres (1 geração da Parte 1 + 1 geração da Parte 2). Os clipes de CTA do TikTok (`cta_opcoes_tt`) já existiam no repositório e foram reaproveitados (`--reusar`), sem gasto.
