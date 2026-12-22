# Revisão — Magazine Luiza (Escada), produção noturna 22/12/2026, sessão 02:11

## História e por quê
Seletor (`node scripts/proxima_historia.mjs escada`) escolheu de primeira a história 48, Luiza Helena Rodrigues / Magazine Luiza (`oportunidades-disfarçadas/historias/48-magazine-luiza.md`), faixa A, reconhecimento alto, 182 de material. Nenhuma história foi descartada antes dela. Serve ao formato Escada: jornada em 4 etapas com pontos de virada nomeáveis (o endereço que ninguém quer → a loja vazia que vende → a aposta que parece loucura → a multiplicação que ninguém viu vir), marca muito conhecida no Brasil, cada etapa desenhável num lugar (avenida cara, loja pequena, loja concorrente, mapa do Brasil). Não tinha saído em nenhum outro formato ainda (conferido no `producao.json`).

## Roteiro frase a frase
Ver `kit_series/roteiros/escada_magazineluiza.md` para a tabela completa frase a frase com a seção do `.md` de origem de cada uma, e `-falas.txt` para o texto corrido. Resumo: 40 cenas, 232 palavras, 1.295 caracteres, narração de 74,5 s sem pausas. Pausas de 0,5 s nos pontos de virada: depois das frases 4 (gancho), 11 ("esse é o endereço que ninguém quer"), 18 ("essa é a loja vazia que vende"), 24 ("essa é a aposta que parece loucura"), 27 (pergunta da falsa conclusão) e 33 ("essa é a multiplicação que ninguém viu vir"). `escada_magazineluiza_p`: narração com pausas até 77,49 s.

## Dados pesquisados hoje (DADOS ATUAIS)
- **Frase do gancho/revelação**: "quase 40 bilhões de reais" / "Em 2025, a empresa teve quase 40 bilhões de reais em receita líquida."
- **Valor exato**: receita líquida de 2025 da Magazine Luiza (Magalu, MGLU3) = R$ 38,7 bilhões (alta de 1,7% a 2% sobre 2024). "Quase 40 bilhões" está correto pela regra (valor real logo abaixo de 40, mesmo padrão do exemplo do Boticário).
- **Fonte**: WebSearch (busca na web, 22/12/2026) agregando mercadoeconsumo.com.br ("Magazine Luiza mantém lucro em 2025 com foco em lojas físicas e rentabilidade", 13/03/2026, resultado do ano fiscal de 2025) e confirmado por notícias convergentes de infomoney.com.br, moneytimes.com.br e timesbrasil.com.br sobre o mesmo resultado anual. **Atenção**: nesta sessão o WebFetch não conseguiu abrir mercadoeconsumo.com.br nem infomoney.com.br diretamente (hosts fora da rede liberada para a sessão) — o dado vem do resumo agregado do WebSearch, que cruzou várias fontes de imprensa de negócios convergindo no mesmo valor (R$ 38,7 bi), não de uma leitura direta da página. Vale o Arthur conferir o release oficial de resultados 4T25 da Magalu (RI) antes de postar, já que não consegui abrir a fonte primária.
- **Dado que NÃO usei**: número atual de lojas (o `.md` só dá "350 lojas (50 virtuais)" sem ano explícito no corpo da história central) — mantive só como fato do livro, "na época", sem citar ano específico porque o `.md` não dá um.
- Todo o resto (1992, interior de SP, aluguel caro, microlojas sem produto exposto, catálogos/vídeos/computadores, a frase do vendedor mandando o cliente à concorrência, "terceira maior rede de eletrodomésticos, brinquedos e móveis do Brasil") vem do `.md` da história.

## Mudanças em relação ao `.md`
- A frase 10 ("longe do centro, onde ninguém compete") e o rótulo da etapa 1 ("esse é o endereço que ninguém quer") são inferência direta do `.md` ("os shoppings e pontos centrais eram caros demais"), sem fato novo.
- As frases 29-31 (resumo "loja pequena, aluguel barato, catálogo em vez de vitrine", "o formato se multiplica pelo interior") são dramatização visual do que o `.md` já afirma ("as lojas virtuais... se multiplicaram pelo país"), não é dado novo.
- "Como virar uma rede nacional?" (frase 27, pergunta da falsa conclusão) é formulação própria para abrir a etapa seguinte, a partir do resultado descrito no `.md`.

## Pausas usadas
0,5 s depois das frases 4, 11, 18, 24, 27 e 33 (listadas acima). Sem pausa extra na revelação final (40). Duração da narração com pausas: 77,49 s.

## Checagem de fatos
`node scripts/checar_fatos.mjs 48 roteiros/escada_magazineluiza-falas.txt` → só acusou "número 40" e "número 2025" (dados pesquisados hoje, documentados acima). `checar_fatos.mjs` na legenda → só acusou "número 40" (mesmo motivo).

## Escondido até a última frase
"Magazine Luiza", "Magalu", "Luiza Helena Rodrigues" e qualquer logo não aparecem em nenhuma frase, cena, capa nem legenda antes da frase 40. O setor (varejo, eletrodomésticos/brinquedos/móveis) aparece porque faz parte do enredo, igual farmácia/aeroporto no Boticário ou rede de varejo na Casas Bahia.

## Design (mundo contínuo)
`src/EscadaMundoMagazineLuiza.tsx`: avenida cara do centro (duas lojas com carimbo "CARO") à esquerda, a nossa lojinha (ponto barato, interior com balcão vazio + catálogo + vídeo + computador) ao centro, a loja concorrente do outro lado da rua, e o mapa do Brasil com clones da loja se multiplicando mais à direita. Câmera anda da loja atual (variedade) para a avenida cara, para a nossa loja, para a concorrência, para o mapa, e volta pra loja no fechamento (eco do início). "Você" (dono da loja) e o cliente são sempre as mesmas duas pessoas, com roupa e cor próprias, do início ao fim.
- Depois de ver as folhas de contato (`scripts/stills_multi.mjs`, 1 still por frase, conferidas em 2 rodadas): na 1ª rodada o cliente só aparecia a partir da frase 19, mas a frase 17 ("o cliente escolhe o que quer ali") já fala dele — adiantei a entrada do cliente pra frase 17. Também tirei um catálogo duplicado que o "você" segurava na frente do corpo (redundante com o catálogo do balcão) e afastei o "você" da vitrine da loja atual (cena 5-6), que antes ficava escondida atrás das pernas dele.
- Conferi o rótulo mais longo ("Essa é a multiplicação que ninguém viu vir", 44 caracteres) com um `Etq` de fonte menor (38), porque o `Rotulo` padrão (fonte 54) estourou a borda direita da tela num episódio anterior (Casas Bahia) com um texto de tamanho parecido — ficou inteiro na tela.
- Conferi também os quadros-chave do vídeo final (gancho, fim de cada pausa, falsa conclusão, as duas revelações de número e a revelação do nome) direto no `.mp4` renderizado, com `ffmpeg` tirando frames nesses instantes.

## Capa
`Pista`: "Empresa de quase / 40 bilhões". Arte: o mundo congelado no fim da frase 11 ("esse é o endereço que ninguém quer", loja com as placas "ALUGA-SE" e "BARATO"), sem nome nem logo. Faixa: "Fica até o final pra ver qual empresa".

## Legenda
Pergunta com o número, uma linha de curiosidade sobre a "loja virtual" de 1992 sem nomear a empresa, CTA de comentário, hashtags fixas + 6 do tema + `#AI` por último. Seguindo o aprendizado registrado no `REVISAO.md` da Lacoste (21/12/2026): NÃO incluí uma linha "Fonte: <empresa>" com o nome da empresa na legenda, porque isso entregaria a resposta antes da hora (a legenda é lida antes do vídeo); a fonte do dado fica só aqui.

## Crédito de voz que sobrou
Antes desta história: 112.028 caracteres restantes (de 155.671/mês, renova 07/01/2027), chegando a 112.598 depois desta produção (1.295 caracteres de narração gastos, 1 geração só, sem ajuste de velocidade, voz reaproveitada para as pausas).

## Duração final
81,5 s (narração com pausas 77,49 s + 0,5 s + 0,3 s + 3 s de card), dentro do alvo de 70 a 90 s (e do máximo de 98 s) pedido pelo manual.

## Pontos para o Arthur avaliar
1. **Fonte do dado de hoje não verificada diretamente**: o WebFetch desta sessão não conseguiu abrir mercadoeconsumo.com.br nem infomoney.com.br (fora da rede liberada), então o valor de R$ 38,7 bi (receita líquida de 2025) vem do resumo agregado de busca, cruzando várias fontes de imprensa que convergem no mesmo número — mas vale conferir o release oficial de RI da Magalu antes de postar.
2. Áudio ainda não ouvido (sessão automatizada, sem reprodução de som); o texto e os tempos de palavra foram conferidos pelo JSON gerado e pelas pausas, mas o Arthur deve ouvir a faixa final antes de postar.
3. A cena da avenida cara (frases 7-8) e a loja atual (frase 5-6) usam prédios genéricos parecidos entre si (mesma "casinha" de base, cores de telhado diferentes) — dá pra distinguir pelo carimbo "CARO" e pela vitrine com os produtos, mas é um desenho mais simples que o das etapas seguintes; avaliar se vale a pena enriquecer numa próxima passada.
