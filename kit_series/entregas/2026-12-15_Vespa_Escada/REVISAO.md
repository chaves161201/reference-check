# Revisão - Vespa (modelo ESCADA) - 15/12/2026

## O que é
Primeira Escada produzida seguindo `PRODUCAO_ESCADA.md` (rodada manual de teste do manual). Só Instagram. Composição `EscadaVespa` (`src/VideoEscadaVespa.tsx`, mundo `src/EscadaMundoVespa.tsx`), capa `CapaEscadaVespa` (`src/CapasEscadaVespa.tsx`). 83,0 s.

## História
`124-vespa-piaggio.md` (Enrico Piaggio, fábrica de aviões militares sem contrato no pós-guerra, pedido de veículo barato, econômico e fácil, o nome Vespa nasce de um comentário). A história 51 (Ronald McDonald) foi pulada: sem número forte nem sequência de etapas.

## Número do gancho (ATENÇÃO, confirmar)
"Passou de 19 milhões de unidades" (produzidas desde 1946). Fonte: release do 75º aniversário da Piaggio (2021) e motorcycle.com (29/04/2021), vistos só em trechos de busca. Não consegui abrir a página oficial da Piaggio nem o Il Sole 24 Ore (sem acesso de rede). Algumas fontes de 2026 falam em "quase 20 milhões", não confirmado. Por isso a narração diz "Em 2021, passou de 19 milhões" (passado, com ano). Se quiser, trocar pelo número atual depois de confirmar na fonte primária.

## Ritmo
40 frases, 239 palavras, 1.315 caracteres de voz (Lucas 0,9). Pausas de 0,5 s depois das frases 4, 11, 16, 25, 29, 32 e 36 (`scripts/pausas.mjs`). Voz com pausas 79,2 s, vídeo 83,0 s.

## Escondido até o final
O nome "Vespa" só aparece na frase 40 e no cartão final. O comentário do nome ficou oculto ("Esse comentário vira o nome do produto"). Na capa, só "Veículo de 19 milhões" e o placar "?????".

## Tabela frase x fonte
Todas as frases saem do `.md` 124 (fábrica, sem contrato, pedido de veículo barato/econômico/fácil, projeto, protótipo, nome por comentário). Dado de 19 milhões: seção acima. `checar_fatos.mjs` avisa só do 2021 (esperado).

## Limites desta primeira rodada
- Áudio não ouvido.
- Alguns quadros têm céu ou chão vazio e a fachada fantasma da fábrica fica fraca (aceitável para teste).
- Crédito ElevenLabs: usou 1.315 caracteres (restam uns 124.300 de 155.671; renova em 2027-01-07).
