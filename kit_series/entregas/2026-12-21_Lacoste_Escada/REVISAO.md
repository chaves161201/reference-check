# Revisão - Lacoste (formato ESCADA) - 21/12/2026 (sessão 02:11)

## História e por quê
Seletor: `node scripts/proxima_historia.mjs escada`. Duas histórias foram descartadas antes desta (registradas em `producao.json`, `formatos.escada.etapa = "descartada"`):
- **id 46, Bombril**: a empresa está em recuperação judicial (pedido em fev/2025, prejuízo líquido de R$ 1,55 bi em 2024) e a receita líquida de hoje (R$ 1,73 bi em 2025) não sustenta um gancho de número gigante no estilo "quase N bilhões"; decisão conservadora de não usar uma empresa em situação financeira delicada.
- **id 112, Bill Gates / Paul Allen / Microsoft**: a mesma empresa (Microsoft) já tinha sido revelada 2 dias antes na história 144 (Anônima, 2026-12-19). O seletor não bloqueou por serem ids diferentes, mas decidi pular por regra conservadora: revelar a mesma marca de novo tão perto ficaria repetitivo.
- **Escolhida: id 105, Jean René Lacoste / Lacoste.** Marca de reconhecimento alto no Brasil, jornada com decisões nomeáveis (o traje que sufoca → o escândalo → a proposta que muda tudo → o apelido que vira símbolo), e número de hoje disponível e verificável.

## Roteiro
`roteiros/escada_lacoste.md` e `-falas.txt`: 37 frases, 229 palavras, 1.272 caracteres. Voz Lucas 0,9 sem ajuste de velocidade (narração de 77,23 s). Pausas de 0,5 s nos pontos de virada: depois das frases 4, 12, 18, 21, 28 e 33 (`escada_lacoste_p`, 80,23 s). Vídeo final: 84,5 s (dentro do alvo de 70-90 s).

## Escondido até a última frase
Nome "Lacoste", "Jean René Lacoste", a palavra "jacaré"/"crocodilo" e o logo do crocodilo. Nas frases 29-33 (apelido da imprensa) a narração evita citar o animal ("do jeito que você ataca" / "um apelido pra você"), porque o jacaré é, ele mesmo, a marca mais reconhecível da empresa — dizer o bicho antes da hora seria quase o mesmo que dizer o nome. O desenho também não mostra nenhum crocodilo antes da revelação: o "apelido" é representado por um emblema genérico (retângulo + círculo) sendo bordado, sem forma de bicho. O jacarezinho só aparece, pequeno, na placa da loja revelada e junto do nome no cartão final (frase 37).

## Dados e fontes (DADOS ATUAIS)
- Gancho e fechamento: Lacoste (grupo MF Brands/Maus Frères) com vendas globais se aproximando de 3 bilhões de euros em 2024 (alta de 8% ano a ano). Fonte: reportagem da Jing Daily (fev/2025) citando o grupo, e FashionUnited (jan/2025) sobre a meta de chegar a 4 bilhões de euros. Não achei o consolidado oficial de 2025 (relatórios em corporate.lacoste.com não puderam ser abertos nesta sessão — rede bloqueada para esse domínio); por isso o vídeo usa o dado de 2024 ("hoje, a marca fatura quase 3 bilhões de euros por ano"), sem citar o ano na voz (decisão: o valor de 2024 ainda é o mais recente confiável e a diferença para "hoje" é pequena). Registrado aqui para o Arthur conferir.
- Todo o resto (1926, o protesto em quadra, a camiseta de manga curta, o executivo na plateia, a proposta, o apelido "le crocodile" pela imprensa) vem do `.md` da história (`105-lacoste.md`).
- `checar_fatos.mjs` só avisou o dado de hoje (esperado, está registrado aqui).

## Mudanças em relação ao `.md`
Nenhuma mudança de fato. Uma inferência direta (não é dado novo): "você aceita a parceria na hora" (frase 27) resume a proposta aceita, já que o `.md` só diz que a Lacoste foi fundada depois da proposta — a aceitação está implícita no resultado.

## Design (mundo contínuo)
`src/EscadaMundoLacoste.tsx`: quadra de tênis (verde, linhas brancas, rede) à esquerda, arquibancada com torcida dividida acima/atrás, corredor do clube ao centro, ateliê de costura à direita. Câmera anda da quadra para o ateliê e volta para a quadra na frase 36 (eco do início). "Você" (Jean Lacoste) sempre com a mesma roupa e sempre com a raquete na mão, para ficar claro que é tenista.
- Depois de ver as folhas de contato (`scripts/stills_multi.mjs`, 1 still por frase): corrigi a quadra, que no primeiro teste tinha cor quase igual ao chão e ficava invisível (virou verde bem contrastado, com rede visível); dei uma raquete ao "você" (sem ela ele parecia um executivo de terno); troquei o executivo sentado (um bug do componente `Pessoa` com `tipo="pai" sentada` desenhava pernas cruzadas flutuando por baixo do terno) por ele de pé na arquibancada; removi uma duplicação (o personagem "você" estava sendo desenhado duas vezes, sobrepostas, no ateliê e na cena do saque); subi os carimbos "VAIA"/"BRAVO!" pra não cobrir o rosto da torcida; troquei um rótulo que, por engano, usava um componente de HTML dentro do SVG (não aparecia) por texto SVG de verdade.
- Conferi também os quadros-chave do vídeo final (gancho, fim de cada pausa, falsa conclusão, revelação e card).

## Capa
`Pista`: "Marca de quase / 3 bilhões de euros". Arte: o mundo congelado no fim da frase 18 ("esse é o escândalo que todo mundo comenta", torcida dividida reagindo), sem nome nem jacaré. Faixa: "Fica até o final pra ver qual marca".

## Legenda
Pergunta com o número, uma linha de curiosidade (a roupa banida em quadra, sem nomear o esporte como "tênis" nem a marca), CTA de comentário, hashtags fixas + 5 do tema + `#AI` por último. **Diferença em relação ao modelo do Boticário**: o modelo (`Boticario_Escada_legenda.txt`) tinha uma linha "Fonte (vendas de 2025): Grupo Boticário." que cita o nome da empresa na legenda — isso parece ter escapado da regra do próprio manual ("nome da empresa... NÃO aparecem em... legenda antes da última frase"), já que a legenda é lida antes do vídeo e entregaria a resposta do jogo de adivinhar. Nesta entrega optei por NÃO repetir essa linha (a fonte do dado fica só aqui no REVISAO.md, não na legenda pública). Sinalizando para o Arthur avaliar se isso deve virar o padrão novo.

## Pausas usadas
0,5 s depois das frases 4 ("que eu te conto qual é"), 12 ("esse é o traje que sufoca"), 18 ("esse é o escândalo que todo mundo comenta"), 21 ("quem mais notou aquela cena?"), 28 ("essa é a proposta que muda tudo") e 33 ("esse é o apelido que vira símbolo"). Revelação final sem pausa extra.

## Checagem de fatos
`checar_fatos.mjs` passou no roteiro (só o aviso esperado do dado de hoje) e na legenda (sem avisos).

## Crédito de voz que sobrou
Antes desta história: 115.306 caracteres restantes (de 155.671/mês, renova 07/01/2027). Esta história gastou 1.272 caracteres (1 geração só, sem ajuste de velocidade).

## Pontos para o Arthur avaliar
1. O dado do gancho é de 2024 (quase 3 bilhões de euros), não achei o consolidado de 2025 porque `corporate.lacoste.com` não carregou nesta sessão (rede bloqueada para esse domínio) — vale conferir se há um número de 2025 mais atual antes de postar.
2. Áudio ainda não ouvido (gerado e só conferido pelos tempos/pausas, não ouvido literalmente).
3. Decisão de tirar a linha "Fonte: <empresa>" da legenda (ver seção Legenda acima) — avaliar se deve virar padrão.
4. O personagem "você" (Jean Lacoste) usa o desenho padrão `tipo="pai"` da biblioteca, que sempre desenha uma gravata; para o tenista de 1926 isso lê mais como "estilização simples" do que uma roupa de tênis realista — mantive por ser o padrão já usado em todos os episódios da série (Xerox, McDonald's etc.), mas é uma licença visual, não um erro.
