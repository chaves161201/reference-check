# REVISAO — Sadia / Transbrasil (história 142), produção noturna 2026-12-23

## História escolhida e por quê
`scripts/proxima_historia.mjs anonima` indicou a história 142 (Sadia / Transbrasil / Família Fontana), faixa A: marca muito conhecida, ideia que parece falsa (uma empresa de frios criando uma companhia aérea), material de sobra para separar bem o que vai na Parte 1 do que fica para a Parte 2. Nenhum critério de descarte se aplicou (sem política partidária, saúde ou promessa financeira; não é tragédia; sobra bastante informação nova para a Parte 2).

## Roteiro da Parte 1 (Instagram e TikTok)
Arquivo: `roteiros/anonima_sadia_transbrasil.md` (tabela completa frase a frase com a origem no `.md`).
- 157 palavras (modelo novo 12/12/2026: sem gancho falado, abre direto na aposta "Uma fábrica criou a própria companhia aérea", categoria do produto (carne/frios) nunca citada, "produtos"/"mercadoria" no lugar).
- `node scripts/checar_fatos.mjs 142 roteiros/anonima_sadia_transbrasil-falas.txt` → **ok**.
- Precisou de 2ª geração de voz: a 1ª ficou em 46,1 s (abaixo de 51 s); acrescentei 2 frases de história (o trajeto de 2h30 e reforcei a reclamação dos clientes) para chegar a 157 palavras. 2ª geração: 52,9 s. Dentro de 51–56 s.
- Sem 3 opções no Instagram (regra 12/12/2026, tem prioridade): CTA final falado na própria voz, "Comenta que eu te conto a resposta no direct." (cena `CtaDireto`).

## Roteiro da Parte 2 (TikTok)
Arquivo: `roteiros/parte2_sadia_transbrasil.md`.
- 155 palavras, voz gerada em 1 única geração: 55,7 s (dentro de 52–56,5 s), sem precisar de ajuste.
- Fatos novos (não usados na Parte 1): nomes Sadia, Transbrasil, Omar Fontana, Panair; citação completa com atribuição; nome formal "Sadia Transportes Aéreos" e slogan "Pelo ar, para o seu lar"; ano de fundação da Transbrasil (1972); causa da melhora das estradas (Juscelino Kubitschek, anos 1960); destinos Miami, Washington, Viena, Buenos Aires, Amsterdã; revelação da categoria (carne), guardada até esta parte.

## Checagem de fatos
`checar_fatos.mjs` rodou limpo nos dois roteiros e nos dois `_falas.txt`. Nos textos das legendas do TikTok Parte 1, os avisos "nome Perdigão", "nome Seara" e "nome Parte" são esperados (opções erradas de marca e a palavra "Parte 2", que não vêm do `.md` da história, só de marcas reais conhecidas do mesmo setor).

## Dados datados / dados atuais
A Transbrasil encerrou operações e não existe mais. Por isso NÃO se aplica a regra de "dado atual pesquisado na web": todo número (3ª maior companhia aérea, destinos, anos) é tratado só como fato histórico, sempre no passado e com o ano, sem pesquisa nem retrato "de hoje". Não há nenhuma pesquisa de dado atual a registrar aqui.

## 3 opções (etapa 4A, só no TikTok)
Opções: A) Perdigão, B) **Sadia (certa)**, C) Seara — todas marcas de alimentos/frigoríficos brasileiras, de fama parecida, para ninguém acertar por eliminação. Posição da certa: B (a entrada anterior em `producao.json`, Disney, usou C; alternei para B).

## Dúvidas / observações de pronúncia
"DC-3" (modelo do avião): ouvir a leitura da voz gerada; se soar estranho ("dê-cê três" vs. "dê-cê menos três"), ajustar a grafia numa próxima revisão.

## Crédito do ElevenLabs
Usados nesta história: ~1.300 caracteres (Parte 1: 2 gerações, ~1.650 caracteres no total pela 2ª geração ter sido necessária; Parte 2: 1 geração, ~900 caracteres). Saldo após a produção: 111.459 de 155.671 caracteres (plano Creator), renova em 2027-01-07.
