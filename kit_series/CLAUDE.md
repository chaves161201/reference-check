# kit_series: Oportunidades Disfarçadas

> **TESTE ESCADA (15/12/2026): além da Anônima, existe o formato Escada (só Instagram).** Passo a passo em 2ª pessoa, mundo contínuo com câmera, "como criar uma empresa de quase N bilhões", revelação na última frase, 70 a 90 s (máx. 98 s), sem 3 opções, sem CTA falado, sem direct. Regras da Anônima que NÃO valem: 3 opções, gancho fixo falado, 30 a 60 s, TikTok. Valem: nunca inventar dados (DADOS ATUAIS com fonte no `REVISAO.md`), dinheiro por extenso, nada com o nome da empresa antes da última frase, sem "livro/Carlos Domingos" no texto, `#AI` por último, Drive em `Para revisar/Instagram`. Manual: `PRODUCAO_ESCADA.md` (modelo: `entregas/2026-12-15_Boticario_Escada/`). A sessão de 02:11 faz a Escada; a de 00:23 continua com a Anônima.


> **MUDANÇA DE ESTRATÉGIA (08/12/2026): só existe o formato Anônima.** Original e Pistas (Três Dicas) foram desativados e as rotinas de produção deles foram apagadas. O que já foi postado no Instagram fica. Instagram: só Reels Anônima levando para o direct (fluxo da Gaio igual). TikTok: só vídeos, e cada Anônima ganha uma Parte 2 que revela a empresa e conta a história, postada junto com a Parte 1 (formato da Parte 2 em definição). `formatos.json` foi recategorizado: todas as histórias viram Anônima, com faixa A (melhor), B, C (só com adaptação) e D (reserva). O seletor `scripts/proxima_historia.mjs anonima` já segue isso e pula qualquer história já produzida em outro formato. Onde este documento falar de Original e Pistas, vale só como histórico.

Perfil: Chuta a Empresa. Série: Oportunidades Disfarçadas, baseada no livro de Carlos Domingos (crédito na bio).

Vídeos verticais animados (Reels e TikTok) e carrosséis. Remotion, história ilustrada com personagens.

## Regras

- Nunca inventar dados. Tudo sai do `.md` da história em `../oportunidades-disfarçadas/historias/`.
- Nunca abrir nem mostrar o `.env`.
- Não sobrescrever arquivos de um formato com os de outro.
- Antes do render: um still por plano e aprovação do usuário.
- Confirmar com o usuário antes de decisões grandes (tema, visual, formato).

## Processo de criação

Produção noturna automática: todo dia 3 sessões agendadas (Original 22:17, Anônima 00:23, Pistas 02:11, horário de Brasília) produzem 1 post de cada formato sem pedir OK por etapa, seguindo `PRODUCAO_NOTURNA.md`, e entregam na branch `producao`, pasta `entregas/`. O usuário revisa de manhã (eu subo para `Para revisar` no Drive quando ele pedir "sobe a noite"). O resumo geral do sistema está em `RESUMO_DO_SISTEMA.md`.

Nas sessões interativas (com o usuário), cada etapa só avança com o OK explícito, que pode voltar a qualquer etapa. O andamento fica em `producao.json`, por história e por formato.

1. Escolher a história: mostrar uma seleção filtrada (potencial Instagram, reconhecimento no Brasil, "passa como ideia falsa", quantidade de material) e o status por formato. O usuário escolhe.
2. Escolher o formato: sugerir com o motivo e checar se o material da história dá para o tempo. O usuário escolhe.
3. Roteiro: enviar com cada frase ligada à seção do `.md` de origem, contagem de palavras e tempo estimado. O usuário valida.
4. Storyboard visual, cena a cena. O usuário valida.
5. Legenda do post: chamada, CTA e hashtags (não é a legenda da tela). O usuário aprova. NUNCA escrever "livro", "Oportunidades Disfarçadas" ou "Carlos Domingos" no texto da legenda (nem em frase de crédito). A série e o autor aparecem só nas hashtags fixas `#oportunidadesdisfarcadas #carlosdomingos`. Em toda legenda de VÍDEO (Instagram e TikTok, Parte 1 e Parte 2), a última hashtag é sempre `#AI` (regra de 09/12/2026; carrossel de Pistas não leva).
6. Prévia (vídeo ou slides) e depois a versão final, com capa e legenda. A entrega é o arquivo pronto, e quem publica é o usuário.

Classificação das 148 histórias por formato (principal e segundo): `formatos.json` e `formatos_por_historia.xlsx` (também no Drive, em Chuta a Empresa). Critérios: Anônima = marca muito conhecida + virada ou ideia que parece falsa + material para 1 min; Pistas = feito curto e forte, produto ou marca fácil de dar pista; Original = resposta que não é empresa, reconhecimento médio ou baixo, reputação com contexto ou história longa. Só 45 histórias têm pistas prontas no livro; nas outras, reescrever as pistas a partir do material. Real ou Falso ficou fora da conta.

Ordem de postagem: os formatos de adivinhar (Anônima, Real ou Falsa, Pistas) saem antes do Original da mesma empresa, que funciona como a revelação.

## Padrão técnico

- Formato Reels: proporção 9:16, 1080x1920 px (tela cheia), 30 fps.
- Duração (REGRA, 11/12/2026, substitui a de 10/12): vídeo do Instagram entre 30 s e 1 min (o tempo que a história pede; máximo 60 s; card final de 3 s); vídeos do TikTok (Parte 1 e Parte 2) com 1,02 min (62 s), porque o TikTok só monetiza acima de 1 minuto. A Parte 1 do TikTok é o MESMO vídeo do Instagram (mesmas cenas e voz), só com o final trocado e o card mais longo. Um roteiro só serve aos dois; 140 a 160 palavras, a narração termina entre 52 e 56,5 s. Detalhes na etapa 4 de `PRODUCAO_NOTURNA.md`.
- PADRÃO DE QUALIDADE (REGRA, 11/12/2026): (1) a narração conta uma HISTÓRIA com tensão (isca de curiosidade, personagem com desejo, obstáculo, virada, resultado), nunca uma lista de fatos; (2) ilustração ESPECÍFICA por cena (lugar, época, objetos, personagens próprios desenhados com `src/pessoasV2.tsx`), nunca o `Personagem` genérico em cenário vazio nem caixas brancas lisas; (3) a Parte 1 (Instagram e TikTok) termina com 3 OPÇÕES (A, B, C), a empresa certa e duas parecidas e conhecidas, com a posição da certa alternada; CTA fixo "Comenta A, B ou C que eu te conto a resposta no direct." (no TikTok, "Comenta A, B ou C. A resposta está na Parte 2."), voz em clipes prontos (`cta_opcoes_ig`, `cta_opcoes_tt`) e componente `CtaOpcoes`. Só a cena e a legenda das opções podem trazer nome de marca na Parte 1. Modelos: `AnonimaBarbieV2` e `AnonimaVictoriasSecretV2`. Não vale para os vídeos antigos já produzidos.
- Narração em 3ª pessoa, no passado, números sempre em algarismos, inclusive anos (ex.: 1961, 30 anos, 50 países). A voz lê certo, testado com 1961. Cerca de 150 a 165 palavras, gancho incluído (medido com a voz Lucas a 0,9; confirmar no primeiro roteiro real).
- Valores em dinheiro na narração (REGRA, 09/12/2026): sempre por extenso e com a moeda falada, nunca com símbolo. Escreva "10 milhões de dólares", "1 bilhão de reais", "150 mil dólares", e não "US$ 10 milhões", "R$ 1 bilhão" nem "U$" (a voz lê o símbolo errado). Vale para qualquer valor financeiro (preço, faturamento, investimento, multa, indenização) e nos roteiros da Parte 1 e da Parte 2. Nos cartões da tela o símbolo abreviado (ex.: "US$ 10 mi") pode ficar.
- Dados datados (REGRA, 09/12/2026): os números do livro (lojas, faturamento, ranking, "maior", países) são da época em que ele foi escrito e a empresa pode ter mudado. Nunca no presente ("hoje é a segunda maior", "são 305 lojas"). Sempre com o ano que o `.md` dá ("Em 2007, eram 305 lanchonetes") ou "na época", no passado. Vale para narração, legenda, resposta do direct e cartões da tela. Caso que gerou a regra: Habib's. DADOS ATUAIS (REGRA, 10/12/2026, daqui em diante, não retroativa para os já produzidos): todo dado financeiro (faturamento, lucro, valor de mercado, preço) ou de posição da empresa (ranking, "maior", nº de lojas, países, frota) é PESQUISADO HOJE na web, e o vídeo conta a trajetória: "Em 2007, era a 2ª maior rede do Brasil. Hoje é a 5ª." O dado de hoje vem só de fonte confiável (site oficial, relatório de RI, imprensa de negócios, ranking com ano), anotada no `REVISAO.md` com link e data; sem fonte confiável, não inventa: fica o dado do livro no passado com o ano. É a única exceção à regra de que tudo sai do `.md`. Detalhes em `PRODUCAO_NOTURNA.md` (etapa 2).
- Cadência da voz: usar conectivos na parte descritiva (abertura e contexto), como "No início dos anos 60, em Nova York, um imigrante fazia...". Frase curta e seca só nas viradas, como "Era a origem dele." e "Fez o contrário.". Fragmentos soltos tipo "Anos 60, Nova York." saem picotados na voz.
- Variar fórmulas e vocabulário entre episódios, exceto o gancho (ver "Gancho e capa fixos").
- Design decidido: ilustração plana (testes com fundo realista e híbrido foram descartados pelo usuário). Estilo: história ilustrada com personagens animados e cenários coloridos (ilustração plana feita no Remotion). Fundo: ilustração plana com cenário (estilo A). Legenda da tela em Oswald dentro de uma tira de papel creme levemente inclinada, texto marinho e palavras de destaque com marca-texto amarelo #FFE135 (estilo C). Sem música de terceiros.
- Um plano por frase. Efeitos só de `public/sfx/`.
- Arquivo: MP4, codec H.264, áudio AAC, para evitar perda de qualidade na compressão do app.
- Render: `npx remotion render src/index.ts <Composicao> out/<nome>.mp4 --concurrency=1 --crf=18 --codec=h264 --audio-codec=aac`, depois loudnorm.

## Reels: enquadramento e área segura

- Área segura: não colocar textos, logos ou elementos importantes nas bordas superior, inferior e laterais, onde ficam os botões e as legendas da interface. Margens do projeto em `src/base.ts` (`SEGURA`).
- Prévia no feed e no perfil: a grade pode recortar o vídeo em retrato 4:5 (1080x1350 px). Manter o assunto principal e a capa bem centralizados.

## Marca

- Logo e marca d'água "Chuta a Empresa" em todos os posts, vídeos e carrosséis.
- A marca d'água fica dentro da área segura, nunca colada na borda. Discreta: 50% de opacidade e tamanho menor (`MARCA_OPACIDADE` em `src/base.ts`).
- Logo escolhida: opção A, balão amarelo com interrogação (código em `src/Logo.tsx`). Marca d'água já aplicada nas cenas (`Marca` em `src/cenas.tsx`).
- Capas: modelo V1 (ver "Gancho e capa fixos"). Anônima e Original prontas (`CapaOriginalNike`, mesmo molde, com a empresa revelada na frase-pista). No Pistas (carrossel), o slide 1 é a capa. Falta Real ou Falso.

## Gancho e capa fixos

- Todos os vídeos de um mesmo formato começam com o mesmo gancho, igual em todos os episódios (ex.: todos os de Anônima começam igual). Exceção: o Original tem gancho personalizado a cada vídeo, mas sempre mantendo o template abaixo. O gancho conta dentro dos 62 s.
- Ganchos por formato:
  - Anônima: "Duvido você adivinhar o nome dessa empresa."
  - Real ou Falso: "Isso aconteceu ou eu inventei?"
  - Original (personalizado, muda a cada vídeo): "Você vai se surpreender como a [empresa] fez [algo da história]."
  - Pistas (carrossel, não é vídeo): "Aposto que você não acerta essa empresa nem com três dicas."
- Legenda do post: o CTA sempre diz que a resposta e a história vêm no direct: "Comenta que eu te conto a resposta e a história no direct. 👇". (Desde 11/12/2026, nas Anônimas novas a legenda traz as 3 opções "A) ... B) ... C) ..." e o CTA vira "Comenta A, B ou C que eu te conto a resposta e a história no direct. 👇".) A resposta do direct conta a história completa (não só a curiosidade), com todos os dados saindo do `.md`, e fecha com o convite para compartilhar. O CTA fixo dentro do vídeo e do slide final não muda.
- ESTILO DE CAPA ATUAL (REGRA, 11/12/2026, vale para todas daqui em diante): a arte da capa é uma cena REAL do vídeo (a da virada ou do conflito), dentro de um painel arredondado entre a frase-pista e a faixa de papel, nunca um ícone solto nem boneco genérico. Código: `PainelCena` em `src/CapasBarbie.tsx` (+ `SemChrome` em `src/cenasBarbieV2.tsx`); exemplos `CapaAnonimaBarbie`, `CapaAnonimaVictoriasSecret`, `CapaParte2BarbieV2`. Detalhes na etapa 4B de `PRODUCAO_NOTURNA.md`.
- Capa do Reels, modelo V1 (cena): molde fixo por formato (frase-pista grande, faixa de papel com o gancho e a marca no rodapé). Nunca escrever o nome do formato (Anônima, Real ou Falso, etc.) na capa e miolo por história (a cena da história, com o personagem no cenário principal). A frase-pista é o GANCHO da capa e tem que dar vontade de abrir (regra de 10/12/2026): nada de rótulo de assunto ("A crise da música" ✗), e sim promessa, transformação ou superlativo que a história cumpre ("Ela revolucionou a música" ✓, "Office-boy criou a maior locadora" ✓), em 2 linhas curtas, sem passar do que o `.md` sustenta. Sai da história e, nos formatos de adivinhar, nunca entrega o nome da empresa (no Original a empresa já é revelada, então o nome entra). Tudo dentro do recorte 4:5. Código em `src/Capas.tsx` (exemplo: `CapaAnonimaEp18`). A frase-pista de cada capa fica registrada em `producao.json`.

## Voz (ElevenLabs)

- Voz final dos vídeos: Lucas, direto do `vozes.mjs`. A voz clonada do Arthur (`arthur` em `scripts/vozes.json`, conversão com `scripts/converter.mjs`) foi testada e o usuário preferiu o Lucas. Fica disponível, mas não é a padrão.
- Narrador: Lucas (Engaging, Captivating and Kind), voice ID `7lu3ze7orhWaNeSPowWx`, velocidade 0,9, modelo `eleven_multilingual_v2`. Tudo em `scripts/vozes.json`. O `vozes.mjs` aceita VOZ, VELOCIDADE, ESTABILIDADE, SIMILARIDADE, ESTILO e MODELO por variável de ambiente, para testes.
- Plano Creator (a API informa 155.671 caracteres por mês; renova em 07/01/2027). Um vídeo gasta uns 1.000 a 1.200 caracteres. Saldo: `NODE_USE_ENV_PROXY=1 node scripts/credito_elevenlabs.mjs`.
- `NODE_USE_ENV_PROXY=1 node scripts/vozes.mjs roteiros/<formato>_epN-falas.txt <formato>_epN` gera `public/voz/<formato>_epN.mp3` e `src/data/<formato>_epN.json` (tempo de cada palavra, lido da própria voz, serve de base para a legenda da tela).
- Arquivo de falas: uma linha só, `NARRADOR: <narração inteira>`.
- Chave: na sessão na nuvem o proxy injeta a chave, não precisa de `.env`. Fora dela, usar `node --env-file=.env` com `ELEVENLABS_API_KEY`. Nunca abrir nem mostrar a chave.
- Ritmo medido com essa voz a 0,9: cerca de 2,9 palavras por segundo. Em 56,7 s de narração isso dá uns 150 a 165 palavras, menos que a estimativa anterior. Confirmar no primeiro roteiro real.

## Pasta no Drive (entrega)

- Pasta principal `Chuta a Empresa` (id 1L3LTT7j28TeYqexQTT48Difi27GwRC5c) com 3 pastas de fluxo: `Para revisar` (onde eu entrego), `Aprovados` (o Muse só posta daqui; só movo depois do OK explícito do usuário) e `Postados` (o Muse move para lá depois de postar). Cada uma tem duas subpastas, `Instagram` e `TikTok` (reorganizado em 09/12/2026). O que é de Instagram (Reels Anônima) fica em `<fluxo>/Instagram/<Empresa>_Anonima`; o que é de TikTok (Parte 1 e Parte 2) fica em `<fluxo>/TikTok/<Empresa>_TikTok`. Ids: Para revisar 14jYkwaRUQVh0fIFVLhQBDA8iYODgsqaW (Instagram 13ysgtcP4fotd3GjH_vYQgZkSkOCxRzHS, TikTok 1mKmrqRC0Xe5nvY6zDWO6aPw2cLScjOKm), Aprovados 1LhGC9okCI1cnxBi6HF67p9EvjWriIHCJ (Instagram 1zC1Fg-cGclxJQPxCIPLI8HvOLylOT4yG, TikTok 1JW5KZD2RdoAoAfgwSr_VfN8Y2VI9kAXK), Postados 1J2u_GzLfjyAUO-xgEn70ql7ftShWFPJU (Instagram 1cxonmOWkmdbAiXll_naGFA3obHO-8Gd2, TikTok 1rfpgQ_7DDHV8kAchr1htk9yhvKuuUp1F). A planilha `Formatos_por_historia` fica na raiz.
- Uma subpasta por post, com nomes só de empresa e formato, sem número de episódio: pasta `Haagen-Dazs_Anonima`, arquivos `Haagen-Dazs_Anonima_video.mp4`, `_capa.png`, `_legenda.txt` e `_resposta_direct.txt`. O Original não tem `_resposta_direct.txt`. No Pistas, no lugar do vídeo e da capa ficam `_slide1.png` a `_slide5.png`.
- `_resposta_direct.txt`: UMA mensagem só, sem separador, ESPAÇADA com uma linha em branco entre as ideias (a mensagem vem muito grande no direct; modelo: `posts/Apple_Anonima/resposta_direct.txt`), com no máximo 1.000 caracteres (limite do Instagram: depois de um comentário só sai uma mensagem e só os 1.000 primeiros caracteres chegam). Sem chaves `{}` (a Gaio lê como variável).
- Comentário para direct: Gaio (plano Pro). Depois que o Muse posta, rodar `NODE_USE_ENV_PROXY=1 node scripts/gaio_automacao.mjs <Empresa_Formato> "<frase do começo da legenda>" <pasta>/<Empresa_Formato>_resposta_direct.txt --publicar`. Sem `--publicar` só valida. O script acha o post pela legenda, cria a lista "Olha o direct" (9 respostas públicas) e a etiqueta do post, cria a automação presa àquele post e publica. O fluxo é SEMPRE o mesmo (desde 09/12/2026, sem pedir para seguir): comentou -> sem etiqueta -> manda a história direto no direct e etiqueta; quem comenta de novo já tem a etiqueta e não recebe nada outra vez (nem direct, nem resposta pública). Não existe mais filtro de seguidor nem botão "Já segui!". Para refazer uma já publicada: `--atualizar=<id da automação>`. Nunca mudar o desenho sem o usuário pedir. A chave da API fica no proxy (host api.gaio.social), nunca mostrar. Comentário anterior à publicação da automação não recebe resposta.
- O conector do Drive aceita até 10 MB por arquivo. Para subir o vídeo, comprimir com `npx remotion ffmpeg -i in.mp4 -c:v libx264 -preset slow -crf 29 -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart out.mp4` (uns 5,5 MB, sem perda visível em ilustração plana). A versão de qualidade (CRF 18) fica só local em `out/`.
- O Drive não troca o conteúdo de um arquivo: para atualizar, criar o novo e mandar o antigo para a lixeira. Só consigo renomear, mover ou apagar arquivos que o conector criou (arquivo subido na mão pelo usuário é só leitura para mim).
- Prompt do Muse em `prompt_muse.md`.
- Ao entregar um post, copiar também `legenda.txt` e `resposta_direct.txt` (Anônima e Pistas; o Original só tem a legenda) para `kit_series/posts/<Empresa_Formato>/`, commitar e enviar. A tarefa agendada (`scripts/gaio_rotina.mjs`, roda 5 minutos depois dos horários do Muse) lê dali e cria sozinha a automação da Gaio de cada post novo, sem precisar do Drive nem de aviso. Sem essa pasta no repositório, o post não ganha automação. ATENÇÃO: a rotina da Gaio pega o script de `claude/focused-cray-8iubm7` e os textos de `posts/` da `producao` (que sobrescreve). Se mexer em `posts/` ou no script depois de entregue, empurre para as DUAS branches (`git push origin HEAD:claude/focused-cray-8iubm7` e `git push origin HEAD:producao`), senão a automação nasce com o texto antigo. Se o post já saiu e a automação já foi criada com texto antigo, refaça com `--atualizar=<id>` (liste os ids em `GET /v1/workflows`).

## Formatos

| Formato | Prefixo | Composição | Seção da história | Saída |
|---|---|---|---|---|
| Original | `original_ep` | `OriginalEp` | Versão Original | `out/original/` |
| Anônima | `anonima_ep` | `AnonimaEp` | Versão Anônima | `out/anonima/` |
| Real ou Falso | `realfalso_ep` | `RealFalsoEp` | Versão Real ou Falsa | `out/realfalso/` |
| Pistas | `pistas_ep` | carrossel | Pistas Progressivas | `out/pistas/` |

Cada saída tem `<prefixo>NN.mp4`, `_roteiro.md` e `_capa.png`. No Pistas, que é carrossel, as imagens dos slides entram no lugar do `.mp4`. A capa segue o molde fixo do formato, com cena e frase-pista da história.

### Anônima

- Anônima, MODELO NOVO DO INSTAGRAM (REGRA DE 12/12/2026, tem prioridade sobre as regras de gancho fixo e de 3 opções deste arquivo): o gancho fixo "Duvido você adivinhar o nome dessa empresa." deixa de ser falado e vira só etiqueta na tela e na capa; a narração abre direto na aposta mais forte, sem palavra de categoria (café, garrafa, revista, carro...); nada identificável na tela; SEM as 3 opções A/B/C no Instagram (CTA "Comenta que eu te conto a resposta no direct."). Detalhes e modelos em `PRODUCAO_NOTURNA.md` (bloco "MODELO NOVO DO INSTAGRAM"). TikTok continua como antes até o usuário atualizar.
- Nunca revelar o nome da empresa, do produto ou marcas identificáveis em nenhum frame, exceto na cena das 3 opções (a certa aparece misturada com duas parecidas).
- CTA final: cena das 3 opções (A, B, C) com "Comenta A, B ou C que eu te conto a resposta no direct." (regra de 11/12/2026; os vídeos antigos ficam com "Comenta que eu te conto a resposta no direct.").
- Card final: logo A + "Chuta a Empresa" + "Você sabe qual é?" (assinatura é o nome do perfil, não o da série).

### Original

- CTA fixo: "Salva e comenta: qual empresa você quer ver aqui?" (substitui o antigo "Qual foi a oportunidade disfarçada que você viu aqui?", que gerava pouco comentário). Na tela, quadro de CTA em destaque com ícones de salvar e comentar.
- Card final: nome da empresa + "Chuta a Empresa" (assinatura é o nome do perfil).

### Real ou Falso

- Nada no vídeo pode entregar a resposta.
- CTA: "Isso é real, ou inventei? Comenta: REAL ou FALSO que te falo no direct!"

### Pistas

- Formato carrossel de imagens, não é vídeo. As regras de Reels, duração de 62 s, MP4, voz e card final não valem para este formato.
- Estrutura: slide de abertura com o feito da empresa e o gancho, uma pista por slide (três pistas, em sequência) e slide final com o CTA.
- Todo Pistas abre com um feito da empresa (uma ideia só: contexto, ação e resultado, sem nomear a empresa nem o setor de forma óbvia), em letra grande, antes do gancho fixo. O feito de cada história fica registrado em `producao.json` (`feito`). As pistas sobem de dificuldade e nenhuma repete o que o feito já disse.
- O slide de abertura tem um elemento visual indicando para deslizar para o lado.
- CTA final: "Comenta que eu te conto a resposta no direct."
- Tamanho: 1080x1350 px (4:5). Cinco slides: abertura com o gancho, três pistas e CTA.
