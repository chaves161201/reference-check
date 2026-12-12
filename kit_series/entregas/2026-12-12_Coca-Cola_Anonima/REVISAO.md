# Revisão - Coca-Cola, a garrafa (história 65)

## História escolhida e por quê
`node scripts/proxima_historia.mjs anonima` indicou a história 65 (Root Glass Company / Coca-Cola), faixa A, "marca muito conhecida, ideia que parece falsa, muito material para 1 min". Não havia entrada prévia em `producao.json` para o id 65. Não descartada: não envolve política partidária, saúde ou promessa financeira; não exige inventar dado; a empresa pode ficar oculta na Parte 1 sem vazar por outra via (a forma da garrafa é mostrada, mas sem rótulo, logotipo ou cor de marca); o `.md` traz fatos de sobra para a Parte 2 sem repetir a Parte 1 (Asa Cadler por nome, Root Glass Company, a citação do briefing, Andy Warhol e o MoMA).

## Dado de posição/financeiro pesquisado hoje (regra DADOS ATUAIS)
Não se aplica. A história não traz faturamento, lucro, valor de mercado, ranking, nº de lojas, países ou qualquer métrica de negócio — é uma história de origem de design. O único número é "153 concorrentes em 1917", que é um fato histórico pontual (não uma posição "hoje"), então não precisa de pesquisa atualizada.

## Roteiros

### Parte 1 (Instagram + base do TikTok) — `roteiros/anonima_coca-cola-falas.txt` / `roteiros/anonima_coca-cola.md`
160 palavras (159 sem o "NARRADOR:"), narração 52,15 s (dentro de 51-56 s, nenhum ajuste de velocidade necessário). Tabela completa frase a frase com a seção de origem no `.md` está em `roteiros/anonima_coca-cola.md`. Estrutura: gancho fixo, isca de curiosidade (erro de biblioteca), quem/onde/o que queria (1917, EUA, presidente, 153 concorrentes, embalagem reconhecível no escuro), obstáculo (fábrica de vidro em Indiana sem saber como eram as plantas), virada (assistente à biblioteca traz o cacau errado), o que fizeram de diferente (designer usa o desenho mesmo assim), resultado (aprovado sem perceber; hoje ícone de design, obra de arte pop num museu em Nova York) + CTA.

Checagem de fatos (`checar_fatos.mjs 65 roteiros/anonima_coca-cola-falas.txt`): 2 avisos revisados à mão — "nome Estados/Unidos" (o `.md` diz "EUA" na seção "O Problema"; mesma informação por extenso) e "DADO DATADO" na frase "Hoje a garrafa é um dos ícones mais famosos do design." (não é dado financeiro/de posição; o próprio `.md` já trata o fato como permanente, "exposição permanente" no museu).

**Decisão desta sessão (12/12/2026): o nome de Andy Warhol foi deliberadamente OMITIDO da narração falada e de todos os frames da Parte 1** (ficou só "obra de arte pop" / "um museu"). Mencionar o pintor junto da garrafa seria uma dica forte demais — a série de quadros de garrafas de Coca-Cola do Warhol é conhecimento bem popular, e citá-lo junto da imagem quebraria a graça do "chute" antes da hora. O nome do museu (MoMA) também foi omitido na Parte 1 pelo mesmo motivo. Ambos aparecem normalmente na Parte 2.

### Parte 2 (TikTok) — `roteiros/parte2_cocacola-falas.txt`
153 palavras, narração 53,6 s (dentro de 52-56,5 s; precisou de uma 2ª geração de voz: a primeira versão, de 140 palavras, saiu com 47,8 s, abaixo do mínimo de 51 s, então acrescentei uma frase de história — "Virou tão difícil que até o consumidor se confundia na hora de comprar", fato já implícito no "Era difícil para o consumidor saber qual era a verdadeira" do `.md` — em vez de só desacelerar a voz). Estrutura: "Parte 2" + lembrete (retoma só a pista, sem repetir detalhe), revelação curta ("Era a Coca-Cola!"), informação NOVA (Asa Cadler por nome, Root Glass Company por nome, a dificuldade do consumidor em reconhecer a marca, Andy Warhol e o MoMA), lição/desfecho e CTA fixo "Salva e comenta: qual empresa você quer ver aqui?".

Checagem de fatos (`checar_fatos.mjs 65 roteiros/parte2_cocacola-falas.txt`): 1 aviso revisado à mão — "DADO DATADO" na mesma frase do Warhol/MoMA, pelo mesmo motivo da Parte 1 (fato de design/museu, não financeiro/de posição).

Nota sobre o nome "Asa Cadler": o `.md` (seção "O Problema" e "Citação Marcante") grafa o nome do presidente da Coca-Cola como "Asa Cadler". O nome histórico real é Asa Griggs Candler, então é provável que seja um erro de digitação do livro/material de origem — mas a regra do projeto é que todo nome sai do `.md` sem exceção, então mantive a grafia "Cadler" em toda a produção (roteiro, legendas, resposta do direct), em vez de corrigir para "Candler".

## O que a Parte 2 traz de novo
Nome da empresa (Coca-Cola) e do presidente (Asa Cadler); nome da fábrica (Root Glass Company) e sua localização (Indiana) explicitados; o detalhe de que o consumidor também se confundia na hora de comprar; a revelação de Andy Warhol e do museu MoMA, em Nova York, que a Parte 1 propositalmente omitiu.

## Capa (frase-pista)
Cena usada: `CenaCacauErrado` (o painel cacau x planta certa, com X vermelho) — é a virada/conflito central da história, sem nome de empresa.
Frases-pista consideradas: (1) "Pesquisou errado. / Criou um ícone."; (2) "Confundiu a planta. / Virou raridade."; (3) "A planta errada / criou um ícone." Escolhida a opção 3, "A planta errada" / "criou um ícone", por caber em duas linhas curtas, ser promessa/transformação (não rótulo de assunto) e estar sustentada pelo `.md` ("um dos maiores ícones do design de todos os tempos").
Capa da Parte 2: mesma cena (sem nome da empresa), frase-pista "A empresa / revelada" e a faixa "Parte 2: a história completa".

## As 3 opções (CTA final)
A certa (Coca-Cola) + 2 refrigerantes bem conhecidos no Brasil, mesmo setor: Pepsi e Guaraná Antarctica. Posição da certa: C — alternada em relação às duas entradas mais recentes com essa informação em `producao.json` (id 80, Victoria's Secret, correta = A; id 94, Barbie, correta = B), então esta não podia repetir B; escolhido C.

## Dúvidas / decisões conservadoras
- Nome do presidente mantido como "Asa Cadler" (grafia do `.md`), não corrigido para o nome histórico real "Candler" — ver nota acima.
- Andy Warhol e o MoMA, embora estejam no `.md` como parte do resultado da Parte 1, foram reservados inteiramente para a Parte 2 por serem uma dica forte demais (ver nota acima); a Parte 1 ficou com "obra de arte pop" / "um museu", genéricos o bastante para não entregar a empresa mas ainda manter a frase verdadeira e sustentada pelo `.md`.
- O selo "PARTE 2" na cena 10 (Warhol/MoMA) foi posicionado longe da etiqueta "NOVA YORK" já existente na cena para evitar sobreposição (conferido visualmente nos stills).

## Crédito ElevenLabs
Antes desta produção: 139.048 caracteres restantes (plano Creator, renova em 07/01/2027).
Gerações usadas: Parte 1 (1 geração, 935 caracteres, sem precisar de ajuste de velocidade), CTA com opções Instagram e TikTok (reaproveitados os clipes prontos `cta_opcoes_ig` e `cta_opcoes_tt`, sem gastar crédito novo), Parte 2 (2 gerações, 811 + 883 caracteres — a 2ª por causa do ajuste de duração).
Depois desta produção: 137.891 caracteres restantes (`credito_elevenlabs.mjs`, sem argumento). Total gasto nesta história: 1.157 caracteres (935 da Parte 1 + 811 + 883 das duas gerações da Parte 2, descontado o que já estava contado antes do início).

---

# REFEITA em 12/12/2026 (V3, piloto do hook novo)

Motivo (pedido do usuário): os primeiros segundos não prendiam e a empresa era fácil de adivinhar. Esta versão substitui a anterior (vídeos, capas, legendas e resposta do direct). Os arquivos antigos de código (`cenasCocaColaV2`, `VideoCocaCola`, etc.) continuam no repositório, sem uso.

## O que mudou
- **Hook**: a narração abre direto na aposta, sem "Duvido você adivinhar o nome dessa empresa": "Um assistente voltou da biblioteca com o desenho errado. Ninguém percebeu, e o erro virou um dos maiores ícones do design." O "Duvido você adivinhar a empresa" ficou só como etiqueta na tela da cena 1 e na faixa da capa. Primeira cena com 5 palavras (1,6 s) e as 3 primeiras cenas em 6,5 s (antes a 1ª cena era parada e durava uns 2 s só com o gancho falado).
- **Menos adivinhável**: nenhuma frase fala "garrafa", "bebida" nem "vidro" até a virada final ("Essa garrafa se tornou um dos maiores ícones do design de todos os tempos"). Tiramos "garrafa mais famosa do mundo", "fábrica de bebidas", "fábrica de vidro" e "obra de arte pop num museu de Nova York". Nenhuma cena antes do fim mostra a garrafa: embalagens genéricas (caixinhas), silhueta coberta com "?", mão tateando no escuro. A garrafa só aparece na cena 18.
- **Frases novas, todas do `.md`**: "Era difícil, para o consumidor, saber qual era a verdadeira" (O Problema) e "Todos acharam a forma perfeita" (A Virada). Roteiro: `roteiros/anonima_coca-cola_v3-falas.txt`, 152 palavras sem o CTA provisório (157 com ele), narração 52,51 s (Instagram) e 52,93 s (TikTok), sem ajuste de velocidade. Duas gerações de voz, 937 caracteres na última.
- **Opções** (Pepsi, Coca-Cola, Dr Pepper): três refrigerantes do mesmo setor e do mesmo porte, e a certa NÃO é a mais óbvia do trio (antes, Guaraná Antarctica era de outro país e outra época e a Coca-Cola ficava em C). Certa em B. Pepsi-Cola aparece no `.md` como concorrente; Dr Pepper é só o nome de uma opção errada, sem dado nenhum.
- **Capa**: cena real do vídeo (assistente voltando da biblioteca com o papel, sem etiqueta), pista "Erro de biblioteca / criou um ícone" (escolhida entre "O desenho errado / virou ícone", "Erro de biblioteca / criou um ícone" e "Voltou com a planta errada"; fala do erro e da promessa, e o `.md` sustenta o "ícone"). Capa da Parte 2: cena cacau x planta certa, pista "Pediram uma planta. / Veio um cacau.".
- **Parte 2 nova** (`roteiros/parte2_cocacola_v3-falas.txt`, 152 palavras, narração 52,8 s): abre na revelação ("Era a Coca-Cola!", 1,2 s, sem "Parte 2. Lembra de...") e traz só o que a Parte 1 deixou de fora: Pepsi-Cola entre os concorrentes, Asa Cadler, Root Glass Company, noz de cola e folha de coca por nome, Andy Warhol e MoMA. A cena do selo "PARTE 2" continua.
- `checar_fatos.mjs`: Parte 1 com 1 aviso esperado (Estados/Unidos, o `.md` diz EUA); Parte 2 sem avisos.
- Nome "Asa Cadler" mantido como no `.md` (provável erro do livro para Candler), como na versão anterior.

## Não verificado
Não ouvi o áudio: a leitura de "Pepsi-Cola", "Root Glass Company", "MoMA" e "Asa Cadler" na Parte 2 e das letras "á, bê ou cê" no TikTok precisa ser conferida de ouvido.

---

# Ajuste do Instagram em 12/12/2026 (pedido do usuário): sem opções, sem garrafa nem cacau na tela

- **Sem as 3 opções**: o Instagram volta ao modelo anterior, com a cena de CTA "Comenta aí! Que eu te conto a resposta no direct" e a frase falada "Comenta que eu te conto a resposta no direct." Usa a voz original da V3 (sem trocar o clipe do CTA), narração agora de 52,9 s, vídeo de 57 s (ver o próximo item). Legenda sem A/B/C. Motivo: com as opções a resposta fica fácil.
- **Sem a garrafa na tela**: a última cena (antes a garrafa no pedestal) virou uma estrela dourada no pedestal com o cartão "Ícone do design de todos os tempos". A narração também não diz mais "garrafa": a última frase virou "Esse desenho se tornou um dos maiores ícones do design de todos os tempos." (voz gerada de novo, 157 palavras, narração até 52,9 s, vídeo de 57 s).
- **Sem o desenho do cacau**: o cacau só é falado. A cena do cacau virou "?" ao lado da planta certa riscada, a prancheta do designer mostra só linhas de medida, o papel esquecido e o papel aprovado mostram "?" e um visto, e "forma perfeita" ganhou uma estrela.
- **TikTok ainda não foi atualizado** (os arquivos em `Coca-Cola_TikTok` continuam com as opções e o cacau antigos). As cenas novas já estão no código compartilhado: ao renderizar o TikTok de novo, saem com as mudanças.
