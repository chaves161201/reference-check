# Revisão — Bill Gates / Microsoft / IBM (história 144), Produção noturna 2026-12-19

## História escolhida e por quê
Seletor (`scripts/proxima_historia.mjs anonima`) sugeriu a história 144 (Bill Gates / Microsoft / IBM), faixa A: marca muito conhecida, ideia que parece falsa (Gates blefar duas vezes — primeiro inventando que tinha o sistema operacional, depois comprando-o de outra pessoa) e material de sobra (195 palavras no `.md`) para separar bem o que vai na Parte 1 (esconder a identidade) do que fica para a Parte 2 (nomes, citação, dado atual). Nenhuma história foi descartada nesta sessão antes desta.

## Conflito de regras resolvido (documentado conforme o passo 10 do manual: "decida pela regra mais conservadora e registre aqui")
A instrução da rotina (texto antigo, de 11/12/2026) pedia 3 opções A/B/C também no Instagram. O `PRODUCAO_NOTURNA.md` tem uma regra mais nova (12/12/2026, "MODELO NOVO DO INSTAGRAM") que diz explicitamente ter PRIORIDADE sobre qualquer item anterior que peça as 3 opções no Instagram, e todas as entregas desde então (Gillette, Starbucks, Bic, O Boticário, McDonald's, Kleenex, Liquid Paper) seguiram o modelo novo: Instagram sem opções (CTA direto), opções A/B/C só na Parte 1 do TikTok. Segui o mesmo padrão aqui, por ser a regra vigente e mais recente.

## Roteiro Parte 1 (Instagram + TikTok Parte 1)
Ver `roteiros/anonima_gates.md` (tabela frase a frase com origem no `.md`) e `roteiros/anonima_gates-falas.txt`. 165 palavras (156 de narração + 9 do CTA). Duas gerações de voz: a primeira (147 palavras) ficou em 46,3 s, curta demais; em vez de desacelerar além do permitido (fator ficaria abaixo de 0,92), acrescentei duas frases com material do `.md` ainda não usado ("Foi chamado de sortudo. Mas tinha enxergado o que quase ninguém via: que programas também eram um produto."), chegando a 54,335 s. Total do vídeo: 58,5 s.

Categoria escondida o tempo todo (nunca "sistema operacional", "software", "computador" nem "programa"); a Apple, citada no `.md` só como contexto da IBM, nunca aparece na Parte 1 porque é uma das 3 opções do TikTok.

## Roteiro Parte 2 (TikTok)
Ver `roteiros/parte2_gates.md` e `roteiros/parte2_gates-falas.txt`. 157 palavras (148 de narração + 9 do CTA). Geração de voz ficou em 51,7 s; desacelerada em 0,9315x (dentro da faixa permitida 0,92–1,08, alvo 55,5 s) para 55,538 s.

**Informação nova em relação à Parte 1** (regra de não repetir fatos): os nomes Bill Gates, IBM, Microsoft e MS-DOS; a rivalidade com a Apple (IBM queria lançar o PC antes que a Apple dominasse); a citação completa e exata do executivo da IBM ("Como os nossos lucros estão na venda dos computadores e não nesse negócio de software, tudo bem."); a frase "um dos maiores erros estratégicos do mundo corporativo" (guardada de propósito para cá, não usada na Parte 1); o dado atual de capitalização de mercado.

## Dados atuais pesquisados hoje (18-19/12/2026)
- **Patrimônio de Bill Gates**: o `.md` cita "fortuna avaliada em US$100 bilhões" sem indicar o ano, então mantive como "chegou a valer" (passado, sem data), conforme a regra de dados sem ano. Pesquisei o valor de hoje: Forbes, cerca de US$ 105–106 bilhões (estimativa "em tempo real", ~27/07/2026, a fonte mais recente que encontrei — fontes de meados/2026 divergem entre 105,6 e 119 bi; usei a mais conservadora e mais bem sustentada, ~105-106 bi). Fonte: explicativo citando a Forbes (não achei a página oficial da Forbes com data de dezembro/2026). Frase na narração (Parte 1 e Parte 2): "Hoje, segundo a Forbes, são mais de 105 bilhões de dólares." / "Hoje, a empresa vale mais de 4 trilhões de dólares."
- **Capitalização de mercado da Microsoft** (usada só na Parte 2): cerca de US$ 4 trilhões (CryptoBriefing, citando fechamento de 12/10/2026 em US$ 4,02 tri; companiesmarketcap.com, ~US$ 3,9-4,0 tri em outubro/2026). As fontes de 2026 variam bastante ao longo do ano (chegou a cair para ~2,7 tri em abril/2026 e subir para ~4 tri em outubro), então usei "mais de 4 trilhões" como número conservador e redondo, do dado mais recente encontrado.
- Pesquisa feita via WebSearch (modo standard); não há fonte única e definitiva de dezembro/2026 para nenhum dos dois números — o usuário pode querer conferir antes de aprovar, dado que o patrimônio de Gates em particular tem estimativas bem divergentes entre si (105 a 119 bi conforme a fonte).

## Checagem de fatos (`checar_fatos.mjs`)
Rodado em todos os roteiros e textos. Avisos esperados e já explicados acima: "DADO DATADO" nas frases dos dados atuais (105 bi e 4 tri, sem ano no `.md`); "nome Google" e "nome Parte" na legenda da Parte 1 do TikTok (decoy e referência à Parte 2, ambos esperados). Nenhum outro aviso.

## 3 opções (TikTok Parte 1)
A: Apple, B: Google, C: Microsoft (certa). Alternando da entrada anterior mais recente no `producao.json` (Gillette, correta em A) — esta ficou em C.

## Crédito ElevenLabs
Antes desta história: 35.042 caracteres usados de 155.671. Depois: 36.245 usados (restam 119.426). Renova em 2027-01-07.

## Dúvidas para o usuário
- Conferir os dois números de "dado atual" (patrimônio do Gates e valor de mercado da Microsoft) antes de aprovar — as fontes de 2026 variam bastante e não encontrei uma única fonte oficial com data de dezembro/2026 para nenhum dos dois.
