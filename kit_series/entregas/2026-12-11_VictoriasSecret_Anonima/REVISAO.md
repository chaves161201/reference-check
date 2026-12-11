# Leslie Wexner / Victoria's Secret (história 80)

- Escolhida pelo seletor (`proxima_historia.mjs anonima`): faixa A, marca muito conhecida, 239 palavras de material, ideia que parece falsa (público achava a marca britânica/europeia; sede sempre foi nos EUA). Sem tema sensível. Segunda sessão da noite (00:23 já entregou Barbie); seletor pulou a história da primeira sessão corretamente.
- Parte 1 (62 s, base do TikTok): `roteiros/anonima_victoriassecret-falas.txt` (150 palavras, voz 53,0 s, sem ajuste). Usa: dilema das executivas dos anos 1980, compra em 1982 de 6 lojas falidas voltadas para homens comprarem, virada para experiência de luxo/sedução (treinamento, decoração, Vivaldi e Bach), mito do glamour europeu, sede real nos EUA, US$ 7 milhões em 1982, US$ 1,8 bilhão dez anos depois, e o dado de hoje (ver DADOS ATUAIS abaixo). Nunca cita Victoria's Secret, Wexner nem Ohio.
- Parte 1 (30 s, Instagram): `roteiros/anonima_victoriassecret_30-falas.txt` (83 palavras). Voz gerada em 27,6 s, acima do máximo de 26,5 s; acelerada por atempo 1,034906 (fator = 27,632/26,7), narração final em 26,70 s. Reaproveita as cenas da versão longa (`so(QUADROS_VICTORIASSECRET, [1,3,5,6,8,10,12,13])`).
- Parte 1 TikTok (CTA trocado): clipe de CTA reaproveitado de `anonima_toyota_ctatt.mp3` (`cta_tiktok.mjs --atempo=1 --reusar`), sem gastar voz nova. Narração termina em 54,89 s.
- Parte 2 (TikTok): `roteiros/parte2_victoriassecret-falas.txt`. 1ª geração (141 palavras) ficou em 49,4 s, abaixo do piso de ~52 s e fora do alcance de ajuste por atempo (±8% não alcança 55,5 s). Roteiro alongado com a citação de Wexner quase literal (153 palavras) e regerado (2ª e última geração): 50,0 s. Ajustado por atempo 0,926222 (fator = 50,016/54,0) para 54,00 s. Traz de novo (não usado na Parte 1): nome de Leslie Wexner e Victoria's Secret, o estado de Ohio, a frequência de compra das clientes (10x/ano contra 2x do setor) e a citação "as mulheres precisam de roupa de baixo, mas desejam lingerie...".
- Checagem de fatos: só avisos esperados — "800" e "6,5"/"6 bilhões" (dinheiro por extenso e dado atualizado), "Estados"/"Unidos" (país real, não citado no .md, não entrega a marca), "Victorias" (apóstrofo removido pela normalização do script), "nome Parte" na legenda da Parte 1 do TikTok (padrão).

## DADOS ATUAIS (pesquisa web, 11/12/2026)
- Dado: receita líquida da Victoria's Secret & Co. no ano fiscal de 2025, de US$ 6,553 bilhões (alta de 5% sobre o ano fiscal de 2024, que foi de US$ 6,230 bilhões).
- Fonte: comunicado de resultados do 4º trimestre e ano fiscal de 2025, publicado na SEC EDGAR (sec.gov/Archives/edgar/data/0001856437/000185643726000002/ex991vscoq42025earningsrel.htm), divulgado em dezembro de 2026.
- Onde aparece: narração da Parte 1 de 62 s/TikTok ("Hoje, fatura mais de 6 bilhões e meio de dólares por ano."), resposta do direct. Não aparece na Parte 1 de 30 s (sem espaço) nem é repetido na Parte 2. Não entrega o nome da empresa.

## Capa
- Frase-pista escolhida: "De falida a / bilionária" (resultado grande, sem dizer quem). Alternativas consideradas: "Vendia sonho, / não roupa" (ângulo do produto) e "Fingia ser / europeia" (ângulo do mito). Escolhida a primeira por ser a mais forte e mais fiel ao .md (a própria versão Anônima do livro fecha com "De falida a US$ 1,8 bilhão em dez anos").

## Dúvidas para o usuário
- Pronúncia de "Victoria's Secret" na Parte 2 (nome em inglês).
- Conferir se a tradução do estilo "fabricante" do Personagem (avental/touca de cozinheiro) incomoda para um empresário de varejo; é o mesmo personagem genérico usado em todas as histórias do formato.

## Crédito ElevenLabs
- Antes desta história: 141.884 caracteres restantes (ver `producao.json`, entrega da Barbie às 00:23).
- Gastos desta história: Parte 1 62s (856), Parte 1 30s (444), Parte 2 1ª geração (793) + 2ª geração (852) = 2.945 caracteres.
- Saldo após `credito_elevenlabs.mjs`: 140.588 caracteres restantes (de 155.671, renova em 07/01/2027).

## Versão 2 do Instagram (11/12/2026, refeita na sessão com o usuário)
- Motivo: o usuário não gostou do vídeo da noite (sem história, ilustração vaga). Novo roteiro `roteiros/anonima_victoriassecret_v2-falas.txt` (149 palavras, voz 52,4 s, sem ajuste de velocidade, 834 caracteres de voz), com abertura de curiosidade (marca "britânica" que era mentira), dilema, virada e resultado. Cenas específicas em `src/cenasVictoriasV2.tsx` (pessoas em `src/pessoasV2.tsx`). Vídeo de 57,5 s (`AnonimaVictoriasSecretV2`).
- Dado atual (Hoje, passa de 6 bilhões e meio por ano): mesma fonte pesquisada na noite (SEC EDGAR, ano fiscal 2025, 6,553 bilhões de dólares).
- 3 opções no final (regra de 11/12/2026): A Victoria's Secret (certa), B Hope, C Duloren. Decoys: marcas de lingerie conhecidas no Brasil; só o nome, sem nenhum dado sobre elas.


## Capa refeita (11/12/2026, 2ª versão)
A primeira capa (laço e presente) não tinha relação com a história. Nova capa: frase-pista "Falida em 1982. / 1,8 bi em 10 anos" e, no miolo, a cena real do vídeo da virada ("Agora, para elas"). Sem nome de marca. Código em `src/CapasVictoriasSecret.tsx`.
