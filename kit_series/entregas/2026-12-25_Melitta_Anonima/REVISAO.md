# REVISÃO — Melitta (Anônima + TikTok), produção noturna 2026-12-25 (sessão 00:23)

## História escolhida e por quê
História 76 (`oportunidades-disfarçadas/historias/76-melitta.md`): Melitta Bentz inventou o filtro de café descartável em 1908, em Dresden, por implicância com o marido reclamão. Marca muito conhecida, ideia que soa falsa, boa curva de tensão para a Parte 1 e material suficiente (nome da inventora, cidade, citações do marido, material do filtro) para a Parte 2.

Antes de chegar aqui, duas histórias foram descartadas nesta sessão por falta de material novo para a Parte 2 (ver `producao.json`, entradas 111 e 54):
- **111 — Karl Elsener / Victorinox**: todo o `.md` (notinha de jornal, compra e desmontagem dos canivetes alemães, fábrica, brasão suíço, nome dos pais Victor/Victoria, números finais) é necessário para fechar a Parte 1; sobrava só a lista de ferramentas adicionadas depois (~35 palavras), sem citação nem outros nomes.
- **54 — Coca-Cola / filial alemã (Fanta)**: mesmo problema; sobrava só a entrada nos EUA em 1960 e a etimologia do nome "Fantastic" (~25 palavras).

## Roteiros
Tabela completa frase-a-frase (com a origem de cada frase no `.md`) em `roteiros/anonima_melitta.md` (Parte 1) e `roteiros/parte2_melitta.md` (Parte 2).

- **Parte 1** (153 palavras, narração termina aos 52,57 s): segue o MODELO NOVO DO INSTAGRAM (12/12/2026) — hook "Duvido você adivinhar a empresa" só como etiqueta na tela, abertura direta na aposta ("Um marido chato mudou o mundo"), categoria escondida (nunca "café", "filtro" ou "coador" como substantivo — usei "produto", "preparo", "coar" como verbo genérico), nada identificável em cena, sem as 3 opções no Instagram (CTA "Comenta que eu te conto a resposta no direct.").
- **Parte 1 TikTok**: mesmo vídeo e voz, final trocado pelo clipe fixo `cta_opcoes_tt` (3 opções + "A resposta está na Parte 2."), sem gastar crédito novo.
- **Parte 2** (155 palavras, narração termina aos 53,75 s): revela a inventora (Melitta Bentz), a cidade (Dresden), as citações exatas do marido, o papel mata-borrão, o registro em 1908, e a trajetória financeira pesquisada.

## Checagem de fatos (`checar_fatos.mjs`)
Rodado em todos os roteiros e textos finais. Todos os avisos são esperados e explicados nos próprios arquivos de roteiro (`anonima_melitta.md`, `parte2_melitta.md`):
- Números das DADOS ATUAIS (75, 2023, 149, 2025, 530, 500, 18): pesquisados, não vêm do livro — ver fonte abaixo.
- "Hoje ficou forte." / "hoje ficou forte, agora está fraco...": falso positivo do script — são as citações do marido (dado do `.md`), não uma afirmação de posição atual.
- "número 20" (século 20): aproximação de época, consistente com 1908 citado logo depois.
- "nome Mallory", "nome Walita": as duas opções erradas do CTA (não deveriam estar no `.md` mesmo).
- "nome Parte" na legenda do TikTok Parte 1: esperado (referência à Parte 2 do post).

## Dado atualizado (regra DADOS ATUAIS, 10/12/2026)
O `.md` traz, sem data, "uma das 40 maiores empresas de alimentos e bebidas da Alemanha, presente em 17 países" — tratado como "na época" (regra de dados datados, já que o livro não dá o ano desse dado específico).

Pesquisei hoje a posição atual do grupo. **Fonte**: comunicado oficial da Melitta Group, "Melitta Group preliminary figures 2025" (publicado em melitta-group.com), conforme republicado em inglês por **yumda.com** ("Melitta financial year 2025: Uninterrupted growth despite a persistently difficult environment", datado de março de 2026) e corroborado por reportagens do setor (lebensmittelpraxis.de, "Kaffeegeschäft Melitta steigert Umsatz auf 2,5 Milliarden Euro"; estatística de 2023 via statista.de/relatório anual 2023 da Melitta Group, 2.149 milhões de euros de faturamento). **Dados usados**: faturamento de 2.149 milhões de euros em 2023, subindo para 2,53 bilhões de euros em 2025 (+18%); grupo com cerca de 5.500 funcionários, presente em cerca de 75 países.

**Observação de acesso**: nesta sessão, o `WebFetch` não conseguiu abrir diretamente `melitta-group.com` nem `yumda.com` (domínios fora da rede liberada do ambiente); o dado foi obtido pelo resumo do `WebSearch`, que cita e linka essas fontes. Recomendo ao usuário conferir o comunicado original se quiser o número exato de funcionários/países.

## Opções do CTA (TikTok Parte 1)
A) Mallory — B) Walita — C) **Melitta** (correta). Mallory e Walita são marcas de filtro/eletro de café bem conhecidas no Brasil, do mesmo setor. Posição da certa alternada em relação à última história (Liquid Paper, correta B) — aqui ficou em C.

## Dúvidas / pontos de atenção para o usuário
- A pronúncia de "Melitta" e "Bentz" pela voz Lucas vale a pena conferir (nomes estrangeiros).
- O valor "+75" (Parte 1) e a trajetória 2023→2025 (Parte 2) dependem de uma fonte que não pude abrir diretamente nesta sessão; confirmar se possível.

## Crédito ElevenLabs
Antes desta história: 108.074 caracteres restantes (de 155.671, renova em 2027-01-07). Depois: 107.317 restantes (757 caracteres gastos entre Parte 1 e Parte 2). Nenhum crédito gasto nos CTAs do TikTok (clipes fixos `cta_opcoes_tt` reutilizados).
