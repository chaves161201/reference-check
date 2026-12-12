# REVISÃO - Produção noturna 2026-12-12 (2ª sessão) - Howard Schultz / Starbucks / Hammarplast

## História escolhida e por quê

Seletor `node scripts/proxima_historia.mjs anonima` (branch `producao`, já pulando a Coca-Cola entregue pela 1ª sessão da noite) escolheu a história **100 - Howard Schultz / Starbucks / Hammarplast** (faixa A: marca muito conhecida, ideia que parece falsa, muito material para 1 min, 232 "pontos" de material). Não foi descartada: sem tema sensível, sem necessidade de inventar dado, a empresa (Starbucks) é fácil de esconder sem depender de logotipo em produto, e sobra bastante material exclusivo para a Parte 2 (nome do gerente, da empresa anterior, citações completas, o fato da loja original).

## Roteiro Parte 1 (Instagram + TikTok, mesmo vídeo)

Arquivo completo com tabela frase a frase e origem de cada uma: `roteiros/anonima_starbucks.md`. 157 palavras, narração (com CTA provisório) em 53,1 s - dentro de 51-56 s, sem precisar de ajuste de velocidade (fator 1). Com o CTA de 3 opções, a narração do Instagram fecha em 54,03 s (vídeo final: 58 s). Nunca revela o nome da empresa, do gerente nem da fabricante anterior; a cena das 3 opções é a única exceção.

**3 opções do CTA**: A) Starbucks (correta) B) McCafé C) Dunkin'. Escolhidas por serem marcas de café/coffee shop muito conhecidas no Brasil, de fama parecida com a Starbucks, para ninguém acertar só por eliminação. Posição da certa: A (as duas entradas mais recentes de `producao.json` tinham a certa em B - Barbie - e C - Coca-Cola -, então alternei para A, repetindo a mesma posição da Victoria's Secret, a mais distante das duas últimas).

## Dado atual pesquisado (regra DADOS ATUAIS, 10/12/2026)

O `.md` só dá o número do livro ("em seu auge, 15 mil lojas em 43 países", sem ano). Pesquisei hoje o dado mais recente:

- **40.990 lojas no fim do ano fiscal 2025** da Starbucks (encerrado em 28/09/2025): fonte oficial [Starbucks Reports Q4 and Full Fiscal Year 2025 Results](https://investor.starbucks.com/news/financial-releases/news-details/2025/Starbucks-Reports-Q4-and-Full-Fiscal-Year-2025-Results/default.aspx) (investor.starbucks.com, comunicado de 29/10/2025). Usado na Parte 1 como "Hoje, são mais de 40 mil lojas" (arredondado para baixo, sem casas decimais, para não soar "atual demais" com precisão de ano específico) e retomado na Parte 2 e nos textos.
- **16.864 lojas nos Estados Unidos e 8.011 na China** (61% do total global), mesma fonte e mesma data de corte (28/09/2025) - usado na Parte 2 como "mais de 24 mil lojas" (soma arredondada), informação NOVA que a Parte 1 não usa.
- Não encontrei, em fonte confiável e recente, o número atual de países/mercados (a cifra de "89 mercados" apareceu só em fontes secundárias fracas - Mappr, LinkedIn - sem confirmação no release oficial), por isso o vídeo NUNCA afirma um número de países "hoje": a Parte 1 só usa "43 países" no passado ("em seu auge"), sem atualizar esse dado específico.

## Checagem de fatos

`node scripts/checar_fatos.mjs 100 ...` rodado em todos os roteiros e textos. Avisos esperados (documentados aqui, não são erro):
- "40" / "24" (e nomes "Estados Unidos", "China") fora do `.md`: são os dados atuais pesquisados acima.
- "DADO DATADO" na frase "Até hoje, Schultz volta a visitar aquela primeira loja, para lembrar as raízes" (Parte 2): é citação direta da seção "Pistas Progressivas" do `.md` ("Schultz visita até hoje a primeira loja de Seattle para lembrar as raízes"), não uma atualização pesquisada - o "até hoje" já vem do material original.
- "McCafé", "Dunkin'" nos textos: são as duas opções erradas do CTA, não aparecem no `.md` por serem só distratores.
- "nome Parte" na legenda da Parte 1 do TikTok: esperado, por causa de "Parte 2" no texto.

## O que a Parte 2 traz de novo (não repetido da Parte 1)

Nome do gerente (Howard Schultz) e da fabricante anterior (Hammarplast); nome da empresa (Starbucks); a frase de Schultz "foi como se tivesse descoberto um novo continente" (versão Original do `.md`); a citação longa de Schultz sobre o legado da empresa ("Deslizo a mão sobre os antigos balcões de madeira... esse é o nosso legado", da seção Citação Marcante); o fato de que toda unidade Starbucks nasceu daquela primeira loja de Seattle; o fato de que Schultz ainda visita a primeira loja até hoje (Pistas Progressivas, item 3); o dado atual de lojas nos EUA e na China. Card final revela o nome "STARBUCKS".

Voz da Parte 2: gerada a 51,46 s (abaixo de 52 s), ajustada com `atempo=0,97` (dentro do limite de desaceleração) para fechar em 53,05 s, dentro de 52-56,5 s.

## Dúvidas / pontos de atenção para o usuário

- Nenhuma pendência bloqueante. A única incerteza é o número de "mercados/países" atuais da Starbucks, que optei por não citar (sem fonte confiável o suficiente) - só fica registrado o histórico ("43 países", no passado).

## Crédito ElevenLabs

Início da sessão: 137.891 caracteres restantes (de um limite de 155.671). Depois da voz da Parte 1 (894 caracteres) e da Parte 2 (922 caracteres) - os CTAs de 3 opções reaproveitaram os clipes fixos `cta_opcoes_ig` e `cta_opcoes_tt`, sem gastar voz nova: **137.092 caracteres restantes**, renovação em 07/01/2027.
