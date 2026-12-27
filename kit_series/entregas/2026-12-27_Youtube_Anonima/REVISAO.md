# Revisão — YouTube (Chad Hurley e Steven Chen) — Anônima + TikTok

Produção noturna 2026-12-27 (sessão 00:23). Formato: Anônima (modelo novo do Instagram, 12/12/2026).

## História escolhida

`oportunidades-disfarçadas/historias/89-youtube.md` (id 89), faixa A. Esta foi a 4ª tentativa da sessão (limite do manual); as 3 antes foram descartadas:

1. **id 10, Rolim Adolfo Amaro / TAM**: o seletor devolveu, mas essa Anônima já foi produzida e postada como `TAM_Original` (2026-12-08), antes de existir o `producao.json`. Pulada para não repetir a empresa.
2. **id 137, Coca-Cola Company**: já produzida e entregue por completo (Instagram + TikTok, `entregas/2026-12-12_Coca-Cola_*`), é inclusive o modelo `AnonimaCocaColaV3` citado no manual. Pulada pelo mesmo motivo.
3. **id 93, Henry Ford (linha de montagem)**: descartada antes do roteiro por falta de material para a Parte 2 — fora o nome do mecânico, Detroit e "carros", não sobrava número, citação nem desfecho novo (igual ao caso Toyota/Kaizen, id 139).

YouTube (id 89) tinha material suficiente para a Parte 2: dois fundadores nomeados com idade (Chad Hurley, 29, e Steven Chen, 27), o comprador (Google) não usado na Parte 1, e a frase "maior portal de vídeos do mundo — uma das maiores plataformas de conteúdo da história" do `.md`, distinta da regra de DADOS ATUAIS usada na Parte 1.

## Dados atualizados (regra DADOS ATUAIS, pesquisados na web)

| Frase | Dado | Fonte | Data da fonte |
|---|---|---|---|
| Parte 1, frase 13/14 ("Hoje, a plataforma é a maior empresa de mídia do mundo em faturamento. Maior até que os gigantes do cinema e da televisão.") e Parte 2, frase 12 ("Hoje, o YouTube fatura mais do que a Disney...") | YouTube ultrapassou a Disney e se tornou a maior empresa de mídia do mundo em receita em 2025 | Forbes Brasil, "YouTube ultrapassa a Disney e se torna a maior empresa de mídia do mundo em 2025" (forbes.com.br/forbes-money, março/2026); corroborado por outras fontes de imprensa de negócios (hardware.com.br, meioemensagem.com.br) citando receita do YouTube em torno de US$ 60-62 bi em 2025 | Busca realizada em 27/12/2026; artigo publicado em março/2026 |

Observação: não consegui abrir o artigo da Forbes Brasil diretamente (host fora da rede permitida nesta sessão: `forbes.com.br` e `hardware.com.br` falharam por DNS), então o dado vem do resumo da busca (WebSearch), não de leitura direta da fonte primária. A afirmação central ("YouTube ultrapassou a Disney em receita, é hoje a maior empresa de mídia do mundo") é consistente entre as fontes citadas na busca; os valores exatos em dólares variam um pouco entre elas (US$ 60-62 bi), por isso a narração usa só a comparação qualitativa ("maior empresa de mídia do mundo em faturamento" / "fatura mais do que a Disney"), sem citar um número de receita exato.

Nenhum outro dado financeiro/de posição do `.md` precisou de pesquisa (o valor da venda ao Google, US$ 1,6 bilhão, é histórico e já vem com o ano implícito "pouco mais de um ano depois" do lançamento em 2005).

## Modelo novo do Instagram (12/12/2026)

- Gancho fixo "Duvido você adivinhar o nome dessa empresa" virou só etiqueta na tela (cena 1) e faixa da capa — não é falado.
- Categoria mantida genérica: nunca "YouTube", "Google", "Chad Hurley", "Steven Chen" na Parte 1. Também evitei nomear a categoria de forma que entregasse a empresa (mantive "vídeo"/"site", termos comuns a vários concorrentes).
- Nada identificável em tela: coração, monitor antigo e botão de play genéricos (sem logotipo).
- SEM as 3 opções no Instagram: CTA "Comenta que eu te conto a resposta no direct." (9 palavras).
- A Parte 1 do TikTok reaproveita o mesmo vídeo e troca só o final: opções A, B e C.

## As 3 opções (etapa 4A, só TikTok)

- **A) YouTube** (correta) **B) Vimeo** **C) Dailymotion** — mesmo setor (plataformas de vídeo), fama desigual mas reconhecíveis no Brasil (mesmo padrão do exemplo Barbie/Bratz/Susi do manual).
- Posição da certa alternada da entrada anterior (Apple/Dell, id 141, `correta: "C"`): aqui `"A"`.

## Roteiros

- Parte 1 (Instagram + TikTok): `roteiros/anonima_youtube.md` e `roteiros/anonima_youtube-falas.txt` — 166 palavras (137 originais + 3 frases de história acrescentadas na etapa 3 para alcançar o mínimo de 51 s, todas elaborações de fatos já presentes no `.md`, sem inventar dado). Narração: 53,4 s (dentro de 51-56 s), sem precisar de ajuste de velocidade.
- Parte 2 (TikTok): `roteiros/parte2_youtube-falas.txt` — 177 palavras (acima do piso de 150-160 porque a 1ª geração, com 148 palavras, deu só 45,6 s; acrescentei 2 frases de reflexão/conexão, sem inventar dado, para chegar a 55,0 s, dentro de 52-56,5 s).

### Checagem de fatos (`checar_fatos.mjs`)

Avisos esperados em todos os arquivos, documentados aqui:
- "DADO DATADO" nas frases com "hoje" (Parte 1 e Parte 2, e nos textos do post): é o dado pesquisado da regra DADOS ATUAIS, com fonte acima.
- "número 600" / "nome Disney": o `.md` só traz "US$ 1,6 bilhão" (não "600" por extenso) e não cita "Disney"; ambos vêm da regra de dinheiro por extenso e da pesquisa DADOS ATUAIS, respectivamente.
- "nome Vimeo", "nome Dailymotion", "nome Parte": nomes das opções erradas e a palavra "Parte" (do "Parte 2"), esperados na legenda do TikTok Parte 1 (igual à nota do manual: "o aviso 'nome Parte' na legenda da Parte 1 é esperado").
- "nome Começou": falso positivo do script (primeira palavra da frase, maiúscula).

## O que a Parte 2 traz de novo (não usado na Parte 1)

- Nomes e idades dos fundadores: Chad Hurley (29 anos) e Steven Chen (27).
- O fato de que não era a primeira tentativa de site de relacionamentos dos dois (do `.md`: "lançaram **mais um** site de relacionamentos").
- O nome do comprador: Google.
- A frase do `.md` "maior portal de vídeos do mundo — uma das maiores plataformas de conteúdo da história" (distinta da comparação com a Disney, que é a atualização DADOS ATUAIS).
- O dado atualizado completo (YouTube hoje fatura mais do que a Disney), com o nome da Disney revelado (só pode aparecer na Parte 2).

## Crédito ElevenLabs

- Antes desta história: 104.921 caracteres restantes.
- Parte 1: 798 + 977 (2ª geração) caracteres de narração + ~50 do clipe CTA reaproveitado (já existente, não gastei de novo) = 977 (geração final usada).
- Parte 2: 804 (1ª geração) + 958 (2ª geração, usada) caracteres.
- Gasto total estimado nesta história: ~1.935 caracteres (977 + 958).
- Saldo après esta história: ~102.986 de 155.671 (renova em 07/01/2027). Confirmar com `credito_elevenlabs.mjs` antes da próxima sessão.

## Dúvidas / pontos de atenção para o usuário

- O dado "YouTube ultrapassou a Disney em receita em 2025" vem de uma busca (WebSearch), não de leitura direta da fonte primária (a Forbes Brasil e outro site ficaram fora da rede permitida nesta sessão). Vale conferir a matéria original antes de postar, se possível.
- As opções B e C (Vimeo, Dailymotion) são bem menos famosas no Brasil do que YouTube; se preferir, dá para trocar por "TikTok" como uma das erradas (decidi não usar TikTok para não confundir com a própria plataforma onde o vídeo é postado).
