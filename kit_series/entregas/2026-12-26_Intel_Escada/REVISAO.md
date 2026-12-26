# Revisão — Intel (Escada), produção noturna 26/12/2026, sessão 02:11

## História e por quê
`node scripts/proxima_historia.mjs escada` indicou de primeira a história 15 (`15-intel.md`, "A pergunta que salvou a Intel"): Andy Grove e Gordon Moore, em meados dos anos 1980, abandonando o negócio de chips de memória (perdendo para concorrentes japoneses) depois de uma pergunta hipotética ("se nos trocassem por um estranho, o que ele faria?"), pivotando pra microprocessadores. Marca muito reconhecida no Brasil (o "Intel Inside" é visual conhecido), feito curto e forte, pistas prontas no livro (faixa A). Não tinha saído em nenhum outro formato (conferido no `producao.json`, chave por empresa). 1ª tentativa, serviu de primeira.

Montei a jornada em 5 etapas a partir de "O Problema" e "A Virada" do `.md` 15: o vale da morte (crise com os concorrentes japoneses) → a pergunta do estranho (o diálogo hipotético) → a porta giratória (a metáfora de "sair e voltar", literal: uma porta giratória de vidro) → o adeus ao negócio antigo (abandonar os chips de memória, trocar a linha pra microprocessadores) → a etiqueta em todo canto (o resultado: o selo em praticamente todo computador do mundo, sem nomear "Intel Inside"). Cada etapa tem um lugar desenhável (fábrica com gráfico caindo, sala de reunião, corredor com porta de vidro, linha de produção, globo) dentro do mesmo complexo industrial — um mundo só, câmera andando da esquerda pra direita e voltando no fim.

**Atenção para o Arthur**: como o roteiro é inteiro em 2ª pessoa ("você"/"seu sócio"), os nomes de Andy Grove e Gordon Moore nunca precisaram aparecer — nem antes nem depois da revelação. Isso evita qualquer risco de citar o nome de um fundador ligado à marca antes da hora.

## Roteiro frase a frase
Ver `kit_series/roteiros/escada_intel.md` (tabela completa, frase a frase, com a seção do `.md` 15 de origem de cada uma, inclusive quais frases são dramatização sem fato novo) e `-falas.txt` para o texto corrido. Resumo: 42 cenas, 253 palavras, 1.390 caracteres, narração de 78,58 s sem pausas (medida pela voz, `escada_intel.mp3`). Pausas de 0,5 s nos pontos de virada: depois das frases 4 (gancho), 10 ("esse é o vale da morte"), 16 ("essa é a pergunta do estranho"), 22 ("essa é a porta giratória"), 25 (pergunta da falsa conclusão), 31 ("esse é o adeus ao negócio antigo") e 38 ("essa é a etiqueta em todo canto"). `escada_intel_p`: narração com pausas até 82,08 s.

## Dados pesquisados hoje (DADOS ATUAIS)
- **Frase do gancho**: "de mais de 50 bilhões de dólares" / **frase da revelação**: "Em 2025, sua empresa faturou mais de 52 bilhões de dólares" (cartão na tela: "52+ BI DE DÓLARES").
- **Valor usado**: receita anual (full-year revenue) da Intel Corporation em 2025, **US$ 52,9 bilhões** (praticamente estável sobre 2024, segundo o próprio release), divulgada no comunicado oficial "Intel Reports Fourth-Quarter and Full-Year 2025 Financial Results", publicado em 22/01/2026 em intc.com (relações com investidores da Intel) e arquivado como exhibit 99.1 na SEC — reproduzido por Business Wire, Seeking Alpha, Nasdaq e Tom's Hardware. Fonte oficial, de 2026 (dentro dos últimos 2 anos, a mais recente disponível: o Q3 2026 trouxe só receita trimestral, não anual).
- **Por que "mais de 52 bilhões" e não "quase N"**: o valor real (52,9 bi) já passa de 52 bilhões e está perto de 53, não "logo abaixo" de um número redondo maior (53 ou 55) a ponto de justificar "quase"; segui o mesmo caminho de Vespa/Jacuzzi/Honda/Lamborghini com "mais de X" em vez de forçar "quase".
- **Dado que considerei e não usei**: o market cap da Intel, que pesquisei e achei MUITO inconsistente entre fontes/datas no mesmo mês (de US$ 180 bi em nov/2025 a mais de US$ 500 bi em ago/2026, por causa da forte alta da ação em 2026) — sem uma leitura "de hoje" confiável e estável, preferi a receita anual (dado de balanço, oficial, estável) para o gancho e a revelação.
- Todo o resto (meados dos anos 1980, a Intel perdendo mercado de chips de memória pros concorrentes japoneses, a citação "vale da morte" de Andy Grove, o diálogo hipotético sobre o CEO de fora, a decisão de abandonar os chips de memória e pivotar pra microprocessadores, o resultado de virar líder mundial, "Intel Inside" em praticamente todo computador do mundo, os japoneses continuando a fabricar chips de memória) vem do `.md` 15.

## Mudanças em relação ao `.md`
- O diálogo real do `.md` ("Se nos mandassem embora e um CEO novo entrasse, o que ele faria?" / "Nos tiraria do negócio de chips." / "Por que a gente não sai pela porta e volta fazendo isso?") virou, em 2ª pessoa e mais curto, "Se nos trocassem por um estranho, o que esse estranho faria?" / "Ele nos tiraria desse negócio." — mesma ideia, sem fato novo, só compactado pra caber no ritmo de 4 a 8 palavras por frase.
- "Esse é o vale da morte" (frase 10) é a citação real de Andy Grove no `.md` ("Estávamos caminhando para o vale da morte"), usada como rótulo de virada.
- "Essa é a porta giratória" (frase 22) é dramatização visual da própria metáfora do `.md` ("sair pela porta e voltar fazendo isso"): desenhei uma porta giratória de vidro literal no corredor, não está descrita assim no `.md`, mas não traz nenhum fato novo.
- "Essa é a etiqueta em todo canto" descreve o "Intel Inside" do `.md` sem usar esse nome (que contém a marca) — fica só "etiqueta"/"selo" genérico, sempre sem texto.
- Não usei os nomes "Andy Grove" nem "Gordon Moore" em nenhum momento (nem depois da revelação): o roteiro inteiro em 2ª pessoa já resolve isso sem precisar nomeá-los.

## Pausas usadas
0,5 s depois das frases 4, 10, 16, 22, 25, 31 e 38 (listadas acima). Sem pausa extra na revelação final (42). Duração da narração com pausas: 82,08 s.

## Checagem de fatos
`node scripts/checar_fatos.mjs 15 roteiros/escada_intel-falas.txt` → acusou "número 50", "número 2025", "número 52" (dados pesquisados hoje, documentados acima; esperado) e "nome Japão" (o `.md` só tem as formas "japoneses"/"japonesas", o checador busca a palavra exata "Japão"; o fato — concorrência de fabricantes japoneses — está sourced no `.md`, é só uma variação gramatical que o script não casa). `checar_fatos.mjs` na legenda → acusou só "número 50" (esperado, mesmo dado de hoje).

## Escondido até a última frase
"Intel" não aparece em nenhuma frase, cena, capa nem legenda antes da frase 42. "Andy Grove" e "Gordon Moore" não aparecem em nenhum momento do vídeo (o roteiro é todo em 2ª pessoa, "você"/"seu sócio"). Nenhum logotipo real, nenhuma cor ou forma que lembre a marca (os chips são retângulos cinza/turquesa genéricos, sem nenhum desenho de processador real). Em tela usam-se só termos genéricos do enredo ("fábrica", "chips", "sócio", "Japão" — setor/concorrência que faz parte da história, permitido pelo manual).

## Design (mundo contínuo)
`src/EscadaMundoIntel.tsx`: da esquerda pra direita, a fábrica de chips de memória (com o gráfico de vendas caindo na parede e o protagonista triste), a sala de reunião ao lado (mesa, dois lugares, quadro com setas vermelhas, balão de pensamento com "?"), o corredor com uma porta giratória de vidro literal, a linha de produção (esteira: primeiro chips cinza com X saindo, depois chips turquesa com check entrando), e por fim o globo (meridianos + pinos que acendem, cada um ganhando uma etiqueta) com um painel à parte mostrando que o Japão continua com chips de memória. No fechamento a câmera volta pra fábrica do início (eco), agora com uma etiqueta grande flutuando, e revela o nome.
- **Dois problemas encontrados e corrigidos depois da primeira folha de contato** (`scripts/stills_multi.mjs`, 1 still por frase, em 2 rodadas): (1) as caixas (concorrentes do Japão chegando, frases 7-8) tinham o trajeto passando por trás do prédio da sala de reunião (mesma faixa de x), que as cobria inteiras — encurtei o trajeto pra ficar só dentro da área da própria fábrica, antes do prédio da sala; (2) as frases 17-18 (a resposta do sócio, ainda sentado na sala) já mostravam a câmera e o personagem "você" sozinho no corredor — a fala do sócio ficava sem ninguém em cena pra "dizer" ela. Movi as poses de câmera das cenas 17-18 de volta pra sala (o personagem só sai andando rumo à porta a partir da frase 19, "Você abre a porta e sai") e reposicionei o balão de fala "...nos tiraria." pra perto da mesa, não do corredor.
- **Um terceiro problema, mais sério, achado na revisão de pares de cena (não só still isolado)**: o "você" da fábrica (frases 1-10) estava sendo desenhado sem limite de tempo — ou seja, ficava visível o vídeo inteiro, inclusive depois da câmera ir pra sala, corredor, linha e globo, criando uma segunda cópia do personagem em cena ao mesmo tempo (o mesmo tipo de bug que o Arthur já tinha visto na Lamborghini). O mesmo valia pro "você" da linha de produção (frases 26-32). Corrigi os dois com janelas de tempo mutuamente exclusivas, confirmadas depois em stills de cada zona (nunca duas cópias do personagem em cena ao mesmo tempo).
- Conferi os quadros-chave do vídeo final (gancho, fim de cada pausa, falsa conclusão, revelação do número e revelação do nome, card final) direto no `.mp4` renderizado, com `ffmpeg` tirando frames nesses instantes — todos bateram com a frase, sem sobreposição no personagem, na legenda ou na Marca, e sem o nome aparecendo cedo.

## Capa
`Pista`: "Empresa de mais / de 50 bilhões de dólares". Arte: o mundo congelado em 16,5 s (dentro da cena 10, "esse é o vale da morte"), com a fábrica, o gráfico caindo e o protagonista triste, sem a sala, a porta e sem nome. Faixa: "Fica até o final pra ver qual empresa".

## Legenda
Pergunta com o número, uma linha de curiosidade (a pergunta sobre o estranho imaginário) sem nomear a empresa, CTA de comentário, hashtags fixas + 6 do tema (evitei "computador"/"processador", que dariam a dica forte demais) + `#AI` por último. `checar_fatos.mjs` só acusou o dado de hoje (esperado).

## Crédito de voz que sobrou
Antes desta história: 105.533 caracteres restantes. Depois desta produção: 104.921 caracteres restantes (de 155.671/mês, renova 07/01/2027; 1 geração só, sem ajuste de velocidade).

## Duração final
86,0 s (narração com pausas 82,08 s + 0,5 s + 0,3 s + 3 s de card, arredondado pra cima em 0,5 s), dentro do alvo de 70 a 90 s (e do máximo de 98 s) pedido pelo manual.

## Áudio não ouvido
Sessão automatizada, sem reprodução de som; o texto e os tempos de palavra foram conferidos pelo JSON gerado e pelas pausas, mas o Arthur deve ouvir a faixa final antes de postar.

## Pontos para o Arthur avaliar
1. **Jornada construída a partir de um único episódio/decisão** (ao contrário de Lamborghini ou Boticário, que tinham jornadas naturalmente espalhadas em vários lugares físicos), diferente das histórias já descartadas em outras sessões (Disney, Starbucks, Samsung) por serem "incidente único". Aqui dividi o mesmo episódio (a crise, a pergunta, a decisão, o pivô, o resultado) em 5 etapas com lugares distintos dentro do mesmo complexo industrial — vale conferir se esse tipo de divisão (mesmo evento, vários lugares) ainda serve ao espírito do formato, ou se o critério de "jornada" deveria exigir locais mais fisicamente afastados como nos outros episódios.
2. **"Porta giratória" (frase 22)** é uma dramatização visual da metáfora do livro ("sair pela porta e voltar"), não uma porta giratória real da história — se preferir mais literal, dá pra trocar o desenho por uma porta comum.
3. **Dado do mercado (market cap) descartado por inconsistência entre fontes** — usei a receita anual (balanço oficial) em vez disso; vale conferir se esse critério (preferir o dado de balanço quando o de mercado estiver volátil demais) está certo pros próximos episódios de empresas com ações em bolsa.
4. Dois bugs de sobreposição de personagem (duas cópias do "você" em cena ao mesmo tempo) foram pegos e corrigidos nesta sessão antes do render — o mesmo tipo de bug já visto na Lamborghini; pode valer a pena um lembrete fixo no manual pra sempre checar isso explicitamente nas folhas de contato.
