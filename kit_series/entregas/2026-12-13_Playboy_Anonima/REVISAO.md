# REVISAO — Playboy / Hugh Hefner (Anônima + TikTok), produção noturna 2 de 13/12/2026

## História escolhida
`node scripts/proxima_historia.mjs anonima` indicou a história 78 — **Hugh Hefner / Playboy** (`oportunidades-disfarçadas/historias/78-playboy.md`), já pulando a história da primeira sessão da noite (Toyota/Lexus, entregue em `entregas/2026-12-13_ToyotaLexus_*`). Faixa A, potencial e reconhecimento altos, material de 227 palavras — passou nos critérios de descarte (não é tema de política/saúde/promessa financeira; não exige inventar dado; sobra bastante informação nova para a Parte 2: nome de Hefner, nome da revista anterior, nome da revista rejeitada, as opções de nome descartadas, nome da modelo, citação de Hefner).

## Observação de conteúdo
O tema (fundação da revista Playboy) é tratado como história de negócio: crise de nome, contratação de uma modelo para a capa, mercado editorial. Nenhuma cena ou texto traz nudez ou insinuação sexual — ilustração plana, family-safe, no mesmo padrão já usado para Victoria's Secret. Na Parte 1 o nome da modelo (Marilyn Monroe) foi deixado de fora de propósito, mesmo sendo dado do `.md`: juntar "primeira capa da Playboy" a "Marilyn Monroe" entregaria a resposta por trivia famosa antes da hora. Ela é revelada na Parte 2.

## Roteiro Parte 1 (Instagram + TikTok Parte 1)
Arquivo: `roteiros/anonima_playboy.md` (tabela de frases com origem no `.md`) e `roteiros/anonima_playboy-falas.txt`.
- 160 palavras, narração terminando em 55,4 s (dentro de 51–56 s) — nenhum ajuste de velocidade necessário (fator 1).
- Estrutura com tensão: isca de curiosidade ("essa revista quase não saiu com esse nome") → quem/onde/desejo (editor de 27 anos, 1953, espaço vazio no mercado) → obstáculo (nome já existia, 24 horas) → virada (amigo sugere o nome, editor hesita, aceita) → resultado com número (69.500 impressos, 54.175 vendidos).
- Nenhum dado "atual" pesquisado na web: a história não envolve faturamento/ranking "de hoje", só resultado histórico (dezembro de 1953 em diante), tratado com "chegou a ser" para não implicar presente.
- `checar_fatos.mjs` só acusou "Estados Unidos" (o `.md` escreve "EUA" — mesmo dado, grafia diferente; falso positivo esperado).
- Nunca revela Playboy, Hefner, a revista anterior (Children's Activities) nem a revista rejeitada (Stag Party) na Parte 1.

## As 3 opções (CTA)
`A) Playboy  B) VIP  C) Status` — revistas masculinas/de celebridades conhecidas no Brasil, de fama parecida. Correta: **A**. A entrada anterior da noite (Toyota/Lexus) tinha a correta em C, então a posição foi alternada.

## Cenas (Parte 1)
`src/cenasPlayboyV2.tsx` — 16 cenas específicas desenhadas com `src/pessoasV2.tsx` (editor e amigo com roupa/cabelo próprios), nunca o boneco genérico: relógio contando 24 horas, banca de revistas com um vão vazio, câmera e notas de dólar, capas-mockup sem nome com título borrado/riscado/aprovado, fábrica de carros (e depois falida) num balão de pensamento, rotativa imprimindo revistas, cartões com os números. Gancho reaproveitado de `QUADROS_BARBIE[0]` (fixo no formato). Still de cada cena revisado (sobreposição com a legenda corrigida em 9 cenas antes do render; ver histórico de commits).

## Capa (Instagram e TikTok Parte 1, cópia)
Cena real do vídeo (o obstáculo "JÁ EXISTE!", `CenaNomeOcupado`), dentro do `PainelCena`. Frase-pista testada: "Quase não teve nome" (escolhida), "Editor driblou a crise", "O nome por um triz" — a primeira foi a mais forte e não entrega a empresa. `src/CapasPlayboy.tsx`.

## Parte 1 TikTok
CTA trocado por `cta_tiktok.mjs --clipe=cta_opcoes_tt` (162 palavras, 56,79 s → acima do limite de 56,7 s) + `ajustar_tt.mjs` (acelerado 1,0052x, 56,50 s). Card final de 4,5 s. `src/VideoPlayboyV2.tsx` (`AnonimaPlayboyV2TT`).

## Duração do Instagram
`_opc.json` (CTA com as 3 opções) terminou em 56,375 s; total (56,375+0,5+0,3+3=60,18s) passaria de 60 s. Acelerado 1,01x (`atempo`) só nesse clipe de entrega — não é o fator de ajuste da etapa 3, é um ajuste próprio da etapa 4A — ficando em 55,82 s / total 59,6→60 s. Dentro do limite.

## Roteiro Parte 2 (TikTok)
Arquivo: `roteiros/parte2_playboy-falas.txt`. 147 palavras, 53,2 s (dentro de 52–56,5 s), sem ajuste necessário. Retoma a pista em 1 frase ("lembra do editor que juntou quinhentos dólares...") e revela: nome de Hugh Hefner, nome da revista anterior (Children's Activities), nome da revista rejeitada (Stag Party), as 3 opções de nome descartadas (Top Hat, Bachelor, Gentlemen), a citação completa do amigo sobre a fábrica falida, o nome da modelo (Marilyn Monroe, início de carreira) e a citação de Hefner sobre a revista ser "de estilo de vida, em que o sexo tinha um papel importante" — nenhum desses fatos foi usado na Parte 1. `checar_fatos.mjs` só acusou "Children's" (apóstrofo tratado como separador pelo checador — falso positivo; o nome está no `.md`).
Cenas em `src/cenasPlayboyP2V2.tsx` (14 cenas + card), com o selo "Parte 2" em todas, reaproveitando 3 cenas da Parte 1 (recap, fábrica pensada, fábrica falida) só onde a frase pede a mesma imagem, com cenas novas para os fatos revelados (capa com o nome Playboy, Children's Activities, Stag Party riscado, lista dos nomes descartados, Marilyn Monroe, citação de Hefner). Corrigido durante a revisão: texto "GENTLEMEN" ficava atrás do personagem na cena dos nomes descartados — personagem reposicionado.

## Capa da Parte 2
Mesmo cenário da capa da Parte 1 (`CenaNomeOcupado`, sem nome), frase-pista fixa "A empresa revelada" e faixa "Parte 2: a história completa", conforme regra de 11/12/2026. `src/CapasPlayboy.tsx` (`CapaParte2Playboy`).

## Dúvidas / pontos de atenção para o usuário
- Tema sensível (Playboy): tratado como história de negócio, sem nudez em nenhuma cena; recomendo o usuário confirmar se o tema está alinhado com o posicionamento do perfil antes de aprovar.
- Nenhum dado "atual" pesquisado — não havia faturamento/posição de mercado para atualizar nesta história.
- As opções erradas (VIP, Status) são escolhas minhas por serem revistas masculinas/de celebridades conhecidas no Brasil e de fama parecida; nenhum dado sobre elas foi incluído.

## Crédito ElevenLabs
Antes desta história: 133.949 caracteres restantes. Depois (Parte 1 + Parte 2, ~1.108 caracteres falados no total): **133.557 caracteres restantes** (plano Creator, renova em 07/01/2027).

# Instagram refeito em 13/12/2026 (V3, 2ª rodada): sem pista de público nem de modelo

Pedido do usuário: a V3 anterior ainda era fácil de adivinhar (falava de revista voltada ao público masculino e de modelo). Agora a história é contada como "uma revista famosa dos Estados Unidos que quase ficou sem nome". O TikTok (Parte 1 e Parte 2) continua na versão anterior até o usuário pedir.

- **Hook direto**: "Uma revista famosa quase ficou sem nome." O "Duvido você adivinhar a empresa" é só etiqueta na tela.
- **Sem pista de público**: saíram "público masculino", "modelo", "mulher" e "publicação". Ficam só a categoria ampla (revista), o país e o ano. Cena nova "evitar o risco" (prateleira de capas) no lugar da frase sobre público.
- **Sem as 3 opções**: CTA "Comenta que eu te conto a resposta no direct." Legenda sem A/B/C.
- **Roteiro** `roteiros/anonima_playboy_v3-falas.txt`: 148 palavras, narração até 50,4 s, vídeo de 54,5 s. Fecho: "Ela chegou a ser uma das maiores revistas do mundo." (paráfrase do `.md`, "maior porta-voz do universo masculino", sem a pista).
- **Capa**: "Uma das maiores revistas / quase ficou sem nome" sobre cena real do vídeo.
- **Legenda**: abre com "Uma das maiores revistas do mundo quase ficou sem nome. 😳".
- **Código**: `src/cenasPlayboyV3.tsx`, `src/VideoPlayboyV3.tsx` (composição `AnonimaPlayboyV3`), `src/CapasPlayboy.tsx`.
- **Voz**: ElevenLabs Lucas 0,9, 879 caracteres. Áudio ainda não ouvido.
