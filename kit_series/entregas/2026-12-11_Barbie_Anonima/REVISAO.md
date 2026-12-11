# Revisão - Barbie / Mattel (história 94)

## História escolhida e por quê
`node scripts/proxima_historia.mjs anonima` indicou a história 94 (Ruth Handler / Barbie / Mattel), faixa A, marca muito conhecida, virada clara e material suficiente para os três vídeos. Não havia entrada prévia em `producao.json` para o id 94 (não é retomada). Não descartada: não envolve política partidária, saúde ou promessa financeira; não exige inventar dado; a empresa pode ficar oculta na Parte 1 sem vazar por outra via (não há marca no produto que apareça visualmente); o `.md` traz fatos de sobra para a Parte 2 sem repetir a Parte 1 (nomes Ruth Handler, Elliot, Bárbara, Mattel, a boneca Lili, a vitrine na Suíça, a feira de Nova York, as grifes que vestiram a Barbie).

## Dado de posição pesquisado hoje (regra DADOS ATUAIS)
O único dado financeiro/de posição da história é "mais de 1 bilhão de bonecas vendidas" (contagem de unidades). Pesquisei hoje (WebSearch) e as fontes atuais que encontrei (Wikipédia, citando também o Guinness World Records, que usa a mesma base de ~2009/Forbes) seguem indicando o mesmo total histórico de "mais de 1 bilhão" — não achei uma atualização mais recente e confiável com número maior ou diferente (o dado anual mais recente que apareceu, vendas de 2021, é parcial e não substitui o total histórico). Como o valor pesquisado hoje bate com o valor do livro, mantive a frase "até hoje, mais de 1 bilhão de unidades já foram vendidas" (narração) e "mais de 1 bilhão de unidades vendidas" (roteiro de 30s) no presente/"até hoje", já que é o dado atualizado e confirmado, não o dado datado do livro. Fonte: Wikipédia (artigo "Barbie") e Guinness World Records ("Best-selling doll"), consultadas em 11/12/2026. Isso é esperado gerar o aviso "DADO DATADO" do `checar_fatos.mjs` nessas frases; é o caso previsto no manual (dado atualizado, registrado aqui).

## Roteiros

### Parte 1 (62s, base do TikTok) - `roteiros/anonima_barbie-falas.txt`
162 palavras, narração 55,4s. Nunca revela empresa/produto/pessoa. Frase a frase (origem no `.md`, seção "O Problema"/"A Virada"/"Resultado", generalizando para não entregar a empresa):
1. Gancho fixo.
2. Mãe observava a filha de 10 anos na sala (seção "O Problema").
3. Filha recortava revistas em vez de bonecas bebê ("O Problema").
4. Mãe percebeu que crianças sonhavam com o futuro ("O Problema").
5. Desenvolveu a boneca adulta por conta própria ("A Virada").
6. Marido achou caro, engavetou ("A Virada").
7. Vitrine na Europa (generalizado de "Suíça", que fica reservado para a Parte 2) com a boneca pronta ("A Virada").
8. Usou como referência ("A Virada").
9. Lançou em 1959, numa feira de brinquedos (cidade Nova York reservada para a Parte 2) ("Resultado").
10. Fábrica pequena virou gigante do setor ("Resultado").
11. Mais de 1 bilhão de unidades vendidas (fato surpresa + pesquisa de hoje).
12. CTA fixo.

Checagem de fatos (`checar_fatos.mjs`): 2 avisos esperados e revisados à mão: "nome Estados/Unidos" (parafraseio de "EUA", mesmo fato do `.md`, não é dado novo) e "DADO DATADO" na frase do 1 bilhão (ver seção acima).

### Parte 1 (30s, Instagram) - `roteiros/anonima_barbie_30-falas.txt`
78 palavras, narração ajustada para 26,7s (desacelerada de 25,3s com atempo 0,948, sem gastar geração nova). Reaproveita a mesma fiação de frases da versão longa (frases 1, 3, 5, 6, 7, 9, 11 do roteiro longo, resumidas) para poder reusar as mesmas cenas (`so(QUADROS_BARBIE, [1,3,5,6,7,9,11,12,13])`). Mesmo aviso esperado de "DADO DATADO" na frase do 1 bilhão.

### Parte 2 (TikTok, 62s) - `roteiros/parte2_barbie-falas.txt`
146 palavras, narração 52,8s. Estrutura: lembrete (1 frase, retomando só a pista, sem repetir detalhes), revelação curta ("Era a Barbie, da Mattel"), informação NOVA (nomes Ruth Handler e Bárbara e a origem do nome; a vitrine era na Suíça em 1956 e a boneca de referência se chamava Lili; o marido se chamava Elliot e o casal fabricava casinhas de madeira antes de fundar a Mattel; o lançamento foi numa feira de brinquedos em Nova York; a Barbie já foi vestida por Yves Saint-Laurent, Dior, Versace, Armani e Calvin Klein), lição/desfecho e CTA fixo "Salva e comenta: qual empresa você quer ver aqui?". Nenhum fato da Parte 1 é repetido, exceto o lembrete da primeira frase. `checar_fatos.mjs`: sem avisos.

## O que a Parte 2 traz de novo
Nomes (Ruth Handler, Elliot, Bárbara), a origem do nome "Barbie" (apelido da filha), a cidade e o ano da vitrine (Suíça, 1956), o nome da boneca de referência (Lili), a origem do casal como fabricantes de casinhas de madeira antes da Mattel, a cidade do lançamento (Nova York) e as grifes que já vestiram a Barbie (Yves Saint-Laurent, Dior, Versace, Armani, Calvin Klein).

## Capa (frase-pista)
Opções consideradas: (1) "Mãe observou e criou um império"; (2) "Ela via o futuro e criou um gigante"; (3) "Ela criou um império" / "Office-boy"-style "De balde de suor a..." (descartada por não se aplicar). Escolhida: "Ela criou um império" (dividida em "Ela criou" / "um império"), por caber nas duas linhas sem estourar a largura (testei a versão "Mãe observou e criou um império" e ela quebrou em 3 linhas na capa, sobrepondo a ilustração) e por ser promessa/superlativo sem citar o assunto, sem entregar a empresa, e sustentada pelo `.md` ("a pequena fábrica... virou a gigante Mattel").

## Dúvidas / decisões conservadoras
- Vitrine da Parte 1 generalizada para "Europa" (o `.md` diz Suíça); cidade do lançamento generalizada para "numa feira de brinquedos" (sem "Nova York") — ambos reservados como informação nova da Parte 2, seguindo a regra de não esvaziar a Parte 2.
- Cartão final (`CardOriginal`) da Parte 2 usa o nome "BARBIE" (o produto/boneca, nome mais reconhecível), não "MATTEL" (a empresa) — decisão conservadora por ser o nome que o público primeiro reconhece e que a narração revela primeiro ("Era a Barbie, da Mattel").
- Personagens (mãe, filha, marido) usam o componente genérico "cliente" do kit (sem rosto/figura real de Ruth Handler, Bárbara ou Elliot), com cores diferentes para diferenciar; nenhuma semelhança física é reivindicada.

## Crédito ElevenLabs
Antes desta produção: 143.798 caracteres restantes (consulta em 11/12/2026, plano Creator, renova em 07/01/2027).
Gerações usadas nesta história: Parte 1 longa (2 gerações, 919 + 911 caracteres), Parte 1 30s (1 geração, 474 caracteres), Parte 2 (2 gerações, 816 + 818 caracteres), CTA do TikTok (reaproveitado o clipe pronto de `anonima_toyota_ctatt`, sem gastar crédito novo).
Depois desta produção: 141.884 caracteres restantes (conferido com `credito_elevenlabs.mjs`). Total gasto: 1.914 caracteres.


## Capa refeita (11/12/2026, 2ª versão)
A primeira capa (boneco genérico com revista) não tinha relação com a história. Nova capa: frase-pista "Marido vetou. / Vendeu 1 bilhão" e, no miolo, a cena real do vídeo em que o marido manda engavetar o projeto ("CARO!"). Sem nome de marca. Código em `src/CapasBarbie.tsx` (painel `PainelCena` reaproveita a arte da cena do vídeo).
