# Revisão - Xerox (Escada) - 19/12/2026

Sessão 2 (02:11) da produção noturna. Formato Escada (só Instagram), seguindo `kit_series/PRODUCAO_ESCADA.md` e o modelo aprovado do Boticário.

## História
Id 83, faixa A: "Xerox: Um Físico Entediado de Copiar Papéis Inventou a Copiadora — e Ninguém Quis" (`oportunidades-disfarçadas/historias/83-xerox.md`). Escolhida pelo seletor `node scripts/proxima_historia.mjs escada` (a sessão da Anônima, 00:23, já tinha empurrado a história dela — Bill Gates/Microsoft/IBM — para `producao`; o seletor não repetiu).

Por que serve ao Escada: 5 etapas com ponto de virada nomeável (a tarefa repetitiva no emprego, a pesquisa secreta em bibliotecas e no apartamento, a invenção da primeira copiadora, a recusa das grandes empresas de equipamentos, a aposta da pequena firma), empresa muito conhecida no Brasil (o próprio nome virou sinônimo de "fazer uma cópia"), número grande e verificável hoje (receita anual), e cada etapa desenha num lugar concreto (escritório de Nova York, biblioteca, bancada de apartamento, fileira de escritórios grandes, fachada pequena).

## Roteiro
`roteiros/escada_xerox.md` e `-falas.txt`: 36 frases, 239 palavras, 1.436 caracteres de voz (versão 2 — a primeira geração, com 39 frases e 258 palavras, deu 85,4 s de narração crua, acima do alvo de 70-85 s antes das pausas; cortei 3 frases-ponte sem fato novo e gerei a voz de novo, dentro do limite de 2 gerações). Tabela frase a frase com a seção de origem do `.md` está no próprio roteiro.

Nome do inventor (Chester Carlson) e o nome da pequena firma que apostou (Haloid Company) ficaram de fora do vídeo inteiro — o roteiro é inteiramente em 2ª pessoa ("você"), então não precisou nomear o protagonista, e a firma fica só "uma pequena firma de Nova York" até a revelação. "Física", "patentes", "eletrônicos" e "copiar documentos" entraram porque são o enredo (igual a "farmácia" e "aeroporto" no Boticário). A palavra "xerox" como sinônimo comum de fotocópia não aparece em nenhuma frase antes da revelação.

A falsa conclusão ("Pronto, você tem a máquina. Até que surge a dúvida: quem vai querer comprar isso?") é uma ponte de roteiro, não um trecho do `.md` — mesmo recurso usado no Boticário. Duas frases de transição dentro das etapas ("Mas o que mais te cansa / é copiar documentos...", "Todas dizem não, uma atrás da outra.") também são parafraseadas a partir do `.md`, não citações diretas.

`checar_fatos.mjs` avisou só "número 7" e "número 2025" no roteiro e na legenda — ambos esperados (dado atual pesquisado hoje, ver abaixo).

## Dados atuais e fonte (regra DADOS ATUAIS)
- **Gancho ("mais de 7 bilhões de dólares") e revelação ("em 2025, a empresa faturou mais de 7 bilhões de dólares")**: receita anual de 2025 da Xerox Holdings Corporation foi de aproximadamente US$ 7,02 bilhões, alta de 12,9% (12,2% em moeda constante) sobre 2024, impulsionada principalmente pela aquisição da Lexmark (fechada em 1/7/2025). Fonte: comunicado oficial "Xerox Releases Fourth-Quarter and Full-Year Results" (Xerox Holdings Corporation / investors.xerox.com, também distribuído pela Businesswire), divulgado em 29/01/2026, reportando os resultados do ano fiscal de 2025; corroborado por cobertura da Barchart e da AOL/imprensa financeira do mesmo período. Pesquisado via busca web nesta sessão em 19/12/2026.
  - **Ressalva de transparência**: não consegui abrir `investors.xerox.com` nem `businesswire.com` diretamente nesta sessão (a rede do ambiente bloqueou o acesso direto a esses domínios). Os valores acima vieram da ferramenta de busca da sessão, que cita e resume essas fontes oficiais — não foi uma leitura direta do comunicado. Vale conferir o número contra o release original antes de postar, se possível.
  - É receita (revenue), não valor de mercado nem lucro — por isso a narração diz "a empresa faturou", nunca "vale" ou "lucrou". O lucro de 2025 foi negativo (prejuízo líquido GAAP, segundo a mesma busca), por isso não entrou no vídeo.
  - Regra do "quase N": o valor real (7,02 bi) já está ACIMA de 7, não abaixo — por isso usei "mais de 7 bilhões", nunca "quase 7 bilhões" (que só vale quando o valor real fica logo abaixo do número redondo, como "quase 40" para 38,1 no Boticário).
  - **Não usado**: valor de mercado e lucro — não pesquisei a fundo esses dois porque a receita já dava um número forte e verificável para o gancho; o `.md` não tem um dado de época (lojas, ranking) para montar uma frase de trajetória "em X, era Y; hoje é Z", então o vídeo usa só o dado de hoje, sem comparação histórica de posição.

## Mudanças em relação ao `.md`
Nenhuma mudança de fato. O `.md` não dá nomes de lugares além de "Nova York" (usado) nem data exata além de "1930" (usado). A frase "mergulhou na pesquisa em bibliotecas públicas... nos fins de semana, realizava experiências em seu apartamento" virou duas etapas (biblioteca e bancada) desenhadas como dois lugares vizinhos na mesma paisagem, para dar ao "mundo contínuo" duas cenas distintas em vez de uma só — decisão de design, não mudança de fato.

## Design
Mundo contínuo em `src/EscadaMundoXerox.tsx` (não alterei `EscadaMundo.tsx` nem `escadaLib.tsx`; usei peças de lá: `Pop`, `Sobre`, `Nuvem`, `Predio`, `Chao`, e copiei o padrão de carimbo "NÃO" do `EscadaMundoFord.tsx`). Layout: escritório de origem com mesa de patentes (x=500-620) → biblioteca (x=870) e bancada de apartamento com a máquina (x=1380-1500, lugar distinto da biblioteca, pra não sobrepor o protótipo) → fileira de 3 prédios de "grandes empresas" que recusam, com carimbos "NÃO" (x=1700-2260) → fachada pequena e modesta que aceita (x=2700) → volta ao escritório de origem (x=500), que só na última frase ganha a placa "XEROX". Pessoas próprias por papel: você (protagonista, suéter verde-oliva, óculos, mesmo visual do início ao fim), dois executivos das grandes empresas (ternos escuros), o dono da pequena firma (verde-água).

Conferido com `stills_multi.mjs` em duas rodadas (36 cenas + reconferência): na primeira rodada, os rótulos de virada das etapas 1 ("tarefa que ninguém queria repetir") e 5 ("aposta que ninguém via valer") usavam o componente `Rotulo` com fonte fixa 54 e vazavam pra fora da tela (texto cortado na borda direita) — troquei pelos mesmos `Etq` com fonte menor (42 e 40) e texto um pouco mais curto na TELA, sem mudar a narração, igual ao ajuste que o McDonald's já tinha documentado. Também corrigi a bancada da etapa 2-3: a máquina nascia exatamente embaixo de "você", ficando escondida atrás do personagem — separei a biblioteca (x=870) da bancada com a máquina (x=1380), com a câmera mostrando os dois lugares, e a máquina ficou claramente visível como objeto novo. Depois das correções, as 36 cenas e os quadros de pausa/revelação do vídeo final foram conferidos de novo.

## Voz e pausas
`escada_xerox` gerado 2 vezes (limite do manual): a 1ª versão (39 frases, 258 palavras) deu 85,4 s crus, acima do alvo; cortei para 36 frases (239 palavras) e gerei de novo, 81,0 s crus. Pausas de 0,5 s aplicadas com `pausas.mjs` depois das frases 4 (gancho), 12, 18, 22, 29, 32 (rótulos de virada das 5 etapas) e 25 (pergunta da falsa conclusão) — 7 pausas, resultando em `escada_xerox_p` com a narração terminando em 84,491 s.

## Vídeo
Composição `EscadaXerox` (`src/VideoXeroxEscada.tsx`), registrada em `src/Root.tsx`. Total: 88,5 s (84,491 + 0,5 + 0,3 + 3 de card, arredondado pra cima em 0,5 s). Dentro da faixa de 70 a 90 s (abaixo do máximo de 98 s). Loudnorm aplicado (-16 LUFS). Vídeo comprimido para o Drive em CRF 32 (`Xerox_Escada_video.mp4`, ~4,08 MB).

## Capa
`src/CapasXeroxEscada.tsx`, modelo `CapasEscadaBoticario.tsx`/`CapasMcdonaldsEscada.tsx`. Frase-pista "Empresa de mais de / 7 bilhões", cena congelada no fim da cena 22 (a máquina pronta na bancada, rótulo "essa é a invenção que ninguém via vindo" ainda na tela) — nenhum nome visível.

## Checagem de fatos
`checar_fatos.mjs` no roteiro e na legenda: avisos apenas para "7" e "2025" (dados atuais documentados acima) — todos esperados.

## Crédito de voz que sobrou
Antes desta história: 119.426 caracteres restantes (checado com `credito_elevenlabs.mjs`, plano Creator, renova em 07/01/2027). Depois das 2 gerações desta história: 118.162 caracteres restantes (gastou 1.264 caracteres).

## Pontos para o Arthur avaliar
- O dado do gancho e da revelação (receita 2025, mais de US$ 7 bi) vem de uma busca web que cita o release oficial da Xerox Holdings, mas eu não consegui abrir o release nem a página de imprensa diretamente nesta sessão (rede bloqueada para esses domínios) — vale uma conferência rápida contra `investors.xerox.com` antes de postar, se possível.
- A receita é de US$ 7,02 bi, bem pertinho de 7 — "mais de 7 bilhões" é tecnicamente correto, mas o gancho fica "menos redondo" que os outros vídeos da série (ex.: "quase 40 bi", "quase 140 bi"); não há um número mais redondo e confiável disponível pra essa empresa hoje (valor de mercado e lucro não foram usados, ver seção de dados acima).
- Cena de risco: a fileira de 3 prédios de "grandes empresas" (etapas 4) é cenário genérico (sem nenhuma marca), só pra ilustrar a recusa — vale conferir se ficou claro que são empresas diferentes da pequena firma que aceita, e não a mesma empresa.
- Esta é a primeira Escada que separa fisicamente dois cenários de pesquisa (biblioteca e bancada) dentro da mesma etapa; vale conferir se a transição de câmera entre as cenas 17-18 (câmera mostrando os dois lugares ao mesmo tempo) ficou clara no vídeo final, e não só nos stills.
- Áudio do vídeo final ainda não foi ouvido por um humano (só os tempos de pausa e a duração foram conferidos).
