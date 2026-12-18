# Revisão - McDonald's (Escada) - 18/12/2026

Sessão 2 (02:11) da produção noturna. Formato Escada (só Instagram), seguindo `kit_series/PRODUCAO_ESCADA.md` e o modelo aprovado do Boticário.

## História
Id 45, faixa A: "McDonald's: A Maior Rede de Fast-Food do Mundo É na Verdade uma Imobiliária" (`oportunidades-disfarçadas/historias/45-mcdonalds-imobiliaria.md`). Escolhida pelo seletor `node scripts/proxima_historia.mjs escada` (a sessão da Anônima, 00:23, já tinha empurrado a história dela — Vespa — para `producao`; o seletor não repetiu).

Por que serve ao Escada: 3 etapas com ponto de virada nomeável (o contrato de 1954, a ideia do sócio financeiro de virar imobiliária, o avião escolhendo terrenos), empresa muito conhecida com número grande e verificável hoje, e cada etapa desenha num lugar concreto (lanchonete/mesa de contrato, mesa com planta de terrenos, pista e mapa dos EUA).

## Roteiro
`roteiros/escada_mcdonalds.md` e `-falas.txt`: 35 frases, 237 palavras, 1.314 caracteres. Tabela frase-a-frase com a seção de origem do `.md` está no próprio roteiro. Nome da empresa, sobrenome dos irmãos donos da lanchonete original, e os nomes de Ray Kroc e do diretor financeiro (fundadores ligados à marca) ficaram de fora do vídeo inteiro; só "McDonald's" aparece, na última frase. "Lanchonete", "franquia" e "Califórnia" entraram porque são o enredo (igual a "farmácia" e "aeroporto" no Boticário).

`checar_fatos.mjs` avisou 4 itens, todos esperados: número 140, número 2025, número 139 (dados atuais pesquisados hoje, ver abaixo) e o nome "McDonalds" (grafia sem apóstrofo no `.md`; o vídeo usa "McDonald's", correto).

## Dados atuais e fontes (regra DADOS ATUAIS)
- **Gancho ("quase 140 bilhões de dólares")**: vendas globais do sistema (systemwide sales) do McDonald's em 2025 foram de mais de US$ 139 bilhões (alta de 7%), segundo o release oficial de resultados do 4º trimestre e do ano fiscal de 2025. Fonte: McDonald's Corporation, "McDonald's Reports Fourth Quarter and Full Year 2025 Results" (corporate.mcdonalds.com/content/mcdonalds/corpmcd/our-stories/article/Q4-full-year-2025-results.html), divulgado em 11/02/2026; corroborado por cobertura da Reuters/Yahoo Finance e Barchart do mesmo dia. Pesquisado em 18/12/2026.
- Regra do "quase N": 139 está logo abaixo de 140 (menos de 1% de diferença), por isso "quase 140" no gancho e "mais de 139 bilhões" na revelação — mesmo critério usado no Boticário (38,1 → "quase 40").
- É vendas do SISTEMA global (todas as lojas, franqueadas e próprias), não a receita líquida da empresa (bem menor, ~US$ 26 bi). A narração diz "as lojas do mundo todo venderam", sem usar a palavra "faturamento" da empresa, para não confundir os dois números.
- **Não usados**: valor de mercado (ações) — pesquisei, mas as fontes de 2025/2026 divergem muito (entre US$ 185 bi e US$ 233 bi dependendo do mês e da fonte), então, pela regra, não usei. Número de lojas hoje (45.356 lojas no fim de 2025, segundo o 10-K e o relatório "Restaurants by Market 2025" da própria McDonald's) foi pesquisado mas não entrou no roteiro — o `.md` não tem um número de lojas de época para comparar, e a Escada não precisa de dois dados atuais.
- O fato de a empresa "ser uma das maiores proprietárias de imóveis do mundo" é o próprio fato-surpresa do `.md` (não uma métrica "hoje" pesquisada) e ficou qualitativo na narração ("você vira dono de terrenos também"), sem número de ranking, porque não achei fonte confiável e recente que confirme uma posição específica (ex.: "maior do mundo") — só menções sem fonte clara.

## Mudanças em relação ao `.md`
Nenhuma mudança de fato. O `.md` não dá o ano exato do contrato ruim além de "1954" e "1960" (usados), nem nomes de lugares além de "Califórnia" (usado). A ideia da imobiliária, o avião procurando terrenos perto de escolas/igrejas/bairros, e a citação de Ray Kroc vieram todos do `.md`, só não citamos os nomes próprios (Ray Kroc, Harry Sonneborn) para não entregar a empresa antes da hora.

## Design
Mundo contínuo em `src/EscadaMundoMcdonalds.tsx` (não alterei `EscadaMundo.tsx` nem `escadaLib.tsx`; usei peças de lá: `Pop`, `Sobre`, `Rotulo`, `Nuvem`, `Casinha`, `Chao`). Layout: lanchonete de origem (x=500) → mesa do contrato/ideia (x=890, mesmo lugar, papel troca de contrato pra planta de terrenos) → pista e avião (x=2050-2550, fora do campo de câmera das etapas 1-2 de propósito, pra não aparecer antes da hora) → mapa dos EUA com 4 pinos (escolas/igrejas/bairros) → volta à lanchonete original, agora cercada de 4 clones (franquias). Pessoas próprias por papel: você (protagonista, terno azul-marinho, mesmo visual do início ao fim), 2 donos da lanchonete, o sócio (óculos, suéter verde), um franqueado. Rótulo amarelo em cada virada; cartões de número na tela para o gancho e a revelação.

Conferido com `stills_multi.mjs` (35 cenas, 2 rodadas): na primeira rodada corrigi o letreiro "LANCHONETE" que estourava a placa, dois "vocês" aparecendo ao mesmo tempo na cena do contrato, o avião aparecendo cedo demais no fundo das cenas 16-18 (empurrei a pista pra x=2050+, fora do alcance da câmera das etapas 1-2), pilha de moedas confusa (troquei por cartão "98%" / etiqueta "pra você" e "x5"), e 3 rótulos de virada cortados na borda direita da tela (texto longo demais pro tamanho de fonte padrão — reduzi a fonte desses rótulos e encurtei um pouco o texto do rótulo da etapa 3, só na tela; a narração não mudou). Depois da correção, as 35 cenas e os quadros de pausa/revelação do vídeo final foram conferidos de novo.

## Voz e pausas
`escada_mcdonalds` gerado com a voz Lucas 0,9 (1.314 caracteres, narração de 78,4 s). Pausas de 0,5 s aplicadas com `pausas.mjs` depois das frases 4 (gancho), 12, 18, 23 e 31 (rótulos de virada) e 26 (pergunta da falsa conclusão) — 6 pausas, resultando em `escada_mcdonalds_p` com a narração terminando em 81,4 s.

## Vídeo
Composição `EscadaMcdonalds` (`src/VideoMcdonaldsEscada.tsx`), registrada em `src/Root.tsx`. Total: 85,5 s (81,436 + 0,5 + 0,3 + 3 de card, arredondado pra cima em 0,5 s). Dentro da faixa de 70 a 90 s. Loudnorm aplicado (`-16 LUFS`). Vídeo comprimido para o Drive em CRF 32 (`McDonalds_Escada_video.mp4`, ~3,9 MB).

## Capa
`src/CapasMcdonaldsEscada.tsx`, modelo `CapasEscadaBoticario.tsx`. Frase-pista "Empresa de quase / 140 bilhões", cena congelada no fim da cena 12 (o rótulo "esse é o contrato que quase te quebra" ainda na tela).

## Checagem de fatos
`checar_fatos.mjs` no roteiro e na legenda: avisos apenas para 140, 2025, 139 (dados atuais documentados acima) e a grafia "McDonald's" — todos esperados.

## Crédito de voz que sobrou
Antes desta história: 121.207 caracteres restantes (checado com `credito_elevenlabs.mjs`, plano Creator, renova em 07/01/2027). Esta história gastou 1.314 caracteres de voz (1 geração, sem geração extra).

## Pontos para o Arthur avaliar
- Dado do gancho é "vendas do sistema global" (todas as lojas), não a receita contábil da empresa (bem menor) — a narração deixa isso claro ("as lojas do mundo todo venderam"), mas vale conferir se o termo ficou claro o suficiente.
- Não há um número de posição "hoje" (tipo "a maior rede do mundo") porque as fontes encontradas para ranking não eram confiáveis o bastante; o fato da imobiliária ficou só qualitativo.
- Esta é a primeira vez que o mundo da Escada mistura dois cenários distantes (lanchonete e pista/mapa dos EUA) numa única câmera; vale conferir se a transição de câmera entre as etapas 2 e 3 (mesa → avião) ficou clara no vídeo final, e não só nos stills.
- Áudio do vídeo final ainda não foi ouvido por um humano (só os tempos de pausa e a duração foram conferidos).
