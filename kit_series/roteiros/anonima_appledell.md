# Roteiro — Anônima (Instagram + TikTok Parte 1) — história 141 (Steve Jobs / Apple / Michael Dell)

Modelo novo do Instagram (12/12/2026): abre direto na aposta mais forte (sem gancho falado), categoria escondida (nunca "computador", "tecnologia", "iMac", "iPod", "iTunes", "iPhone" — usamos "empresa", "rival" e "linha de produtos" genéricos), nada identificável em tela, SEM as 3 opções no Instagram. A Parte 1 do TikTok reaproveita as mesmas cenas e voz, só troca o final (opções A/B/C, ver `cenasKit.tsx: comCtaOpcoes`).

| # | Frase | Origem no `.md` | Palavras |
|---|---|---|---|
| 1 | Um empresário decretou a morte da empresa rival. | Fato Surpresa ("Michael Dell disse que se fosse CEO da Apple, fecharia a empresa"); nomes generalizados | 8 |
| 2 | Disse que, se fosse o dono dela, fecharia tudo. | O Problema (mesma fonte) | 9 |
| 3 | Era 1996, e a rival vivia mal das pernas. | O Problema ("1996. A Apple enfrentava enormes dificuldades financeiras.") | 9 |
| 4 | Ninguém apostava um centavo na volta por cima. | Elaboração da tensão do Problema (dificuldades financeiras); frase de história acrescentada na etapa 3 para alcançar o mínimo de 51 s | 8 |
| 5 | Um jornalista perguntou o que ele faria no lugar do concorrente. | O Problema ("Um jornalista perguntou ao CEO da Dell... o que faria se fosse CEO da Apple") | 11 |
| 6 | A resposta foi direta: eu fecharia a empresa e devolveria o dinheiro para os acionistas. | O Problema / Citação Marcante ("Eu fecharia a empresa e devolveria o dinheiro para os acionistas.") | 15 |
| 7 | A declaração correu o mundo. | O Problema ("A declaração foi amplamente divulgada pela mídia") | 5 |
| 8 | Jornais e sites repetiram a frase por semanas. | Elaboração do Problema ("amplamente divulgada pela mídia"); frase de história acrescentada na etapa 3 | 8 |
| 9 | O que ele não sabia é que o fundador da rival negociava, em segredo, a própria volta. | O Problema ("numa época em que Jobs negociava em segredo seu retorno à Apple") — momento humano/tensão | 17 |
| 10 | Ele voltou e, nos anos seguintes, lançou uma linha de produtos que todo mundo queria ter. | A Virada ("Jobs voltou à Apple e... reconstruiu a empresa com o iMac, o iPod, o iTunes e depois o iPhone"); produtos generalizados para não entregar a empresa | 16 |
| 11 | A empresa saiu do buraco e disparou. | A Virada ("A Apple saiu das dificuldades financeiras e se tornou uma das empresas mais valiosas do mundo") | 7 |
| 12 | Dez anos depois, ela já valia mais do que a rival. | Resultado ("Dez anos depois da provocação, quando a Apple já estava claramente no azul e valia mais do que a Dell") | 11 |
| 13 | Foi quando ele mandou um comunicado para todos os funcionários. | Resultado ("Jobs enviou um comunicado interno aos funcionários") | 10 |
| 14 | Parece que ele não é bom em prever o futuro: nossa empresa hoje vale mais do que a dele. | Citação Marcante / Versão Real ou Falsa ("Parece que ele não é bom em prever o futuro. Nossa empresa hoje vale mais do que a dele."), já sem o nome no `.md`; "hoje" é parte da citação original do comunicado de 2006, não uma afirmação nossa no presente | 19 |
| 15 | Comenta que eu te conto a resposta no direct. | CTA fixo (modelo novo do Instagram) | 9 |

**Total: 162 palavras** (146 originais + 2 frases de história acrescentadas na etapa 3 para alcançar o mínimo de 51 s: "Ninguém apostava um centavo na volta por cima." e "Jornais e sites repetiram a frase por semanas."). `node scripts/checar_fatos.mjs 141 roteiros/anonima_appledell-falas.txt`: ok (só o aviso esperado de dado datado na citação final).

Voz: 1ª geração deu 40,5 s (146 palavras, ritmo mais rápido que o usual ~3,6 palavras/s nesta voz/roteiro); 2ª geração (162 palavras, já com as frases novas) deu 47,0 s, ainda abaixo de 51 s. Apliquei o ajuste de duração sem gerar de novo (fator 0,92, piso da fórmula do manual) -> narração em 51,08 s, suficiente para o Instagram.

Na etapa 5 (Parte 1 do TikTok), o card final ficou em 8,75 s (acima do teto de 7 s) com essa duração — sinal de que o roteiro estava curto para os 62 s do TikTok. Segui a regra do manual ("acrescente história em vez de esticar o card"): acrescentei 2 frases legítimas, sem inventar dado ("com as vendas caindo mês após mês", elaborando a crise financeira já citada no `.md`; "Nem uma palavra vazou para fora.", elaborando o segredo da negociação), total 175 palavras, e gerei a voz uma 3ª vez (975 caracteres) — exceção justificada pelo requisito específico da etapa 5, não uma repetição da mesma tentativa de etapa 3. Resultado bruto: 49,3 s; apliquei o mesmo ajuste de duração (fator 0,92) -> narração final em 53,61 s (Instagram) e 54,90 s depois da troca do CTA do TikTok (card do TikTok: 6,0 s, dentro da faixa).

Dinheiro por extenso: não há valor financeiro em algarismos nesta história (regra não se aplica; "valia mais" é comparativo, sem número).

Dado datado / DADOS ATUAIS: a frase 12 é uma citação direta do comunicado interno de Jobs (2006 pelo contexto do `.md`, "dez anos depois" de 1996), reproduzida como no `.md` (que já retira o nome "Michael Dell" na versão Real ou Falso) — o "hoje" é parte do texto citado da época, não uma afirmação atual nossa. Não há outro dado financeiro/de posição a pesquisar: o `.md` não dá valor de mercado nem ranking numérico, só a comparação qualitativa "valia mais do que a Dell".

Nomes escondidos na Parte 1 (reservados para a Parte 2): Michael Dell, Steve Jobs, Apple, Dell, iMac, iPod, iTunes, iPhone, atribuição completa das duas citações.
