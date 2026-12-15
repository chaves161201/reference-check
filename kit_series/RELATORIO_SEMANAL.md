# Relatório semanal do perfil (Instagram + TikTok + Gaio + Muse)

Rotina agendada: todo sábado às 09:59 (horário de Brasília), 3 horas depois do Muse gerar o relatório dele (07:00). Objetivo único: ganhar seguidores. A rotina NÃO decide nada nem muda a produção: junta os dados, analisa, sugere até 3 testes e avisa o usuário (Arthur), que analisa e decide.

## Passo 0: repositório
`ls /home/user/reference-check/kit_series/RELATORIO_SEMANAL.md`. Se o repositório não existir, chame `mcp__claude-code-remote__add_repo` (owner=chaves161201, repo=reference-check, access=push) e siga o comando de clone. Depois, sempre: `cd /home/user/reference-check && git fetch origin claude/focused-cray-8iubm7 && git checkout -q FETCH_HEAD`. Traga também os textos e o andamento: `git fetch origin producao && git merge -q --no-edit origin/producao` (se der conflito, `git merge --abort` e siga com o que tem). Leia `kit_series/CLAUDE.md` para o contexto.
Datas: hoje é sábado; a janela é de 7 dias (sábado anterior a sexta), mais os 7 dias anteriores como comparação.

## Passo 1: visão do TikTok (BulkPublish)
- `list_channels` (canal TikTok `@chutaaempresa`, id 14721).
- `get_account_analytics` com channelIds=14721 dos últimos 14 dias: seguidores, curtidas totais, nº de vídeos. Calcule o ganho de seguidores da semana e da semana anterior.
- `list_posts` com channelId=14721 e `get_post_metrics` de cada post da janela, se houver (os vídeos do TikTok podem não passar pelo BulkPublish; nesse caso escreva "sem métricas por vídeo no BulkPublish" e não invente).
- Nunca estime número que a API não deu. Métrica não suportada = "n/d".

## Passo 2: visão da Gaio (comentário para direct)
- `NODE_USE_ENV_PROXY=1 node scripts/gaio_*.mjs` não é preciso: use `fetch` direto em `https://api.gaio.social` (o proxy injeta a chave; nunca a procure nem a mostre).
- `GET /v1/instagram/posts?limit=30` (id, legenda, data, é reel) e `GET /v1/workflows?limit=100&channel=instagram&trigger_event=comment&status=published` (título `<Pasta> (comentário para direct)`, `stats.total_runs` = quantas pessoas comentaram e receberam o direct).
- Junte cada automação ao post pela pasta (`kit_series/posts/<Pasta>/legenda.txt`, primeira linha = início da legenda). Para cada post da janela: comentários que viraram direct, dias no ar, direct por dia. Atenção: a automação nasce alguns minutos depois do post, e quem comentou antes não conta; automações criadas por `--atualizar` mantêm o histórico.
- Posts sem automação (Original, antigos) ficam "n/d".

## Passo 3: visão do Muse (Google Drive)
- Pastas no Drive (todas dentro de `Chuta a Empresa/Relatorios`, id 1rxY-hXFAoJxBqiLvyo0qoAoCmvg4lKTW): `Instagram` (1YyzAkkctMDizhwOPoLM49T-f2BJzrYhD, arquivos do Muse), `Semanal` (1-rWFz2kIyryi0bVZRivkDI8fJcAvlUom, meus relatórios) e `Decisoes` (1T9f-vlRRAeDR6huw3xw-kxqAJBlF0riA, decisões do Arthur).
- Procure na pasta `Instagram` o `AAAA-MM-DD_muse.csv` e o `AAAA-MM-DD_muse_leitura.md` mais novos (`search_files` com `parentId = '1YyzAkkctMDizhwOPoLM49T-f2BJzrYhD'` e `read_file_content`).
- Se o arquivo mais novo tiver mais de 3 dias ou não existir, escreva no topo do relatório "O MUSE NÃO ENTREGOU ESTA SEMANA" e siga só com TikTok e Gaio.
- Do CSV leia os posts e o bloco da conta. Da leitura leia: o que deu certo, o que não funcionou, sinais da conta e a sugestão do Muse. Cite o Muse como fonte, sem reescrever os números dele.

## Passo 4: cruzar com a produção
`kit_series/producao.json` e `kit_series/posts/<Pasta>/` dizem, para cada post: formato (Anônima, Escada), tema/empresa, duração, tipo de abertura, texto da capa, se tem direct. Monte uma tabela com cada post da janela e: data e hora, formato, duração, tipo de abertura, alcance, visualizações, compartilhamentos, salvamentos, seguidores ganhos, comentários, direct (Gaio). Calcule por formato e por horário a mediana (não a média: a conta é pequena).

## Passo 5: o relatório (arquivo `kit_series/relatorios/AAAA-MM-DD_relatorio_semanal.md`)
Em português, direto, sem travessão, tom de conversa profissional. Estrutura fixa:
1. **Resumo em 3 linhas** (o que aconteceu, o que mais pesou, o que sugerimos).
2. **Placar da semana**: seguidores (Instagram e TikTok, início, fim, ganho, comparação com a semana anterior), alcance, % do alcance que é de não seguidores, visitas ao perfil, taxa visita→seguidor (seguidores ganhos ÷ visitas), toques no link da bio.
3. **Visão TikTok.**
4. **Visão Gaio** (qual post gerou mais comentário→direct).
5. **Visão Muse** (dados + a leitura e a sugestão do Muse, atribuídas a ele).
6. **Consolidado**: o que as três visões mostram juntas, padrões por formato, duração, tipo de abertura e horário. Só afirme padrão sustentado por 3 posts ou mais; abaixo disso escreva "dados insuficientes". Compare o que o Muse sugeriu com o que os números realmente sustentam e diga onde concorda ou discorda.
7. **Resultado dos testes em andamento ou encerrados.** Leia os arquivos `AAAA-MM-DD_decisao.md` mais novos (Drive `Decisoes`, ou `kit_series/relatorios/decisoes/` no repositório) e o bloco "Resultado dos testes" da leitura do Muse. Para cada teste aprovado, compare os posts do grupo teste com o grupo controle, como a decisão define (posts, datas, métrica, regra de decisão), e conclua: funcionou, não funcionou ou inconclusivo, com os números. Regra de dois ciclos: com menos posts do que a decisão pede, diga "parcial, falta N posts" e não conclua. Se não houver decisão registrada, escreva "Nenhum teste em andamento".
8. **Até 3 testes sugeridos para a próxima semana**, em ordem de prioridade. Cada teste traz: hipótese; o que muda na produção (uma variável só; como o roteiro/vídeo/legenda/horário seria diferente); quantos posts e quantos dias; métrica de decisão (seguidores ganhos por post, compartilhamentos, salvamentos ou taxa visita→seguidor); regra de decisão ("se X passar de Y em N posts, adotamos"); risco. Prefira testes baratos de executar com o que já existe (formato Escada vs Anônima, duração, tipo de abertura, horário, legenda/CTA, capa).
9. **Limites desta análise** (amostra pequena, métricas n/d, o que faltou).

Regras: o crescimento de seguidores é o critério final (compartilhamento e salvamento pesam mais que curtida). Nada de inventar número, não completar dado ausente, citar a fonte de cada visão. Não altere prompts de rotinas, manual de produção, `producao.json`, `posts/` nem nada além de `kit_series/relatorios/`.

## Passo 6: salvar e entregar
- Copie o relatório para o Drive na pasta `Semanal` (id acima) como `AAAA-MM-DD_relatorio_semanal.md` (`text/plain`, `disableConversionToGoogleType: true`, conteúdo em `textContent`; só consigo mexer em arquivos que eu mesmo criei).
- Commit só de `kit_series/relatorios/` e `git push -q origin HEAD:claude/focused-cray-8iubm7` e `git push -q origin HEAD:producao` (se a `producao` for rejeitada: `git fetch -q origin producao && git merge -q --no-edit origin/producao` e empurre de novo). Trailers: "Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>" e o "Claude-Session" desta sessão. Não crie PR.
- `kit_series/relatorios/TESTES_DA_SEMANA.md`: grave nele os 3 testes sugeridos com o estado "SUGERIDO (aguardando decisão do Arthur)". Nunca marque nada como aprovado e nunca crie arquivo de decisão: quem registra a decisão é a sessão interativa, seguindo `DECISAO_SEMANAL.md`, depois que o Arthur escolher.
- A resposta final (que dispara o aviso no celular) começa com "Relatório semanal pronto" e traz: 3 linhas do resumo, os 3 testes em uma linha cada, o link do arquivo no Drive e o que faltou (por exemplo "Muse não entregou"). Termine com "Qual teste você aprova?".
