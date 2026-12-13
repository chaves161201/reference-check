# Revisão - Toyota / Lexus (história 147)

## História escolhida e por quê
`node scripts/proxima_historia.mjs anonima` indicou a história 147 (Toyota / Lexus), faixa A, marca muito conhecida, virada clara ("montadora de carros baratos cria o carro de luxo mais bem avaliado da América") e material suficiente para os três vídeos. Não havia entrada prévia em `producao.json` para o id 147 (não é retomada; é diferente do id 86, já produzido, que é a história "Toyota Crown"/chacota). Não descartada: não envolve política partidária, saúde ou promessa financeira; não exige inventar dado; a empresa pode ficar oculta na Parte 1 sem vazar por outra via; o `.md` traz fatos de sobra para a Parte 2 sem repetir a Parte 1 (o plano de 4 etapas, os carros-alvo nomeados — Mercedes S Class e BMW 7 Series —, a revista Car and Driver, os modelos exatos testados — BMW 735i e Mercedes 420SEL —, o slogan "a inabalável busca da perfeição" e a citação de Schopenhauer).

## Dado financeiro/de posição (regra DADOS ATUAIS)
A história não traz nenhum dado de faturamento, valor de mercado, ranking ou "maior/segunda maior" sobre a Toyota ou a Lexus — só o resultado do teste da revista Car and Driver em 1989, que é um fato histórico datado, não uma posição atual. Por isso não havia nenhum dado a pesquisar/atualizar: narração, legenda e resposta do direct ficam só com os fatos do `.md`, no passado, sem nenhuma afirmação "hoje"/"atualmente".

## Roteiros

### Parte 1 (59,5s, base do TikTok) - `roteiros/anonima_toyotalexus-falas.txt`
153 palavras (+ CTA), narração 54,57s antes do CTA (ajustada com atempo 1,023 para caber com folga depois da troca do CTA; ficou em 55,48s na versão `_opc` do Instagram e 55,89s na versão `_tt` do TikTok). Nunca revela montadora, marca ou carro; as 2 montadoras alemãs citadas no `.md` (BMW e Mercedes) ficam generalizadas como "marcas alemãs consagradas". Frase a frase (origem no `.md`):
1. Gancho fixo.
2. Isca: "uma montadora... venceu os próprios espelhos que escolheu copiar" (resumo do resultado, seção "Resultado", sem nomear).
3. "Início dos anos 1980, nos EUA" (seção "O Problema").
4. "Vendia cada vez mais, mas... carro pequeno e econômico" (seção "O Problema").
5. "Entrar no luxo, contra marcas alemãs consagradas, parecia impossível" (seção "O Problema", generalizando "BMW, Mercedes-Benz, Jaguar e Cadillac").
6. "A equipe comprou os rivais... desmontou peça por peça" (seção "A Virada", etapa 1 do plano).
7-8. "Alugou uma casa... Califórnia... shoppings de luxo, clubes de golfe" (seção "A Virada", etapa 2 do plano).
9. A virada: "a imagem pesava mais que o motor" (seção "A Virada": "imagem importava mais que performance").
10-11. "Construir um carro do zero... nome novo... promessa de perfeição" (seção "A Virada", etapas 3 e 4, generalizando o slogan real para não entregar a marca).
12-13. "6 anos depois, em 1989... venceu em cada categoria avaliada" (seção "Resultado").
14. CTA fixo com as 3 opções.

Checagem de fatos (`checar_fatos.mjs`): sem avisos (depois de trocar "Estados Unidos" por "EUA", para bater com a grafia do `.md`).

### Parte 2 (TikTok, 62s) - `roteiros/parte2_toyotalexus-falas.txt`
149 palavras, narração 55,0s (dentro de 52-56,5s, sem precisar de ajuste de velocidade). Estrutura: lembrete (1 frase, retomando só a pista da Califórnia, sem repetir o restante), revelação curta ("Era a Toyota, criando o Lexus"), informação NOVA (o plano de 4 etapas nomeado passo a passo; os 2 carros-alvo citados pelo nome — Mercedes S Class e BMW 7 Series —; a revista Car and Driver; os modelos exatos do teste de 1989 — Lexus LS 400 contra BMW 735i e Mercedes 420SEL —; o slogan real "a inabalável busca da perfeição"), uma frase de lição ("não bastava um motor melhor, era preciso mudar a própria imagem") e CTA fixo "Salva e comenta: qual empresa você quer ver aqui?". `checar_fatos.mjs`: sem avisos.

## O que a Parte 2 traz de novo
Os nomes Toyota e Lexus; o plano de 4 etapas (estudar a concorrência, entender o cliente rico, desenvolver do zero, resolver o problema de imagem); os nomes dos 2 carros-alvo (Mercedes S Class, BMW 7 Series); o nome da revista (Car and Driver); os modelos exatos do teste de 1989 (Lexus LS 400, BMW 735i, Mercedes 420SEL); o slogan real da marca.

## Pronúncia (ouvir antes de aprovar)
Nomes e siglas em inglês lidos pela voz Lucas: "Lexus", "Car and Driver", "BMW 735i", "Mercedes 420 SEL", "LS 400". Recomendo ouvir a Parte 2 inteira para confirmar que a leitura ficou natural.

## 3 opções (etapa 4A)
Opções: A) Honda, B) Nissan, C) Toyota (correta). A entrada mais recente em `producao.json` (Coca-Cola) tinha a correta em B; aqui alternei para C. Honda e Nissan são montadoras japonesas tão conhecidas quanto a Toyota no Brasil, do mesmo porte e segmento (carros de passeio em massa), nenhuma informação inventada sobre elas.

## Capa (frase-pista)
Opções consideradas: (1) "Bateu os carros que copiou"; (2) "Virou o carro mais caro copiando os mais caros"; (3) "Copiou para vencer". Escolhida a (1), por caber em 2 linhas curtas, não citar o formato nem a empresa, e ser sustentada pelo resultado real do `.md` (venceu os próprios carros escolhidos como referência). Arte: a cena da virada (a balança "imagem pesa mais que o motor"), painel `PainelCena` sobre `CenaVirada` em `src/cenasToyotaLexusV2.tsx`.

## Dúvidas / decisões conservadoras
- O slogan citado na Parte 1 ("a promessa de perfeição") é uma paráfrase do slogan real ("a inabalável busca da perfeição"), para não entregar a marca antes da hora; o slogan exato só aparece na Parte 2.
- Os carros rivais nomeados no `.md` (BMW, Mercedes-Benz, Jaguar, Cadillac) ficam generalizados como "marcas alemãs consagradas" na Parte 1 (só BMW e Mercedes são de fato alemãs entre as citadas; Jaguar e Cadillac não entraram na frase para não imprecisar o gentílico).
- Personagens (engenheiros e executivos) usam `Pessoa` de `src/pessoasV2.tsx` (tipos "pai"/"mae"), sem nome nem semelhança reivindicada com pessoas reais; nenhum nome de executivo da Toyota aparece no `.md`, então nenhum foi inventado.

## Crédito ElevenLabs
Antes desta produção: 135.132 caracteres restantes (consulta no início da sessão, plano Creator, renova em 07/01/2027).
Gerações usadas: Parte 1 (1 geração, 913 caracteres + ajuste de velocidade sem gastar crédito novo), CTA das opções do Instagram e do TikTok (reaproveitados os clipes fixos `cta_opcoes_ig`/`cta_opcoes_tt`, sem gastar crédito novo), Parte 2 (1 geração, 816 caracteres).
Depois desta produção: 134.371 caracteres restantes (conferido com `credito_elevenlabs.mjs`). Total gasto: 761 caracteres.

# Instagram refeito em 13/12/2026 (V3): hook direto, categoria escondida, sem opções

Pedido do usuário: a produção da noite saiu no modelo antigo (hook fixo falado, "montadora" e "carros" na narração e na tela, 3 opções Honda, Nissan e Toyota). Refeito só o Instagram; o TikTok (Parte 1 e Parte 2) continua na versão anterior até o usuário pedir.

- **Hook direto**: abre com "Uma marca barata quis vencer as melhores." O "Duvido você adivinhar a empresa" virou só etiqueta na primeira cena e na faixa da capa.
- **Categoria escondida**: sem "montadora", "carro" nem "motor" (narração, tela e legenda). Entram "marca", "produto", "rivais", "desempenho". Na tela, todos os carros viraram um produto genérico (caixa com faixa, `Produto` em `src/cenasToyotaLexusV3.tsx`). A legenda perdeu #carros e #automoveis. Ainda dá pista: "marcas alemãs consagradas", "bairro badalado da Califórnia" e "revista especializada" (todos do `.md`).
- **Sem as 3 opções**: CTA "Comenta que eu te conto a resposta no direct." (cena "Comenta aí!"). Legenda sem A/B/C.
- **Roteiro** `roteiros/anonima_toyotalexus_v3-falas.txt`: 155 palavras, narração até 54,6 s, vídeo de 58,5 s. Todos os fatos vêm do `.md` (anos 1980, imagem de econômico, rivais comprados e desmontados, casa na Califórnia onde a equipe viveu como rica, imagem pesava mais que o desempenho, tudo do zero, nome novo e "a inabalável busca da perfeição", 6 anos, 1989, venceu em todas as categorias). "Mandou engenheiros japoneses" ficou "mandou a equipe" para não entregar o país.
- **Capa**: cena da virada (balança imagem x desempenho), pista "Estudou os rivais. / Depois os venceu".
- **Voz**: ElevenLabs Lucas 0,9, 950 caracteres.

## Capa e legenda trocadas em 13/12/2026

Pedido do usuário: "Estudou os rivais. Depois os venceu" não convidava a assistir; o mote é mudança de percepção. Capa nova: "Marca barata virou / o desejo dos ricos" (opção 2 aprovada). Legenda reescrita no mesmo mote.
