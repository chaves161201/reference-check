# Roteiro Parte 1 (Anônima) - Hugh Hefner / Playboy

História: `oportunidades-disfarçadas/historias/78-playboy.md` (id 78)

## Tabela de frases

| # | Frase | Origem no .md |
|---|---|---|
| 1 | Duvido você adivinhar o nome dessa empresa. | Gancho fixo (regra do formato) |
| 2 | Essa revista quase não saiu com esse nome. | Isca de curiosidade, a partir de "Fato Surpresa": "Na véspera do lançamento, Hugh Hefner descobriu que já existia outra revista chamada Stag Party" (nome de terceiro omitido) |
| 3 | Na véspera do lançamento, tudo mudou em menos de 24 horas. | "Fato Surpresa": "Tinha menos de 24 horas para trocar o nome" |
| 4 | Em 1953, nos Estados Unidos, um editor de 27 anos trabalhava numa revista infantil. | "O Problema": "Hugh Hefner, então com 27 anos e diretor editorial da revista infantil Children's Activities" + "Resultado": "Em dezembro de 1953" (nome e revista infantil omitidos) |
| 5 | Ele enxergou um espaço vazio. | "O Problema": "Hugh Hefner... enxergou aí um grande futuro" |
| 6 | Não existia ainda nenhuma revista de qualidade para o público masculino adulto. | "O Problema": "Até os anos 1950, não existia nos EUA uma única revista masculina de qualidade com nudez" (generalizado como "público masculino adulto" para não entregar o tipo de conteúdo/marca) |
| 7 | Juntou quinhentos dólares com amigos e comprou fotos de uma modelo desconhecida para a primeira capa. | "O Problema"/"Fato Surpresa": "Com familiares e colegas, levantou US$ 500 para comprar fotos de uma modelo" (nome da modelo omitido de propósito, ver REVISAO.md) |
| 8 | Na véspera de lançar, descobriu que o nome escolhido já pertencia a outra revista. | "A Virada": "já existia uma revista chamada Stag Party no mercado" (nome de terceiro omitido) |
| 9 | Rabiscou nomes, nenhum convencia. | "A Virada": "Hefner rabiscou várias opções: Top Hat, Bachelor, Gentlemen. Nada agradava" (lista de nomes omitida para não dar pista) |
| 10 | Um amigo sugeriu um nome novo. | "A Virada": "um amigo sugeriu 'Playboy'" (nome final omitido na Parte 1) |
| 11 | Ele hesitou, achava que era nome de fábrica de carro. | "A Virada": "Hefner resistiu — achava que era nome de fábrica de carros" |
| 12 | O amigo respondeu que a fábrica tinha falido fazia anos. | "A Virada", citação: "'Não é mais, Hef. A fábrica faliu.'" |
| 13 | Ainda assim, o nome ficou. | "A Virada": "O nome foi aceito" |
| 14 | A primeira edição saiu em dezembro daquele ano. | "Resultado": "Em dezembro de 1953, foi publicada a edição número um" |
| 15 | Dos 69.500 exemplares impressos, 54.175 foram vendidos em poucas semanas. | "Resultado": "Dos 69.500 exemplares, 54.175 foram vendidos em poucas semanas" |
| 16 | A revista chegou a ser o maior porta-voz do universo masculino. | "Resultado": "A Playboy se transformou no maior porta-voz do universo masculino" (verbo "chegou a ser" para não cravar presente, regra de dados datados) |
| 17 | Comenta que eu te conto a resposta no direct. | CTA provisório (regra do formato); será trocado por `cta_tiktok.mjs` pela versão com as 3 opções |

## Contagem de palavras

160 palavras no falas.txt (dentro de 140-160, incluindo o CTA provisório de 9 palavras). Frases entre 4 e 19 palavras (checado manualmente: mín. 4 na frase 9, máx. 16 na frase 7).

## Checagem de fatos

Todo dado (27 anos, 1953, quinhentos dólares, 69.500 impressos, 54.175 vendidos) está no `.md` original. Nenhum dado atual pesquisado na web foi necessário: a história não traz faturamento, ranking nem posição de mercado "de hoje" — só o resultado histórico da época (dezembro de 1953 em diante), tratado com "chegou a ser" para não implicar presente. Rodar `node scripts/checar_fatos.mjs 78 roteiros/anonima_playboy-falas.txt`.

## Fatos usados na Parte 1 (não repetir na Parte 2)

27 anos, revista infantil (sem nome), US$ 500/quinhentos dólares, modelo desconhecida (sem nome), nome rejeitado "Stag Party" (sem nome), lista de nomes rabiscados (sem citar), sugestão do amigo e a hesitação (fábrica de carro falida), dezembro de 1953, 69.500 impressos, 54.175 vendidos, "maior porta-voz do universo masculino".

## Fatos reservados para a Parte 2 (informação nova)

Nome de Hugh Hefner, nome da revista Playboy, nome da revista anterior onde trabalhava (Children's Activities), nome da revista rejeitada (Stag Party), as opções de nome descartadas (Top Hat, Bachelor, Gentlemen), nome da modelo da primeira capa (Marilyn Monroe, então no início da carreira), a citação completa do amigo ("Não é mais, Hef. A fábrica faliu."), a citação de Hugh Hefner sobre a revista ("A Playboy é uma revista de estilo de vida, em que o sexo tem um papel importante.").

## Observação de conteúdo (registrada no REVISAO.md)

A Parte 1 evita nomear a modelo (Marilyn Monroe) mesmo sendo dado do `.md`, porque junto com "primeira capa da Playboy" e os outros detalhes isso entregaria a resposta por trivia famosa antes da hora (regra: resposta não pode ser entregue por outra via). A narração e as cenas tratam o tema de forma factual e histórica (mercado editorial, crise de nome, contratação de uma modelo para a capa), sem qualquer conteúdo ou ilustração de nudez ou insinuação sexual, mantendo o padrão de ilustração plana e family-safe usado em todo o perfil (igual ao tratamento já dado à Victoria's Secret).
