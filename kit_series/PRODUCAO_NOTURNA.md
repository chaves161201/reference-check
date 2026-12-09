# Produção noturna (2 histórias por noite, só formato Anônima)

> **Estratégia (08/12/2026): só existe o formato Anônima.** Original e Pistas foram desativados (rotinas apagadas; o que já saiu no Instagram fica). Cada história gera 3 vídeos de 62 s:
> 1. **Parte 1 Instagram** (Reels Anônima, CTA "Comenta que eu te conto a resposta no direct.", fluxo da Gaio igual).
> 2. **Parte 1 TikTok**: o mesmo vídeo, só com o final trocado ("Comenta qual empresa você acha que é. A resposta está na Parte 2.").
> 3. **Parte 2 TikTok**: lembra a pista, revela a empresa e conta a história com informação NOVA.
> TikTok: posta a Parte 2 primeiro e a Parte 1 depois (o perfil mostra 1 e depois 2). O formato da Parte 2 foi aprovado pelo usuário (Toyota e Gatorade são os modelos).

Quem executa: duas sessões agendadas por noite (22:17 e 00:23, horário de Brasília), cada uma produz 1 história completa, sem ninguém acompanhando. O usuário revisa de manhã.
Esta instrução AUTORIZA a sessão a seguir o processo completo sem pedir OK em cada etapa. Todas as outras regras do `CLAUDE.md` (esta pasta) continuam valendo: nunca inventar dados, gancho e CTAs fixos, 62 s, área segura, marca, voz Lucas, nada de travessão nos textos.

## 0. Preparar
1. Branch de trabalho: `producao`. `git fetch origin`, depois `git checkout -B producao origin/producao` (se não existir, `git checkout -B producao origin/main`), e então `git merge --no-edit origin/main` e `git merge --no-edit origin/claude/focused-cray-8iubm7` (se existir) para pegar scripts e manuais novos. Conflito: fique com a versão da `main`, exceto `producao.json` (una as entradas).
2. `cd kit_series && npm install --no-audit --no-fund` (se `node_modules` não existir).
3. Navegador: `--browser-executable=/opt/pw-browsers/chromium`. Nunca rode `playwright install`.
4. Nunca abra nem mostre `.env`, chaves ou tokens. As chaves do ElevenLabs e da Gaio vêm do proxy: use `NODE_USE_ENV_PROXY=1` nos scripts.

## 1. Escolher a história
`node scripts/proxima_historia.mjs anonima`
- Se vier `retomar: true`, continue aquela (veja a etapa em `producao.json` e os arquivos já criados).
- Leia SÓ o arquivo da história: `../oportunidades-disfarçadas/historias/<id>-*.md`.
- Descarte (registre em `producao.json` com `"etapa": "descartada"` e `obs` com o motivo, e rode o seletor de novo com `--pular=<id>`) se: política partidária, saúde ou promessa financeira (tragédia, morte e acidente NÃO descartam; tratar com respeito, sem imagem gráfica); ou o material não der para o formato; ou a resposta exigir inventar dado; ou a empresa só puder ser escondida entregando o nome por outra via (ex.: marca no produto); ou NÃO sobrar informação nova para a Parte 2 (o `.md` precisa ter pelo menos uns 100 palavras de fatos que a Parte 1 não vai usar: nomes de pessoas, números, citações, desfecho, lição).
- Tente no máximo 4 histórias. Se nenhuma servir, termine explicando.
- A segunda sessão da noite enxerga o `producao.json` da primeira (branch `producao`), então não repete história.

## 2. Roteiro da Parte 1 (Instagram)
- 150 a 165 palavras no total (voz Lucas a 0,9 fala uns 2,8 palavras por segundo; a narração termina perto de 56,7 s), 3ª pessoa, passado, números em algarismos (inclusive anos).
- Valores em dinheiro no texto falado: SEMPRE por extenso, com a moeda falada. "10 milhões de dólares", "1 bilhão de reais", "150 mil dólares". NUNCA "US$ 10 milhões", "R$ 1 bilhão" nem "U$" (a voz lê errado). Vale para a Parte 1 e para a Parte 2, e para qualquer valor financeiro. Nos cartões da tela o símbolo abreviado ("US$ 10 mi") pode ficar. Conte as palavras já com a moeda por extenso ao montar `palavrasPorFrase`.
- Gancho e CTA fixos: "Duvido você adivinhar o nome dessa empresa." ... "Comenta que eu te conto a resposta no direct." Uma frase = uma cena. Frases com 4 a 21 palavras. Conectivos na parte descritiva, frase curta e seca só nas viradas.
- Todo dado (nome, número, ano, lugar) tem que estar no `.md`. Sem exceção.
- ATENÇÃO, dados datados: os números do livro (nº de lojas, faturamento, ranking, "maior", "segunda maior", valor de mercado, países) são de quando o livro foi escrito, uns 15 anos atrás, e a empresa pode ter mudado. Na narração, na legenda, na resposta do direct e nos cartões da tela: NUNCA no presente ("hoje é a segunda maior", "são 305 lojas", "atualmente"). Use sempre o ano que o `.md` dá ("Em 2007, eram 305 lanchonetes") ou, sem ano, "na época" no passado. Se o `.md` não traz o ano do dado, não use o dado como retrato atual: prefira o fato histórico (o que aconteceu, quando começou, o que ele fez) ou "chegou a ser". Na Parte 2, quando for retomar o assunto, nada de "criou a segunda maior...": use "criou uma das maiores..." ou cite o ano. Rode `checar_fatos.mjs`: ele avisa quando acha "hoje", "atualmente" ou verbo no presente com número.
- Nunca dizer o nome da empresa, do produto, do fundador ligado à marca nem qualquer marca identificável, nem em frame, nem na legenda, nem na capa.
- Salve `roteiros/anonima_<slug>.md` (tabela frase, seção de origem do `.md`, contagem de palavras, checagem de fatos) e `roteiros/anonima_<slug>-falas.txt` (uma linha: `NARRADOR: <texto>`). Modelos: `roteiros/anonima_gatorade-falas.txt`, `roteiros/anonima_ep18_v3-falas.txt`.
- Anote quais fatos a Parte 1 usa: a Parte 2 NÃO repete (só retoma em uma frase de lembrete).

## 3. Voz da Parte 1 (gasta crédito: só depois do roteiro revisado por você mesmo)
- `NODE_USE_ENV_PROXY=1 node scripts/credito_elevenlabs.mjs <nº de caracteres do falas.txt + 200>`. Código 4 (SEM CRÉDITO): PARE tudo, commit só do que existir, registre a etapa em `producao.json` e termine avisando "sem crédito, renova em <data>". A sessão da noite seguinte retoma sozinha.
- `NODE_USE_ENV_PROXY=1 node scripts/vozes.mjs roteiros/anonima_<slug>-falas.txt anonima_<slug>` gera `public/voz/<...>.mp3` e `src/data/<...>.json`.
- A narração (último `fim` do json) tem que ficar entre 52 e 56,7 s. No máximo 2 gerações por vídeo. Se já existir voz commitada desta história, REUTILIZE.
- AJUSTE DE DURAÇÃO SEM GERAR DE NOVO (use antes de gastar outra geração): até 8% acima de 56,7 s, acelere; até 8% abaixo de 52 s, desacelere. Fator = fim_atual / 55,5, entre 0,92 e 1,08. `npx remotion ffmpeg -y -i public/voz/<nome>.mp3 -filter:a atempo=<fator> -c:a libmp3lame -b:a 192k public/voz/<nome>_novo.mp3 && mv public/voz/<nome>_novo.mp3 public/voz/<nome>.mp3` e divida todos os tempos do json (`inicio`, `fim`, `duracao`) pelo fator (python). ANOTE o fator: ele é usado na etapa 5.
- Commit e push do progresso (`git add -A && git commit && git push origin HEAD:producao`).

## 4. Cenas e vídeo da Parte 1 (Instagram)
- Padrão: `src/cenasGatorade.tsx` + `src/VideoGatorade.tsx` (usa `criarVideo` de `src/VideoGen.tsx`): 13 cenas de ilustração plana (12 frases + card final), legenda na tira de papel creme, destaque amarelo. Quadros do tipo `Quadro` com `titulo: "CTA"` na cena do CTA (a etapa 5 depende desse título).
- Crie `src/cenas<Nome>.tsx`, `src/Video<Nome>.tsx` e registre em `src/Root.tsx` (vídeo, capa, capa na grade 4:5 e um still por cena `<Nome>Q01...`). `palavrasPorFrase` (soma = nº de palavras do json) e `destaque` por frase.
- Regras visuais: conteúdo entre a Marca (y 320 a 388) e y 1200 (a legenda ocupa y 1230 a 1450); margens `SEGURA` de `src/base.ts`; cores navy #14142B, amarelo #FFE135, coral #E8553D, turquesa #7FD1C7; nada de texto de marca de terceiros. A cena 1 já mostra do que a história trata, sem o nome.
- Verificação (seu "storyboard" automático): um still de CADA cena (`npx remotion still src/index.ts <Id> out/<pasta>/qNN.png --browser-executable=/opt/pw-browsers/chromium`) e VEJA cada imagem (dá para juntar várias numa folha de contato). Corrija sobreposição (texto contra a legenda, elemento cobrindo personagem, a Marca ou o selo), texto cortado, cena que não combina com a frase, nome que não pode aparecer. Repita até ficar limpo.
- Render (segundo plano, uns 7 min): `npx remotion render src/index.ts <Id> out/<pasta>/<nome>_bruto.mp4 --codec=h264 --audio-codec=aac --crf=18 --concurrency=4 --browser-executable=/opt/pw-browsers/chromium`. Rode UM render por vez (dois ao mesmo tempo ficam lentos).
- Loudnorm: `npx remotion ffmpeg -y -i bruto.mp4 -c:v copy -af loudnorm=I=-16:TP=-1.5:LRA=11 -c:a aac -b:a 192k -ar 48000 -t 62 final.mp4`. Confirme 62 s exatos (`npx remotion ffprobe`, um arquivo por chamada).
- Compressão para entrega: `npx remotion ffmpeg -y -i final.mp4 -c:v libx264 -preset slow -crf 29 -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart <Pasta>_video.mp4` (uns 5 MB; o Drive aceita até 10 MB).
- Capa do Instagram (modelo V1, `src/Capas.tsx`): frase-pista de até 4 palavras, faixa com o gancho, marca no rodapé, tudo dentro do recorte 4:5. A pista nunca entrega a empresa. Nunca escreva o nome do formato na capa.
- Capas do TikTok (imagem, 1080x1920, vão junto na pasta TikTok): `<Empresa>_Parte1_capa.png` é uma cópia da capa do Instagram. `<Empresa>_Parte2_capa.png` usa o mesmo cenário da capa da Parte 1, com a frase-pista "A empresa revelada" e a faixa "Parte 2: a história completa". A capa da Parte 2 NUNCA mostra o nome da empresa: quem está no feed precisa assistir para saber. Para criar: em `src/CapasParte2.tsx` copie o componente de uma capa existente (trocando só o cenário pelo da história de hoje), registre o `Still` `CapaParte2<Nome>` em `src/Root.tsx` e renderize com `npx remotion still`.

## 5. Parte 1 versão TikTok (só troca o final)
O vídeo é o mesmo, mas o CTA vira "Comenta qual empresa você acha que é. A resposta está na Parte 2." em duas cenas ("Comenta aí! Qual empresa você acha que é?" e "Parte 2!"). NÃO gere voz nova: a frase é sempre a mesma e o clipe já existe no repositório.
1. Copie o clipe: `cp public/voz/anonima_toyota_ctatt.mp3 public/voz/anonima_<slug>_ctatt.mp3 && cp src/data/anonima_toyota_ctatt.json src/data/anonima_<slug>_ctatt.json`.
2. `node scripts/cta_tiktok.mjs anonima_<slug> --atempo=<fator da etapa 3, ou 1 se não houve ajuste> --reusar`. O CTA original tem 9 palavras; se o seu tiver outra quantidade, passe `--palavras-cta=<n>`. Gera `public/voz/anonima_<slug>_tt.mp3` e `src/data/anonima_<slug>_tt.json` (o corte cai no vão antes do "Comenta" original, sem eco).
3. `node scripts/ajustar_tt.mjs anonima_<slug>`: se a narração passou de 56,7 s, acelera o áudio todo o mínimo necessário (alvo 56,5 s; recusa fator acima de 1,06).
4. Em `src/Video<Nome>.tsx` (ou arquivo novo), crie `Anonima<Nome>TT = criarVideo({voz: vozTT, mp3: "voz/anonima_<slug>_tt.mp3", quadros: comCtaParte2(QUADROS_<NOME>, {camisaCor: COR.coral}), palavrasPorFrase: [...as da Parte 1, com a última (9) trocada por 7, 6], destaque: [...as da Parte 1, com o último trocado por ["comenta","empresa"], ["parte","2"]]})`. Registre a composição em `Root.tsx`. Modelos: `AnonimaGatoradeTT` em `src/VideoGatorade.tsx`, `AnonimaEp18TT` em `src/VideoEp18TT.tsx`.
5. Veja as cenas finais (stills ou frames do vídeo em ~52 s, ~54 s e ~57 s), renderize, aplique loudnorm e compressão. Arquivo final: `<Empresa>_Parte1_video.mp4`.

## 6. Parte 2 (TikTok)
Modelos completos: `src/cenasGatoradeP2.tsx` + `src/VideoGatoradeP2.tsx`, `src/cenasToyotaP2.tsx` + `src/VideoToyotaP2.tsx`, `src/cenasHaagenP2.tsx` + `src/VideoHaagenP2.tsx`; roteiros em `roteiros/parte2_*-falas.txt`.
- **Roteiro** (uma linha `NARRADOR: ...`, uns 140 a 150 palavras, números em algarismos): (1) "Parte 2." + uma pergunta de lembrete que retoma a pista ("Lembra da bebida que nasceu de um balde de suor?"); (2) a revelação curta ("Era o Gatorade."); (3) a história com informação NOVA do `.md` (nomes de pessoas, lugares, números, citações, desfecho), nunca repetindo o que a Parte 1 contou; (4) uma frase de lição ou desfecho; (5) CTA fixo "Salva e comenta: qual empresa você quer ver aqui?". Aqui o nome da empresa, do produto e das pessoas PODE aparecer. Nada de dado fora do `.md`.
- `node scripts/checar_fatos.mjs <numero> roteiros/parte2_<slug>-falas.txt` e conferência frase a frase.
- **Voz**: `NODE_USE_ENV_PROXY=1 node scripts/vozes.mjs roteiros/parte2_<slug>-falas.txt parte2_<slug>`, depois o ajuste de duração da etapa 3 (alvo 55,5 s). Nome estrangeiro (ex.: Häagen-Dazs) vai escrito como a marca escreve; registre no `REVISAO.md` que o usuário deve ouvir a pronúncia.
- **Cenas**: 12 quadros (11 frases + card final `CardOriginal nome="<EMPRESA>"`), CTA com `CtaOriginal`. O selo "PARTE 2" (amarelo, canto superior direito, `Etq` + `Selo`, top 324 e left 660) entra em todas as cenas, exceto CTA e card; mova o selo se cobrir personagem, logo ou texto. `palavrasPorFrase` = palavras de cada frase (soma = json), `destaque` por frase. A cena 1 NÃO mostra o nome da empresa (a revelação é a cena 2).
- Verificação, render, loudnorm e compressão iguais à etapa 4. Arquivo final: `<Empresa>_Parte2_video.mp4`, 62 s.

## 7. Textos
**Instagram (Parte 1)**: `<Pasta>_legenda.txt` e `<Pasta>_resposta_direct.txt` como sempre: chamada curta sem entregar a empresa, "Comenta que eu te conto a resposta e a história no direct. 👇", hashtags fixas `#chutaaempresa #oportunidadesdisfarcadas #carlosdomingos` + 5 a 7 do tema + `#AI` por último. Resposta do direct: UMA mensagem, até 1.000 caracteres, sem `{` `}`, ESPAÇADA em blocos: uma linha em branco entre as ideias ("Era a <Empresa>! <emoji>" sozinho na primeira linha, depois um bloco por ideia de 1 a 3 frases, e o convite de compartilhar sozinho no fim; as quebras de linha vão dentro da mesma mensagem e contam nos 1.000 caracteres), no passado e com o ano nos dados (regra dos dados datados), começa com "Era a <Empresa>! <emoji>", conta a história completa só com dados do `.md` e fecha com o convite para compartilhar ("Agora que você já sabe, compartilhe essa história com aquele amigo que também não fazia ideia e siga para mais desafios. Até a próxima!"). Modelo: `posts/Haagen-Dazs_Anonima/`.
**TikTok** (duas legendas curtas, sem "direct", que não existe lá):
- `<Empresa>_Parte1_legenda.txt`: chamada que não entrega a empresa + "A resposta e a história completa estão na Parte 2." + hashtags (`#AI` sempre por último).
- `<Empresa>_Parte2_legenda.txt`: "Era o/a <Empresa>! <emoji> <uma frase da história>. Qual empresa você quer ver aqui? 👇" + hashtags (aqui pode usar `#<empresa>`; `#AI` sempre por último).
- REGRA FIXA em todos os textos: nunca escrever "livro", "Oportunidades Disfarçadas" ou "Carlos Domingos" (nem frase de crédito); série e autor só pelas hashtags fixas.
- `node scripts/checar_fatos.mjs <numero> <arquivos de texto>` em todos. O aviso "nome Parte" na legenda da Parte 1 é esperado.

## 8. Entrega
Pasta do Instagram: `<Empresa>_Anonima` (sem acento e sem número). Pasta do TikTok: `<Empresa>_TikTok`.
1. Repositório: `entregas/<AAAA-MM-DD>_<Empresa>_Anonima/` (`_video.mp4`, `_capa.png`, `_legenda.txt`, `_resposta_direct.txt`, `REVISAO.md`) e `entregas/<AAAA-MM-DD>_<Empresa>_TikTok/` (`<Empresa>_Parte1_video.mp4`, `<Empresa>_Parte2_video.mp4`, `<Empresa>_Parte1_capa.png`, `<Empresa>_Parte2_capa.png`, `<Empresa>_Parte1_legenda.txt`, `<Empresa>_Parte2_legenda.txt`).
2. `REVISAO.md`: história escolhida e por quê; roteiros das duas partes com a seção de origem de cada frase; checagem de fatos; o que a Parte 2 traz de novo; dúvidas; crédito do ElevenLabs que sobrou (`credito_elevenlabs.mjs`).
3. `posts/<Empresa>_Anonima/legenda.txt` e `resposta_direct.txt` (a rotina da Gaio lê dali).
4. `producao.json`: entrada da história com `etapa: "final"`, `capa_pista`, `parte2: "final"`, `tiktok: "final"` e `obs` curta.
5. `git add -A && git commit -m "Produção noturna: <Empresa>" && git push origin HEAD:producao` (se recusado: `git fetch origin producao && git merge origin/producao`, até 3 vezes).
6. Drive (só se existirem as ferramentas `mcp__Google_Drive__*`; senão diga "Drive indisponível nesta sessão"). Cada pasta de fluxo tem duas subpastas, `Instagram` e `TikTok`. Suba SOMENTE em `Para revisar`: Instagram em `Para revisar/Instagram` (id 13ysgtcP4fotd3GjH_vYQgZkSkOCxRzHS) e TikTok em `Para revisar/TikTok` (id 1mKmrqRC0Xe5nvY6zDWO6aPw2cLScjOKm). NUNCA em `Aprovados` (1LhGC9okCI1cnxBi6HF67p9EvjWriIHCJ) nem `Postados` (1J2u_GzLfjyAUO-xgEn70ql7ftShWFPJU), e não mova, renomeie nem apague nada. Passos: (a) `create_file` com `mimeType` `application/vnd.google-apps.folder`, `title` `<Empresa>_Anonima` (pai: Para revisar/Instagram) e `<Empresa>_TikTok` (pai: Para revisar/TikTok); antes confira com `search_files` que a pasta ainda não existe (já houve duplicata); (b) em cada arquivo, `create_file` com `parentId` da subpasta, `disableConversionToGoogleType: true`, `contentMimeType` certo e `base64Content` no formato `sha256:<hash>:<caminho absoluto>` (hash com `sha256sum`) ou `textContent` para os .txt. Vídeos até 10 MB (use os comprimidos). Não suba `REVISAO.md`. Confira o tamanho devolvido.
7. Resposta final: 3 linhas: pastas criadas, o que o usuário precisa olhar com atenção, crédito que sobrou. Se algo falhou, a primeira linha diz isso com destaque.

## 9. Postagem (referência, quem faz é o usuário ou o Muse/BulkPublish)
- Instagram: Reels pelo Muse; depois a Gaio (`scripts/gaio_automacao.mjs`) cria a automação do direct.
- TikTok: Parte 2 primeiro, Parte 1 depois. Via BulkPublish (vídeo, `postTypeOverrides.tiktok = "video"`), a capa é um frame do vídeo (`platformSpecific.tiktok.thumbnailTimestamp`, ignorado se for rascunho): Parte 1 em ~2,5 s (a pergunta do gancho), Parte 2 em ~3 s (antes da revelação; a capa da Parte 2 NÃO pode mostrar o nome da empresa). A capa em imagem (`_Parte1_capa.png` e `_Parte2_capa.png`, que vão na pasta) o usuário escolhe pelo app ao postar. Nunca chamar `publish_post` sem o OK do usuário.

## 10. O que NÃO fazer
- Não publique nada no Instagram nem no TikTok, não mexa no Muse nem na Gaio. No Drive, só os uploads do passo 8.6.
- Não mexa em histórias, formatos ou composições de outros posts, nem nos scripts.
- Não pergunte nada: decida pela regra mais conservadora, registre no `REVISAO.md` e siga.
- Não gaste crédito de voz sem necessidade: o CTA do TikTok sempre reaproveita o clipe pronto; nada de testes de voz nem gerar de novo sem motivo. Gastos esperados por história: Parte 1 (~1.000 caracteres) + Parte 2 (~900).
