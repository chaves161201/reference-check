# REVISÃO — Produção noturna 2027-01-01 (sessão 00:23/03:23)

## História escolhida
**Rodízio / Fogo de Chão** (história 64, `oportunidades-disfarçadas/historias/64-rodizio.md`), categoria "Crise virou produto".

### Por quê
- Fato surpresa forte e pouco conhecido: o rodízio nasceu do caos de garçons trocando pedidos numa churrascaria pequena do interior de SP, em 1965.
- Material rico (nome do dono, ano, cidade, exemplos específicos de troca de pedidos, citação implícita do livro) suficiente para separar bem o que a Parte 1 usa do que a Parte 2 revela.
- Faixa C do `formatos.json` ("resposta não é empresa... só entra com adaptação"): a resposta natural da história é um **sistema** (o rodízio), não uma empresa. Adaptação (mesmo critério já usado no caso MASP): a Parte 1 termina perguntando indiretamente "qual empresa levou esse sistema para o mundo", com a Fogo de Chão como resposta certa nas 3 opções da Parte 1 do TikTok — fato do próprio `.md` ("a rede brasileira Fogo de Chão, por exemplo, apresentou o rodízio aos americanos").

### Histórias descartadas antes desta
1. **Lojas Clipper / João Dória (id 24)** — descartada antes do roteiro. Dois motivos: (a) a resposta da história é uma DATA (12 de junho, Dia dos Namorados), não uma empresa nem instituição — não sustenta as 3 opções A/B/C de empresas que o formato exige; (b) o protagonista da virada, João Dória, tornou-se décadas depois uma figura política partidária real e atualmente controversa (ex-governador de SP, ex-pré-candidato a presidente, alvo de CPI) — nomeá-lo na Parte 2 arriscava misturar o perfil com política partidária, critério eliminatório da etapa 1. Decisão pela regra mais conservadora. Registrado em `producao.json` com `--pular=24`.
2. Seguinte sorteada: **64 (rodízio/Fogo de Chão)** — aprovada e usada nesta produção.

## Padrão de qualidade aplicado
- Narração com tensão: isca de curiosidade → quem/onde/queria → obstáculo (clientes saindo irritados, sem pagar) → virada (decidiu abraçar o caos em vez de corrigi-lo) → o que fez de diferente (servir um pouco de tudo, preço fixo) → resultado (espalhou pelo país e pelo mundo) + CTA.
- Ilustração específica em todas as cenas (`src/cenasRodizio.tsx` e `src/cenasRodizioP2.tsx`), personagens de `src/pessoasV2.tsx` (DONO, 2 atendentes, 2 clientes, todos com roupa/cabelo próprios), nunca o `Personagem` genérico nem cenário vazio. Verificado com still de cada cena (storyboard) e corrigido durante a checagem: (a) uma seta de confusão que cobria o rosto de um personagem na cena 3 foi removida; (b) elementos (mesas e itens) que caíam na faixa da legenda (abaixo de y=1200) e ficavam escondidos foram reposicionados; (c) a cena de "lugar lotado" tinha um bug de sobreposição de fileiras (pessoas desenhadas exatamente umas sobre as outras) e foi redesenhada numa fileira só, legível.
- 3 opções no final: só na Parte 1 do TikTok (ver "Discrepância" abaixo). Opções: A) Galpão Crioulo, B) **Fogo de Chão** (certa), C) Texas de Brazil — três redes de churrascaria/rodízio reais e conhecidas no Brasil, fama parecida, nenhum dado sobre as erradas. Posição da certa alternada (a entrada anterior, MASP, usou a certa em C; Avon usou A) — aqui fica em B.

## Discrepância com a instrução da rotina (registrar para o usuário)
A instrução desta sessão pedia 3 opções A/B/C também no **Instagram**, com o CTA "Comenta A, B ou C que eu te conto a resposta no direct.". Porém o manual (`PRODUCAO_NOTURNA.md`, bloco "MODELO NOVO DO INSTAGRAM", regra de 12/12/2026) diz explicitamente que essa mudança **tem prioridade sobre qualquer item anterior que diga o contrário**, e remove as 3 opções do Instagram especificamente (CTA volta a ser "Comenta que eu te conto a resposta no direct.", sem opções). A etapa 4A do manual, que descreve as 3 opções "para o Instagram e para a Parte 1 do TikTok", é de um dia antes (11/12/2026) e fica subordinada à regra mais nova. Segui o manual mais recente: **Instagram sem as 3 opções** (hook só etiqueta, categoria escondida, CTA direto pro direct) e **TikTok Parte 1 com as 3 opções** (como o próprio bloco do modelo novo manda: "TikTok... continua como está abaixo, com as opções, até o usuário atualizar"). Se a intenção for outra, por favor avise para a próxima sessão.

## Dados atualizados pesquisados na web (DADOS ATUAIS)
Todos usados só na Parte 2 (a Parte 1 não cita nenhum número atual nem o nome da empresa).

| Frase | Valor usado | Fonte | Data de acesso |
|---|---|---|---|
| "Hoje, em 2026, são mais de 90 lojas só nos Estados Unidos." | 90+ (o CEO Raphael Antunes citou 93 lojas nos EUA) | Entrevista ao Times Brasil (licenciado CNBC Brasil) e BMC News, ambas citando o CEO da Fogo de Chão | Pesquisado em 2027-01-01; fontes de meados de 2026 |
| "Em 2023, a empresa foi vendida por 1 bilhão e 100 milhões de dólares." | US$ 1,1 bilhão (incluindo dívida) | Bain Capital (comunicado oficial), Reuters/NRN, InfoMoney — acordo anunciado em 15/08/2023 | Pesquisado em 2027-01-01 |

Observações:
- O dado do livro ("hoje possui 14 unidades lá") não tem ano no `.md`; por isso ficou só como fato histórico, sem "hoje": "Chegou a ter 14 unidades por lá."
- Não usei o nome da gestora atual de controle com 100% de certeza operacional (há fontes de 2023 sobre o acordo Bain Capital/Rhône Capital, mas nada nos resultados confirma se a operação chegou a fechar ou mudanças de controle posteriores); por isso a frase fala só do valor e do ano do acordo anunciado, sem afirmar quem controla a empresa hoje.
- Não usei a possível relação entre o sobrenome "Ongaratto" (dono da churrascaria original) e os nomes "Jorge e Aleixo Ongaratto" que aparecem em uma fonte como possíveis cofundadores da Fogo de Chão junto com os irmãos Coser — é uma coincidência de sobrenome encontrada na pesquisa, mas nenhuma fonte confirma parentesco, e isso está fora da exceção "dados atuais" (que vale só para dado financeiro ou de posição, não para fatos históricos de fundação). Fica registrado aqui como curiosidade para o usuário, não usada no vídeo.

## Checagem de fatos
`checar_fatos.mjs` rodado em todos os roteiros e textos. Avisos esperados (todos conferidos à mão):
- Parte 2 e resposta do direct: números/anos de pesquisa (2026, 90, 2023, 100) e "Estados Unidos" (o `.md` diz "aos americanos"/"lá") — cobertos pela tabela de DADOS ATUAIS acima.
- Legenda da Parte 1 do TikTok: nomes das opções erradas (Galpão Crioulo, Texas de Brazil) e aviso de "nome Parte" — esperado, conforme o próprio manual.

## Vozes e crédito ElevenLabs
- Parte 1: 1ª geração ficou curta (44,8 s); adicionei mais frases de história (146 → 184 palavras) e gerei de novo (2ª e última geração permitida). Resultado: 58,422 s, acelerado a 1,08x (o máximo da faixa) para 54,094 s, dentro de 51–56 s.
- Parte 2: 1 geração só, 54,4 s, sem necessidade de ajuste.
- CTAs com opções (Parte 1 do TikTok) reaproveitaram os clipes prontos (`cta_opcoes_tt`), sem gasto extra de voz.
- Crédito ElevenLabs: 97.347 → 96.151 caracteres restantes (usados ~1.196 caracteres nesta história). Renova em 2027-01-07.

## Capas
- Instagram e Parte 1 do TikTok: mesma capa (cena da virada "decidiu abraçá-lo", pista "Virou o erro. Criou um hábito."), sem nome nem categoria.
- Parte 2: cena do gráfico de crescimento (sem nome da empresa), pista "O erro virou hábito do mundo.", faixa "Parte 2: a história completa".

## Correção técnica durante a produção
O componente compartilhado `CardOriginal` (usado pelo card final do Original e da Parte 2) quebrava o texto "FOGO DE CHÃO" em 2 linhas no tamanho de fonte padrão (150), e a tilde do "Ã" da segunda linha ("CHÃO") colidia visualmente com o "O" final de "FOGO" na linha de cima, parecendo um "Q". Resolvido só para esta história, reduzindo a fonte da `CenaCardRodizioP2` para que o nome caiba numa linha só (`fonte={95}`), sem mexer no componente compartilhado nem em vídeos de outras histórias.

## Dúvidas para o usuário
1. Confirmar se a decisão de seguir o MODELO NOVO do Instagram (sem as 3 opções) está correta, já que a instrução desta rotina pedia opções também no Instagram (ver seção "Discrepância" acima).
2. Confirmar a posição da empresa certa nas opções (B, desta vez) e os nomes das 2 opções erradas (Galpão Crioulo e Texas de Brazil) — ambas reais e conhecidas, mesmo setor.
