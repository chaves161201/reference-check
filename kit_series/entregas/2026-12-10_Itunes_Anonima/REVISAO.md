# Revisão | iTunes / Apple / Steve Jobs (história 143, Anônima)

## História escolhida e por quê
Segunda produção da noite (sessão de 00:23 já entregou a Localiza, história 102). O seletor `proxima_historia.mjs anonima` indicou a história 143 ("Steve Jobs / Apple / iTunes"), faixa A, pulando as já produzidas. Marca muito conhecida, virada que parece falsa (fabricante de computadores resolve o que a indústria fonográfica não conseguiu) e material amplo para Parte 1 + Parte 2 sem repetir fatos.

Observação: a história 142 ("Steve Jobs / Apple / Pixar / NeXT") já foi produzida em 2026-12-09 com o mesmo desfecho ("Apple"), mas é uma história diferente (demissão e volta via NeXT/Pixar, não o iTunes). Por isso usei "Itunes" como prefixo de pasta e arquivo, para não colidir com as entregas já existentes de `Apple_Anonima` / `Apple_TikTok` no repositório e no Drive. O texto da resposta do direct e das legendas revela corretamente "Apple" como a empresa.

## Roteiro Parte 1 (Instagram)
Ver tabela completa com seção de origem em `roteiros/anonima_itunes.md`. Resumo: crise de pirataria nos anos 2000 (margem de 20% para 5%), Napster fechado mas pirataria continuou, 2002 a indústria admite derrota, serviços próprios fracassam por catálogos fragmentados, uma empresa de fora do setor compra um pequeno software e decide cobrar 99 centavos de dólar por música, meta secreta de 1 milhão no primeiro ano, abril de 2003 vendeu 1 milhão na primeira semana. 156 palavras, narração em 55,0 s (dentro de 52–56,7 s, sem precisar de ajuste de tempo). Nenhum frame, capa ou legenda cita Apple, iTunes, Jobs ou iPod.

## Roteiro Parte 2 (TikTok)
`roteiros/parte2_itunes-falas.txt`. Retoma a pista em uma pergunta, revela Apple / Steve Jobs / iTunes Music Store, e traz só informação nova: a convicção de Jobs de que só alguém de fora conseguiria negociar com gravadoras rivais; os números até 2009 (6 bilhões de músicas vendidas, 600 milhões de dólares para a Apple a 10 centavos por música); o impulso nas vendas do iPod (170 milhões de unidades); e a citação de Marshall McLuhan. 165 palavras, narração ajustada para 55,55 s (fator 0,974775, dentro de 0,92–1,08).

## Checagem de fatos
`node scripts/checar_fatos.mjs 143 ...` rodado em todos os roteiros e textos: "ok" em todos, exceto o aviso esperado de "nome Parte" na legenda da Parte 1 do TikTok (previsto no manual). Nenhum dado com verbo no presente: todos os números do livro (margem, 99 centavos, 6 bilhões, 600 milhões, 170 milhões) vêm com o ano do `.md` ou no passado.

## O que a Parte 2 traz de novo
Nome da empresa, do fundador e do produto (Apple, Steve Jobs, iTunes Music Store); a lógica de "só quem está fora enxerga"; os números de 2009 em diante; o iPod; a citação de McLuhan. Nada do que a Parte 1 narrou é repetido, só a pergunta de lembrete no início.

## Dúvidas para o usuário
- Confirmar se o prefixo "Itunes" (em vez de "Apple") é aceitável para esta entrega, já que a resposta final é a mesma empresa de uma produção anterior (Pixar/NeXT, 09/12).
- A pronúncia de "iTunes" e "McLuhan" pela voz Lucas vale conferir no áudio (nomes incomuns na voz em português).

## Crédito ElevenLabs
Antes desta produção: 145.727 caracteres restantes. Depois da Parte 1 (915 caracteres), CTA do TikTok (reaproveitado do clipe pronto) e Parte 2 (duas gerações, 841 + 924 caracteres — a segunda geração foi necessária porque a primeira ficou em 50,4 s, fora da faixa de ajuste sem gerar de novo): restam 144.547 caracteres. Renova em 2027-01-07.
