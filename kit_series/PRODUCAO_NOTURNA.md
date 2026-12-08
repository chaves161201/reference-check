# Produção noturna (1 Original, 1 Anônima, 1 Pistas por dia)

> **MUDANÇA DE ESTRATÉGIA (08/12/2026): só existe o formato Anônima.** Original e Pistas (Três Dicas) foram desativados e as rotinas de produção deles foram apagadas. O que já foi postado no Instagram fica. Instagram: só Reels Anônima levando para o direct (fluxo da Gaio igual). TikTok: só vídeos, e cada Anônima ganha uma Parte 2 que revela a empresa e conta a história, postada junto com a Parte 1 (formato da Parte 2 em definição). `formatos.json` foi recategorizado: todas as histórias viram Anônima, com faixa A (melhor), B, C (só com adaptação) e D (reserva). O seletor `scripts/proxima_historia.mjs anonima` já segue isso e pula qualquer história já produzida em outro formato. Onde este documento falar de Original e Pistas, vale só como histórico.

Quem executa: uma sessão agendada por formato, de madrugada, sem ninguém acompanhando. O usuário revisa de manhã.
Esta instrução AUTORIZA a sessão a seguir o processo completo sem pedir OK em cada etapa (o OK do usuário vem na revisão da manhã). Todas as outras regras do `CLAUDE.md` (esta pasta) continuam valendo: nunca inventar dados, hooks e CTAs fixos, 62 s, área segura, marca, voz Lucas, nada de travessão nos textos.

## 0. Preparar
1. Branch de trabalho: `producao`. Rode `git fetch origin` e depois
   `git checkout -B producao origin/producao` (se não existir, `git checkout -B producao origin/main`), e então `git merge --no-edit origin/main` e `git merge --no-edit origin/claude/focused-cray-8iubm7` (se essa branch existir) para pegar os scripts e manuais mais novos. Se aparecer conflito, fique com a versão da `main`.
2. `cd kit_series && npm install --no-audit --no-fund` (se `node_modules` não existir).
3. Navegador: `--browser-executable=/opt/pw-browsers/chromium`. Nunca rode `playwright install`.
4. Nunca abra nem mostre `.env`, chaves ou tokens. As chaves do ElevenLabs e da Gaio são injetadas pelo proxy: use `NODE_USE_ENV_PROXY=1` nos scripts.

## 1. Escolher a história
`node scripts/proxima_historia.mjs <anonima|original|pistas>`
- Se vier `retomar: true`, continue aquela (veja a etapa em `producao.json` e os arquivos já criados).
- Leia SÓ o arquivo da história: `../oportunidades-disfarçadas/historias/<id>-*.md`.
- Descarte (registre em `producao.json` com `"etapa": "descartada"` e `obs` com o motivo, e rode o seletor de novo com `--pular=<id>`) se: o tema for política partidária, saúde ou promessa financeira (tragédia, morte e acidente NÃO descartam, o usuário liberou; tratar com respeito, sem imagem gráfica); ou o material não der para o formato; ou a resposta exigir inventar dado. No Anônima, também descarte se a empresa só puder ser escondida entregando o nome por outra via (ex.: marca no produto).
- Anônima: marca muito conhecida + virada. Original: o nome da empresa entra no gancho. Pistas: feito curto e forte. Confira o campo `porque` e a seção da história para o formato.
- Tente no máximo 4 histórias. Se nenhuma servir, termine explicando.

## 2. Roteiro (Anônima e Original)
- 150 a 165 palavras no total (voz Lucas a 0,9 fala cerca de 2,8 palavras por segundo; a narração tem que terminar perto de 56,7 s), 3ª pessoa, passado, números em algarismos (inclusive anos).
- Gancho e CTA fixos por formato (ver `CLAUDE.md`). Uma frase = uma cena. Frases com 4 a 21 palavras. Conectivos na parte descritiva, frase curta e seca só nas viradas.
- Todo dado (nome, número, ano, lugar) tem que estar no `.md` da história. Sem exceção.
- Anônima: nunca dizer o nome da empresa, do produto, do fundador ligado à marca nem qualquer marca identificável, nem em frame, nem na legenda, nem na capa.
- Salve em `roteiros/<formato>_<slug>.md`: tabela com cada frase, a seção do `.md` de origem, contagem de palavras e a checagem de fatos (cada dado conferido: OK ou problema). E o arquivo `roteiros/<formato>_<slug>-falas.txt` (uma linha: `NARRADOR: <texto inteiro>`).
- Modelo: `roteiros/original_nike.md` e `roteiros/anonima_ep18_v3-falas.txt`.

## 3. Voz (gasta crédito: só depois do roteiro revisado por você mesmo)
- `NODE_USE_ENV_PROXY=1 node scripts/credito_elevenlabs.mjs <nº de caracteres do falas.txt + 200>`.
  - Código 4 (SEM CRÉDITO): PARE tudo, sem produzir nada pela metade. Faça commit só do que existir, registre em `producao.json` a etapa atual e termine a sessão avisando "sem crédito, renova em <data>". A sessão da noite seguinte tenta de novo sozinha, e o seletor retoma a mesma história.
- `NODE_USE_ENV_PROXY=1 node scripts/vozes.mjs roteiros/<formato>_<slug>-falas.txt <formato>_<slug>` gera `public/voz/<...>.mp3` e `src/data/<...>.json`.
- A narração (último `fim` do json) tem que ficar entre 52 e 56,7 s. No máximo 2 gerações por vídeo (cada uma custa uns 1.000 caracteres). Se já existir voz commitada desta história em `public/voz/` e `src/data/`, REUTILIZE (não gere de novo).
- AJUSTE DE DURAÇÃO SEM GERAR DE NOVO (use sempre antes de gastar outra geração): se a narração ficar até 8% acima de 56,7 s, acelere o áudio; se ficar até 8% abaixo de 52 s, desacelere. Fator = fim_atual / alvo (alvo 55,5 s), entre 0,92 e 1,08. Comandos: `npx remotion ffmpeg -y -i public/voz/<nome>.mp3 -filter:a atempo=<fator> -c:a libmp3lame -b:a 192k public/voz/<nome>_novo.mp3 && mv public/voz/<nome>_novo.mp3 public/voz/<nome>.mp3` (guarde antes uma cópia do original fora de `public/`) e reescale todos os tempos (`inicio`, `fim`, `duracao`) do json dividindo por `<fator>` (python). Voz acelerada ou desacelerada em até 8% soa natural. Só corte palavras e gere de novo se passar de 8%, e só dentro do limite de 2 gerações.
- Commit e push do progresso agora (`git add -A && git commit && git push origin HEAD:producao`), para não perder a voz se a sessão cair.

## 4. Cenas e vídeo (Anônima e Original)
- Copie o padrão de `src/cenasNike.tsx` + `src/VideoNike.tsx` (Original) ou `src/cenasEp18.tsx` + `src/VideoEp18.tsx` (Anônima): 12 cenas de ilustração plana (11 frases + card final), legenda na tira de papel creme, destaque amarelo.
- Crie `src/cenas<Nome>.tsx`, `src/Video<Nome>.tsx` e registre em `src/Root.tsx` (vídeo, capa, capa na grade 4:5 e um still por cena `<Nome>Q01...`).
- Ajuste `PALAVRAS_POR_FRASE` (soma = nº de palavras do json) e `DESTAQUE` por frase.
- Regras visuais: conteúdo entre a Marca (y 320 a 388) e y 1200 (a legenda ocupa y 1230 a 1450); margens `SEGURA` de `src/base.ts`; cores navy #14142B, amarelo #FFE135, coral #E8553D, turquesa #7FD1C7; nada de texto da marca de terceiros. A cena 1 já tem que mostrar do que a história trata (no Original, o nome da empresa grande; na Anônima, a pista visual sem o nome).
- Verificação (é o seu "storyboard" automático): gere um still de CADA cena (`npx remotion still src/index.ts <Id> out/<pasta>/qNN.png --browser-executable=/opt/pw-browsers/chromium`) e VEJA cada imagem com a ferramenta de leitura de imagem. Corrija sobreposições (texto contra a legenda, elemento cobrindo personagem ou a Marca, texto cortado), cena que não combina com a frase, e qualquer nome que não possa aparecer. Repita até ficar limpo.
- Render: `npx remotion render src/index.ts <Id> out/<pasta>/<nome>_bruto.mp4 --codec=h264 --audio-codec=aac --crf=18 --concurrency=4 --browser-executable=/opt/pw-browsers/chromium` (rode em segundo plano e espere terminar).
- Loudnorm: `npx remotion ffmpeg -y -i bruto.mp4 -c:v copy -af loudnorm=I=-16:TP=-1.5:LRA=11 -c:a aac -b:a 192k -ar 48000 -t 62 final.mp4`. Confirme que dura exatamente 62 s.
- Para a entrega, comprima: `npx remotion ffmpeg -y -i final.mp4 -c:v libx264 -preset slow -crf 29 -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart <Pasta>_video.mp4` (uns 5,5 MB).
- Capa (modelo V1, `src/Capas.tsx`): frase-pista de até 4 palavras, faixa com o gancho, marca no rodapé, tudo dentro do recorte 4:5. Anônima: a pista nunca entrega a empresa. Original: o nome da empresa entra. Nunca escreva o nome do formato na capa.

## 5. Pistas (carrossel, sem voz, sem vídeo)
- Padrão de `src/PistasNintendo.tsx`: 5 slides 1080x1350: (1) feito da empresa em letra grande + gancho "Aposto que você não acerta essa empresa nem com três dicas." + elemento de deslizar; (2 a 4) três pistas em dificuldade crescente; (5) CTA "Comenta que eu te conto a resposta no direct.".
- O feito é uma ideia só (contexto, ação, resultado), sem nomear a empresa nem o setor de forma óbvia. As pistas não repetem o feito e nenhuma entrega o nome. Se a seção de Pistas Progressivas do `.md` vazar o nome, reescreva a partir do material.
- Verifique cada slide vendo a imagem. Exporte `<Pasta>_slide1.png` a `_slide5.png`.

## 6. Texto do post
- `<Pasta>_legenda.txt`: chamada curta (1 a 2 frases, sem entregar a empresa nos formatos de adivinhar), CTA e hashtags. Anônima e Pistas: "Comenta que eu te conto a resposta e a história no direct. 👇" (Pistas também "Deslize para ver as 3 pistas e tente adivinhar qual é."). Original: "Salva esse vídeo e comenta qual empresa você quer ver aqui. 👇" + hashtags. Hashtags fixas: `#chutaaempresa #oportunidadesdisfarcadas #carlosdomingos` + 5 a 7 do tema. Modelos: `posts/Haagen-Dazs_Anonima/legenda.txt`, `posts/Nintendo_Pistas/legenda.txt`, `posts/Nike_Original/legenda.txt`. REGRA FIXA: nunca escrever "livro", "Oportunidades Disfarçadas" ou "Carlos Domingos" no texto da legenda (nem frase de crédito); a série e o autor aparecem só pelas hashtags fixas.
- `<Pasta>_resposta_direct.txt` (Anônima e Pistas; o Original não tem): UMA mensagem, no máximo 1.000 caracteres, sem `----------`, sem `{` `}`; começa com "Era a <Empresa>! <emoji>", conta a história completa só com dados do `.md` e fecha com o convite para compartilhar ("Agora que você já sabe, compartilhe essa história com aquele amigo que também não fazia ideia e siga para mais desafios. Até a próxima!"). Conte os caracteres.

## 7. Entrega (repositório e, se a sessão tiver o conector do Google Drive, a pasta Para revisar)
Nome da pasta: `<Empresa>_<Formato>`, sem acento e sem número de episódio (ex.: `Gatorade_Anonima`, `Havaianas_Pistas`, `TAM_Original`).
1. `entregas/<AAAA-MM-DD>_<Pasta>/` com: `<Pasta>_video.mp4` (ou os 5 slides), `<Pasta>_capa.png` (vídeos), `<Pasta>_legenda.txt`, `<Pasta>_resposta_direct.txt` (se tiver) e `REVISAO.md`.
1b. Checagem automática de fatos (obrigatória, antes de gerar a voz e de novo nos textos finais): `node scripts/checar_fatos.mjs <numero-da-historia> roteiros/<nome>-falas.txt <Pasta>_legenda.txt <Pasta>_resposta_direct.txt`. Ela confere números, anos e nomes próprios contra o `.md`. Qualquer "ATENÇÃO" vira correção ou justificativa no `REVISAO.md`. Ela não pega erro de sentido: a conferência frase a frase continua valendo.
2. `REVISAO.md`: história escolhida e por quê; roteiro com a seção de origem de cada frase; checagem de fatos (todo dado, OK ou problema); decisões e dúvidas que o usuário precisa olhar; crédito do ElevenLabs que sobrou (saída do `credito_elevenlabs.mjs`).
3. `posts/<Pasta>/legenda.txt` e `posts/<Pasta>/resposta_direct.txt` (cópia dos textos; a rotina da Gaio lê dali).
4. `producao.json`: entrada da história com `etapa: "final"`, `obs` curta e, nos vídeos, `capa_pista`; no Pistas, `feito`.
5. `git add -A && git commit -m "Produção noturna: <Pasta>" && git push origin HEAD:producao`. Se o push for recusado, `git fetch origin producao && git merge origin/producao` e tente de novo (no máximo 3 vezes).
6. Drive (só se as ferramentas `mcp__Google_Drive__*` existirem nesta sessão; se não existirem, pule e diga na resposta final "Drive indisponível nesta sessão"). Suba SOMENTE para a pasta `Para revisar` (id 14jYkwaRUQVh0fIFVLhQBDA8iYODgsqaW). NUNCA para `Aprovados` (1LhGC9okCI1cnxBi6HF67p9EvjWriIHCJ) nem `Postados` (1J2u_GzLfjyAUO-xgEn70ql7ftShWFPJU), nem mova nada. Passos: (a) `create_file` com `mimeType` `application/vnd.google-apps.folder`, `title` `<Pasta>`, `parentId` da pasta Para revisar; (b) em cada arquivo, `create_file` com `parentId` da subpasta nova, `disableConversionToGoogleType: true`, `contentMimeType` certo (`video/mp4`, `image/png`, `text/plain`), e `base64Content` no formato de referência de arquivo `sha256:<hash>:<caminho absoluto>` (hash com `sha256sum`) ou `textContent` para os .txt. O Drive só aceita arquivos de até 10 MB: comprima o vídeo antes com `npx remotion ffmpeg -y -i <video.mp4> -c:v libx264 -preset slow -crf 29 -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart <Pasta>_video.mp4` (uns 5 MB; a versão de qualidade fica só no repositório). Arquivos: vídeo (ou os 5 slides), capa (vídeos), legenda e resposta do direct (se tiver). Não suba o `REVISAO.md`. Confira o tamanho devolvido em cada `create_file`. Se um upload falhar, tente de novo uma vez e registre na resposta final.
7. Resposta final da sessão: 3 linhas: pasta criada, o que o usuário precisa olhar com atenção, e o crédito que sobrou. Se algo falhou, a primeira linha diz isso com destaque.

## 8. O que NÃO fazer
- Não publique nada no Instagram, não mexa no Muse nem na Gaio (a rotina da Gaio é outra). No Drive, só o upload do passo 7.6 para `Para revisar`: nada de mover, apagar, renomear ou subir em Aprovados/Postados.
- Não mexa em histórias, formatos ou composições de outros posts, nem nos scripts.
- Não pergunte nada: decida pela regra mais conservadora, registre no `REVISAO.md` e siga.
- Não gaste crédito de voz sem necessidade: nada de testes de voz nem de gerar de novo sem motivo.
