# Trust Work: briefing de construção

Dec 17, 2026 · @Arthur

O Trust Work é um marketplace de vagas tech onde ninguém se candidata sem uma indicação de quem já trabalhou com a pessoa. Este documento diz, página por página e funcionalidade por funcionalidade, o que construir, de que cada parte depende e em que ordem. O [protótipo clicável](https://claude.ai/artifact/9WZtmeH8oTcyetM8gYy5mn) é a especificação visual e de comportamento; este texto é a especificação de produto.

## Como usar este documento

- Quem constrói (Claude Code) começa pelo plano de construção, abre o briefing da página ou funcionalidade da fase e confere o protótipo correspondente.
- Cada página tem o código P-xx, cada funcionalidade F-xx e cada regra RN-xx. Os briefings citam esses códigos nas dependências.
- “Protótipo” é o que está simulado no HTML. “Real” é o que precisa existir no produto. Onde o protótipo finge algo (dados fictícios, consulta à Receita, código por e-mail), o briefing diz.
- Os arquivos do protótipo estão em `design/prototipo/` na pasta de arquivos do projeto. Ainda não estão no repositório.
- Identidade visual: a do protótipo vigente. Fundo branco e cinza #f3f3f7, Inter 500 apertada, laranja #ff3d00 só em ações, botões de 10 px, cards de 12 px, Space Mono em maiúsculas nos rótulos, serifa só em citações de indicação, #000710 em blocos de destaque, logo T branco sobre laranja.

## Decisões fechadas

| Tema | Decisão | Data |
| --- | --- | --- |
| Stack | Next.js do repositório atual, com banco, autenticação e e-mail recomendados por mim (ver Dados e integrações) | 17/12 |
| Quem constrói | Arthur com Claude Code | 17/12 |
| Dados do LinkedIn | A API oficial não entrega experiência profissional sem programa de parceiros. Login traz nome, e-mail e foto; experiência e empresa atual vêm do HDW | 17/12 |
| Bônus e dinheiro | Fora de tudo. O produto não paga nem cobra por indicação nesta fase | 17/12 |
| Indicação | É do perfil da pessoa e vale para qualquer vaga. Não existe indicação para uma vaga específica | 17/12 |
| Candidatura | Só se candidata quem tem pelo menos uma indicação aceita no perfil, para todas as vagas | 17/12 |
| Modelo de negócio | Freemium: gratuito até 5 vagas abertas, dois planos pagos e um personalizado | 17/12 |
| Fora do MVP | Pagamento (já removido) e importar e exportar vagas | 17/12 |
| Animações | Nenhuma. Sem transições, giros ou movimentos | 17/12 |
| Artefatos antigos | Feed, busca, indicar alguém e 3 direções visuais arquivados | 17/12 |

## Resumo dos artefatos

Hoje o único artefato de produto vigente é o protótipo clicável. O resto é código do motor de referências, documentos de base e material arquivado.

| Artefato | Tipo | Situação | O que é |
| --- | --- | --- | --- |
| [Trust Work: protótipo](https://claude.ai/artifact/9WZtmeH8oTcyetM8gYy5mn) | Página multiarquivo | Vigente | 14 páginas HTML e 3 scripts. Candidato, empresa, cadastro e landing, com dados fictícios |
| [Trust Work: briefing de construção](https://claude.ai/artifact/G8WowVcLzMeeXTmrsRd2oK) | Doc | Vigente | Este documento |
| [Reference Check: Documento Base](https://claude.ai/artifact/55mRCCQVQkQWEVkckFe6ZB) | Doc | A revisar | Documento base anterior. Conferir contra as decisões de 17/12 (bônus, indicação por vaga) |
| [Trust Work (design system)](https://claude.ai/artifact/5PDuDNbsTYFxx5wtLsjZvo) | Design System | A alinhar | Tokens e componentes de 15/12. Precisa refletir o protótipo vigente |
| [Trust Work: Telas do produto](https://claude.ai/artifact/UTQW3agNRrN3CUqSiUWnh5) | Canvas de design | A confirmar | Telas de 15/12, anteriores ao protótipo |
| [Aval: Landing Page](https://claude.ai/artifact/EGix1iXfY1usGermRge1sT) | Canvas de design | A confirmar | Landing do nome antigo. Substituída por landing.html |
| Feed, busca, indicar alguém, 3 direções visuais | Páginas | Arquivado | Marcados como arquivados em 17/12. Tudo que valia foi para o protótipo |
| Repositório chaves161201/reference-check | Código | Vigente | Next.js 16 com o motor de referências: filtro RN-001, scoring, relação entre pessoas, cliente HDW e 208 testes |
| Auditorias e simulações do motor (PR #15, Diagnóstico Definitivo, Matriz de Aderência) | Páginas e Docs | Histórico | Valem para o motor. Não descrevem o produto novo |

### Páginas do protótipo

| Código | Arquivo | Papel |
| --- | --- | --- |
| P-01 | landing.html | Página pública de divulgação, com entrada por LinkedIn e cadastro de empresa |
| P-02 | login.html | Entrada do candidato (LinkedIn) e da empresa (e-mail profissional) |
| P-03 | onboarding-empresa.html | Cadastro e verificação da empresa em 4 passos |
| P-04 | index.html | Feed do candidato |
| P-05 | busca.html | Busca de vagas e empresas |
| P-06 | vaga.html | Página da vaga e candidatura em 3 passos |
| P-07 | empresa-publica.html | Página da empresa como o candidato vê e como o funcionário vê pelo link |
| P-08 | indicar.html | Indicar alguém e pedir indicação |
| P-09 | perfil.html | Perfil do candidato em 6 abas |
| P-10 | configuracoes.html | Configurações do candidato |
| P-11 | empresa.html | Painel da empresa com 7 abas |
| P-12 | candidato.html | Perfil do candidato visto pela empresa |
| P-13 | nova-vaga.html | Criar vaga, com visualização |
| P-14 | demo.html | Contas demo e roteiro. Não faz parte do produto |

Scripts compartilhados: `bell.js` (sino e engrenagem do candidato), `pool.js` (pessoas fictícias) e `jobs.js` (empresas e vagas fictícias). Os dois últimos viram dados de seed.

## Regras de negócio

Essas regras valem para todo o produto. Uma tela nunca pode contradizê-las, e cada uma precisa de teste automatizado.

| Código | Regra | Onde aparece |
| --- | --- | --- |
| RN-001 | Quem indica e quem é indicado não podem trabalhar hoje na mesma empresa. Vínculo atual confirmado bloqueia. Vínculo incerto também bloqueia. Ex-colega com saída confirmada pode. A regra é eliminatória e vem antes de qualquer pontuação. Já implementada no motor em `src/lib/filters.ts` | P-08, P-09, F-03 |
| RN-002 | Só se candidata quem tem pelo menos uma indicação aceita no perfil. Vale para todas as vagas. Na candidatura a pessoa leva de 1 a 3 indicações em destaque | P-06, P-11, F-05 |
| RN-003 | A indicação é do perfil da pessoa indicada, não de uma vaga. Ela só aparece depois que a pessoa aceita, em até 7 dias, com um reenvio | P-08, P-09, F-03 |
| RN-004 | Cada pessoa indica outra uma única vez. Editar o texto exige novo aceite | P-08, F-03 |
| RN-005 | O candidato só vê as indicações que fez ou recebeu. A empresa só vê as que o candidato deixou em destaque | P-04, P-09, P-12 |
| RN-006 | Existem dois números. Força das indicações: média ponderada das 3 melhores recebidas, visível para empresas. Credibilidade como indicador: só o dono vê. Cada indicação vale 70% credibilidade do indicador e 30% qualidade do texto | P-09, P-11, P-12, F-04 |
| RN-007 | Privacidade: o empregador atual nunca vê que a pessoa está aberta a propostas. A pessoa também bloqueia outras empresas. A pretensão salarial é visível para empresas. Empresas bloqueadas e conta de pagamento não existem para a empresa | P-09, P-11, F-09 |
| RN-008 | A empresa só publica vaga depois de aprovada. Cadastro exige e-mail profissional do mesmo domínio do site, página da empresa no LinkedIn, CNPJ ativo e compatível com o nome, código por e-mail e revisão manual | P-03, P-11, F-10 |
| RN-009 | Recusar um candidato não exige motivo e mensagem. Não existe prazo de resposta nem expiração de candidatura | P-11, F-06 |
| RN-010 | Entrevista: a empresa oferece até 5 horários no calendário e o candidato escolhe um. O sistema nunca trava a agenda do candidato | P-11, P-09, F-07 |
| RN-011 | Recomendar pessoas (corte de pessoal): só quem já saiu da empresa, a pessoa precisa aceitar e aparece com o selo “Recomendada pela X” | P-11, F-12 |
| RN-012 | Vaga exclusiva existe só no Trust Work e não pode ser exportada | P-05, P-06, P-13 |
| RN-013 | Link para funcionários exige login. Quem entra vê as vagas da empresa como funcionário e indica ex-colegas | P-07, F-13 |
| RN-014 | Plano gratuito vai até 5 vagas abertas. Vaga pausada ou encerrada não conta | P-11, P-13, F-15 |
| RN-015 | Nenhuma tela fala de bônus, pagamento ou valor por indicação | todas |
| RN-016 | Candidato é indicado por funcionário quando alguém que trabalha hoje na empresa que contrata escreveu uma das indicações em destaque. A empresa vê a tag “Indicado por funcionário” | P-11, P-12 |

## Mapa de telas e fluxos

O T do topo volta sempre ao feed (candidato) ou ao painel (empresa). O sino e a engrenagem aparecem em todas as telas do candidato.

| Página | Quem usa | Chega de | Vai para |
| --- | --- | --- | --- |
| P-01 landing | Visitante | Divulgação | P-02 login, P-03 cadastro, P-05 busca |
| P-02 login | Candidato, empresa, funcionário | P-01, P-07 (com `next`) | P-04 feed, P-11 painel, `next` |
| P-03 cadastro de empresa | Recrutador novo | P-01, P-02 | P-11 painel com cadastro em análise |
| P-04 feed | Candidato | P-02 | P-06 vaga, P-05 busca, P-08 indicar, P-09 perfil |
| P-05 busca | Candidato, visitante | P-04, P-01 | P-06 vaga, P-07 empresa, P-08 indicar |
| P-06 vaga | Candidato | P-04, P-05, P-07 | P-08 indicar, P-09 perfil, candidatura em 3 passos |
| P-07 página da empresa | Candidato, funcionário, empresa (prévia) | P-05, P-11, link de funcionários | P-06 vaga, P-08 indicar, P-02 login |
| P-08 indicar e pedir | Candidato | P-04, P-05, P-06, P-07 | P-09 perfil (Indicações, Pedidos) |
| P-09 perfil | Candidato | todas as telas do candidato | P-10 configurações, P-02 (sair) |
| P-10 configurações | Candidato | P-09, engrenagem | P-02 |
| P-11 painel da empresa | Recrutador | P-02, P-03 | P-12 candidato, P-13 nova vaga, P-07 prévia, P-02 |
| P-12 candidato | Recrutador | P-11 | P-11 |
| P-13 nova vaga | Recrutador | P-11 | P-11 |

### Fluxos principais

**Candidato**

1. Landing, login com link do LinkedIn, tela “Esse é você?” e autorização.
2. Feed ou busca, página da vaga.
3. Sem indicação no perfil: pede indicação (P-08) e espera o aceite. Com indicação: candidatura em 3 passos.
4. Acompanha o andamento em Candidaturas no perfil, escolhe horário de entrevista e responde proposta.

**Empresa**

1. Cadastro com e-mail profissional e CNPJ, código por e-mail, painel com aviso de análise.
2. Aprovada, monta perfil da empresa, equipe e textos salvos.
3. Publica vaga, recebe candidatos no funil, abre a gaveta, move etapas, oferece horários, envia proposta ou recusa com motivo.
4. Busca candidatos abertos, salva talentos em listas e convida para vaga.

**Funcionário pelo link da empresa**

1. Recrutador copia o link na aba Vagas e divulga.
2. Funcionário abre, vê as vagas borradas e entra com o LinkedIn.
3. Volta à página da empresa com as vagas liberadas e indica ex-colegas.

**Pedir e dar indicação**

1. Candidato pede (P-08 com `#pedir`) ou alguém indica (P-08).
2. A pessoa indicada recebe convite e aceita em até 7 dias.
3. A indicação entra no perfil dela, com o score calculado.

## Briefing por página

Cada briefing segue o mesmo formato: objetivo, quem acessa, conteúdo, ações, dados, regras e dependências, pronto quando e o que o protótipo simula.

### P-01 Landing (landing.html)

- **Objetivo:** explicar a proposta em segundos e levar para login ou cadastro de empresa. É a página para divulgar.
- **Quem acessa:** qualquer visitante, sem login.
- **Conteúdo:** topo fixo com Entrar e “Entrar com LinkedIn”; hero com título, citação de indicação e dois botões; como funciona em 3 passos; regra “quem trabalha junto não indica”; blocos para candidato e para empresa; convite para sugerir empresa; dúvidas frequentes; chamada final.
- **Ações:** Entrar com LinkedIn e Entrar levam a P-02; Cadastrar minha empresa leva a P-03; Pesquisar empresas leva a P-05.
- **Dados:** nenhum. Texto estático, com SEO e Open Graph.
- **Dependências:** P-02, P-03, P-05. Copy final depende da proposta de valor, ainda em construção.
- **Pronto quando:** carrega rápido, funciona no celular e todos os botões chegam ao destino.
- **Simulado:** a citação de exemplo. As respostas das dúvidas sobre preço e plano são provisórias.

### P-02 Login (login.html)

- **Objetivo:** entrar com segurança e deixar claro o que é lido do LinkedIn.
- **Quem acessa:** candidato, recrutador e funcionário vindo do link da empresa.
- **Conteúdo:** três telas. Escolha (candidato ou empresa). Candidato: link do perfil, depois “Esse é você?” com nome e a lista do que será lido, depois autorização. Empresa: e-mail profissional.
- **Ações:** validar link `linkedin.com/in/...`; autorizar e entrar; entrar com e-mail; cadastrar empresa; abrir contas demo.
- **Dados:** lê nome, foto, e-mail e posições do LinkedIn. Grava usuário, consentimento e data. Parâmetro `next` só aceita caminho relativo.
- **Regras e dependências:** RN-007 (consentimento), F-01, F-02. E-mail gratuito (Gmail, Outlook) é recusado no login de empresa.
- **Pronto quando:** o candidato novo entra por OAuth, o perfil é importado e o consentimento fica registrado. Quem volta não repete o consentimento.
- **Simulado:** o link colado não autentica nada, o nome vem do próprio link e o login de empresa só reconhece ana.ribeiro@nubank.com.br.

### P-03 Cadastro de empresa (onboarding-empresa.html)

- **Objetivo:** cadastrar só o básico e impedir que alguém se passe por outra empresa.
- **Quem acessa:** recrutador novo.
- **Conteúdo:** 4 passos. 1) página da empresa no LinkedIn mais e-mail profissional, com prévia de nome, logo e sobre importados. 2) nome, site, CNPJ, categoria, tamanho, sede e sobre. 3) código de 6 dígitos enviado por e-mail. 4) lista de verificações e aviso de revisão em até 1 dia útil.
- **Ações:** importar do LinkedIn, continuar, voltar, reenviar código, ir para o painel.
- **Dados:** grava empresa, status de aprovação, CNPJ, razão social e situação na Receita, domínio, primeiro membro como admin.
- **Regras e dependências:** RN-008, F-10. O domínio do e-mail precisa terminar com o domínio do site. CNPJ passa pelo dígito verificador, tem que estar ativo e o nome da Receita tem que bater com a empresa. Textos padrão, benefícios, processo e equipe ficam fora do cadastro.
- **Pronto quando:** cadastro cria empresa pendente, a empresa usa o painel, não publica vaga e recebe e-mail na aprovação ou recusa.
- **Simulado:** importação do LinkedIn (vem de uma lista), consulta à Receita, envio e validação do código (qualquer 6 dígitos serve) e a revisão manual.

### P-04 Feed (index.html)

- **Objetivo:** mostrar ao candidato o que há de novo nas empresas e cargos que ele segue e o andamento das indicações dele.
- **Quem acessa:** candidato logado.
- **Conteúdo:** abas Tudo, Vagas salvas e Indicações (com Que eu fiz e Que fizeram de mim); lateral com empresas e cargos seguidos; filtros combináveis por funil (empresa, cargo, país, modelo de trabalho). Cards de três tipos: vaga, novidade de empresa, indicação. “Sua indicação” é preto e “Você foi indicado” é laranja claro. Vaga exclusiva tem tag própria.
- **Ações:** Candidatar-se e Indicar em cada vaga, salvar vaga, seguir e deixar de seguir, ver indicação, abrir filtros, ver todas as vagas da empresa.
- **Dados:** lê vagas e empresas seguidas, vagas salvas, indicações feitas e recebidas e o estágio delas. Ordem fixa: mais recentes.
- **Regras e dependências:** RN-005 (nunca mostra indicação de terceiros), RN-012. F-05, F-08, F-14.
- **Pronto quando:** o feed reflete follows e salvos em tempo real e cada card leva ao lugar certo.
- **Simulado:** todo o conteúdo, a lista de seguidos e o contador de novidades.

### P-05 Busca (busca.html)

- **Objetivo:** achar vaga ou empresa por nome, cargo ou tecnologia.
- **Quem acessa:** candidato, e o visitante vindo da landing.
- **Conteúdo:** busca no topo; abas Vagas e Empresas; ordenação Mais recentes ou Maior salário; filtros laterais: tamanho da empresa, cidade, modelo de trabalho, categoria, senioridade, salário mínimo, stack, publicada, idioma, relação (segue) e exclusividade. Resultado vazio de empresa mostra “X ainda não usa a nossa plataforma” com o botão Sugerir para a empresa.
- **Ações:** Candidatar-se, Indicar alguém, Seguir, Ver vagas, Sugerir para a empresa, limpar filtros.
- **Dados:** lê vagas, empresas e follows. Grava sugestão de empresa (nome buscado, usuário, data).
- **Regras e dependências:** RN-012. F-08, F-11. Busca por texto com tolerância a acento e caixa.
- **Pronto quando:** filtros combinam e a contagem acompanha, e a sugestão chega a uma fila que o time acompanha.
- **Simulado:** catálogo de 17 vagas e 16 empresas, e o envio da sugestão.

### P-06 Vaga e candidatura (vaga.html)

- **Objetivo:** convencer a pessoa a se candidatar e levar a candidatura até a empresa com as indicações certas.
- **Quem acessa:** candidato logado.
- **Conteúdo:** título, empresa, salário, modelo, senioridade, tags (vaga exclusiva, stack, inglês); Sobre a vaga, O que você vai fazer, O que a gente procura, Diferenciais, Benefícios, Como é o processo, Vagas parecidas. Lateral com o bloco Indicação (“Conhece alguém pra essa área?”) e os dados da empresa. Botões Candidatar-se, Indicar alguém e salvar.
- **Ações:** candidatura em modal de 3 passos. Passo 1: link do LinkedIn (deixa claro que é enviado), texto opcional sobre por que quer a vaga e os itens extras que a empresa pediu. Passo 2: escolher de 1 a 3 indicações em destaque. Passo 3: pedir mais uma indicação, opcional. Sem nenhuma indicação no perfil, o modal vira um aviso com o botão de pedir (P-08).
- **Dados:** lê vaga, empresa, extras da vaga e indicações aceitas do candidato. Grava candidatura (texto, respostas extras, indicações escolhidas) e vaga salva.
- **Regras e dependências:** RN-002, RN-005, RN-009, RN-012. F-05, F-03, F-08. A candidatura não expira.
- **Pronto quando:** a candidatura aparece no funil da empresa (P-11) com o que foi enviado, e em Candidaturas no perfil (P-09). Candidatura repetida na mesma vaga é impedida.
- **Simulado:** os dados das vagas e o envio de arquivos.

### P-07 Página da empresa (empresa-publica.html)

- **Objetivo:** mostrar a empresa e as vagas dela. Também é a porta de entrada do funcionário pelo link da empresa.
- **Quem acessa:** candidato, funcionário (parâmetro `func`) e recrutador (prévia com barra para voltar ao painel).
- **Conteúdo:** logo, nome, categoria, tamanho, cidade, sobre, botão Seguir e lista de vagas abertas com tags. No modo funcionário sem login, as vagas ficam borradas atrás de um aviso com Entrar com LinkedIn. Logado, aparece uma faixa explicando e cada vaga traz Indicar alguém.
- **Ações:** Seguir, ver vaga, indicar, entrar. O login devolve a pessoa ao mesmo endereço por `next`.
- **Dados:** lê empresa e vagas. Empresa em análise mostra faixa de pendência na prévia e fica invisível ao público.
- **Regras e dependências:** RN-013, RN-001. F-13, F-02. O funcionário indica pessoas que não trabalham hoje na empresa dele.
- **Pronto quando:** o link de funcionários é único por empresa, exige login e registra a origem do cadastro.
- **Simulado:** o endereço do link e a lista de vagas.

### P-08 Indicar e pedir indicação (indicar.html)

- **Objetivo:** criar uma indicação honesta e checada, ou pedir uma. A indicação vai para o perfil da pessoa e vale para qualquer vaga.
- **Quem acessa:** candidato logado, de qualquer vaga, do feed ou do perfil. O parâmetro `v` só define para onde o botão Voltar leva.
- **Conteúdo:** 4 passos. Quem: link do LinkedIn e leitura do perfil. Relação: empresas em comum e tempo juntos, e o tipo de relação (gestor, liderado, par, outra área, cliente). Por que indica: texto de no mínimo 140 caracteres, com medidor de qualidade e dicas (cite um projeto, mostre um resultado, diga como a pessoa trabalha). Revisar: resumo, score estimado, confirmações e envio. Depois, linha do tempo do aceite. Com `#pedir`, abre um formulário curto de pedido.
- **Caminhos que a tela precisa tratar:** link inválido; perfil não lido; próprio perfil; trabalham juntos hoje e vínculo incerto (RN-001, bloqueiam); já indicado (permite editar); sem empresa em comum e menos de 3 meses juntos (seguem com peso menor); indicado recusa; indicado não responde em 7 dias (um reenvio).
- **Dados:** grava indicação (indicador, indicado, relação, texto, status, datas) e pedido de indicação. Lê perfis via HDW.
- **Regras e dependências:** RN-001, RN-003, RN-004, RN-006. F-03, F-04, F-16 (notificações). Reusa o filtro e o cálculo de relação do motor existente.
- **Pronto quando:** cada caminho acima tem teste, o convite chega ao indicado por e-mail e a indicação só aparece no perfil depois do aceite.
- **Simulado:** o seletor de cenários no topo e o mapa lateral (são ferramentas de demonstração e não fazem parte do produto), a leitura do perfil e os valores do score.

### P-09 Perfil do candidato (perfil.html)

- **Objetivo:** ser o centro da conta: mostrar o que as empresas veem, reunir indicações e candidaturas e controlar privacidade.
- **Quem acessa:** o próprio candidato.
- **Conteúdo:** cabeçalho com foto editável, nome, cargo, link do LinkedIn e Sincronizar com o LinkedIn (reimporta experiência e empresa atual); os dois números, Força em laranja e Credibilidade em verde; aviso de pedidos pendentes. Seis abas. **Resumo:** experiência. **Indicações:** recebidas e feitas, destacar até 3, score por indicação com Ver cálculo. **Pedidos:** pedidos que chegaram, pedidos que fiz e recomendações de empresa (aceitar ou recusar). **Candidaturas:** lista que expande para o que foi enviado, linha do tempo e escolha de horário de entrevista. **Status:** procurando ativamente, aberto a propostas ou não procurando, com texto. **Preferências:** cargos, modelo de trabalho, países, pretensão salarial, quem vê o status e empresas bloqueadas, cada campo com a etiqueta Empresas veem ou Só você vê.
- **Ações:** trocar foto, sincronizar, destacar indicação, aceitar ou recusar pedido, escolher horário, mudar status, editar preferências, adicionar empresa bloqueada, abrir o LinkedIn, ir às configurações, sair.
- **Dados:** lê e grava perfil, status, preferências, bloqueios, aceite de indicações e escolha de horário. Lê candidaturas e andamento.
- **Regras e dependências:** RN-005, RN-006, RN-007, RN-010. F-02, F-03, F-04, F-07, F-09. O empregador atual entra sozinho na lista de bloqueados, vindo da empresa atual do LinkedIn.
- **Pronto quando:** o que o perfil mostra é exatamente o que a empresa vê em P-12, menos os itens marcados como Só você vê.
- **Simulado:** números, indicações, candidaturas, a foto (não é enviada) e a sincronização.

### P-10 Configurações do candidato (configuracoes.html)

- **Objetivo:** controlar conta, avisos, aparência e privacidade.
- **Quem acessa:** candidato logado, pela engrenagem.
- **Conteúdo:** menu lateral com Conta, Notificações, Aparência, Privacidade e Sair e excluir. Conta: e-mail, senha, verificação em duas etapas, LinkedIn conectado, dispositivos, idioma e fuso. Notificações: matriz de evento por canal (sino, e-mail) para candidatura que mudou de etapa, entrevista marcada, resposta final, pedido de indicação recebido, indicado aceitou ou recusou, indicação avançou, indicação feita sobre você, vaga nova de empresa ou cargo seguido, vaga exclusiva nova e resumo da semana. Aparência: claro, escuro ou automático. Privacidade: status, empresas bloqueadas, aparecer nas buscas, baixar meus dados. Sair e excluir conta.
- **Dados:** lê e grava preferências de notificação, tema, bloqueios e visibilidade. Exclusão e exportação de dados seguem a LGPD.
- **Regras e dependências:** RN-007, RN-015. F-09, F-16.
- **Pronto quando:** cada toggle muda de fato o que é enviado, e excluir conta apaga ou anonimiza os dados conforme a política definida.
- **Simulado:** todas as ações. Pagamentos foi removido junto com o bônus.

### P-11 Painel da empresa (empresa.html)

- **Objetivo:** tudo o que o recrutador faz depois do cadastro, em um lugar só.
- **Quem acessa:** membros da empresa, conforme as permissões. Empresa em análise usa o painel, mas não publica vaga.
- **Conteúdo:** sete abas.
  - **Candidatos:** alternador Funil e Talentos salvos. O funil tem 5 colunas (Novos, Em análise, Entrevista, Proposta, Contratados), cartões arrastáveis, filtros por vagas abertas, nome, indicados por funcionário e força mínima. O cartão mostra nome, cargo, vaga e Força, e não a quantidade de indicações. A gaveta mostra LinkedIn, texto, GitHub, respostas extras, indicações em destaque (com a tag de quem trabalha na empresa) e as ações da etapa. Talentos salvos mostra as listas.
  - **Buscar candidatos:** busca no topo, escolha da vaga, filtros laterais (cargo, senioridade, tecnologias, modelo, país, status, relação com a empresa, força, pretensão, anos, inglês). Só aparecem pessoas procurando ativamente ou abertas, e nunca quem trabalha na empresa ou bloqueou.
  - **Vagas:** tabela com status, botão Publicar vaga e Link para os funcionários.
  - **Recomendar pessoas:** formulário e lista de recomendações enviadas.
  - **Perfil da empresa:** dados importados do LinkedIn e Ver como o candidato vê, que abre a página da empresa (P-07).
  - **Equipe:** convite com nome, e-mail, papel e permissões por caixa de seleção e vagas. Sem campo de LinkedIn.
  - **Configurações:** razão social e CNPJ, domínio, textos salvos, notificações da equipe, integrações e plano.
- **Ações principais:** mover cartão (arrastar ou botão), oferecer horários no calendário, enviar proposta, marcar contratado, recusar com motivo e mensagem obrigatórios, salvar talento, convidar para vaga, convidar membro, editar permissões, criar e escolher textos, ver planos, copiar link de funcionários.
- **Dados:** lê candidaturas da empresa e grava etapa, horários, proposta, recusa, listas de salvos, equipe, textos e configurações. Cada avanço gera aviso ao candidato.
- **Regras e dependências:** RN-002, RN-008, RN-009, RN-010, RN-011, RN-013, RN-014, RN-016. F-06, F-07, F-10, F-11, F-12, F-13, F-14, F-15, F-17, F-18. Permissões: ver candidatos, mover etapas, agendar entrevistas, enviar proposta, recusar, publicar e editar vagas, editar perfil e configurações.
- **Pronto quando:** dois recrutadores veem o mesmo funil, uma mudança de etapa aparece para o candidato no sino e por e-mail, e o que a empresa edita em Perfil da empresa é o que o candidato lê em P-06 e P-07.
- **Simulado:** candidatos, vagas, equipe, plano, horários e o botão que simula o candidato escolher horário. Importar e exportar vagas existem na tela, mas estão fora do MVP.

### P-12 Candidato visto pela empresa (candidato.html)

- **Objetivo:** dar ao recrutador o que ele precisa para decidir, sem expor o que é privado.
- **Quem acessa:** recrutador, a partir do funil ou da busca.
- **Conteúdo:** nome, cargo, local, status, tags (segue a empresa, recomendada, inglês, indicado por funcionário); Força das indicações; indicações em destaque; experiência; o que a pessoa quer (cargos, tecnologias, modelo, país, pretensão).
- **Ações:** Convidar pra vaga (escolhe a vaga), Salvar em uma lista (escolhe a lista) e Remover dos salvos.
- **Dados:** lê o perfil público do candidato e grava convite e item salvo.
- **Regras e dependências:** RN-005, RN-006, RN-007, RN-016. F-11, F-14. A empresa nunca vê Credibilidade, empresas bloqueadas ou outras candidaturas.
- **Pronto quando:** o recrutador não consegue acessar dados marcados como Só você vê, nem por endereço direto.
- **Simulado:** os perfis e o envio do convite.

### P-13 Nova vaga (nova-vaga.html)

- **Objetivo:** publicar uma vaga e definir exatamente o que o candidato envia.
- **Quem acessa:** membro com permissão de publicar, em empresa aprovada.
- **Conteúdo:** Sobre a vaga (título, modelo, senioridade, faixa salarial, cidade, descrição, vaga exclusiva); Textos da vaga (escolhe entre textos salvos por tipo ou escreve só para esta vaga); O que o candidato precisa enviar, com LinkedIn e pelo menos 1 indicação fixos e itens opcionais ou obrigatórios (texto, GitHub, portfólio, currículo, mais perguntas, links e arquivos personalizados); prévia ao vivo da candidatura; começar de uma vaga anterior.
- **Ações:** publicar, salvar rascunho, adicionar e remover pedidos, duplicar vaga.
- **Dados:** grava vaga e a lista de pedidos extras.
- **Regras e dependências:** RN-002, RN-012, RN-014. F-18, F-15. Ao chegar a 5 vagas abertas no plano gratuito, publicar mais uma pede upgrade.
- **Pronto quando:** a prévia é igual ao modal real de P-06 e o limite do plano é aplicado.
- **Simulado:** a publicação. O limite de 5 vagas ainda não é bloqueado na tela.

### P-14 Contas demo (demo.html)

- **Objetivo:** apoiar apresentações do protótipo. Não entra no produto.
- **Conteúdo:** uma conta de candidato (Arthur Chaves) e uma de empresa (Nubank, Ana Ribeiro), roteiro de 8 minutos e botão de resetar.
- **Na construção real:** vira um ambiente de demonstração com seed, separado da produção.

## Briefing por funcionalidade

Funcionalidade é o que atravessa mais de uma página. A tabela mostra o que depende de quê. A fase indica quando construir (veja o plano na próxima seção).

| Código | Funcionalidade | Páginas | Depende de | Fase |
| --- | --- | --- | --- | --- |
| F-01 | Conta e autenticação | P-02, P-09, P-10 | F-02 | 1 |
| F-02 | Importação do perfil do LinkedIn | P-02, P-03, P-09 | Cliente HDW (existe) | 1 |
| F-16 | Notificações (sino e e-mail) | todas | F-01 | 1 |
| F-09 | Privacidade e bloqueios | P-09, P-10, P-11 | F-01, F-02 | 1 |
| F-03 | Indicação e pedido de indicação | P-07, P-08, P-09 | F-01, F-02, F-16, RN-001 | 2 |
| F-04 | Scores (indicação, Força, Credibilidade) | P-08, P-09, P-11, P-12 | F-03, motor de relação | 2 |
| F-10 | Cadastro e verificação de empresa | P-03 | F-01, e-mail, Receita | 3 |
| F-17 | Equipe e permissões | P-11 | F-10 | 3 |
| F-18 | Vagas, perfil da empresa e textos salvos | P-11, P-13, P-06, P-07 | F-10, F-17 | 3 |
| F-15 | Planos e limites | P-11, P-13 | F-10, F-18 | 3 |
| F-08 | Feed, seguir e salvar vaga | P-04, P-05, P-07 | F-18 | 3 |
| F-11 | Busca (vagas, empresas, candidatos) e sugerir empresa | P-05, P-11, P-01 | F-18, F-08, F-09 | 3 |
| F-05 | Candidatura | P-06, P-09, P-11 | F-03, F-18 | 3 |
| F-06 | Funil e decisão | P-11, P-09 | F-05, F-17, F-16 | 4 |
| F-07 | Entrevista e calendário | P-11, P-09 | F-06, F-16 | 4 |
| F-14 | Talentos salvos e convite para vaga | P-11, P-12 | F-11, F-18 | 4 |
| F-13 | Link para funcionários | P-07, P-11 | F-10, F-01, F-03 | 5 |
| F-12 | Recomendar pessoas | P-11, P-09 | F-10, F-03, F-16 | 5 |
| F-19 | Importar e exportar vagas | P-11 | F-18 | Fora do MVP |
| F-20 | Pagamento e bônus | nenhuma | não existe | Removido |

### F-01 Conta e autenticação

- Dois tipos de usuário com o mesmo login: candidato (LinkedIn) e membro de empresa (e-mail profissional, com código ou link por e-mail). Uma pessoa pode ser as duas coisas.
- Login do candidato com Sign In with LinkedIn (OpenID Connect), que entrega nome, e-mail e foto. O restante vem de F-02. Registra consentimento com data e versão do texto.
- Sessão por cookie seguro. Papel e permissões do membro vivem na associação com a empresa. O `next` do login só aceita caminho relativo.
- Teste: login novo, login recorrente, e-mail gratuito recusado no login de empresa, `next` malicioso ignorado.

### F-02 Importação do perfil do LinkedIn

- Busca perfil e experiência no HDW pelo link. A empresa atual é a experiência sem data de fim. Guarda o identificador da empresa (URN) e usa essa chave em vez de texto, porque o reconhecimento por nome é pouco confiável em português.
- Botão Sincronizar reimporta e atualiza a empresa atual, que alimenta o bloqueio automático do empregador e a RN-001.
- Perfil privado ou não lido vira estado próprio (“não conseguimos ler”), não erro. O vínculo fica pendente e bloqueia indicação.
- Reaproveita `src/lib/hdw-client.ts`, `linkedin-types.ts` e `company-match.ts`. Cobrar atenção a custo por consulta e cache.

### F-03 Indicação e pedido de indicação

- Estados da indicação: rascunho, enviada, aceita, recusada, expirada. O convite vale 7 dias, com lembrete no dia 2 e um único reenvio. Só a indicação aceita aparece no perfil e conta para o score.
- Validações antes de enviar, nesta ordem: link válido, não é o próprio perfil, RN-001 (`excludeCurrentCoworkers`), já indicou antes. Depois calcula relação e tempo juntos.
- A pessoa indicada pode não ter conta. O convite por e-mail leva ao login com LinkedIn e depois ao aceite.
- Pedido de indicação: o candidato escolhe quem e escreve uma mensagem opcional. A pessoa pedida decide se indica, o que abre o fluxo de indicação já preenchido.
- Teste: um para cada caminho listado em P-08, mais expiração e reenvio.

### F-04 Scores

- Score da indicação = 70% credibilidade do indicador + 30% qualidade do texto, de 0 a 100.
- Força das indicações de uma pessoa = média ponderada das 3 melhores recebidas, com as mais recentes pesando mais. É o número que a empresa vê.
- Credibilidade como indicador: só o dono vê. Proposta de cálculo na seção Dados e integrações, a validar.
- Cada indicação mostra “Ver cálculo” com as partes. Reaproveita `relationship.ts`, `overlap.ts` e `scoring.ts` para a força da relação entre as duas pessoas.

### F-05 Candidatura

- Pré-requisito: pelo menos uma indicação aceita no perfil (RN-002). Sem isso, o modal pede indicação.
- Envia o link do LinkedIn (sempre), o texto opcional, as respostas aos pedidos extras da vaga e de 1 a 3 indicações em destaque. Pedidos extras obrigatórios bloqueiam o envio.
- Cria o cartão na coluna Novos e avisa a empresa. A candidatura não expira.
- Uma candidatura por vaga por pessoa. Teste: sem indicação, com 1, com 4 (recusa), extra obrigatório faltando.

### F-06 Funil e decisão

- Etapas fixas: Novos, Em análise, Entrevista, Proposta, Contratados. Mover por arrastar ou botão, sempre registrando quem moveu e quando. Cada avanço avisa o candidato.
- Recusar exige motivo da lista e mensagem. Mensagem sugerida vem dos textos salvos do tipo recusa.
- Proposta tem mensagem e validade e fica visível em Candidaturas. Contratar fecha a candidatura e avisa quem indicou.
- Permissões controlam quem move, recusa e envia proposta. Não há prazo nem expiração automática.

### F-07 Entrevista e calendário

- A empresa escolhe até 5 horários num calendário de dias úteis futuros e escreve a mensagem e quem conversa. O candidato escolhe um, e só então a entrevista fica marcada. Lembrete 1 dia antes para os dois.
- O calendário é do próprio Trust Work. Google Agenda, Outlook e outras ficam como integração futura, com a configuração já reservada em Integrações.
- Convite sem resposta permite reenviar. Sem escolha do candidato, nada trava a agenda dele.

### F-08 Feed, seguir e salvar

- Seguir empresa e seguir cargo alimentam o feed. Vaga salva aparece na aba Vagas salvas. Ordem sempre por mais recentes.
- O feed junta vagas novas, novidades de empresa e o andamento das indicações feitas e recebidas, sem nunca mostrar indicação de terceiros.

### F-09 Privacidade e bloqueios

- Status do candidato: procurando ativamente, aberto a propostas, não procurando (some das buscas). O status vale para todas as empresas menos as bloqueadas.
- O empregador atual entra sozinho na lista de bloqueados e nunca vê o status. A lista é privada.
- Cada campo do perfil tem a etiqueta Empresas veem ou Só você vê, e a API precisa respeitar isso, não só a tela.

### F-10 Cadastro e verificação de empresa

- Etapas: página da empresa no LinkedIn mais e-mail profissional, dados básicos com CNPJ, código por e-mail, revisão. Domínio do e-mail precisa bater com o site e e-mails gratuitos são recusados.
- CNPJ: 14 dígitos com dígito verificador, consulta à Receita (situação ativa) e nome da Receita compatível com a empresa. Qualquer falha explica o motivo.
- Status: pendente, aprovada, recusada. Pendente usa o painel e não publica vaga. A revisão manual é do time e está em decisão (ver pendências).

### F-11 Busca e sugerir empresa

- Busca de vagas e de empresas com os filtros de P-05. Busca de candidatos pela empresa, com os filtros de P-11, mostrando só pessoas procurando ou abertas, fora a empresa atual e bloqueados.
- Quando a empresa buscada não existe na plataforma, mostra o aviso e o botão Sugerir para a empresa. A sugestão grava nome, usuário e data, e o usuário é avisado se a empresa entrar.

### F-12 Recomendar pessoas

- Para corte de pessoal. A empresa recomenda pessoas que já saíram (RN-011). A pessoa vê em Pedidos e aceita ou recusa, e pode tirar o selo depois. Aparece como “Recomendada pela X” para outras empresas. Não gera nenhum valor.

### F-13 Link para funcionários

- Cada empresa tem um link único, copiado na aba Vagas. Abre P-07 em modo funcionário com as vagas borradas até o login. Depois do login, volta à mesma página com as vagas liberadas e Indicar alguém em cada uma.
- Registra a origem do cadastro (empresa e link) para medir ganho de usuários.

### F-14 Talentos salvos e convite

- O recrutador salva a pessoa numa lista (por exemplo, uma por vaga) a partir de P-12. As listas ficam em Candidatos, no alternador Talentos salvos, visíveis só para a equipe da empresa. Dá para remover.
- Convidar pra vaga avisa a pessoa no sino e por e-mail e não cria candidatura. Ela ainda precisa se candidatar.

### F-15 Planos e limites

- Gratuito até 5 vagas abertas e 5 pessoas na equipe. Growth, Scale e Personalizado como na seção Dados e integrações. Pausada e encerrada não contam.
- Ao passar do limite, publicar pede upgrade. Cobrança real e provedor de pagamento da empresa estão em decisão (esse pagamento é da empresa ao Trust Work, não de bônus).

### F-16 Notificações

- Sino com contador e e-mail, por evento, conforme a matriz de P-10 (candidato) e a da equipe em P-11. Eventos: candidatura mudou de etapa, entrevista, resposta final, pedido de indicação, indicação aceita ou recusada, nova indicação sobre você, vagas novas seguidas, resumo semanal.
- Cada notificação tem título, subtítulo e destino. Lida some do contador.

### F-17 Equipe e permissões

- Convite por nome, e-mail, papel e permissões por caixa de seleção (ver candidatos, mover etapas, agendar entrevistas, enviar proposta, recusar, publicar e editar vagas, editar perfil e configurações), com todas as vagas ou vagas específicas. Não pede LinkedIn.
- Domínio do e-mail do convidado precisa ser o da empresa.

### F-18 Vagas, perfil da empresa e textos salvos

- Publicar vaga com os campos de P-13 e os pedidos extras. Vaga exclusiva não pode ser exportada nem copiada para fora.
- Perfil da empresa importado do LinkedIn e editável. O que a empresa edita é o que o candidato lê, sempre.
- Textos salvos: vários por tipo (sobre, benefícios, processo, confirmação de candidatura, convite de entrevista, recusa), escolhidos ao criar a vaga. Ex.: “Benefícios com Gympass 1” e “2”.

## Dados e integrações

### Entidades

| Entidade | Campos principais | Relações |
| --- | --- | --- |
| Usuário | e-mail, nome, foto, link e URN do LinkedIn, consentimento (data, versão) | tem perfil de candidato e vínculos com empresas |
| Perfil do candidato | cargo, status e texto do status, cargos de interesse, modelo, países, pretensão salarial, visibilidade por campo | um por usuário |
| Experiência | empresa (URN e nome), cargo, início, fim (nulo = atual) | do usuário |
| Empresa | nome, slug, LinkedIn e URN, site, domínio, CNPJ, razão social, situação na Receita, status (pendente, aprovada, recusada), categoria, tamanho, sede, sobre, logo, plano | tem membros, vagas, textos |
| Membro da empresa | papel, permissões, vagas liberadas | usuário e empresa |
| Vaga | título, modelo, senioridade, faixa, cidade, descrição, exclusiva, status, textos escolhidos | da empresa, tem pedidos extras |
| Pedido extra da vaga | tipo (texto, GitHub, portfólio, currículo, pergunta, link, arquivo), rótulo, obrigatório | da vaga |
| Indicação | indicador, indicado, relação, tempo juntos, texto, status, scores, expira em, reenvios | indicador e indicado são usuários |
| Pedido de indicação | quem pede, a quem, mensagem, status | usuários |
| Candidatura | vaga, candidato, texto, respostas extras, etapa, histórico de etapas | tem 1 a 3 indicações em destaque |
| Oferta de horários | candidatura, até 5 horários, escolhido, quem conversa, mensagem | da candidatura |
| Proposta | candidatura, mensagem, validade, status | da candidatura |
| Recusa | candidatura, motivo, mensagem | da candidatura |
| Seguir | usuário, empresa ou cargo |  |
| Vaga salva | usuário, vaga |  |
| Empresa bloqueada | usuário, empresa, origem (automática ou manual) |  |
| Lista de talentos | empresa, nome, itens (candidato) | da empresa |
| Recomendação de empresa | empresa, pessoa, status, selo |  |
| Texto salvo | empresa, tipo, nome, corpo | da empresa |
| Notificação | usuário, tipo, título, subtítulo, destino, lida |  |
| Link de funcionários | empresa, token, origem dos cadastros | da empresa |
| Sugestão de empresa | usuário, nome buscado, data, avisada |  |
| Assinatura | empresa, plano, limites | da empresa |

### Proposta de cálculo dos scores (a validar)

O score da indicação fica em 70% credibilidade do indicador e 30% texto, como decidido. Falta definir as partes. Minha proposta para a primeira versão, que deve ser calibrada com dados reais:

| Parte | Peso | Como mede |
| --- | --- | --- |
| Força da relação entre as duas pessoas | 40% da credibilidade | Motor atual: compatibilidade de função 35%, evidência 30%, tempo juntos 20%, proximidade hierárquica 15% |
| Taxa de aceite do que indicou | 25% | Indicados que aceitaram sobre os convites enviados |
| Resultado das indicações | 25% | Indicados que chegaram a entrevista ou além, com amostra mínima |
| Consistência | 10% | Penaliza indicação em massa e texto repetido |

Quem ainda não tem histórico usa só a força da relação, com teto, até juntar amostra. O texto (30%) recebe nota de 0 a 100 de uma IA com rubrica fixa: especificidade (cita projeto ou fato) 35%, resultado concreto 25%, como a pessoa trabalha 25% e equilíbrio e verossimilhança 15%. Mínimo de 140 caracteres. A nota guarda a versão da rubrica e recalcula se o texto mudar. O medidor do protótipo é só uma heurística visual.

### Planos da empresa (valores sugeridos, a validar)

| Plano | Preço | Vagas abertas | Equipe | Inclui |
| --- | --- | --- | --- | --- |
| Gratuito | R$ 0 | até 5 | até 5 pessoas | funil, entrevistas, busca de candidatos limitada |
| Growth | R$ 490 por mês | até 25 | até 15 pessoas | busca de candidatos sem limite, vagas exclusivas, textos salvos |
| Scale | R$ 1.490 por mês | até 100 | sem limite | integração com ATS, suporte prioritário |
| Personalizado | sob consulta | ilimitadas | sem limite | login único (SSO), contrato, acompanhamento dedicado |

### Integrações

| Integração | Para que | Situação |
| --- | --- | --- |
| Sign In with LinkedIn (OpenID Connect) | Login do candidato: nome, e-mail, foto | A construir |
| HDW | Experiência, empresa atual, busca de perfis e empresas | Cliente pronto no repositório. Login do conector expirado |
| Consulta de CNPJ | Situação e razão social | Provedor a escolher. Confirmar limites e termos de uso |
| E-mail transacional | Códigos, convites, avisos | Provedor a escolher |
| API do Claude | Nota do texto da indicação | A construir |
| Agenda (Google, Outlook) | Entrevistas | Futuro. Calendário próprio no MVP |
| Cobrança dos planos | Assinatura da empresa | Decisão pendente |

### Stack recomendada

- Manter Next.js e TypeScript do repositório. Atenção: a versão do Next é recente e diferente do que Claude conhece, então o `CLAUDE.md` manda ler `node_modules/next/dist/docs/` antes de escrever código.
- Banco Postgres gerenciado (Neon ou Supabase) com Drizzle ou Prisma. Autenticação com Auth.js e o provedor LinkedIn. Hospedagem na Vercel. E-mail com Resend ou equivalente. Tarefas agendadas (expirar convites, lembretes) por cron e tabela de jobs.
- Estilo: Tailwind v4, já instalado, com os tokens da identidade do protótipo como variáveis.
- Reaproveitar do repositório: `filters.ts` (RN-001), `company-match.ts`, `hdw-client.ts`, `linkedin-types.ts`, `validation.ts`, `relationship.ts`, `overlap.ts`, `scoring.ts`. O front atual (`results-list.tsx`) é do motor antigo e será substituído.

## Plano de construção e MVP

O caminho crítico é login com LinkedIn, indicação com RN-001, empresa aprovada, vaga publicada, candidatura e funil. Tudo que não está nesse caminho espera a fase seguinte. Cada fase termina com uma fatia funcionando ponta a ponta e com testes, não com telas soltas.

| Fase | Entrega | Funcionalidades | Páginas | Pronto quando |
| --- | --- | --- | --- | --- |
| 0. Fundação | Design system em código, banco, autenticação base, deploy, seeds, CI com testes. Landing estática no ar para divulgar |  | P-01 | Deploy automático e tokens do protótipo em componentes reutilizáveis |
| 1. Conta e perfil | Login real, perfil importado, status, bloqueios, sino | F-01, F-02, F-09, F-16 | P-02, P-09 (Resumo, Status, Preferências), P-10 | Candidato entra com LinkedIn, vê o perfil importado e a empresa atual vira bloqueio |
| 2. Indicação | Indicar, pedir, aceitar, scores | F-03, F-04 | P-08, P-09 (Indicações, Pedidos) | Indicação ponta a ponta com RN-001, aceite por convite e score com Ver cálculo |
| 3. Vagas e candidatura | Empresa cadastrada e aprovada, equipe, vaga publicada, feed, busca e candidatura | F-10, F-17, F-18, F-15, F-08, F-11, F-05 | P-03, P-13, P-04, P-05, P-06, P-07, P-09 (Candidaturas), P-11 (Vagas, Perfil, Equipe, Configurações) | Empresa aprovada publica vaga e candidato com indicação se candidata |
| 4. Funil e entrevista | Funil, gaveta, recusa, proposta, calendário, busca de candidatos, talentos salvos | F-06, F-07, F-14 | P-11 (Candidatos, Buscar), P-12 | Uma contratação completa, com avisos ao candidato em cada etapa |
| 5. Crescimento | Link para funcionários, recomendar pessoas | F-13, F-12 | P-07 (modo funcionário), P-11 (Recomendar) | Link divulgado e funcionário entra, vê vagas e indica |

### Fora do MVP

| Item | Situação |
| --- | --- |
| Importar e exportar vagas (F-19) | Fica na tela do protótipo, escondido por feature flag até depois do MVP |
| Pagamento e bônus (F-20) | Removido de todas as telas |
| Agenda integrada (Google Agenda, Outlook) | Calendário próprio no MVP, integração depois |
| ATS (Greenhouse, Lever, Gupy) | Configuração reservada, sem integração |
| Busca de pessoas por nome | Indicação por link do LinkedIn no MVP |

### Como acelerar e reduzir risco

- **Design system primeiro:** hoje cada HTML repete CSS, topo, modal, tabs e gaveta. Extrair uma vez em componentes evita reescrever 14 vezes e garante a mesma identidade.
- **Seeds a partir do protótipo:** `jobs.js` e `pool.js` viram dados iniciais. As telas nascem contra dados reais e a demo continua funcionando.
- **Regras como código testado:** um módulo único para RN-001 a RN-016, com o teste de cada cenário. A RN-001 já existe com 208 testes no motor.
- **Protótipo como teste visual:** um teste de captura de tela por página compara o código com o protótipo.
- **Fatias verticais:** cada tarefa entrega tela, API, dados e teste juntos. Nada de construir o banco inteiro antes das telas.
- **Feature flags** para o que está fora do MVP, em vez de apagar o código.
- **Riscos a atacar cedo:** custo e limites do HDW, termos de uso e LGPD ao ler perfis, abuso por indicações combinadas entre amigos, e a fila de revisão manual de empresas.

## Decisões pendentes

O que ainda precisa de resposta do Arthur. Coluna “Bloqueia” diz em qual fase atrasa a construção.

| # | Pergunta | Recomendação | Bloqueia |
| --- | --- | --- | --- |
| 1 | Validar a fórmula do score (credibilidade do indicador + texto da indicação, 70/30) e quem nota o texto (IA via Claude API) | Fechar a fórmula do doc na Fase 2 e revisar com dados reais depois | Fase 2 |
| 2 | Revisão manual de empresa nova: toda empresa ou só quando a checagem automática falha | Toda empresa no começo, relaxar depois | Fase 1 |
| 3 | Risco do HDW: custo por consulta, termos de uso do LinkedIn, LGPD e consentimento | Validação jurídica antes de abrir pra público, cache dos perfis e consentimento no login | Fase 1 |
| 4 | Confirmar infra: Postgres (Neon ou Supabase), Auth.js com LinkedIn, Vercel, Resend | Confirmar como está | Fase 0 |
| 5 | Preços dos planos (Growth R$ 490, Scale R$ 1.490, valores a validar) | Lançar só o Gratuito e definir preço depois, pagamento está fora do MVP | Pós-MVP |
| 6 | Calendário, Recomendar pessoas e busca ativa entram no MVP | Calendário e busca ativa sim, Recomendar pessoas na Fase 5 | Fase 4 |
| 7 | Onde guardar o protótipo: copiar pro repo (docs/prototipo) | Sim, sem commit até você aprovar | Fase 0 |
| 8 | Artefatos antigos (Telas do produto, Aval Landing, design system, Documento Base): arquivar ou alinhar | Arquivar os que divergem da identidade vigente | Nenhuma |
| 9 | Abuso e conluio (amigos se indicando): política e sinais de alerta | Peso menor pra indicador novo e revisão de padrões suspeitos | Fase 3 |
| 10 | Base legal LGPD pra indicar pessoa que ainda não tem conta | Aviso e opt-out na primeira mensagem | Fase 1 |
| 11 | Canais de notificação (e-mail sim; WhatsApp no convite de indicação?) | Só e-mail no MVP | Fase 3 |
| 12 | Integração com ATS | Pós-MVP | Nenhuma |
