# REVISAO — Bette Graham / Liquid Paper (história 82)

Produção noturna 2026-12-18 (sessão 00:23, formato Anônima).

## Decisão de processo registrada (prioridade das regras)
A rotina agendada pede 3 opções A/B/C também no Instagram, mas essa instrução é anterior à regra "MODELO NOVO DO INSTAGRAM" (12/12/2026), que se declara explicitamente prioritária sobre qualquer item anterior que diga o contrário. Segui o manual atual: Instagram Parte 1 SEM as 3 opções (CTA "Comenta que eu te conto a resposta no direct.", voz base direto, sem gerar `_opc`). TikTok Parte 1 mantém as 3 opções A/B/C (CTA "Comenta A, B ou C. A resposta está na Parte 2.").

## História escolhida e por quê
Seletor automático (`scripts/proxima_historia.mjs anonima`) indicou de primeira a história 82 (Bette Graham / Liquid Paper / Mistake Out Company), faixa A, reconhecimento alto, ideia passa como falsa ("o corretivo que está em qualquer papelaria do mundo nasceu de tinta de parede e cola, misturadas por uma secretária numa noite qualquer"). Material do `.md` (198 palavras) suficiente para separar Parte 1 (sem nomes) e Parte 2 (nome da pessoa, da empresa e do produto, detalhe de fabricação, comprador). Não foi necessário descartar nenhuma história nesta sessão.

## Roteiro — Parte 1 (Instagram + TikTok)
Tabela completa com a origem de cada frase em `roteiros/anonima_liquidpaper.md`. 150 palavras (inclui o CTA fixo "Comenta que eu te conto a resposta no direct.", 9 palavras, já definitivo — não provisório, conforme o MODELO NOVO). `checar_fatos.mjs 82`: ok, nenhum aviso.

Categoria escondida: nunca usamos "corretivo", "papelaria", "frasco de corretivo" nem o nome do produto/empresa; a narração descreve só a ação (misturar tinta branca de parede com cola de papel, cobrir o erro com um pincel). Nada identificável em tela (sem rótulo, sem marca), exceto a cena de opções do TikTok. Cidade (Dallas) foi reservada para a Parte 2 e para a resposta do direct, por decisão conservadora: embora o `.md` já cite "Dallas" nas Pistas Progressivas, achei mais seguro não citar nome de cidade nenhum na Parte 1 (regra 3 do MODELO NOVO fala em não identificar "nem o nome da cidade").

Pesquisa DADOS ATUAIS (WebSearch, 18/12/2026): esta história não tem nenhuma afirmação no presente sobre faturamento, ranking ou posição de mercado no `.md` — só uma transação histórica pontual (venda de 1979, já com ano). Por isso a regra DADOS ATUAIS não exigiu pesquisa de atualização para a narração. Pesquisei mesmo assim "Liquid Paper dono atual" por transparência: a marca pertence hoje à Newell Brands (comprou em 2000, segundo página oficial da marca e material de varejo). Esse dado NÃO entrou no roteiro nem na legenda: não está no `.md` e não é dado financeiro/de posição coberto pela exceção (é um fato histórico de propriedade adicional) — registrado aqui só para o usuário.

Duração da voz: 50,8 s na primeira (e única) geração — abaixo da faixa de 51–56 s. Ajuste de duração sem gerar de novo (fator = 50,759/54 = 0,94, dentro de 0,92–1,08): áudio desacelerado para 54,0 s. Sem necessidade de segunda geração.

## Opções (cena final do TikTok)
A) BIC · B) **Liquid Paper (correta)** · C) Mercur — duas marcas de material de escritório/corretivo conhecidas no Brasil, fama parecida. Posição da correta alternada em relação à última produção (Kleenex, 2026-12-17, correta era "A").

## Roteiro — Parte 2 (TikTok)
`roteiros/parte2_liquidpaper-falas.txt`, 157 palavras de narração + CTA fixo ("Salva e comenta..."). Informação nova (não usada na Parte 1): nome completo (Bette Graham), cidade (Dallas), nome da empresa fundada (Mistake Out Company, 1956), detalhe do processo de fabricação manual (mistura, frascos, rótulo, selagem à mão), a frase do livro ("a amiga número um das secretárias") e o nome do comprador (Gillette, 1979). `checar_fatos.mjs 82`: ok, nenhum aviso.

Voz gerada em 54,3 s — dentro da faixa (52–56,5 s) — sem necessidade de ajuste nem segunda geração.

## Checagem de fatos
`checar_fatos.mjs 82` nos textos finais: aviso "nome BIC, nome Mercur, nome Parte" na legenda do TikTok Parte 1 — esperado, são as duas opções erradas (marcas reais, não vêm do `.md`, conforme a regra das 3 opções) e a referência à "Parte 2". Nenhum outro aviso em nenhum texto. Nenhum dado financeiro ou de posição numérica foi inventado; o único número usado além dos anos (1950, 1956, 1979) é o valor da venda (47,5 milhões de dólares), que vem literalmente do `.md`.

## Ilustração e verificação por still
Cenas específicas por frase (máquina de escrever genérica, papéis amassados, relógio de madrugada, lata de tinta e frasco de cola, pincel cobrindo o erro, garrafinhas do produto, cofrinho quebrado, fábrica/garagem, prédio de uma "gigante" genérica, aperto de mãos com cartão de venda), com personagens de `src/pessoasV2.tsx` (Bette e duas colegas com cores e cabelos próprios) — nunca o `Personagem` genérico em cenário vazio. Gerei um still de cada uma das 15 cenas da Parte 1 e das 13 da Parte 2, montei folhas de contato e corrigi, antes do render: (1) vários personagens com a cabeça encostando na faixa da legenda (ajustei a posição vertical de quase todos os `Pessoa` e dos objetos de apoio para ficarem acima da faixa, y ≈ 320–1200); (2) a cena "funcionou tão bem" reaproveitava por engano a folha com o X vermelho do erro — troquei por uma folha corrigida (sem X); (3) os objetos da cena "tinta + cola" e a garrafinha da cena "colegas pedem" estavam escondidos atrás da legenda — reposicionados; (4) a garrafa da revelação da Parte 2 ("Era o Liquid Paper") estava pequena demais — aumentada para ser o centro visual da cena. Repeti os stills depois de cada ajuste até ficarem limpos.

## Dúvidas / pontos de atenção para o usuário
- Nenhuma discrepância bloqueante encontrada. O risco de reconhecimento é baixo: a mistura "tinta de parede + cola" é bem menos óbvia do que o produto final, então a Parte 1 deve manter a curiosidade até o fim.
- Dado de propriedade atual da marca (Newell Brands, desde 2000) pesquisado mas intencionalmente deixado fora do vídeo — ver seção de pesquisa acima.

## Crédito ElevenLabs
Início da sessão: 33.686 usados / 155.671 (restavam 121.985). Fim: 34.464 usados (restam 121.207). Gasto total: 778 caracteres (1 geração da Parte 1 + 1 geração da Parte 2). O clipe de CTA do TikTok (`cta_opcoes_tt`) já existia no repositório e foi reaproveitado (`--reusar`), sem gasto.
