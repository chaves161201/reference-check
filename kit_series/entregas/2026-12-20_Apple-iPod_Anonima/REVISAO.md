# Revisão — Apple / Steve Jobs / iPod (história 32), Produção noturna 2026-12-20

## Aviso importante: nome do arquivo/pasta
Esta história também revela a empresa Apple, mas é uma história DIFERENTE da já entregue em
`entregas/2026-12-09_Apple_Anonima` (demissão de Jobs e volta via NeXT/Pixar) — aquela usa o slug
`apple` em `roteiros/`, `src/` e `posts/Apple_Anonima/`. Para não sobrescrever os arquivos daquela
produção (já publicada, com automação da Gaio ativa em `posts/Apple_Anonima/`), usei o slug `ipod`
no código-fonte (`roteiros/anonima_ipod*`, `src/cenasIpod.tsx` etc.) e o nome de entrega
**"Apple-iPod"** (pasta, arquivos e `posts/Apple-iPod_Anonima/`), em vez de "Apple" puro. Conferido
antes de escrever: `posts/Apple_Anonima/` já existe e pertence à outra história.

## História escolhida e por quê
Seletor (`scripts/proxima_historia.mjs anonima`) sugeriu a história 32 (Apple / Steve Jobs / iPod),
faixa A: marca muito conhecida, virada clara (o iPod nasceu de uma reclamação sobre o iMac) e
material de sobra (194 palavras no `.md`) para separar bem o que vai na Parte 1 (esconder a
identidade) do que fica para a Parte 2 (nomes, citação atribuída, defeito exato, dado atual).
Nenhuma história foi descartada nesta sessão antes desta.

## Conflito de regras resolvido (seguindo o padrão já registrado pela sessão de 2026-12-19/Microsoft)
A instrução da rotina (texto da automação) pede 3 opções A/B/C também no Instagram. O
`PRODUCAO_NOTURNA.md` tem a regra "MODELO NOVO DO INSTAGRAM" (12/12/2026), que diz explicitamente
ter PRIORIDADE sobre qualquer item anterior que peça as 3 opções no Instagram. Todas as entregas
recentes (Gillette, Starbucks, Bic, Microsoft etc.) seguiram o modelo novo: Instagram sem opções
(CTA direto "Comenta que eu te conto a resposta no direct."), opções A/B/C só na Parte 1 do TikTok.
Segui o mesmo padrão aqui.

## Roteiro Parte 1 (Instagram + TikTok Parte 1)
Ver `roteiros/anonima_ipod.md` e `roteiros/anonima_ipod-falas.txt`. 147 palavras (138 de narração +
9 do CTA). Uma só geração de voz, ficou em 53,9 s (dentro do alvo 51-56 s), sem precisar de ajuste.

Categoria escondida o tempo todo: nunca aparecem "computador", "iMac", "iPod", "MP3", "CD" nem
"disquete" — tudo generalizado para "aparelho"/"ele"/"o chefe". Nenhuma marca (Apple, Samsung, Sony)
aparece na Parte 1.

## Roteiro Parte 2 (TikTok)
Ver `roteiros/parte2_ipod.md` e `roteiros/parte2_ipod-falas.txt`. 163 palavras (154 de narração + 9
do CTA). Duas gerações de voz: a primeira (137 palavras) ficou em 47,0 s, curta demais (abaixo do
piso de 51 s); como desacelerar pediria um fator de 0,847x (fora da faixa permitida 0,92-1,08),
acrescentei a frase sobre a morte de Steve Jobs em 2011 (fato do `.md`, Pistas Progressivas, ainda
não usado) e estendi a frase da rodinha giratória. A 2ª geração ficou em 53,5 s, dentro do alvo.

**Informação nova em relação à Parte 1**: os nomes Apple, Steve Jobs, iMac e iPod; os detalhes do
defeito (CD, disquete); a frase sobre ignorar a onda do download de música; a atribuição nominal da
citação do walkman; a retirada da palavra "computer" do nome da empresa; o total histórico de
unidades vendidas até a descontinuação em 2022 (dado atual); o design (rodinha giratória, branco
minimalista); a morte de Steve Jobs em 2011. Nenhum número já citado na Parte 1 (170 milhões, 70%,
33%, 25 milhões/276 milhões de dólares) é repetido.

**Card da Parte 2 fora da faixa usual**: a narração de 53,452 s dá um card de 62 - (53,452+0,8) =
7,748 s -> 7,5 s, um pouco acima do teto de 7 s usado como referência para a Parte 1 do TikTok. Como
a 2ª geração de voz já havia sido usada para resolver o piso de 51 s, e uma 3ª geração não é
permitida pelo manual, optei pela decisão mais conservadora (não gastar mais crédito de voz) e
aceitei o card de 7,5 s, registrando aqui em vez de alongar ainda mais o roteiro.

## Dados atuais pesquisados hoje (20/12/2026)
- **Total histórico de iPods vendidos**: pesquisei via WebSearch. Fontes convergem em torno de 450
  milhões de unidades no total, até a descontinuação da linha (o iPod Touch, último modelo) em
  10/05/2022 (anúncio de Greg Joswiak, SVP de Marketing da Apple). Wikipedia e Statista chegam a
  esse número por contas um pouco diferentes (Statista: ~400 milhões entre 2001-2014 + estimativa de
  mais ~50 milhões depois). Usei "mais de 450 milhões" como número conservador. Fontes: artigos
  citando Wikipedia/Statista e a cobertura da descontinuação (Fox affiliates, mai/2022).
- **Valor de mercado da Apple hoje**: também pesquisei (ultrapassou 5 trilhões de dólares em
  14/10/2026, fonte MacRumors/9to5Mac) mas decidi NÃO usar esse dado na história — o total histórico
  de unidades vendidas do próprio iPod é mais específico e se liga melhor à narrativa do que a
  capitalização de mercado da empresa inteira. Registro aqui para o usuário, caso prefira trocar.

## Checagem de fatos (`checar_fatos.mjs`)
Rodado em todos os roteiros e textos. Avisos esperados: "número 21" (walkman "do século 21" vs.
"XXI" no `.md`, mesmo fato); "número 450" e "número 2022" (dado atual pesquisado, fora do `.md`);
"nome Samsung", "nome Sony" (as 2 opções erradas do TikTok, inventadas de propósito como distratores
reais e conhecidos, nunca ditas como fato da história); "nome Parte" na legenda da Parte 1 do TikTok
(referência à Parte 2, esperado). Nenhum outro aviso.

## 3 opções (TikTok Parte 1)
A: Samsung, B: Apple (certa), C: Sony — gigantes de eletrônicos de consumo reais e conhecidas no
Brasil, de fama parecida com a Apple, para não dar para acertar só por eliminação. Alternando da
entrada anterior mais recente no `producao.json` (Microsoft/Bill Gates, correta em C) — esta ficou
em B.

## Crédito ElevenLabs
Antes desta história: 37.509 caracteres usados de 155.671. Depois: 38.599 usados (restam 117.072).
Renova em 2027-01-07.

## Dúvidas para o usuário
- Conferir o card final da Parte 2 do TikTok, que ficou em 7,5 s (um pouco mais longo que o usual
  ~4,5-5,5 s), decisão registrada acima.
- Conferir se prefere usar o dado da capitalização de mercado da Apple (5+ trilhões, out/2026) em
  vez do total histórico de unidades vendidas do iPod — mantive este último por ser mais específico.
