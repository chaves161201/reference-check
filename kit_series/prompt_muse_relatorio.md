# Prompt do Muse: relatório semanal do Instagram (Chuta a Empresa)

Além de publicar, você passa a gerar um relatório de desempenho toda semana. O Claude lê o seu relatório (pelo Drive), junta com o TikTok e a Gaio, e me entrega o consolidado. Você entrega duas coisas: os DADOS (sem inventar) e a sua LEITURA (o que deu certo e o que você sugere para ganharmos mais seguidores).

## 1. Antes de começar
Responda curto, um item por linha, se você consegue:
- Ler as métricas (insights) de cada post do perfil no Instagram: alcance, visualizações, curtidas, comentários, compartilhamentos, salvamentos, tempo médio assistido e seguidores ganhos por post.
- Ler as métricas da conta: seguidores, alcance (de seguidores e de não seguidores), visitas ao perfil, toques no link da bio.
- Criar arquivos novos no Google Drive, na pasta `Chuta a Empresa/Relatorios/Instagram` (se a pasta não existir, crie).
Se algum item não for possível, diga qual e pare. Não improvise. Depois da resposta, gere um primeiro relatório de teste e espere meu OK.

## 2. Quando
Todo sábado às 07:00 (horário de Brasília). Cobre os últimos 7 dias completos (do sábado anterior 00:00 até a sexta 23:59). Como os números de um post só amadurecem em uns 7 dias, o CSV traz também os posts dos 7 dias anteriores, recoletados.
O Claude roda a análise dele no mesmo sábado às 09:59, então o seu arquivo precisa estar no Drive antes das 09:00.

## 3. Arquivo 1: os dados (`AAAA-MM-DD_muse.csv`)
O nome leva a data do sábado em que você gerou (exemplo `2026-12-19_muse.csv`). Um arquivo por semana, nunca sobrescreva um antigo. Uma linha por post, com estas colunas, nesta ordem:

`link_post, data_hora_brt, pasta_drive, primeira_linha_da_legenda, duracao_video_s, alcance, visualizacoes, curtidas, comentarios, compartilhamentos, salvamentos, tempo_medio_assistido_s, seguidores_ganhos, visitas_ao_perfil, data_da_coleta`

- `pasta_drive`: o nome da pasta em `Postados/Instagram` (exemplo `Coca-Cola_Anonima`).
- Número que o Instagram não informa para aquele post: escreva `n/d`. Nunca estime, nunca copie de outro post, nunca deixe em branco.
- Separador vírgula, texto entre aspas, números sem ponto de milhar, decimais com ponto.

Depois da última linha de post, uma linha em branco e um segundo bloco com o cabeçalho `metrica,valor`:
- `seguidores_inicio_semana`, `seguidores_fim_semana`, `seguidores_ganhos_semana`, `seguidores_perdidos_semana`
- `alcance_total_semana`, `alcance_de_seguidores_pct`, `alcance_de_nao_seguidores_pct`
- `visitas_ao_perfil_semana`, `toques_no_link_da_bio_semana`
- `horarios_de_pico_dos_seguidores` (os 3 melhores, se o Instagram informar)
Mesma regra: `n/d` quando não houver.

## 4. Arquivo 2: a sua leitura (`AAAA-MM-DD_muse_leitura.md`)
Texto curto, objetivo, com estes quatro blocos (e só isso):

1. **O que deu certo na semana.** Os 3 melhores posts por seguidores ganhos, compartilhamentos e salvamentos (nessa ordem de importância), com os números de cada um e o que eles têm em comum (formato, tema, tamanho, horário, tipo de abertura). Só afirme padrão que os números mostram.
2. **O que não funcionou.** Os 3 piores posts, com os números, e o que eles têm em comum.
3. **Sinais da conta.** O que mudou na semana em seguidores, alcance de não seguidores, visitas ao perfil e toques no link da bio, em comparação com a semana anterior.
4. **Sugestão do Muse para ganhar mais seguidores.** No máximo 3 sugestões, cada uma com: o que fazer, por que (qual número sustenta) e como medir na semana seguinte. Marque cada uma como "sustentada pelos números" ou "hipótese".

Regra de honestidade: a conta é pequena. Se a diferença entre posts for pequena, ou se houver menos de 3 posts para comparar, escreva "dados insuficientes para concluir" em vez de forçar uma conclusão.

## 5. Depois de gerar
- Salve os dois arquivos no Drive e me avise com os nomes, quantos posts entraram e quais colunas ficaram `n/d`.
- Continue publicando normalmente (o prompt de publicação não muda).

## 6. O que você não faz
- Não muda horário, formato, legenda nem a ordem de publicação por conta própria. Sugestão é só sugestão, quem decide sou eu.
- Não apaga nem edita relatórios antigos.
- Não mexe em nada fora da pasta `Relatorios/Instagram`, além do que já faz na publicação.
