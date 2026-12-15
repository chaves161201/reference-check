# Chuta a Empresa: resumo do sistema

> **TESTE ESCADA (15/12/2026).** Cada noite agora tem 2 sessões diferentes: 00:23 = Anônima (Instagram + TikTok, como antes) e 02:11 = Escada (só Instagram, o formato do Boticário, manual `PRODUCAO_ESCADA.md`). Teste de 2 semanas, veredito em 02/01/2027 (`relatorios/decisoes/2026-12-15_decisao.md`). Análise semanal: Muse sábado 07:00, Claude sábado 09:59 (`RELATORIO_SEMANAL.md`, `DECISAO_SEMANAL.md`).


> **MUDANÇA DE ESTRATÉGIA (08/12/2026): só existe o formato Anônima.** Original e Pistas (Três Dicas) foram desativados e as rotinas de produção deles foram apagadas. O que já foi postado no Instagram fica. Instagram: só Reels Anônima levando para o direct (fluxo da Gaio igual). TikTok: só vídeos, e cada Anônima ganha uma Parte 2 que revela a empresa e conta a história, postada junto com a Parte 1 (formato da Parte 2 em definição). `formatos.json` foi recategorizado: todas as histórias viram Anônima, com faixa A (melhor), B, C (só com adaptação) e D (reserva). O seletor `scripts/proxima_historia.mjs anonima` já segue isso e pula qualquer história já produzida em outro formato. Onde este documento falar de Original e Pistas, vale só como histórico.

Atualizado em 07/12/2026. Perfil @chutaaempresa, série "Oportunidades Disfarçadas", baseada no livro de Carlos Domingos (crédito na bio e nas hashtags).

## 1. A ideia em uma frase
Todo dia o sistema cria 3 posts novos de madrugada (1 Original, 1 Anônima, 1 Três Dicas), você revisa de manhã, o Muse posta nos horários do dia e a Gaio responde sozinha quem comenta, mandando a história no direct.

## 2. Um dia completo, do começo ao fim

**Madrugada (sem você)**
- 22:17, 00:23 e 02:11 (horário de Brasília): três sessões minhas rodam, uma por formato. Cada uma escolhe uma história, escreve o roteiro, confere os fatos, gera a voz, desenha as cenas, renderiza o vídeo, faz a capa e a legenda.
- O resultado vai para o repositório, na branch `producao`, na pasta `entregas/<data>_<Pasta>/`.
- Se acabar o crédito da voz, a sessão para sem produzir nada pela metade, avisa quando renova, e a da noite seguinte tenta de novo sozinha, retomando a mesma história.
- Você recebe uma notificação no celular quando cada sessão termina.

**Manhã (você, uns 10 a 15 minutos)**
1. Me diga "sobe a noite". Eu levo os posts do repositório para `Para revisar` no Drive (Instagram em `Para revisar/Instagram`, TikTok em `Para revisar/TikTok`).
2. Revise cada pasta: vídeo ou slides, capa, legenda, resposta do direct e o arquivo `REVISAO.md` (roteiro com a fonte de cada frase e a checagem de fatos).
3. Diga o que aprova. Eu movo os aprovados para `Aprovados/Instagram` ou `Aprovados/TikTok`. O que precisar de ajuste, você me diz e eu refaço.

**Durante o dia**
- O Muse lê a pasta `Aprovados/Instagram` e posta nos horários 08:00, 11:00, 14:00, 17:00 e 20:00, e move a pasta para `Postados/Instagram`. O TikTok não passa pelo Muse (por enquanto sai pelo BulkPublish, depois que o canal for conectado).
- 5 minutos depois de cada horário (08:05, 11:05, 14:05, 17:05, 20:05, mais 22:05 de segurança), uma tarefa minha acha o post novo na Gaio e cria a automação daquele post.
- Quem comenta recebe uma resposta pública curta ("Te mandei no direct! 📩") e a história completa no direct. Não pede mais para seguir: a história vai direto no direct para todo mundo que comenta. Quem comenta de novo não recebe nada outra vez.

## 3. Os três formatos
- **Anônima (vídeo 62 s):** conta a história sem dizer o nome da empresa. Gancho fixo: "Duvido você adivinhar o nome dessa empresa." CTA: comentar para receber a resposta no direct.
- **Original (vídeo 62 s):** conta a história com o nome da empresa. Gancho personalizado: "Você vai se surpreender como a [empresa] fez [...]". CTA: salvar e comentar qual empresa você quer ver. Não tem direct.
- **Três Dicas, ou Pistas (carrossel de 5 slides):** o feito da empresa, três pistas em dificuldade crescente e o CTA para comentar. Tem direct com a resposta.
- Regra de ordem: os formatos de adivinhar saem antes do Original da mesma empresa, que funciona como revelação.
- Real ou Falso ficou de fora, por decisão sua.

## 4. As peças do sistema
- **Remotion (vídeos e slides):** projeto `kit_series` no repositório. Ilustração plana, legenda em tira de papel creme com destaque amarelo, 1080x1920, 30 fps, 62 s exatos, marca d'água do perfil.
- **ElevenLabs (voz):** voz Lucas, velocidade 0,9. Plano Creator. Um vídeo gasta cerca de 1.100 caracteres. Com 2 vídeos por dia, são uns 66 mil caracteres por mês. Os 3 formatos juntos cabem folgados no saldo, que a API informa como 155.671 caracteres e renova em 07/01/2027.
- **Google Drive:** a pasta `Chuta a Empresa` com `Para revisar`, `Aprovados` e `Postados` (cada uma com as subpastas `Instagram` e `TikTok`), mais a planilha `Formatos_por_historia`.
- **Muse (Meta):** só publica o que está em `Aprovados/Instagram` e move para `Postados/Instagram`. Não responde comentários.
- **Gaio (plano Pro, R$ 74,90 por mês até 1.500 contatos):** responde comentários e manda o direct, pela API oficial do Instagram. Eu crio cada automação por API.
- **GitHub:** guarda tudo. A `main` tem o projeto e os scripts. A branch `producao` recebe o que as sessões noturnas fazem.
- **Tarefas agendadas:** 3 de produção (noite) e 1 da Gaio (dia).

## 5. Tarefas agendadas
| Tarefa | Horário (Brasília) | O que faz |
|---|---|---|
| Produção Original | 22:17 todo dia | 1 Original |
| Produção Anônima | 00:23 todo dia | 1 Anônima |
| Produção Três Dicas | 02:11 todo dia | 1 Pistas |
| Automação da Gaio | 08:05, 11:05, 14:05, 17:05, 20:05 e 22:05 | Cria a automação de comentários de cada post novo |

## 6. Pastas e arquivos que importam
- Drive, `Chuta a Empresa`: `Para revisar` (entrego aqui), `Aprovados` (o Muse posta daqui) e `Postados`, cada uma com `Instagram` e `TikTok`.
- Cada post tem uma pasta `<Empresa>_<Formato>` (ex.: `Nike_Original`) com `_video.mp4` e `_capa.png` (ou `_slide1` a `_slide5`), `_legenda.txt` e `_resposta_direct.txt` (Anônima e Pistas).
- Repositório, `kit_series/`: `CLAUDE.md` (todas as regras), `PRODUCAO_NOTURNA.md` (o manual da madrugada), `formatos.json` (classificação das 148 histórias), `producao.json` (o que já foi feito), `posts/` (texto de cada post, que a Gaio lê), `entregas/` (o que as sessões noturnas entregam), `scripts/` (Gaio, voz, escolha de história, saldo da voz).

## 7. Regras que nunca mudam
- Nunca inventar dado: tudo vem do arquivo da história.
- Anônima nunca revela a empresa, em nenhum frame, na capa nem na legenda.
- Todo vídeo tem 62 s. Voz Lucas. Sem música de terceiros.
- Resposta do direct: uma mensagem só, até 1.000 caracteres.
- O fluxo da Gaio é sempre o mesmo (etiqueta e resposta direta no direct, sem pedir para seguir) e não muda sem você pedir.
- Quem publica é o Muse, só o que você aprovou.

## 8. O que foi construído hoje
- Original da Nike (roteiro, 12 cenas, voz, vídeo, capa, legenda), em `Aprovados`, para a janela das 20h.
- Classificação das 148 histórias por formato.
- Fluxo de pastas no Drive e prompt do Muse.
- Foto de perfil do Instagram (balão amarelo com interrogação).
- Automação da Gaio por API, testada na Häagen-Dazs e no Nintendo, sem pedir para seguir (desde 09/12) e sem repetição para quem comenta de novo.
- Tarefa agendada da Gaio e PR com tudo mesclado na `main`.
- Produção noturna: seletor de história, checagem de saldo da voz, manual da madrugada e as 3 tarefas.

## 9. Limites e riscos (o que pode dar errado)
- **A produção noturna é nova.** Cada vídeo exige desenhar cenas do zero. Nas primeiras noites, espere ajustes de layout ou de ritmo, e olhe o `REVISAO.md` com atenção. O que não prestar, eu refaço.
- **As sessões noturnas não acessam o Drive.** Por isso entregam pelo repositório e dependem do "sobe a noite" de manhã.
- **Comentários nos 5 minutos antes da automação ficam sem resposta.**
- **Se o Muse atrasar,** o post pode sair depois da rotina das 5 minutos. A rodada de 22:05 pega o que sobrou.
- **Sem a pasta do post em `posts/`,** a Gaio não cria a automação (a rotina avisa).
- **Contatos da Gaio:** o preço sobe por faixa conforme mais gente comenta (até 2.500, R$ 124,90; até 5.000, R$ 184,90). Sem pagar a fatura, as automações pausam.
- **Temas sensíveis** (política partidária, saúde, promessa financeira; tragédia e acidente são liberados) são descartados na escolha da história.

## 10. Quando algo não funciona
- **Post saiu sem resposta no direct:** veja se a automação existe na Gaio e se o post tem pasta em `posts/`. Me chame que eu rodo a tarefa na hora.
- **Sessão da noite sem entrega:** a notificação diz o motivo. Se for crédito da voz, ela retoma sozinha na noite seguinte.
- **Quer mudar horário, quantidade ou formato:** me peça, eu ajusto as tarefas agendadas.
