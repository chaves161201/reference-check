# Revisão — Lamborghini (Escada), produção noturna 25/12/2026, sessão 02:11

## História e por quê
`node scripts/proxima_historia.mjs escada` sugeriu primeiro a história 31 (Disney, faxineiros viram "atores"), depois a 90 (Starbucks/Frappuccino) e a 69 (Samsung, fogueira de celulares). As três foram descartadas antes do roteiro: cada uma é um único incidente/decisão isolada, sem jornada de 3 a 6 etapas de construção de empresa com pontos de virada nomeáveis (a estrutura "Primeiro você... Depois..." do Escada não tinha onde se apoiar), e a de Starbucks seria a 3ª vez revelando a mesma marca (já saiu em Anônima nas histórias 100 e 77). Os motivos completos de cada descarte estão registrados em `producao.json` (`formatos.escada` das histórias 31, 90 e 69).

A 4ª sugestão, história 132 (`132-lamborghini.md`, "O Fazendeiro que a Ferrari Recusou Ouvir"), serve bem ao formato: jornada em 4 etapas com pontos de virada nomeáveis (o cliente que ninguém ouviu → a garagem da vingança → o carro que não devia existir → a linha que não para de crescer), marca muito conhecida no Brasil, cada etapa desenhável num lugar (fazenda, escritório da rival, oficina, salão de lançamento, linha de montagem, globo). Não envolve política, saúde nem promessa financeira. Não tinha saído em nenhum outro formato (conferido no `producao.json`). Essa foi a 4ª tentativa, no limite do manual (máximo 4).

**Atenção para o Arthur**: a rival da história (Ferrari) nunca é nomeada, nem na narração nem na tela — aparece só como "a rival"/"o rival"/"o dele", pra não entregar a resposta antes da hora por associação.

## Roteiro frase a frase
Ver `kit_series/roteiros/escada_lamborghini.md` (tabela completa, frase a frase, com a seção do `.md` 132 de origem de cada uma) e `-falas.txt` para o texto corrido. Resumo: 37 cenas, 242 palavras, 1.329 caracteres, narração de 77,93 s sem pausas (medida pela voz). Pausas de 0,5 s nos pontos de virada: depois das frases 4 (gancho), 12 ("esse é o cliente que ninguém ouviu"), 18 ("essa é a garagem da vingança"), 24 ("esse é o carro que não devia existir"), 28 (pergunta da falsa conclusão) e 33 ("essa é a linha que não para de crescer"). `escada_lamborghini_p`: narração com pausas até 80,93 s.

## Dados pesquisados hoje (DADOS ATUAIS)
- **Frase do gancho**: "de mais de 3 bilhões de euros" / **frase da revelação**: "Em 2025, sua marca bateu recorde: mais de 3 bilhões de euros em vendas" (cartão na tela: "3,2 BI €").
- **Valor usado**: receita recorde da Automobili Lamborghini S.p.A. em 2025, **€3,20 bilhões** (+3,3% sobre 2024), divulgada no comunicado oficial da Audi/Grupo Volkswagen de 19/03/2026 — [Automobili Lamborghini consolidates growth in 2025 with best-ever results for deliveries and revenue](https://www.audi.com/en/media-releases/automobili-lamborghini-consolidates-growth-in-2025-with-best-ever-results-for-deliveries-and-revenue-17073), reproduzido por cobertura de imprensa de negócios (Reuters via Yahoo Finance, Autocar Professional, Business Today). Fonte oficial, de 2026 (dentro dos últimos 2 anos).
- **Por que "mais de 3 bilhões" e não "quase N"**: o valor real (3,20 bi) já passou de 3 bilhões, não está "logo abaixo" de um número redondo (regra do manual proíbe arredondar pra cima sem "quase"); segui o mesmo caminho de Vespa/Jacuzzi/Honda com "mais de X" em vez de forçar "quase".
- **Dado que considerei e não usei**: o número de 2024 (€3,09 bi, primeiro ano acima de 3 bi) — descartado porque 2025 é mais recente e também é o ano que a narração usa ("Em 2025, sua marca bateu recorde").
- Todo o resto (início dos anos 1960, Ferrucio Lamborghini fazendeiro/fabricante de tratores, a Ferrari com problema na embreagem, a visita a Modena, a espera sem ser atendido, a promessa à secretária, o recrutamento de engenheiros da rival, o lançamento do 350GT em 1964, o Miura/Countach/Diablo depois, a marca entre as mais desejadas do mundo) vem do `.md` 132.

## Mudanças em relação ao `.md`
- "O negócio prospera, e o bolso enche" (frase 6) é dramatização direta de "fazendeiro e fabricante de tratores... proprietário de uma Ferrari" (ele tinha dinheiro pra comprar um carro de luxo) — sem fato novo.
- "Ofereça salário maior, e eles topam" (frase 17) dramatiza o recrutamento ("recrutou ainda alguns dos melhores engenheiros e técnicos da rival") com um motivo plausível, sem fato novo no `.md`.
- "A imprensa compara os dois, lado a lado" (frase 22) e "Cada carro novo supera o anterior" (frase 31) resumem "um carro esporte capaz de competir com a Ferrari" e "fez sucesso... Em seguida vieram o Miura, o Countach e o Diablo", sem dado novo.
- "Depois um terceiro, com linhas de touro" (frase 30) é referência visual ao fato de que os modelos seguintes da marca usam nomes ligados a touros de rodeio (Miura, Countach, Diablo) — não é um fato do `.md` 132, mas é conhecimento de marca amplamente público; não nomeia nenhum modelo nem a empresa, só dá uma pista temática (coerente com o espírito do formato, que premia pistas sem entregar o nome).
- 4 etapas (dentro do intervalo de 3 a 6 pedido pelo manual): o cliente que ninguém ouviu, a garagem da vingança, o carro que não devia existir, a linha que não para de crescer — direto das seções "O Problema", "A Virada" e "Resultado" do `.md`.

## Pausas usadas
0,5 s depois das frases 4, 12, 18, 24, 28 e 33 (listadas acima). Sem pausa extra na revelação final (37). Duração da narração com pausas: 80,93 s.

## Checagem de fatos
`node scripts/checar_fatos.mjs 132 roteiros/escada_lamborghini-falas.txt` → acusou só "número 2025" (o dado pesquisado hoje, documentado acima; esperado). `checar_fatos.mjs` na legenda → tudo bateu, sem avisos.

## Escondido até a última frase
"Lamborghini" não aparece em nenhuma frase, cena, capa nem legenda antes da frase 37. "Ferrari"/"Enzo Ferrari" NUNCA aparece em frase, cena, capa ou legenda nenhuma (nem antes nem depois da revelação) — fica só como "a rival"/"o rival"/"o dele", porque nomeá-la entregaria a resposta por associação direta. Em tela usam-se só "carro esportivo de luxo", "fabricante de tratores" e termos genéricos do enredo (fazenda, escritório, oficina, palco). Nenhum logotipo real, nenhuma cor ou forma de carro que identifique qualquer uma das duas marcas (os carros são silhuetas genéricas cinza/laranja, sem brasão).

## Design (mundo contínuo)
`src/EscadaMundoLamborghini.tsx`: da esquerda para a direita, a fazenda com o trator (origem, moedas de prosperidade), uma clareira própria com o carro esportivo comprado (com a etiqueta "EMBREAGEM" no defeito), o escritório da rival com banco de espera e relógio de ponteiros andando, a oficina da vingança (chassi em construção, dois engenheiros recrutados com a etiqueta "SALÁRIO MAIOR"), uma clareira com o carro velho da rival pra comparação, o palco de lançamento (cortinas, o carro novo em laranja/coral com "chifres" estilizados que crescem), a interrogação gigante da falsa conclusão, a linha de montagem com carros cada vez maiores e numerosos (crescendo em escala e cor) e por fim o globo com colecionadores acendendo pelo mundo. No fechamento a câmera volta pra fazenda (eco do início, você ao lado do carro final). "Você" é sempre o mesmo personagine, mas aparece só numa zona de cada vez (nunca duas cópias simultâneas em cena — isso foi um bug corrigido nesta sessão, ver abaixo).
- **Dois problemas sérios encontrados e corrigidos depois das primeiras folhas de contato** (`scripts/stills_multi.mjs`, 1 still por frase, em 3 rodadas): (1) o carro esportivo comprado estava posicionado exatamente atrás do prédio do escritório da rival (mesma faixa de x), então o prédio (opaco, desenhado depois) cobria o carro inteiro e a etiqueta de defeito — criei uma clareira própria pro carro, separada de qualquer prédio; (2) o personagem "você" aparecia duas vezes ao mesmo tempo em cena (uma cópia fixa na fazenda e outra no escritório da rival), quebrando a regra de "sempre o mesmo personagem" — troquei por janelas de tempo mutuamente exclusivas (só uma cópia de "você" em cena a cada momento, dependendo da zona). Numa 2ª rodada, o carro de comparação da rival (lançamento) caiu exatamente em cima dos engenheiros recrutados (mesma posição x) — afastei as zonas de lançamento, linha e globo mais pra direita (de ~650 para ~750-900 de distância entre zonas) pra abrir uma clareira só pra esse carro, sem sobrepor nada.
- Conferi os quadros-chave do vídeo final (gancho, fim de cada pausa, falsa conclusão, revelação do número e revelação do nome) direto no `.mp4` renderizado, com `ffmpeg` tirando frames nesses instantes — todos bateram com a frase, sem sobreposição no personagem, na legenda ou na Marca, e sem o nome aparecendo cedo.

## Capa
`Pista`: "Marca de mais de / 3 bilhões de euros". Arte: o mundo congelado em 22 s (dentro da cena 12, "esse é o cliente que ninguém ouviu"), com o escritório da rival, o banco de espera e você, sem o carro de lançamento e sem nome. Faixa: "Fica até o final pra ver qual marca".

## Legenda
Pergunta com o número, uma linha de curiosidade (o cliente mal atendido) sem nomear a marca nem a rival, CTA de comentário, hashtags fixas + 5 do tema (evitei "carro"/"automóvel"/"esportivo"/"itália" nas hashtags, que poderiam facilitar demais a resposta) + `#AI` por último. `checar_fatos.mjs` não acusou nada.

## Crédito de voz que sobrou
Antes desta história: 107.317 caracteres restantes. Depois desta produção: 106.732 caracteres restantes (de 155.671/mês, renova 07/01/2027; 1 geração só, sem ajuste de velocidade).

## Duração final
85,0 s (narração com pausas 80,93 s + 0,5 s + 0,3 s + 3 s de card), dentro do alvo de 70 a 90 s (e do máximo de 98 s) pedido pelo manual.

## Áudio não ouvido
Sessão automatizada, sem reprodução de som; o texto e os tempos de palavra foram conferidos pelo JSON gerado e pelas pausas, mas o Arthur deve ouvir a faixa final antes de postar.

## Pontos para o Arthur avaliar
1. **4ª tentativa de história**: as 3 primeiras sugestões do seletor (Disney, Starbucks/Frappuccino, Samsung) foram descartadas por serem incidentes únicos sem jornada de empresa — vale conferir se esse critério (jornada de 3 a 6 etapas nomeáveis) está calibrado certo para o Escada, porque pode descartar boas histórias de "faixa A" que servem bem a outros formatos mas não a este.
2. **"Linhas de touro" (frase 30)**: é uma pista temática (os modelos da marca usam nomes de touros) que não vem do `.md` 132 — é conhecimento público de marca, não um fato inventado, mas é a única frase do roteiro que não tem lastro direto na história; se preferir mais conservador, dá pra trocar por algo mais neutro tipo "ainda mais radical".
3. **Rival nunca nomeada**: por ser uma história sobre rivalidade entre duas marcas muito reconhecíveis, o cuidado de não nomear nenhuma das duas antes do fim foi redobrado — vale conferir se o resultado ainda ficou claro/interessante sem nomear a rival em nenhum momento (nem depois da revelação).
4. Esta foi a primeira Escada com dois "carros" simultâneos em cena (comparação); vale conferir no celular se as duas cores (cinza da rival, laranja/coral do seu) ficam claramente distintas em tela pequena.
