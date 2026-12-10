# Localiza / Salim Mattar (história 102)

- Escolhida: faixa A pelo seletor (`proxima_historia.mjs anonima`), marca muito conhecida, virada clara ("office-boy vira dono da maior locadora"), 256 palavras de material no `.md`. Sem política partidária, saúde ou promessa financeira. Não exige nenhum dado fora do `.md`. A empresa (locadora de serviço, sem produto de marca) é fácil de esconder na Parte 1. Sobra bastante informação nova para a Parte 2 (nome do fundador, cidade, "Fuscas usados", o sofá/plantão, o contexto "aluguel de carro ainda era raro").

- **Parte 1** (Instagram, `roteiros/anonima_localiza-falas.txt`): 154 palavras, voz Lucas a 0,9, narração termina em 54,66 s (dentro de 52–56,7 s, sem ajuste de velocidade). Usa do `.md` (seção "O Problema" e "A Virada"): office-boy de 17 anos, anos 1960, documento entregue numa locadora de veículos, tabela de preços na parede, o pensamento "um dia vou ter um negócio desses", 1973, financiamento, abertura com sócio, crise do petróleo, preços dos combustíveis, diferenciais, 24h/7 dias, tanque cheio, aluguel por hora inédito no país, frota de 6 para 500 carros em 5 anos, "chegou a ser a maior da América Latina no seu setor" (sem citar ano certo para essa liderança, por isso passado — regra dos dados datados). Nenhum frame, capa ou legenda cita o nome Salim Mattar, Localiza ou Fusca/Volkswagen.
- **Parte 1 TikTok**: mesmo vídeo, CTA reaproveitado do clipe `anonima_toyota_ctatt.mp3` (9 palavras, sem gerar voz nova), atempo 1 (a Parte 1 não precisou de ajuste), narração termina em 56,61 s. Arquivo: `Localiza_Parte1_video.mp4`.
- **Parte 2** (TikTok, `roteiros/parte2_localiza-falas.txt`): 151 palavras, 52,76 s (sem ajuste; dentro da faixa). Revela a empresa na 2ª frase. Traz de novo, sem repetir o que a Parte 1 contou: o nome Salim Mattar, que era office-boy numa **construtora** (não na própria locadora) em **Belo Horizonte**, que alugar carro "ainda era raro no Brasil" e os preços eram altos, que os carros comprados em 1973 foram **Fuscas usados**, a comparação com o horário da concorrência (segunda a sexta, 8h às 18h) e o detalhe de que os dois sócios **dormiam num sofá dentro da locadora**, revezando o plantão. Fecha com a lição (a crise quase impediu o negócio, mas foi o que o fez crescer) e o CTA fixo do Original.

## Checagem de fatos
`node scripts/checar_fatos.mjs 102 <arquivo>` em todos os textos (roteiros e legendas): tudo bateu com `102-localiza.md`. Único aviso (esperado, o script sempre acusa isso): a palavra "Parte" na legenda da TikTok Parte 1, por causa de "Parte 2" no texto.

## Liberdades de redação (nenhum dado novo, só paráfrase)
- "O resultado foi tão alto que ele pensou" parafraseia "fez uma conta rápida de cabeça e chegou a um número assombroso de faturamento mensal" (o `.md` não dá o número, por isso não citamos nenhum valor).
- Não usamos "Fuscas" na Parte 1 (ficou só "carros usados") para não entregar uma pista forte demais e para sobrar como informação nova na Parte 2.
- "Chegou a ser a maior da América Latina no seu setor" (Parte 1) e "a Localiza chegou a ser a maior locadora de veículos da América Latina" (resposta do direct) usam o passado porque o `.md` não dá o ano dessa liderança — seguindo a regra de dados datados, evitamos "hoje é a maior".

## Dúvidas para o usuário
- Nenhuma pendência bloqueante. Só um ponto de estilo: a Parte 2 usa "Fuscas" (carro popular/Volkswagen) como detalhe histórico do livro; é um carro de terceiros, não a empresa revelada, mas se preferir trocar por algo mais genérico ("carros populares usados") é só avisar.

## Crédito do ElevenLabs
Antes desta história: 146.459 caracteres restantes (plano Creator, renova em 2027-01-07). Depois da Parte 1 (844 caracteres) e da Parte 2 (821 caracteres), restam **145.727 caracteres**. O CTA da versão TikTok reaproveitou um clipe já pronto (Toyota), sem gastar crédito novo.
