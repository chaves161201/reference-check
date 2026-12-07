# Especificação da automação de comentários e direct

Ferramenta que cuida disso: Gaio (plano Pro), criada por API com `scripts/gaio_automacao.mjs` depois que o Muse posta. Testada com a Häagen-Dazs. Serve para qualquer ferramenta de comentário para direct.

## O que precisa fazer
Nos posts de Anônima e Pistas (o Original não usa):
1. Quando alguém comentar no post (qualquer comentário, menos os da própria conta), enviar por direct o texto de `<Empresa>_<Formato>_resposta_direct.txt` daquela publicação.
2. O texto é UMA mensagem (até 1.000 caracteres, sem `----------`). O Instagram só libera uma mensagem depois de um comentário.
3. Responder em público no comentário da pessoa com UMA frase curta, alternando as variações abaixo, sem repetir a mesma duas vezes seguidas no mesmo post.
4. Um direct e uma resposta pública por pessoa por post.
5. Intervalo mínimo de 1 minuto entre respostas. Se o Instagram limitar, parar e avisar.
6. Se o direct falhar (pessoa bloqueia mensagens), responder em público: "Me manda um oi no direct que eu te passo a resposta! 📩".
7. Ignorar comentários ofensivos, spam ou só com link. Nunca revelar a resposta em público.

## Variações da resposta pública
- Te mandei no direct! 📩
- Olha seu direct, a resposta já está lá! 👀
- Confere o direct, mandei pra você! 📬
- Resposta enviada no seu direct! 🎯
- Dá uma olhada no direct, já te respondi! 😉
- Mandei a resposta no direct, vai lá ver! 🔥
- Seu direct já tem a resposta! 📩
- Direct enviado! Vai lá conferir 👀
- Corre no direct, te contei tudo! 🏃

## O que perguntar antes de escolher a ferramenta
- Dispara com qualquer comentário em um post específico, ou só com palavra-chave?
- Dá para configurar uma resposta diferente por post? Como (na mão, planilha, API)?
- Envia mais de uma mensagem em sequência por direct?
- Responde o comentário em público com variações?
- Usa a API oficial da Meta (sem risco para a conta)?
- Preço e limite de mensagens por mês.

## Desenho do fluxo na Gaio (padrão, igual ao da Häagen-Dazs)
1. Gatilho: comentário no Feed/Reels, post específico, qualquer comentário, com a lista de respostas públicas.
2. Sem a etiqueta do post? Se já tem, encerra.
3. É seguidor? Sim: envia a história completa (1 mensagem) e põe a etiqueta. Não: envia "Pra liberar a resposta no direct, me segue aqui e toca no botão. Se já segue, é só tocar 😉" com o botão "Já segui!", que volta para a checagem de seguidor.
4. Quem recebeu o pedido para seguir também ganha a etiqueta do post (saída "logo depois do envio" do bloco de botões). Assim, quem comentar de novo não recebe direct nem resposta pública outra vez (a resposta pública só sai quando o fluxo manda mensagem).
