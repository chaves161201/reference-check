# Revisão — Casas Bahia (Escada), produção noturna 20/12/2026, sessão 02:11

## História e por quê
Seletor (`node scripts/proxima_historia.mjs escada`) escolheu a história 34, Samuel Klein / Casas Bahia (`oportunidades-disfarçadas/historias/34-casas-bahia.md`), faixa A, reconhecimento alto, muito material. Serve ao formato Escada: jornada em 5 etapas com pontos de virada nomeáveis (o mascate recusado → a informação que ninguém tinha → a loja que aceita todo mundo → a fila que vira propaganda → a filial que não para), empresa muito conhecida no Brasil, cada etapa desenhável num lugar (rua, lojinha, mapa do Brasil). Não tinha saído em nenhum outro formato ainda (conferido no `producao.json`).

## Roteiro frase a frase (seção de origem)
Ver `kit_series/roteiros/escada_casasbahia.md` para a tabela completa frase a frase com a seção do `.md` de origem de cada uma. Resumo: 40 cenas, 255 palavras, narração de 84,6 s com as pausas (antes das pausas, 81,1 s).

## Dados pesquisados hoje (DADOS ATUAIS)
- **Frase do gancho/revelação**: "quase 30 bilhões de reais em vendas" / "Em 2025, o grupo chegou a quase 30 bilhões de reais em vendas."
- **Valor exato**: receita operacional líquida de 2025 do Grupo Casas Bahia (BHIA3) = R$ 29,197 bilhões (alta de 7,3% sobre 2024, R$ 27,206 bilhões). "Quase 30 bilhões" está correto pela regra (valor real logo abaixo de 30).
- **Fonte**: release de resultados do 4T25/ano de 2025 do Grupo Casas Bahia, divulgado em 12/03/2026, noticiado por mercadoeconsumo.com.br ("Casas Bahia reduz prejuízo em 82,5% no 4º trimestre com avanço da receita", 12/03/2026) e confirmado nos documentos de RI da companhia (api.mziq.com). Data da fonte: 12/03/2026 (resultado do ano de 2025, pesquisado hoje, 20/12/2026, portanto dentro dos últimos 2 anos).
- **Dado que NÃO usei**: número atual de lojas. Fontes de hoje divergem (1.042 lojas no fim de 2025 segundo um levantamento, 1.064/1.076 segundo outras) — pela regra DADOS ATUAIS, quando as fontes divergem, não uso o dado; fiquei só com o fato histórico do `.md` ("560 lojas em dez estados" etc., que não entrou no roteiro final porque o `.md` não dava um ano explícito pra esse número no corpo da história central, então preferi não usar nenhum dado de posição atual e manter o roteiro só com a receita, que tem fonte sólida e sem divergência).
- **Nota de contexto, para o Arthur avaliar**: a pesquisa também mostrou que o Grupo Casas Bahia está em dificuldade financeira recente (prejuízo em todos os trimestres de 2025, pedido de recuperação judicial em agosto de 2026, fechamento de centenas de lojas). O vídeo usa só o dado de RECEITA (crescente, real, com fonte), que é precisamente o que a regra pede — não um retrato da saúde financeira geral da empresa. Achei que mencionar a crise sairia do escopo do formato (o vídeo é sobre a origem, não sobre o presente da empresa) e o `.md` não trata disso, mas registro aqui para o Arthur decidir se tem algum desconforto em usar "quase 30 bilhões em vendas" como gancho de sucesso sem mencionar a reestruturação atual.

## Mudanças em relação ao `.md`
- O `.md` não detalha a reação dos outros lojistas; a cena do "comércio inteiro vira as costas" (frase 11) foi ilustrada com um lojista e um carimbo "NÃO", inferência direta da frase do `.md` ("Os comerciantes os rejeitavam... não podiam comprar a prazo"), sem inventar fato novo.
- As frases 29-31 (fila na porta, boca a boca, sem anúncio) são inferência direta do resultado descrito no `.md` ("Os nordestinos invadiram a loja. Klein foi forçado a abrir filiais rapidamente") — nenhum fato novo, só dramatização visual do que o texto já afirma.
- Não usei o número de lojas/funcionários/clientes do `.md` (560 lojas, 57 mil funcionários, 16 milhões de clientes, 20% da produção de eletrônicos) porque são todos sem ano explícito de referência no texto corrido da história e o roteiro ficou mais limpo com só a receita pesquisada hoje como fechamento.

## Pausas usadas
0,5 s depois das frases 4 (gancho), 12 ("esse é o cliente que ninguém quer"), 17 ("essa é a informação que ninguém tinha"), 23 ("essa é a loja que aceita todo mundo"), 27 (pergunta da falsa conclusão), 32 ("essa é a fila que vira propaganda") e 36 ("essa é a filial que não para"). Sem pausa extra na revelação final (40). Duração final com pausas: 84,629 s.

## Checagem de fatos
`node scripts/checar_fatos.mjs 34 roteiros/escada_casasbahia-falas.txt` → só acusou "número 2025" (dado pesquisado hoje, documentado acima). `checar_fatos.mjs` na legenda → acusou "2025" e "BHIA" (ticker da fonte), ambos esperados e documentados acima.

## QA visual (stills)
Gerei folhas de contato de todas as 40 cenas (`scripts/stills_multi.mjs`) e revi cada uma antes de renderizar. Corrigi dois problemas reais encontrados nessa revisão:
1. A placa "CASAS BAHIA" na fachada da loja estava aparecendo uma frase cedo demais (a partir da frase 39, "tudo nasceu de um cliente que ninguém queria", em vez de só na frase 40 da revelação). Corrigido para só aparecer a partir da frase 40.
2. O rótulo "Essa é a informação que ninguém tinha" estourava a borda direita da tela no tamanho de fonte padrão do componente `Rotulo`. Troquei por um `Etq` com fonte menor (42) que cabe inteiro.
3. Os selos de "setenta por cento paga certinho" ficavam parcialmente escondidos atrás do seu próprio personagem. Movi pra cima da cabeça dele, bem espaçados, e conferi no still final que aparecem os 4 (3 verdes + 1 vazio).

## Ponto para o Arthur avaliar (cena de risco)
Por volta dos 63-64 s ("sem gastar um centavo de anúncio"), a cena acumula o grupo da fila (3 pessoas) e os vizinhos conversando (mais 2) ao mesmo tempo, com o ícone do anúncio riscado flutuando um pouco alto, logo acima das cabeças — fica um pouco mais cheio/aglomerado do que o planejado, mas não esconde rosto nem a legenda e não é um erro de regra. Vale conferir esse trecho no vídeo final.

## Áudio não ouvido
Não ouvi o áudio final (sessão automatizada, sem reprodução de som). A narração foi gerada pelo `vozes.mjs` (voz Lucas, 0,9) e as pausas aplicadas pelo `pausas.mjs`; o texto e os tempos de palavra foram conferidos pelo JSON gerado, mas o Arthur deve ouvir a faixa final antes de postar.

## Crédito de voz
Usados ~1.671 caracteres (1.416 caracteres de narração + ~255 de margem). Saldo antes desta produção: 117.072 caracteres restantes no plano Creator (renova em 07/01/2027).

## Duração final
88,5 s (narração com pausas 84,629 s + 0,5 s + 0,3 s + 3 s de card), dentro do alvo de 70 a 90 s (e do máximo de 98 s) pedido pelo manual.
