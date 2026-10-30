# Matriz de Compatibilidade Funcional

> Documento de referencia para o motor de scoring do Reference Check.
> Dimensao: **Compatibilidade Funcional (35% do score total)**.
>
> Este documento define areas, subareas, cargos e a matriz de correlacao
> que o motor consulta para pontuar a relevancia funcional entre candidato
> e referencia. Nenhuma alteracao de codigo deve ser feita antes da revisao
> completa deste documento.

---

## Sumario

1. [Nivel 1: Areas funcionais](#nivel-1-areas-funcionais)
2. [Nivel 2: Subareas e especialidades](#nivel-2-subareas-e-especialidades)
3. [Nivel 3: Cargos e senioridade](#nivel-3-cargos-e-senioridade)
4. [Matriz de correlacao entre funcoes](#matriz-de-correlacao-entre-funcoes)
5. [Modificadores de contexto empresarial](#modificadores-de-contexto-empresarial)
6. [Regras para o motor](#regras-para-o-motor)
7. [Dimensao: Compatibilidade funcional (35%)](#dimensao-compatibilidade-funcional-35)
8. [Cobertura e lacunas](#cobertura-e-lacunas)

---

## Nivel 1: Areas funcionais

O motor reconhece 17 areas funcionais canonicas. Cada area possui um identificador interno (`slug`) usado na lookup da matriz.

| # | Area | Slug | Descricao |
|---|------|------|-----------|
| 1 | Sales | `sales` | Funcoes de venda direta, pre-venda, pos-venda comercial e operacoes de vendas |
| 2 | Marketing | `marketing` | Geracao de demanda, marca, conteudo, performance, growth e operacoes de marketing |
| 3 | Customer Success | `cs` | Retencao, onboarding, suporte tecnico, experiencia do cliente |
| 4 | Produto | `product` | Gestao de produto, discovery, product ops, product marketing |
| 5 | Engenharia | `engineering` | Desenvolvimento de software, infra, SRE, QA, arquitetura |
| 6 | Design | `design` | UX, UI, pesquisa de usuario, design de produto, design grafico |
| 7 | Operacoes | `operations` | Processos internos, supply chain, logistica, facilities |
| 8 | Financeiro | `finance` | FP&A, contabilidade, tesouraria, controladoria, auditoria |
| 9 | RH / People | `hr` | Talent acquisition, people ops, business partner, comp & ben, people analytics |
| 10 | Juridico | `legal` | Contratos, compliance, regulatorio, propriedade intelectual |
| 11 | Dados e BI | `data` | Analytics, BI, data science, data engineering, machine learning |
| 12 | Tecnologia e Seguranca | `infosec` | Seguranca da informacao, GRC, cloud security, infra de seguranca |
| 13 | Compras e Procurement | `procurement` | Compras, sourcing, gestao de fornecedores, contratos de compra |
| 14 | Estrategia e BizOps | `strategy` | Estrategia corporativa, business operations, PMO, transformacao digital |
| 15 | Atendimento e Suporte | `support` | SAC, suporte N1/N2/N3, central de atendimento |
| 16 | Supply Chain e Logistica | `supply_chain` | Planejamento de demanda, distribuicao, armazem, transporte |
| 17 | Comunicacao e RP | `comms` | Comunicacao corporativa, relacoes publicas, relacoes com investidores |

### Notas sobre classificacao

- **CS vs Support**: Customer Success foca em retencao e expansao (proativo). Suporte/Atendimento foca em resolucao de problemas (reativo). Em startups menores, a mesma pessoa pode fazer ambos.
- **Dados vs Engenharia**: Data Engineering fica em `data` quando o foco e pipelines de dados/analytics. Fica em `engineering` quando o foco e infra de plataforma de dados compartilhada com backend.
- **Strategy vs Operations**: Strategy e BizOps focam em planejamento e decisao. Operations foca em execucao de processos.
- **InfoSec vs Engineering**: Seguranca fica em `infosec` quando e funcao dedicada. Quando e parte do time de engenharia (DevSecOps), fica em `engineering`.

---

## Nivel 2: Subareas e especialidades

### 1. Sales (`sales`)

| Subarea | Slug | Descricao |
|---------|------|-----------|
| SDR / Pre-vendas | `sales.sdr` | Prospecao outbound e qualificacao de leads inbound |
| BDR | `sales.bdr` | Desenvolvimento de negocios, parcerias, canais |
| Inbound Sales | `sales.inbound` | Vendas a partir de leads qualificados pelo marketing |
| Outbound Sales | `sales.outbound` | Vendas ativas com prospecao propria |
| Account Executive | `sales.ae` | Fechamento de vendas, negociacao, propostas |
| Account Management | `sales.am` | Gestao de carteira, upsell, cross-sell, renovacoes |
| Sales Operations | `sales.ops` | CRM, processos, metricas, ferramentas de vendas |
| Sales Enablement | `sales.enablement` | Treinamento, playbooks, materiais de vendas |
| Sales Leadership | `sales.leadership` | Gestao de times de vendas, estrategia comercial |
| Revenue Operations | `sales.revops` | Unificacao de ops de sales + marketing + CS |
| Channel Sales | `sales.channel` | Vendas via parceiros, revendedores, distribuidores |
| Sales Engineering | `sales.se` | Suporte tecnico pre-venda, demos, POCs |

### 2. Marketing (`marketing`)

| Subarea | Slug | Descricao |
|---------|------|-----------|
| Growth Marketing | `marketing.growth` | Experimentacao, otimizacao de funil, aquisicao |
| Performance Marketing | `marketing.performance` | Midia paga, PPC, paid social, retargeting |
| Content Marketing | `marketing.content` | Blog, SEO, materiais educativos, whitepapers |
| Brand Marketing | `marketing.brand` | Posicionamento, identidade visual, branding |
| Product Marketing | `marketing.pmm` | GTM, messaging, posicionamento de produto, competitive intelligence |
| Demand Generation | `marketing.demandgen` | Campanhas integradas, nurturing, MQLs |
| Marketing Operations | `marketing.ops` | Automacao, martech stack, analytics de marketing |
| Inbound Marketing | `marketing.inbound` | Estrategia de atracao, SEO, conteudo educativo |
| CRM e Lifecycle | `marketing.crm` | Email marketing, lifecycle, retencao via comunicacao |
| Community Management | `marketing.community` | Comunidades, eventos, embaixadores |
| Social Media | `marketing.social` | Redes sociais, social selling, influenciadores |
| Marketing Leadership | `marketing.leadership` | Estrategia de marketing, gestao de times |

### 3. Customer Success (`cs`)

| Subarea | Slug | Descricao |
|---------|------|-----------|
| CSM (Customer Success Manager) | `cs.csm` | Gestao de carteira, health score, retencao |
| Onboarding | `cs.onboarding` | Implementacao, setup, treinamento inicial |
| CS Operations | `cs.ops` | Processos, ferramentas, metricas de CS |
| Technical Account Management | `cs.tam` | Suporte tecnico dedicado, arquitetura de solucao |
| Customer Experience | `cs.cx` | Jornada do cliente, NPS, CSAT, pesquisas |
| Renewal Management | `cs.renewals` | Renovacoes, churn prevention, expansao |
| CS Leadership | `cs.leadership` | Estrategia de CS, gestao de times |
| Professional Services | `cs.proserv` | Implementacao avancada, consultoria, customizacao |

### 4. Produto (`product`)

| Subarea | Slug | Descricao |
|---------|------|-----------|
| Product Management | `product.pm` | Discovery, roadmap, priorizacao, especificacao |
| Product Owner | `product.po` | Backlog, sprints, aceitacao, delivery |
| Product Operations | `product.ops` | Processos de produto, ferramentas, metricas |
| Product Marketing | `product.pmm` | GTM de produto (quando reporta a Produto, nao Marketing) |
| Growth Product | `product.growth` | Experimentacao de produto, onboarding, ativacao |
| Product Analytics | `product.analytics` | Metricas de produto, testes A/B, analise de uso |
| Product Leadership | `product.leadership` | Estrategia de produto, visao, portfolio |
| Platform Product | `product.platform` | Produto de plataforma, APIs, developer experience |

### 5. Engenharia (`engineering`)

| Subarea | Slug | Descricao |
|---------|------|-----------|
| Backend Engineering | `engineering.backend` | APIs, servicos, logica de negocio, bancos de dados |
| Frontend Engineering | `engineering.frontend` | Interfaces web, mobile web, SPAs |
| Fullstack Engineering | `engineering.fullstack` | Desenvolvimento end-to-end |
| Mobile Engineering | `engineering.mobile` | Apps iOS, Android, React Native, Flutter |
| SRE / DevOps | `engineering.sre` | Infra, CI/CD, observabilidade, confiabilidade |
| QA / Test Engineering | `engineering.qa` | Automacao de testes, qualidade, test planning |
| Data Engineering | `engineering.data_eng` | Pipelines de dados, ETL, data platform |
| Machine Learning Engineering | `engineering.ml` | MLOps, deploy de modelos, feature stores |
| Architecture | `engineering.architecture` | Arquitetura de software, design de sistemas |
| Engineering Management | `engineering.management` | Gestao de times de engenharia, delivery |
| Engineering Leadership | `engineering.leadership` | VP/CTO, estrategia tecnica, tech vision |
| Platform Engineering | `engineering.platform` | Plataforma interna, developer experience, tooling |

### 6. Design (`design`)

| Subarea | Slug | Descricao |
|---------|------|-----------|
| UX Design | `design.ux` | Fluxos, wireframes, prototipacao, usabilidade |
| UI Design | `design.ui` | Interface visual, design system, componentes |
| UX Research | `design.research` | Pesquisa com usuario, testes de usabilidade |
| Product Design | `design.product` | Design de produto end-to-end (UX + UI) |
| Visual / Graphic Design | `design.visual` | Identidade visual, materiais graficos, ilustracao |
| Design Operations | `design.ops` | Processos de design, ferramentas, design system ops |
| Design Leadership | `design.leadership` | Estrategia de design, gestao de times |
| Content Design / UX Writing | `design.content` | Microcopy, UX writing, tone of voice |

### 7. Operacoes (`operations`)

| Subarea | Slug | Descricao |
|---------|------|-----------|
| Business Operations | `operations.bizops` | Processos de negocio, eficiencia operacional |
| Project Management | `operations.pm` | Gestao de projetos, PMO, metodologias ageis |
| Process Excellence | `operations.process` | Lean, Six Sigma, melhoria continua |
| Facilities / Admin | `operations.facilities` | Escritorio, infraestrutura fisica, servicos gerais |
| Operations Leadership | `operations.leadership` | COO, estrategia operacional |
| IT Operations | `operations.it` | Infra de TI corporativa, helpdesk, endpoints |
| Quality Assurance (processo) | `operations.quality` | Qualidade de processos, ISO, auditorias internas |

### 8. Financeiro (`finance`)

| Subarea | Slug | Descricao |
|---------|------|-----------|
| FP&A | `finance.fpa` | Planejamento financeiro, budget, forecast, analise |
| Contabilidade | `finance.accounting` | Fechamento contabil, demonstracoes, obrigacoes |
| Tesouraria | `finance.treasury` | Fluxo de caixa, investimentos, banking |
| Controladoria | `finance.controllership` | Controles internos, auditoria, compliance financeira |
| Finance Operations | `finance.ops` | Contas a pagar/receber, faturamento, cobranca |
| Tax | `finance.tax` | Tributario, planejamento fiscal |
| Auditoria Interna | `finance.audit` | Auditoria interna, gestao de riscos financeiros |
| Finance Leadership | `finance.leadership` | CFO, estrategia financeira |
| Investor Relations | `finance.ir` | Relacao com investidores, fundraising, M&A |

### 9. RH / People (`hr`)

| Subarea | Slug | Descricao |
|---------|------|-----------|
| Talent Acquisition | `hr.ta` | Recrutamento, sourcing, employer branding |
| People Operations | `hr.ops` | Admissao, folha, beneficios, processos de RH |
| HR Business Partner | `hr.bp` | Parceria estrategica com areas de negocio |
| Compensation & Benefits | `hr.comp` | Remuneracao, beneficios, equity, benchmarking |
| People Analytics | `hr.analytics` | Metricas de RH, dashboards, people data |
| Learning & Development | `hr.ld` | Treinamento, desenvolvimento, universidade corporativa |
| Organizational Development | `hr.od` | Cultura, clima, engajamento, mudanca organizacional |
| HR Leadership | `hr.leadership` | CHRO, estrategia de people |
| DEI | `hr.dei` | Diversidade, equidade e inclusao |
| Labor Relations | `hr.labor` | Relacoes trabalhistas, sindicais, juridico de RH |

### 10. Juridico (`legal`)

| Subarea | Slug | Descricao |
|---------|------|-----------|
| Contratos | `legal.contracts` | Elaboracao e revisao de contratos comerciais |
| Compliance | `legal.compliance` | Conformidade regulatoria, politicas internas |
| Regulatorio | `legal.regulatory` | Regulamentacao setorial, licencas, autorizacoes |
| Propriedade Intelectual | `legal.ip` | Patentes, marcas, direitos autorais |
| Societario | `legal.corporate` | Governanca, assembleias, estrutura societaria |
| Contencioso | `legal.litigation` | Processos judiciais, arbitragem, mediacao |
| Privacidade e Dados | `legal.privacy` | LGPD, GDPR, protecao de dados |
| Legal Leadership | `legal.leadership` | CLO/General Counsel, estrategia juridica |

### 11. Dados e BI (`data`)

| Subarea | Slug | Descricao |
|---------|------|-----------|
| Business Intelligence | `data.bi` | Dashboards, relatorios, visualizacao de dados |
| Data Analytics | `data.analytics` | Analise exploratoria, ad-hoc, insights de negocio |
| Data Science | `data.science` | Modelagem estatistica, ML, analise preditiva |
| Data Engineering | `data.engineering` | Pipelines, ETL, data warehouse, data lake |
| Data Governance | `data.governance` | Qualidade de dados, catalogo, linhagem, metadata |
| Data Leadership | `data.leadership` | CDO, estrategia de dados |
| Analytics Engineering | `data.analytics_eng` | dbt, modelagem de dados, metricas layer |
| Machine Learning | `data.ml` | Modelos de ML, NLP, visao computacional, GenAI |

### 12. Tecnologia e Seguranca (`infosec`)

| Subarea | Slug | Descricao |
|---------|------|-----------|
| Application Security | `infosec.appsec` | Seguranca de aplicacoes, SAST, DAST, code review |
| Cloud Security | `infosec.cloud` | Seguranca de cloud, IAM, compliance de infra |
| GRC | `infosec.grc` | Governanca, risco e compliance de seguranca |
| SOC / Incident Response | `infosec.soc` | Monitoramento, deteccao, resposta a incidentes |
| Security Engineering | `infosec.engineering` | Ferramentas de seguranca, automacao, infra sec |
| InfoSec Leadership | `infosec.leadership` | CISO, estrategia de seguranca |
| Identity & Access | `infosec.iam` | Gestao de identidade, SSO, zero trust |
| Privacy Engineering | `infosec.privacy` | Implementacao tecnica de privacidade |

### 13. Compras e Procurement (`procurement`)

| Subarea | Slug | Descricao |
|---------|------|-----------|
| Strategic Sourcing | `procurement.sourcing` | Negociacao, selecao de fornecedores, RFPs |
| Procurement Operations | `procurement.ops` | Pedidos de compra, recebimento, controle |
| Vendor Management | `procurement.vendor` | Gestao de fornecedores, SLAs, performance |
| Category Management | `procurement.category` | Gestao por categoria de compra |
| Procurement Leadership | `procurement.leadership` | CPO, estrategia de compras |
| Contract Management | `procurement.contracts` | Contratos de fornecimento, renovacoes |

### 14. Estrategia e BizOps (`strategy`)

| Subarea | Slug | Descricao |
|---------|------|-----------|
| Corporate Strategy | `strategy.corporate` | Planejamento estrategico, M&A, novos negocios |
| Business Operations | `strategy.bizops` | Execucao de estrategia, OKRs, reporting executivo |
| PMO | `strategy.pmo` | Portfolio de projetos, governanca, priorizacao |
| Transformacao Digital | `strategy.digital` | Inovacao, digitalizacao, novas tecnologias |
| Strategy Leadership | `strategy.leadership` | CSO, Chief Strategy Officer |
| Consulting / Advisory interno | `strategy.consulting` | Consultoria interna, projetos especiais |

### 15. Atendimento e Suporte (`support`)

| Subarea | Slug | Descricao |
|---------|------|-----------|
| Suporte N1 | `support.n1` | Primeiro atendimento, triagem, resolucao basica |
| Suporte N2 | `support.n2` | Atendimento tecnico intermediario |
| Suporte N3 | `support.n3` | Atendimento tecnico especializado, escalacoes |
| Central de Atendimento | `support.callcenter` | SAC, telefone, chat, omnichannel |
| Knowledge Management | `support.knowledge` | Base de conhecimento, documentacao de suporte |
| Support Operations | `support.ops` | SLAs, metricas, processos de suporte |
| Support Leadership | `support.leadership` | Gestao de suporte, estrategia de atendimento |

### 16. Supply Chain e Logistica (`supply_chain`)

| Subarea | Slug | Descricao |
|---------|------|-----------|
| Demand Planning | `supply_chain.demand` | Previsao de demanda, S&OP |
| Logistics | `supply_chain.logistics` | Transporte, frete, roteirizacao |
| Warehouse | `supply_chain.warehouse` | Armazem, WMS, picking, packing |
| Distribution | `supply_chain.distribution` | Distribuicao, CD, last mile |
| Supply Planning | `supply_chain.supply` | Planejamento de suprimentos, MRP |
| SC Leadership | `supply_chain.leadership` | VP de Supply Chain, estrategia |
| Import/Export | `supply_chain.trade` | Comercio exterior, desembaraco, customs |

### 17. Comunicacao e RP (`comms`)

| Subarea | Slug | Descricao |
|---------|------|-----------|
| Comunicacao Interna | `comms.internal` | Endomarketing, comunicados, intranet |
| Comunicacao Externa | `comms.external` | Press releases, midia, porta-voz |
| Relacoes Publicas | `comms.pr` | Imprensa, eventos, crisis management |
| Relacoes com Investidores | `comms.ir` | Earnings, apresentacoes, compliance de comunicacao |
| Comunicacao Corporativa | `comms.corporate` | Estrategia de comunicacao, stakeholders |
| Comms Leadership | `comms.leadership` | CCO, diretor de comunicacao |

---

## Nivel 3: Cargos e senioridade

Para cada subarea, mapeamos titulos comuns em portugues e ingles com nivel de senioridade. O motor usa esta tabela para normalizar titulos encontrados nos perfis do LinkedIn.

### Niveis de senioridade

| Nivel | Slug | Descricao | Equivalencias comuns |
|-------|------|-----------|---------------------|
| Executive | `executive` | C-level, VP, Diretor, Founder | CEO, CTO, CFO, COO, CMO, CPO, CRO, CHRO, CLO, CDO, CISO, VP, SVP, EVP, Diretor, Director, Socio-fundador, Co-founder, Partner |
| Senior | `senior` | Head, Manager, Gerente, Coordenador, Lead, Especialista Senior | Head of X, Manager, Gerente, Coordenador, Supervisor, Lead, Tech Lead, Staff, Principal, Senior, Sr. |
| Mid | `mid` | Analista, Especialista, Pleno | Analyst, Analista, Especialista, Pleno, Associate, Consultor (nao-advisory) |
| Junior | `junior` | Estagiario, Trainee, Junior, Assistente, Aprendiz | Intern, Estagiario, Trainee, Junior, Jr., Assistente, Aprendiz, Auxiliar |

**Regra importante**: titulos semelhantes NAO representam necessariamente a mesma responsabilidade. Um "Growth Analyst" em uma startup de 20 pessoas pode ter responsabilidades de Head em uma empresa maior. O motor usa o titulo literal para classificacao; ajustes por contexto de empresa sao aplicados via modificadores (secao 5).

### Tabelas de cargos por subarea

A seguir, as tabelas de cargos mais comuns para as subareas de maior relevancia no matching. Subareas com poucos cargos distintos sao agrupadas.

#### Sales: SDR / Pre-vendas (`sales.sdr`)

| Titulo PT | Titulo EN | Sinonimos | Senioridade |
|-----------|-----------|-----------|-------------|
| SDR | Sales Development Representative | Representante de Desenvolvimento de Vendas, Pre-vendas | mid |
| SDR Junior | Junior SDR | SDR Jr., Assistente de Pre-vendas | junior |
| SDR Senior | Senior SDR | SDR Sr., SDR Pleno | senior |
| Estagiario de SDR | SDR Intern | Estagiario de Pre-vendas | junior |
| Coordenador de SDR | SDR Coordinator | Supervisor de SDR, SDR Team Lead | senior |
| Gerente de SDR | SDR Manager | Gerente de Pre-vendas | senior |
| Head de SDR | Head of SDR | Head de Pre-vendas | senior |

#### Sales: Account Executive (`sales.ae`)

| Titulo PT | Titulo EN | Sinonimos | Senioridade |
|-----------|-----------|-----------|-------------|
| Executivo de Contas | Account Executive | AE, Closer, Vendedor | mid |
| AE Junior | Junior Account Executive | Executivo de Contas Junior | junior |
| AE Senior | Senior Account Executive | AE Sr., Enterprise AE | senior |
| Gerente de Vendas | Sales Manager | Gerente Comercial | senior |
| Diretor Comercial | Sales Director | VP de Vendas, VP of Sales | executive |
| CRO | Chief Revenue Officer | | executive |

#### Sales: Account Management (`sales.am`)

| Titulo PT | Titulo EN | Sinonimos | Senioridade |
|-----------|-----------|-----------|-------------|
| Gerente de Contas | Account Manager | AM, KAM (Key Account Manager) | mid |
| Gerente de Contas Senior | Senior Account Manager | AM Senior | senior |
| Gerente de Contas Junior | Junior Account Manager | AM Junior | junior |
| Diretor de Contas | Account Director | Director of Accounts | executive |

#### Sales: Sales Operations (`sales.ops`)

| Titulo PT | Titulo EN | Sinonimos | Senioridade |
|-----------|-----------|-----------|-------------|
| Analista de Sales Ops | Sales Operations Analyst | Analista de Operacoes de Vendas, Analista de CRM | mid |
| Coordenador de Sales Ops | Sales Ops Coordinator | | senior |
| Gerente de Sales Ops | Sales Operations Manager | Head de Sales Ops | senior |

#### Sales: Revenue Operations (`sales.revops`)

| Titulo PT | Titulo EN | Sinonimos | Senioridade |
|-----------|-----------|-----------|-------------|
| Analista de RevOps | RevOps Analyst | Revenue Operations Analyst | mid |
| Gerente de RevOps | RevOps Manager | Head de RevOps | senior |
| VP de RevOps | VP of Revenue Operations | Diretor de RevOps | executive |

#### Marketing: Growth Marketing (`marketing.growth`)

| Titulo PT | Titulo EN | Sinonimos | Senioridade |
|-----------|-----------|-----------|-------------|
| Analista de Growth | Growth Analyst | Growth Hacker | mid |
| Growth Manager | Growth Manager | Gerente de Growth | senior |
| Head de Growth | Head of Growth | VP of Growth | senior/executive |

#### Marketing: Performance (`marketing.performance`)

| Titulo PT | Titulo EN | Sinonimos | Senioridade |
|-----------|-----------|-----------|-------------|
| Analista de Midia Paga | Paid Media Analyst | Performance Analyst, Analista de Performance | mid |
| Especialista de Performance | Performance Specialist | Media Buyer | mid |
| Gerente de Performance | Performance Manager | Head de Midia | senior |

#### Marketing: Content (`marketing.content`)

| Titulo PT | Titulo EN | Sinonimos | Senioridade |
|-----------|-----------|-----------|-------------|
| Redator | Content Writer | Copywriter, Produtor de Conteudo | mid |
| Analista de Conteudo | Content Analyst | Content Specialist | mid |
| Gerente de Conteudo | Content Manager | Head de Conteudo, Content Lead | senior |
| Editor | Editor | Editor Chefe | senior |

#### Marketing: Product Marketing (`marketing.pmm`)

| Titulo PT | Titulo EN | Sinonimos | Senioridade |
|-----------|-----------|-----------|-------------|
| Product Marketing Manager | PMM | Gerente de Product Marketing | senior |
| Product Marketing Analyst | PMM Analyst | Analista de PMM | mid |
| Director of Product Marketing | Diretor de PMM | VP de PMM | executive |

#### Marketing: Demand Generation (`marketing.demandgen`)

| Titulo PT | Titulo EN | Sinonimos | Senioridade |
|-----------|-----------|-----------|-------------|
| Analista de Demand Gen | Demand Generation Analyst | Analista de Geracao de Demanda | mid |
| Gerente de Demand Gen | Demand Generation Manager | Head de Demand Gen | senior |

#### Marketing: Brand (`marketing.brand`)

| Titulo PT | Titulo EN | Sinonimos | Senioridade |
|-----------|-----------|-----------|-------------|
| Analista de Marca | Brand Analyst | Brand Specialist | mid |
| Gerente de Marca | Brand Manager | Head de Marca | senior |
| Diretor de Marca | Brand Director | VP de Marca | executive |

#### Financeiro: FP&A (`finance.fpa`)

| Titulo PT | Titulo EN | Sinonimos | Senioridade |
|-----------|-----------|-----------|-------------|
| Analista de FP&A | FP&A Analyst | Analista Financeiro, Financial Analyst | mid |
| FP&A Senior | Senior FP&A Analyst | Analista Financeiro Senior | senior |
| Gerente de FP&A | FP&A Manager | Head de FP&A | senior |
| Diretor Financeiro | Finance Director | CFO, VP of Finance | executive |

#### Financeiro: Contabilidade (`finance.accounting`)

| Titulo PT | Titulo EN | Sinonimos | Senioridade |
|-----------|-----------|-----------|-------------|
| Assistente Contabil | Accounting Assistant | Auxiliar Contabil | junior |
| Analista Contabil | Accountant | Contador, Analista de Contabilidade | mid |
| Contador Senior | Senior Accountant | Contador Chefe | senior |
| Controller | Controller | Controlador | executive |

#### Financeiro: Finance Operations (`finance.ops`)

| Titulo PT | Titulo EN | Sinonimos | Senioridade |
|-----------|-----------|-----------|-------------|
| Analista de Contas a Pagar | Accounts Payable Analyst | Analista de AP | mid |
| Analista de Contas a Receber | Accounts Receivable Analyst | Analista de AR | mid |
| Analista de Faturamento | Billing Analyst | Analista de Cobranca | mid |
| Coordenador Financeiro | Finance Coordinator | Coordenador de AP/AR | senior |

#### RH: Talent Acquisition (`hr.ta`)

| Titulo PT | Titulo EN | Sinonimos | Senioridade |
|-----------|-----------|-----------|-------------|
| Recrutador | Recruiter | Analista de R&S, Talent Sourcer | mid |
| Recrutador Senior | Senior Recruiter | Tech Recruiter Senior | senior |
| Estagiario de RH | HR Intern | Estagiario de Recrutamento | junior |
| Gerente de TA | TA Manager | Head de Recrutamento, Talent Acquisition Manager | senior |
| Head de People | Head of People | VP of People, CHRO | executive |

#### RH: People Operations (`hr.ops`)

| Titulo PT | Titulo EN | Sinonimos | Senioridade |
|-----------|-----------|-----------|-------------|
| Analista de Departamento Pessoal | Payroll Analyst | Analista de DP, Analista de Folha | mid |
| Analista de People Ops | People Operations Analyst | HR Ops Analyst | mid |
| Coordenador de People Ops | People Ops Coordinator | Coordenador de DP | senior |

#### RH: Compensation & Benefits (`hr.comp`)

| Titulo PT | Titulo EN | Sinonimos | Senioridade |
|-----------|-----------|-----------|-------------|
| Analista de Comp & Ben | Compensation Analyst | Analista de Remuneracao | mid |
| Gerente de Comp & Ben | Compensation Manager | Head de Remuneracao | senior |

#### Produto: Product Management (`product.pm`)

| Titulo PT | Titulo EN | Sinonimos | Senioridade |
|-----------|-----------|-----------|-------------|
| APM | Associate Product Manager | PM Junior | junior |
| Product Manager | Product Manager | PM, Gerente de Produto | mid |
| Senior PM | Senior Product Manager | PM Senior, Staff PM | senior |
| Group PM | Group Product Manager | GPM, Director of Product | senior |
| Head de Produto | Head of Product | VP of Product, CPO | executive |

#### Engenharia: Backend (`engineering.backend`)

| Titulo PT | Titulo EN | Sinonimos | Senioridade |
|-----------|-----------|-----------|-------------|
| Desenvolvedor Junior | Junior Developer | Dev Junior, Junior Engineer | junior |
| Desenvolvedor | Software Engineer | Dev, Engineer, Programador | mid |
| Desenvolvedor Senior | Senior Software Engineer | Sr. Developer, Senior Dev | senior |
| Staff Engineer | Staff Engineer | Principal Engineer | senior |
| Tech Lead | Tech Lead | Lead Engineer, Engineering Lead | senior |
| Engineering Manager | Engineering Manager | Gerente de Engenharia | senior |
| Diretor de Engenharia | Director of Engineering | VP of Engineering | executive |
| CTO | CTO | Chief Technology Officer | executive |

#### Design: Product Design (`design.product`)

| Titulo PT | Titulo EN | Sinonimos | Senioridade |
|-----------|-----------|-----------|-------------|
| Designer Junior | Junior Designer | Design Intern | junior |
| Product Designer | Product Designer | UX/UI Designer | mid |
| Senior Designer | Senior Product Designer | Design Lead | senior |
| Head de Design | Head of Design | Design Director, VP of Design | executive |

#### Customer Success: CSM (`cs.csm`)

| Titulo PT | Titulo EN | Sinonimos | Senioridade |
|-----------|-----------|-----------|-------------|
| CSM Junior | Junior CSM | Analista de CS Junior | junior |
| CSM | Customer Success Manager | Gerente de Sucesso do Cliente | mid |
| CSM Senior | Senior CSM | Enterprise CSM | senior |
| Head de CS | Head of Customer Success | VP of CS, Diretor de CS | executive |

#### Dados: Data Analytics (`data.analytics`)

| Titulo PT | Titulo EN | Sinonimos | Senioridade |
|-----------|-----------|-----------|-------------|
| Analista de Dados | Data Analyst | BI Analyst, Analista de BI | mid |
| Analista de Dados Senior | Senior Data Analyst | Sr. Data Analyst | senior |
| Cientista de Dados | Data Scientist | ML Engineer | senior |
| Head de Dados | Head of Data | CDO, VP of Data, Diretor de Dados | executive |

> **Nota**: As tabelas acima cobrem as subareas mais relevantes para o matching. Subareas de menor volume de matching (ex: `legal.ip`, `procurement.sourcing`, `supply_chain.logistics`) seguem o mesmo padrao de niveis: Junior, Mid, Senior, Executive, usando titulos padrao da area.

---

## Matriz de correlacao entre funcoes

A matriz esta organizada em blocos:
1. **Relacoes intra-area** (dentro da mesma area)
2. **Relacoes cross-area** (entre areas diferentes)
3. **Relacoes de lideranca**

Cada entrada documenta:
- Areas e subareas envolvidas
- Score base de compatibilidade (0-100)
- Justificativa
- Tipo de interacao
- Contexto forte / fraco

### Convencoes

- **Score 90-100**: Mesma subarea ou lideranca direta. Trabalho diario conjunto.
- **Score 70-89**: Subareas adjacentes com interacao frequente e dependencia funcional.
- **Score 50-69**: Areas relacionadas com interacao regular mas nao diaria.
- **Score 30-49**: Areas com interacao ocasional ou indireta.
- **Score 10-29**: Areas sem relacao funcional clara.

---

### Bloco 1: Relacoes intra-area

#### 1.1 Sales interna

| # | Subarea A | Subarea B | Score | Justificativa | Interacao | Mais forte | Mais fraco |
|---|-----------|-----------|-------|---------------|-----------|------------|------------|
| 1 | SDR | Sales Leadership (Gerente de Inbound) | 95 | SDR de inbound reporta diretamente ao gerente de inbound. Pipeline diario, coaching, metricas de conversao | Supervisao direta, 1:1, pipeline review | Qualquer cenario com time de SDR inbound | Raro: SDR outbound com gerente de inbound |
| 2 | SDR | Sales Leadership (Coordenador de SDR) | 95 | Coordenador de SDR e gestor direto. Acompanhamento diario de atividades, metas, scripts | Supervisao direta, daily, coaching | Times com coordenacao dedicada de SDR | Empresas sem coordenacao de SDR |
| 3 | SDR | Sales Leadership (Gerente de Outbound) | 80 | SDR outbound reporta ao gerente de outbound. Para SDRs de inbound, a relacao e indireta | Supervisao ou alinhamento de processo | SDR outbound com gerente de outbound | SDR inbound: interacao limitada |
| 4 | SDR | Account Executive | 85 | SDR qualifica e passa lead para AE. Handoff diario, feedback sobre qualidade de leads | Handoff de pipeline, feedback loop | B2B com ciclo de venda consultiva | B2C ou venda transacional sem SDR |
| 5 | SDR | Sales Operations | 75 | Sales Ops configura CRM, processos e dashboards que SDR usa diariamente | Ferramentas, processos, reporting | Empresas com Sales Ops dedicado | Empresas sem funcao de Sales Ops |
| 6 | SDR | Sales Enablement | 78 | Enablement cria scripts, treinamentos e materiais que SDR usa na prospecao | Treinamento, playbooks, onboarding | Empresas com programa formal de enablement | Sem enablement dedicado |
| 7 | SDR | Account Management | 45 | SDR gera novos clientes; AM cuida de clientes existentes. Pouca interacao direta | Eventual passagem de informacao | SDR que faz upsell prospecting | Funcoes completamente separadas |
| 8 | SDR | Revenue Operations | 70 | RevOps unifica metricas de SDR com marketing e CS. Define SLAs e processos | Metricas, SLAs, processos integrados | Empresas com RevOps maduro | Empresas sem RevOps |
| 9 | Account Executive | Account Management | 80 | AE fecha o deal, AM assume a conta. Transicao de cliente e crucial | Handoff pos-venda, contexto de conta | Empresas com transicao formal AE-AM | Quando mesma pessoa faz AE e AM |
| 10 | Account Executive | Sales Operations | 75 | Sales Ops suporta pipeline, forecast, CRM. AE depende dessas ferramentas | Ferramentas, forecast, processos | Vendas complexas com ciclo longo | Vendas simples e transacionais |
| 11 | Account Executive | Sales Leadership | 95 | AE reporta ao gerente de vendas. Pipeline review, coaching, metas | Supervisao direta | Qualquer cenario | - |
| 12 | Sales Operations | Revenue Operations | 90 | RevOps engloba Sales Ops. Em muitas empresas e a mesma funcao ou o proximo estagio | Mesma funcao ou supervisao | Empresas em transicao de Sales Ops para RevOps | Empresas onde sao funcoes distintas |
| 13 | Sales Engineering | Account Executive | 88 | SE suporta AE em demos e POCs tecnicas. Trabalho conjunto em deals complexos | Demo, POC, proposta tecnica | Vendas tecnicas B2B | Vendas simples sem componente tecnico |
| 14 | Sales Engineering | SDR | 55 | Interacao ocasional: SE pode criar materiais que SDR usa, ou entrar em calls de discovery | Suporte ocasional | Vendas altamente tecnicas | Vendas nao-tecnicas |
| 15 | Channel Sales | Account Executive | 65 | Channel e AE vendem o mesmo produto por canais diferentes. Podem competir ou colaborar | Alinhamento de territorio, conflito | Modelo hibrido direto + canal | Empresa 100% direta |
| 16 | BDR | SDR | 75 | Funcoes similares (prospecao) mas BDR foca em parcerias/canais enquanto SDR foca em leads | Compartilhamento de processos | Empresas onde funcoes se sobrepoem | Empresas com fronteiras claras |

#### 1.2 Marketing interna

| # | Subarea A | Subarea B | Score | Justificativa | Interacao | Mais forte | Mais fraco |
|---|-----------|-----------|-------|---------------|-----------|------------|------------|
| 17 | Growth Marketing | Performance Marketing | 88 | Growth e Performance trabalham juntos em aquisicao. Growth define hipoteses, Performance executa campanhas | Experimentacao conjunta, analise de CAC | Startups com growth + performance integrados | Empresas onde Performance reporta separado |
| 18 | Growth Marketing | Product Marketing | 75 | Growth usa messaging de PMM para campanhas. PMM depende de dados de Growth para posicionamento | Messaging, dados de conversao | PLG (product-led growth) | Marketing enterprise tradicional |
| 19 | Growth Marketing | Demand Generation | 85 | Growth e Demand Gen se sobrepoem significativamente em aquisicao e funil | Campanhas, funil, metricas | Empresas onde sao a mesma funcao | Empresas com separacao clara |
| 20 | Content Marketing | Brand Marketing | 80 | Content executa a estrategia de Brand em conteudo. Alinhamento de tom e posicionamento | Guidelines, briefings, revisao | Marketing com branding forte | Content focado em SEO sem branding |
| 21 | Content Marketing | Product Marketing | 78 | Content cria materiais baseados em messaging de PMM: blog posts, whitepapers, case studies | Briefing de conteudo, review | B2B content marketing | B2C com conteudo generico |
| 22 | Content Marketing | SEO / Inbound | 90 | Content e Inbound sao quase a mesma funcao em muitas empresas | Producao e otimizacao de conteudo | Estrategia de inbound marketing | Empresas sem foco em inbound |
| 23 | Demand Generation | Marketing Operations | 82 | Demand Gen depende de Marketing Ops para automacao, segmentacao, nurturing | Fluxos de automacao, segmentacao | Marketing tech-heavy | Marketing simples sem automacao |
| 24 | Product Marketing | Marketing Leadership | 90 | PMM frequentemente reporta ao Head de Marketing. Define GTM | GTM, posicionamento, estrategia | Empresas com PMM reportando a marketing | PMM reportando a Produto |
| 25 | Marketing Operations | CRM e Lifecycle | 88 | Marketing Ops gerencia o stack que CRM/Lifecycle usa. Segmentacao, fluxos, dados | Tecnologia, processos, dados | Empresas com martech complexo | Marketing simples |
| 26 | Community | Social Media | 80 | Community e Social Media compartilham canais e publico. Muitas vezes mesma pessoa | Canais, engajamento, conteudo | Startups com equipe reduzida | Grandes empresas com funcoes distintas |
| 27 | Community | Brand Marketing | 65 | Community reflete a marca mas opera de forma independente | Alinhamento de marca | Marcas com comunidade forte | Comunidades tecnicas sem foco em marca |

#### 1.3 Customer Success interna

| # | Subarea A | Subarea B | Score | Justificativa | Interacao | Mais forte | Mais fraco |
|---|-----------|-----------|-------|---------------|-----------|------------|------------|
| 28 | CSM | Onboarding | 90 | CSM recebe o cliente apos onboarding. Transicao e conhecimento do cliente sao criticos | Handoff, contexto de implementacao | SaaS com onboarding estruturado | Empresas sem onboarding formal |
| 29 | CSM | CS Operations | 80 | CS Ops define processos, health score, playbooks que CSM executa | Processos, ferramentas, metricas | CS maduro com ops dedicado | CS sem operacoes |
| 30 | CSM | Renewal Management | 85 | CSM gerencia saude da conta; Renewals foca na conversao. Dados fluem entre ambos | Health score, forecasting de renewal | SaaS com ciclo de renovacao | Contratos sem renovacao |
| 31 | CSM | Technical Account Management | 75 | TAM suporta tecnicamente as contas que CSM gerencia | Escalonamento tecnico, reunioes conjuntas | Clientes enterprise com TAM | Clientes sem TAM dedicado |
| 32 | CSM | CS Leadership | 95 | CSM reporta ao Head de CS | Supervisao direta, 1:1, metricas | Qualquer cenario | - |
| 33 | Onboarding | Professional Services | 85 | ProServ faz implementacoes complexas; Onboarding faz setup padrao. Se sobrepoem | Implementacao, transicao | Clientes enterprise | Self-service |

#### 1.4 Produto interna

| # | Subarea A | Subarea B | Score | Justificativa | Interacao | Mais forte | Mais fraco |
|---|-----------|-----------|-------|---------------|-----------|------------|------------|
| 34 | Product Management | Product Owner | 90 | PM define o que construir; PO traduz em backlog executavel. Muitas vezes e a mesma pessoa | Discovery, backlog, priorizacao | Empresas que diferenciam PM/PO | Onde sao a mesma funcao |
| 35 | Product Management | Product Analytics | 88 | PM depende de Product Analytics para decisoes baseadas em dados | Metricas, testes A/B, insights | Produto data-driven | Produto sem analytics |
| 36 | Product Management | Product Operations | 80 | Product Ops suporta processos de PM: ferramentas, templates, metricas | Processos, ferramentas | Empresas com Product Ops dedicado | Sem Product Ops |
| 37 | Product Management | Growth Product | 82 | Growth PM e PM trabalham no mesmo produto; Growth foca em aquisicao/ativacao | Roadmap, experimentacao | PLG | Produto enterprise sem growth |
| 38 | Product Management | Product Leadership | 95 | PM reporta ao Head de Produto | Supervisao direta, estrategia | Qualquer cenario | - |

#### 1.5 Engenharia interna

| # | Subarea A | Subarea B | Score | Justificativa | Interacao | Mais forte | Mais fraco |
|---|-----------|-----------|-------|---------------|-----------|------------|------------|
| 39 | Backend | Frontend | 85 | Backend e Frontend trabalham juntos em features. APIs, contratos, integracao | APIs, code review, planning | Squads multidisciplinares | Times separados |
| 40 | Backend | SRE/DevOps | 80 | SRE suporta infra que Backend usa. Deploy, monitoramento, escalabilidade | Deploy, incidents, arquitetura | Microservicos, cloud-native | Monolito simples |
| 41 | Backend | QA | 78 | QA testa o que Backend constroi. Bug reports, test plans, automacao | Testing, bug fixing, review | CI/CD com QA integrado | QA manual separado |
| 42 | Backend | Data Engineering | 75 | Data Eng consome dados de Backend ou constroi pipelines junto | APIs de dados, eventos, schemas | Plataforma de dados madura | Sem integracao de dados |
| 43 | Backend | Engineering Management | 95 | Backend reporta ao EM | Supervisao direta, 1:1 | Qualquer cenario | - |
| 44 | Frontend | Design (Product Design) | 82 | Frontend implementa o que Design cria. Review, handoff, ajustes | Handoff de design, review visual | Design system maduro | Sem designer no time |
| 45 | Mobile | Backend | 80 | Mobile consome APIs de Backend. Contratos, integracao, debugging | APIs, contratos, debugging | App mobile com backend proprio | Web-only |
| 46 | Engineering Management | Engineering Leadership | 95 | EM reporta ao VP/CTO | Supervisao, estrategia | Qualquer cenario | - |
| 47 | SRE/DevOps | Platform Engineering | 88 | SRE e Platform se sobrepoem em infra, tooling, CI/CD | Infraestrutura, automacao | Empresas com platform team | Sem platform eng |

#### 1.6 Financeiro interna

| # | Subarea A | Subarea B | Score | Justificativa | Interacao | Mais forte | Mais fraco |
|---|-----------|-----------|-------|---------------|-----------|------------|------------|
| 48 | FP&A | Contabilidade | 85 | FP&A usa dados contabeis para forecast. Contabilidade fornece numeros reais | Dados, fechamento, analise | Qualquer empresa com ambos | - |
| 49 | FP&A | Controladoria | 88 | FP&A e Controladoria trabalham juntos em planejamento e controle | Budget, forecast, variancia | Empresas com controladoria separada | FP&A fazendo ambas funcoes |
| 50 | FP&A | Finance Leadership | 95 | FP&A reporta ao CFO/Diretor Financeiro | Supervisao direta, estrategia | Qualquer cenario | - |
| 51 | Finance Operations | Contabilidade | 82 | FinOps (AP/AR) alimenta dados para Contabilidade. Conciliacao, fechamento | Conciliacao, lancamentos | Qualquer empresa com ambos | - |
| 52 | Tesouraria | FP&A | 78 | Tesouraria gerencia caixa; FP&A planeja. Forecast de caixa e ponto de encontro | Forecast de caixa, liquidez | Empresas com tesouraria dedicada | Tudo centralizado no CFO |
| 53 | Finance Operations | Finance Operations (Faturamento x Cobranca) | 92 | Faturamento e Cobranca sao etapas do mesmo processo de receita | Fluxo de receita end-to-end | Empresas com volume de faturamento | - |

#### 1.7 RH interna

| # | Subarea A | Subarea B | Score | Justificativa | Interacao | Mais forte | Mais fraco |
|---|-----------|-----------|-------|---------------|-----------|------------|------------|
| 54 | Talent Acquisition | People Operations | 78 | TA contrata; People Ops faz admissao. Handoff de candidato para novo funcionario | Handoff de contratacao | Qualquer empresa com ambos | - |
| 55 | Talent Acquisition | HR Business Partner | 72 | HRBP define necessidade de vaga; TA executa | Briefing de vaga, alinhamento | Empresas com HRBP | Sem HRBP |
| 56 | Talent Acquisition | HR Leadership | 95 | TA reporta ao Head de People | Supervisao direta | Qualquer cenario | - |
| 57 | People Operations | Compensation & Benefits | 85 | People Ops executa folha e beneficios que Comp&Ben define | Folha, beneficios, politicas | Qualquer empresa com ambos | - |
| 58 | HR Business Partner | Learning & Development | 75 | HRBP identifica necessidades de desenvolvimento; L&D executa programas | Diagnostico, programas | Empresas com L&D dedicado | Sem L&D |
| 59 | HR Business Partner | Organizational Development | 80 | HRBP e OD trabalham juntos em cultura, clima, gestao de mudanca | Diagnostico, intervencoes | Empresas com OD | Sem OD |
| 60 | People Analytics | Compensation & Benefits | 82 | People Analytics fornece dados para decisoes de comp | Benchmarking, analises | Empresas data-driven em RH | Sem people analytics |

---

### Bloco 2: Relacoes cross-area

#### 2.1 Sales x Marketing

| # | Subarea A | Subarea B | Score | Justificativa | Interacao | Mais forte | Mais fraco |
|---|-----------|-----------|-------|---------------|-----------|------------|------------|
| 61 | SDR | Marketing - Demand Generation | 82 | SDR recebe MQLs gerados por Demand Gen. Feedback sobre qualidade de leads e critico | Handoff de leads, SLA de follow-up | B2B com funil inbound forte | B2C sem SDR |
| 62 | SDR | Marketing - Growth | 70 | Growth otimiza funil que alimenta SDR. Relacao mais indireta que Demand Gen | Metricas de funil, experimentos | Startups com Growth gerando leads | Empresas com Growth focado em produto |
| 63 | SDR | Marketing - Brand | 30 | Brand e SDR tem pouca interacao direta no dia a dia | Quase nenhuma | SDR que usa brand materials | Funcoes completamente separadas |
| 64 | SDR | Marketing - Content | 55 | Content cria materiais que SDR pode usar na prospecao (blog, cases) | Materiais de suporte | SDR com social selling | SDR focado em cold call |
| 65 | Account Executive | Marketing - Product Marketing | 78 | AE usa messaging e competitive intel de PMM para fechar deals | Battlecards, messaging, win/loss | B2B enterprise | Vendas simples |
| 66 | Account Executive | Marketing - Demand Generation | 65 | Demand Gen gera pipeline; AE fecha. Mais indireto que SDR-DemandGen | Pipeline, metricas | B2B com funil integrado | Vendas 100% outbound |
| 67 | Sales Operations | Marketing Operations | 82 | Sales Ops e Marketing Ops compartilham CRM, processos de lead routing, dados | CRM, lead management, dados | Empresas com RevOps mindset | Silos entre sales e marketing |
| 68 | Revenue Operations | Marketing Operations | 88 | RevOps engloba Marketing Ops em muitas empresas | Unificacao de processos e dados | Empresas com RevOps maduro | Funcoes separadas |
| 69 | Sales Leadership | Marketing Leadership | 80 | Heads de Sales e Marketing alinham GTM, budget, metas | Estrategia de GTM, budget, OKRs | B2B com GTM integrado | Empresas com silos |
| 70 | Sales Enablement | Marketing - Content | 75 | Content cria materiais; Enablement distribui e treina o time | Criacao e distribuicao de conteudo | B2B com enablement forte | Sem enablement |
| 71 | Sales Engineering | Marketing - Product Marketing | 68 | SE e PMM criam materiais tecnicos: demos, whitepapers, competitive analysis | Materiais tecnicos | Vendas de produto tecnico | Vendas nao-tecnicas |

#### 2.2 Sales x Customer Success

| # | Subarea A | Subarea B | Score | Justificativa | Interacao | Mais forte | Mais fraco |
|---|-----------|-----------|-------|---------------|-----------|------------|------------|
| 72 | Account Executive | CSM | 80 | AE fecha deal e passa para CSM. Transicao de cliente e contexto comercial | Handoff de cliente, expectativas | SaaS com CS formal | Empresas sem CS |
| 73 | Account Management | CSM | 85 | AM e CSM muitas vezes se sobrepoem. AM foca em revenue; CSM em saude | Gestao de conta compartilhada | Empresas com AM + CS | Onde AM faz tudo |
| 74 | Account Management | Renewal Management | 88 | AM e Renewals trabalham juntos na retencao e expansao | Revenue, renewal, upsell | SaaS com ciclo de renovacao | Sem renovacao |
| 75 | Sales Leadership | CS Leadership | 75 | Alinhamento sobre churn, upsell, customer journey | Metricas compartilhadas, alinhamento | Empresas com foco em NRR | Silos entre vendas e CS |
| 76 | Revenue Operations | CS Operations | 85 | RevOps engloba CS Ops em muitas empresas | Unificacao de metricas de revenue | RevOps maduro | Funcoes separadas |

#### 2.3 Sales x Produto/Engenharia

| # | Subarea A | Subarea B | Score | Justificativa | Interacao | Mais forte | Mais fraco |
|---|-----------|-----------|-------|---------------|-----------|------------|------------|
| 77 | Account Executive | Product Management | 62 | AE traz feedback de clientes; PM prioriza features | Feedback de mercado, roadmap | PLG ou vendas enterprise complexas | Vendas simples sem feedback loop |
| 78 | Sales Engineering | Engineering - Backend | 60 | SE precisa entender o produto tecnicamente; Backend constroi | Conhecimento tecnico, debugging | Produto tecnico complexo | Produto simples |
| 79 | Sales Leadership | Product Leadership | 70 | Alinhamento de roadmap com necessidades de mercado | Roadmap, priorizacao, feedback | Empresa product-led + sales-assisted | Vendas independentes de produto |

#### 2.4 Marketing x Produto

| # | Subarea A | Subarea B | Score | Justificativa | Interacao | Mais forte | Mais fraco |
|---|-----------|-----------|-------|---------------|-----------|------------|------------|
| 80 | Product Marketing | Product Management | 88 | PMM e PM trabalham juntos: PM define produto, PMM define posicionamento e GTM | GTM, messaging, launches | Empresas com PMM forte | Sem PMM |
| 81 | Growth Marketing | Growth Product | 85 | Growth Marketing e Growth PM experimentam juntos: um no canal, outro no produto | Experimentacao, funil | PLG | Sem growth product |
| 82 | Content Marketing | Product Management | 55 | Content cria materiais sobre o produto baseados em input de PM | Conteudo educativo | Produto complexo com conteudo tecnico | Conteudo generico |
| 83 | Marketing Operations | Product Analytics | 65 | Ambos trabalham com dados e ferramentas. Podem compartilhar stack | Dados, ferramentas, metricas | Stack de dados integrado | Ferramentas separadas |
| 84 | Marketing Leadership | Product Leadership | 75 | Alinhamento de GTM, posicionamento, roadmap de comunicacao | Estrategia de GTM | Empresa com GTM forte | Silos |

#### 2.5 Produto x Engenharia

| # | Subarea A | Subarea B | Score | Justificativa | Interacao | Mais forte | Mais fraco |
|---|-----------|-----------|-------|---------------|-----------|------------|------------|
| 85 | Product Management | Backend Engineering | 88 | PM especifica; Backend implementa. Sprint planning, review, demos | Discovery, planning, review | Squad com PM dedicado | PM cobrindo muitos times |
| 86 | Product Management | Frontend Engineering | 88 | PM e Frontend iteram juntos em UX e features | Planning, review, UX | Produto web/mobile | Backend-only |
| 87 | Product Owner | Backend Engineering | 90 | PO e o contato direto do time de engenharia no dia a dia | Daily, refinement, sprint | Scrum com PO dedicado | Sem PO no time |
| 88 | Product Analytics | Data Engineering | 80 | Product Analytics define metricas; Data Eng constroi pipelines | Pipelines de dados, schemas | Produto data-driven | Sem data engineering |
| 89 | Product Leadership | Engineering Leadership | 85 | VP de Produto e VP de Eng alinham estrategia tecnica e de produto | Roadmap, hiring, arquitetura | Qualquer empresa tech | - |

#### 2.6 Produto x Design

| # | Subarea A | Subarea B | Score | Justificativa | Interacao | Mais forte | Mais fraco |
|---|-----------|-----------|-------|---------------|-----------|------------|------------|
| 90 | Product Management | Product Design | 92 | PM e Designer trabalham juntos em discovery, prototipacao, validacao | Discovery, prototipacao, review | Squad com trio (PM + Design + Eng) | Sem designer no time |
| 91 | Product Management | UX Research | 85 | PM depende de UX Research para validar hipoteses e entender usuarios | Pesquisa, insights, validacao | Empresa com UX Research dedicado | Sem pesquisa |
| 92 | Product Design | Frontend Engineering | 85 | Designer e Frontend implementam juntos a interface | Handoff, review visual, design system | Design system maduro | Sem handoff estruturado |

#### 2.7 Engenharia x Design

| # | Subarea A | Subarea B | Score | Justificativa | Interacao | Mais forte | Mais fraco |
|---|-----------|-----------|-------|---------------|-----------|------------|------------|
| 93 | Frontend Engineering | Product Design | 85 | Frontend implementa o que Design cria | Handoff, ajustes, componentes | Design system com componentes | Sem design system |
| 94 | Frontend Engineering | UX Research | 55 | Frontend pode participar de testes de usabilidade | Prototipacao, teste | Testes de prototipos funcionais | Sem pesquisa |
| 95 | Engineering Leadership | Design Leadership | 70 | Alinhamento de processos, ferramentas, design system | Design system, processos | Empresa com design system | Sem design system |

#### 2.8 Engenharia x Dados

| # | Subarea A | Subarea B | Score | Justificativa | Interacao | Mais forte | Mais fraco |
|---|-----------|-----------|-------|---------------|-----------|------------|------------|
| 96 | Backend Engineering | Data Engineering | 78 | Backend produz eventos/dados; Data Eng consome e transforma | APIs de dados, eventos, schemas | Event-driven architecture | Batch processing simples |
| 97 | SRE/DevOps | Data Engineering | 68 | SRE suporta infra de dados: clusters, pipelines, monitoramento | Infra de dados, deploy | Infra de dados on-prem ou complexa | Dados 100% em SaaS |
| 98 | Engineering Management | Data Leadership | 65 | Alinhamento de recursos, prioridades, infra compartilhada | Recursos, prioridades | Times de dados dentro de engenharia | Dados como area separada |
| 99 | Machine Learning Engineering | Data Science | 90 | ML Eng implementa modelos que Data Science desenvolve | Deploy de modelos, MLOps | Empresa com ML em producao | ML apenas exploratoria |
| 100 | Data Engineering | Analytics Engineering | 88 | Data Eng e Analytics Eng trabalham no mesmo data stack | Pipelines, modelagem, dbt | Stack de dados moderno | Sem analytics engineering |

#### 2.9 Engenharia x Seguranca

| # | Subarea A | Subarea B | Score | Justificativa | Interacao | Mais forte | Mais fraco |
|---|-----------|-----------|-------|---------------|-----------|------------|------------|
| 101 | Backend Engineering | Application Security | 78 | AppSec revisa e orienta Backend em seguranca | Code review, security review | DevSecOps maduro | Sem AppSec |
| 102 | SRE/DevOps | Cloud Security | 80 | SRE e Cloud Security compartilham infra cloud | IAM, networking, compliance | Multi-cloud, compliance | Infra simples |
| 103 | Platform Engineering | Security Engineering | 75 | Platform e Security trabalham juntos em infra segura | Infra, tooling, automacao | Plataforma interna madura | Sem platform eng |
| 104 | Engineering Leadership | InfoSec Leadership | 70 | Alinhamento de seguranca com estrategia tecnica | Politicas, investimentos | Empresa com CISO dedicado | Seguranca dentro de eng |

#### 2.10 Financeiro x RH

| # | Subarea A | Subarea B | Score | Justificativa | Interacao | Mais forte | Mais fraco |
|---|-----------|-----------|-------|---------------|-----------|------------|------------|
| 105 | FP&A | Talent Acquisition | 72 | FP&A aprova headcount; TA executa contratacoes | Aprovacao de vagas, budget de hiring | Empresas com budget controlado | Startups com hiring livre |
| 106 | FP&A | Compensation & Benefits | 85 | FP&A modela impacto de comp; Comp&Ben define politicas | Budget de folha, modelagem | Qualquer empresa com ambos | - |
| 107 | Finance Operations | People Operations | 82 | FinOps processa pagamentos de folha; People Ops fornece dados | Folha de pagamento, beneficios | Qualquer empresa com ambos | - |
| 108 | Controladoria | People Operations | 70 | Controladoria auditoria processos de folha e beneficios | Auditoria, conformidade | Empresas com auditoria interna | - |
| 109 | Finance Leadership | HR Leadership | 75 | CFO e CHRO alinham budget de people, equity, comp strategy | Estrategia de comp, budget | Qualquer empresa | - |
| 110 | FP&A | HR Business Partner | 68 | FP&A fornece dados financeiros para HRBP em decisoes de area | Budget, headcount planning | Empresas com HRBP ativo | Sem HRBP |

#### 2.11 Financeiro x Operacoes

| # | Subarea A | Subarea B | Score | Justificativa | Interacao | Mais forte | Mais fraco |
|---|-----------|-----------|-------|---------------|-----------|------------|------------|
| 111 | FP&A | Business Operations | 78 | FP&A fornece analise financeira; BizOps executa eficiencia operacional | KPIs, budget, planejamento | Empresas com BizOps | Sem BizOps |
| 112 | Finance Operations | Business Operations | 75 | Processos financeiros sao processos operacionais | Processos, automacao | Empresas integrando FinOps + BizOps | Funcoes separadas |
| 113 | Controladoria | Quality Assurance (processo) | 70 | Ambos auditam processos internos | Auditoria, controles | Empresas com ISO/SOX | Sem auditoria formal |

#### 2.12 Financeiro x Juridico

| # | Subarea A | Subarea B | Score | Justificativa | Interacao | Mais forte | Mais fraco |
|---|-----------|-----------|-------|---------------|-----------|------------|------------|
| 114 | Controladoria | Compliance | 80 | Controladoria e Compliance trabalham juntos em controles e conformidade | Controles internos, auditoria | Empresas reguladas | Startups pre-compliance |
| 115 | Finance Operations | Contratos | 65 | FinOps processa pagamentos de contratos que Legal negocia | Termos de pagamento, SLAs | Volume alto de contratos | Poucos contratos |
| 116 | Finance Leadership | Legal Leadership | 72 | CFO e CLO alinham em M&A, compliance, regulatorio | Transacoes, compliance | Empresa em fase de M&A | Operacao estavel |
| 117 | FP&A | Societario | 60 | FP&A e Societario interagem em estrutura de capital, M&A | M&A, estrutura societaria | Empresa aberta ou em round | Empresa simples |
| 118 | Tax | Compliance | 75 | Tax e Compliance compartilham preocupacoes regulatorias | Regulatorio, obrigacoes | Empresas altamente reguladas | Tributario simples |

#### 2.13 Financeiro x Procurement

| # | Subarea A | Subarea B | Score | Justificativa | Interacao | Mais forte | Mais fraco |
|---|-----------|-----------|-------|---------------|-----------|------------|------------|
| 119 | Finance Operations | Procurement Operations | 80 | FinOps paga o que Procurement compra | Requisicao, aprovacao, pagamento | Empresas com procurement formal | Compras informais |
| 120 | FP&A | Strategic Sourcing | 72 | FP&A avalia impacto financeiro de decisoes de sourcing | Analise de custo, budget | Grandes negociacoes | Compras simples |
| 121 | Controladoria | Vendor Management | 68 | Controladoria audita contratos de fornecedores | Auditoria, conformidade | Empresas com auditoria de fornecedores | Sem auditoria |

#### 2.14 Customer Success x Produto

| # | Subarea A | Subarea B | Score | Justificativa | Interacao | Mais forte | Mais fraco |
|---|-----------|-----------|-------|---------------|-----------|------------|------------|
| 122 | CSM | Product Management | 72 | CSM traz feedback de clientes; PM prioriza. Ambos se importam com adocao | Feedback, priorizacao, beta | SaaS com CS forte | Sem CS formal |
| 123 | CS Operations | Product Operations | 65 | CS Ops e Product Ops compartilham dados de uso e processos | Dados de uso, metricas | Empresas com ops maduros | Sem ops |
| 124 | Technical Account Management | Product Management | 70 | TAM traz necessidades tecnicas complexas para PM | Requisitos tecnicos, roadmap | Clientes enterprise | Sem TAM |
| 125 | Customer Experience | UX Research | 75 | CX e UX Research compartilham dados de satisfacao e usabilidade | Pesquisas, insights, NPS | Empresa com CX + UX Research | Sem CX ou UX Research |
| 126 | CS Leadership | Product Leadership | 78 | Alinhamento de roadmap com necessidades de retencao | Estrategia, priorizacao | SaaS com foco em retencao | - |

#### 2.15 Customer Success x Suporte

| # | Subarea A | Subarea B | Score | Justificativa | Interacao | Mais forte | Mais fraco |
|---|-----------|-----------|-------|---------------|-----------|------------|------------|
| 127 | CSM | Suporte N1/N2 | 65 | CSM escala para Suporte; Suporte alerta CSM sobre problemas | Escalonamento, alertas | Empresas com CS + Suporte integrados | Funcoes separadas |
| 128 | CS Operations | Support Operations | 78 | Processos de CS e Suporte se sobrepoem em ferramentas e SLAs | SLAs, ferramentas, metricas | Empresas com ops unificado | Funcoes separadas |
| 129 | Onboarding | Suporte N1 | 70 | Suporte atende duvidas de implementacao que Onboarding nao cobriu | Duvidas pos-onboarding | SaaS com onboarding + suporte | Sem onboarding |

#### 2.16 RH x Juridico

| # | Subarea A | Subarea B | Score | Justificativa | Interacao | Mais forte | Mais fraco |
|---|-----------|-----------|-------|---------------|-----------|------------|------------|
| 130 | Labor Relations | Contencioso | 82 | Relacoes trabalhistas e contencioso trabalhista andam juntos | Processos, negociacoes | Empresas com volume de processos | Poucas questoes trabalhistas |
| 131 | People Operations | Compliance | 65 | People Ops precisa seguir compliance em processos de RH | Politicas, conformidade | Empresas reguladas | Startups pre-compliance |
| 132 | HR Leadership | Legal Leadership | 68 | CHRO e CLO alinham em questoes trabalhistas e regulatorias | Politicas, riscos | Qualquer empresa media/grande | Startups pequenas |

#### 2.17 Dados x multiplas areas

| # | Subarea A | Subarea B | Score | Justificativa | Interacao | Mais forte | Mais fraco |
|---|-----------|-----------|-------|---------------|-----------|------------|------------|
| 133 | Data Analytics | Marketing - Growth | 72 | Analytics fornece dados para Growth otimizar funil | Metricas, dashboards | Marketing data-driven | Marketing sem dados |
| 134 | Data Analytics | FP&A | 70 | Analytics e FP&A compartilham ferramentas e abordagem analitica | Dados, modelagem, reporting | Empresas com central de analytics | Analytics descentralizado |
| 135 | Business Intelligence | Sales Operations | 72 | BI cria dashboards que Sales Ops usa para gestao | Dashboards, metricas | Empresas com BI dedicado | Sales Ops faz proprio BI |
| 136 | Business Intelligence | Marketing Operations | 70 | BI cria dashboards de marketing | Dashboards, metricas | Empresas com BI central | Cada area faz seu BI |
| 137 | Data Science | Product Management | 70 | Data Science informa decisoes de produto com ML e analises | Modelos, experimentos | Produto com ML integrado | Sem ML |
| 138 | People Analytics | Data Analytics | 75 | People Analytics usa ferramentas e metodos de Data Analytics | Metodos, ferramentas | People Analytics maduro | RH sem dados |
| 139 | Data Governance | Compliance | 72 | Data Governance e Compliance trabalham juntos em LGPD/GDPR | Politicas de dados, privacidade | Empresas com LGPD/GDPR | Sem compliance de dados |
| 140 | Data Leadership | Strategy Leadership | 68 | CDO e CSO alinham uso de dados na estrategia | Estrategia data-driven | Empresas com CDO | Sem lideranca de dados |

#### 2.18 Estrategia x multiplas areas

| # | Subarea A | Subarea B | Score | Justificativa | Interacao | Mais forte | Mais fraco |
|---|-----------|-----------|-------|---------------|-----------|------------|------------|
| 141 | Corporate Strategy | Finance Leadership | 78 | Estrategia e CFO alinham em M&A, investimentos, alocacao de capital | M&A, planejamento | Empresa em crescimento por aquisicao | Operacao estavel |
| 142 | Business Operations | Sales Operations | 72 | BizOps e Sales Ops compartilham processos e ferramentas | Processos, KPIs, eficiencia | Empresas com BizOps | Sem BizOps |
| 143 | Business Operations | Marketing Operations | 68 | BizOps pode supervisionar Marketing Ops em empresas menores | Processos, metricas | Startups com BizOps cobrindo tudo | Grandes empresas com ops separados |
| 144 | PMO | Engineering Management | 65 | PMO e EM coordenam entrega de projetos | Projetos, timeline, recursos | Empresas com PMO | Agile sem PMO |
| 145 | Corporate Strategy | Product Leadership | 72 | Estrategia e Produto alinham visao de produto com estrategia corporativa | Visao, roadmap, M&A de produto | Empresa tech com estrategia de portfolio | Produto unico |

#### 2.19 Comunicacao x multiplas areas

| # | Subarea A | Subarea B | Score | Justificativa | Interacao | Mais forte | Mais fraco |
|---|-----------|-----------|-------|---------------|-----------|------------|------------|
| 146 | Comunicacao Externa | Brand Marketing | 78 | RP e Brand trabalham juntos em posicionamento e reputacao | Mensagens, eventos, midia | Empresas com marca forte | Empresa B2B sem visibilidade publica |
| 147 | Comunicacao Interna | HR - Organizational Development | 75 | Endomarketing e OD alinham comunicacao sobre cultura e mudanca | Comunicados, campanhas internas | Empresas com endomarketing | Sem comunicacao interna |
| 148 | Relacoes com Investidores | Finance - IR | 95 | Mesma funcao, pode estar em Comms ou Finance | Mesma funcao | Empresa aberta | Empresa fechada |
| 149 | Comunicacao Externa | Legal - Compliance | 55 | Compliance revisa comunicados externos por risco regulatorio | Revisao, aprovacao | Empresa regulada | Startup |

#### 2.20 Procurement x multiplas areas

| # | Subarea A | Subarea B | Score | Justificativa | Interacao | Mais forte | Mais fraco |
|---|-----------|-----------|-------|---------------|-----------|------------|------------|
| 150 | Strategic Sourcing | Legal - Contratos | 78 | Sourcing negocia; Legal formaliza contratos de fornecedores | Negociacao, contratos | Compras complexas | Compras simples |
| 151 | Vendor Management | IT Operations | 72 | Vendor Management gerencia fornecedores de TI | SLAs, gestao de servicos | Empresas com TI terceirizada | TI interna |
| 152 | Procurement Operations | Supply Chain - Supply Planning | 78 | Procurement compra o que Supply Planning planeja | Planejamento, compras | Empresas com supply chain | Servicos |

#### 2.21 Supply Chain x multiplas areas

| # | Subarea A | Subarea B | Score | Justificativa | Interacao | Mais forte | Mais fraco |
|---|-----------|-----------|-------|---------------|-----------|------------|------------|
| 153 | Demand Planning | FP&A | 72 | Demand Planning e FP&A alinham forecast de demanda com planejamento financeiro | Forecast, budget | Empresas com S&OP | Sem S&OP |
| 154 | Logistics | Business Operations | 68 | Logistica e Operations compartilham processos | Processos, eficiencia | Empresas com logistica complexa | Servicos sem logistica |
| 155 | Import/Export | Legal - Regulatorio | 70 | Comex e Legal regulatorio trabalham juntos em compliance aduaneiro | Compliance, licencas | Empresas com importacao | Sem comex |

#### 2.22 Relacoes de lideranca cross-area

| # | Lider A | Lider B | Score | Justificativa |
|---|---------|---------|-------|---------------|
| 156 | CEO/Founder | CTO | 90 | Alinhamento diario em estrategia, produto, tecnologia |
| 157 | CEO/Founder | CFO | 88 | Estrategia financeira, fundraising, alocacao de capital |
| 158 | CEO/Founder | COO | 90 | Operacoes e execucao da estrategia |
| 159 | CEO/Founder | CMO | 80 | Marca, posicionamento, crescimento |
| 160 | CEO/Founder | CHRO | 78 | People, cultura, contratacoes estrategicas |
| 161 | CEO/Founder | CPO | 85 | Estrategia de produto, visao |
| 162 | CEO/Founder | CRO | 85 | Receita, vendas, crescimento comercial |
| 163 | CTO | CPO | 85 | Produto + tecnologia |
| 164 | CTO | CISO | 78 | Seguranca + tecnologia |
| 165 | CFO | CLO | 75 | Compliance, M&A, governanca |
| 166 | CMO | CRO | 82 | Marketing + vendas, GTM |
| 167 | COO | CFO | 80 | Operacoes + financas |
| 168 | COO | CHRO | 75 | Operacoes + people |
| 169 | CPO | CDO | 72 | Produto + dados |

---

### Bloco 3: Relacoes de baixa compatibilidade (referencia)

Relacoes que o motor deve pontuar baixo. Incluidas para que o motor nao infle scores indevidamente.

| # | Area A | Area B | Score | Justificativa |
|---|--------|--------|-------|---------------|
| 170 | SDR | Legal - Contencioso | 10 | Nenhuma interacao funcional |
| 171 | SDR | Supply Chain - Warehouse | 10 | Nenhuma interacao funcional |
| 172 | Frontend Engineering | Finance - Tax | 10 | Nenhuma interacao funcional |
| 173 | UX Design | Tesouraria | 10 | Nenhuma interacao funcional |
| 174 | Data Science | Facilities | 15 | Interacao minima |
| 175 | Content Marketing | Controladoria | 15 | Interacao minima |
| 176 | SDR | Brand Marketing | 30 | Baixa interacao direta |
| 177 | Backend Engineering | HR - Talent Acquisition | 35 | TA recruta devs, mas a interacao funcional e limitada |
| 178 | Finance - FP&A | Design - UX | 15 | Nenhuma interacao funcional |
| 179 | Legal - IP | Sales - SDR | 10 | Nenhuma interacao funcional |
| 180 | Legal - Privacy | Marketing - Performance | 45 | Privacy revisa coleta de dados de campanhas; relevante mas nao frequente |

---

## Modificadores de contexto empresarial

O score base da matriz e ajustado por fatores de contexto da empresa. Esses modificadores sao aplicados DEPOIS da lookup na matriz.

### 5.1 Modelo de negocio: B2B vs B2C

| Relacao | Base | B2B modifier | B2C modifier | Justificativa |
|---------|------|-------------|-------------|---------------|
| Sales x Marketing | 75 | +10 | -5 | B2B tem funil integrado; B2C tem marketing mais independente |
| SDR x Demand Gen | 82 | +5 | -15 | SDR e raro em B2C |
| AE x Product Marketing | 78 | +5 | -10 | B2B tem sales cycle com PMM; B2C nao |
| CS x Produto | 72 | +8 | +3 | B2B SaaS tem CS forte; B2C varia |
| Sales x Engineering | 55 | +10 | -5 | B2B tech tem sales engineering; B2C nao |

### 5.2 Tamanho de empresa: Startup vs Enterprise

| Relacao | Base | Startup modifier | Enterprise modifier | Justificativa |
|---------|------|-----------------|--------------------|----|
| Qualquer cross-area no mesmo nivel | var | +10 | -5 | Em startups, todos interagem com todos. Em enterprises, silos |
| Leadership cross-area | var | +15 | +0 | Em startups, C-level e um grupo pequeno que decide junto |
| Ops x outras areas | var | +8 | +0 | Em startups, Ops faz tudo. Em enterprises, funcoes separadas |
| Finance x qualquer | var | +5 | +0 | Em startups, Finance e mais proximo de todos |

### 5.3 Estrutura organizacional: Funcional vs Matricial

| Relacao | Funcional modifier | Matricial modifier | Justificativa |
|---------|-------------------|-------------------|---------------|
| Intra-area | +0 | -5 | Matricial dilui relacoes intra-area |
| Cross-area no mesmo projeto | -5 | +15 | Matricial cria relacoes cross-area fortes |
| Leadership cross-area | +0 | +5 | Matricial exige mais alinhamento entre lideres |

### 5.4 Senioridade e suas implicacoes

| Cenario | Modifier | Justificativa |
|---------|----------|---------------|
| Ambos executive | +10 | Executives interagem independente da area |
| Um executive, um junior | -10 | Distancia hierarquica reduz interacao direta |
| Ambos mid, mesma empresa pequena | +5 | Em empresas pequenas, ICs interagem mais |
| Ambos mid, empresa grande | -5 | Em empresas grandes, ICs de areas diferentes nao se cruzam |

### 5.5 Dependencia de processo

| Tipo de dependencia | Modifier | Exemplo |
|--------------------|----------|---------|
| Dependencia sequencial (handoff) | +10 | SDR → AE, AE → CSM, Design → Frontend |
| Dependencia paralela (trabalho conjunto) | +8 | PM + Design em discovery, Growth + Product |
| Dependencia de aprovacao | +5 | FP&A aprova budget de TA, Legal aprova contrato |
| Sem dependencia | +0 | Areas sem processo compartilhado |

### 5.6 Frequencia de colaboracao

| Frequencia | Modifier | Descricao |
|-----------|----------|-----------|
| Diaria | +5 | Trabalham juntos todos os dias (squad, same team) |
| Semanal | +0 | Interagem em reunioes semanais ou processos regulares |
| Mensal | -5 | Interacao em review mensal ou processo periodico |
| Trimestral | -10 | Interacao em planning trimestral ou pontual |
| Rara | -15 | Interacao eventual, sem cadencia definida |

### Aplicacao dos modificadores

Os modificadores sao SOMADOS ao score base, com cap em [0, 100]:

```
score_final = clamp(score_base + modifier_b2b + modifier_size + modifier_structure + modifier_seniority + modifier_process + modifier_frequency, 0, 100)
```

**Quando nao ha informacao sobre o contexto empresarial**, os modificadores sao 0 (score base se mantem). O motor nao deve assumir contexto que nao pode confirmar.

---

## Regras para o motor

### 6.1 Algoritmo de lookup

```
ENTRADA: titulo_candidato, titulo_referencia, contexto_empresa (opcional)

1. NORMALIZAR titulo_candidato
   a. Converter para lowercase
   b. Remover acentos
   c. Expandir abreviacoes (SDR, AE, PM, etc.)
   d. Mapear sinonimos para canonical form

2. NORMALIZAR titulo_referencia
   (mesmo processo)

3. CLASSIFICAR SUBAREA de cada titulo
   a. Tentar match exato na tabela de cargos (Nivel 3)
   b. Se nao, tentar match por keywords da subarea (Nivel 2)
   c. Se nao, tentar match por keywords da area (Nivel 1)
   d. Se nenhum match: subarea = "unknown"

4. CLASSIFICAR SENIORIDADE de cada titulo
   a. Aplicar regras de senioridade (executive > senior > mid > junior)
   b. Se ambiguo: mid (conservador)

5. BUSCAR NA MATRIZ
   a. Buscar match exato: subarea_candidato x subarea_referencia
   b. Se nao encontrou: buscar area_candidato x subarea_referencia
   c. Se nao encontrou: buscar subarea_candidato x area_referencia
   d. Se nao encontrou: buscar area_candidato x area_referencia
   e. Se nao encontrou: score = DEFAULT (ver regras de fallback)

6. APLICAR MODIFICADORES DE CONTEXTO
   a. Se contexto_empresa disponivel: somar modificadores
   b. Clamp resultado em [0, 100]

7. REGISTRAR DECISAO
   a. Log: regra_utilizada, score_base, modificadores, score_final
   b. Se fallback: marcar como "fallback"

SAIDA: score_funcional (0-100), regra_utilizada, confianca_do_match
```

### 6.2 Regras de fallback

Quando nenhuma entrada da matriz corresponde:

| Cenario | Score | Confianca |
|---------|-------|-----------|
| Mesma area, subareas desconhecidas | 60 | low |
| Area A e area B sao "related" (tabela abaixo) | 40 | low |
| Areas sem relacao conhecida | 20 | low |
| Uma ou ambas areas desconhecidas | 35 | very_low |
| Ambas desconhecidas | 30 | very_low |

### 6.3 Tabela de areas relacionadas (fallback)

Usada quando nao ha match especifico na matriz:

| Area A | Area B | Relacionamento |
|--------|--------|----------------|
| sales | marketing | related |
| sales | cs | related |
| product | engineering | related |
| product | design | related |
| design | engineering | related |
| data | engineering | related |
| finance | operations | related |
| finance | procurement | related |
| hr | operations | related |
| legal | compliance (finance) | related |
| supply_chain | operations | related |
| supply_chain | procurement | related |
| strategy | operations | related |
| comms | marketing | related |
| support | cs | related |
| infosec | engineering | related |

### 6.4 Prioridade de regras

1. Match exato subarea x subarea (maior prioridade)
2. Match subarea x area
3. Match area x area (com entrada na matriz)
4. Relacao de lideranca cross-area (bloco 3)
5. Tabela de areas relacionadas (fallback)
6. Default conservador (menor prioridade)

O motor DEVE registrar qual regra foi utilizada para cada score, permitindo auditoria.

### 6.5 Regras inegociaveis

1. **Nao inventar compatibilidade**: se nao ha match na matriz nem na tabela de relacionados, o score e 20 (unrelated). Nao usar heuristicas alem das documentadas.
2. **Especifico antes de generico**: match de subarea tem prioridade sobre match de area.
3. **Registrar decisao**: cada score deve incluir `rule_used` indicando qual entrada da matriz ou fallback foi utilizado.
4. **Evolucao sem reescrita**: novas entradas na matriz devem ser adicionaveis sem alterar o algoritmo de lookup. A matriz e dados; o lookup e logica.
5. **Titulos ambiguos**: quando um titulo pode pertencer a mais de uma area (ex: "Analyst" pode ser finance, data, ou qualquer), usar o contexto do headline e experiencia para desambiguar. Se impossivel, usar area com score mais alto para o candidato (beneficio da duvida).

---

## Dimensao: Compatibilidade funcional (35%)

### Como a dimensao produz o score 0-100

O score da dimensao "Compatibilidade Funcional" e calculado com base na lookup da matriz, ajustado por contexto.

#### Faixas de score

| Faixa | Cenario | Exemplos |
|-------|---------|----------|
| 95-100 | Mesma subarea exata | SDR x SDR, PM x PM, AE x AE |
| 90-94 | Mesma subarea com lideranca direta | SDR x Coordenador de SDR |
| 80-89 | Mesma area, subareas adjacentes com forte interacao | SDR x AE, PM x PO, Backend x Frontend |
| 70-79 | Mesma area, subareas com interacao regular | SDR x Sales Ops, PM x Product Analytics |
| 60-69 | Areas relacionadas com interacao frequente | SDR x Demand Gen, PM x Product Design |
| 50-59 | Areas relacionadas com interacao regular | AE x PMM, CSM x PM |
| 40-49 | Areas com interacao ocasional | AE x DemandGen, Backend x TA |
| 30-39 | Areas com interacao rara ou indireta | SDR x Content, Finance x Design |
| 20-29 | Areas sem relacao funcional clara | SDR x Legal, Frontend x Treasury |
| 10-19 | Areas completamente desconectadas | SDR x Warehouse, UX x Tax |

#### Peso no score total

```
score_total = (funcional * 0.35) + (evidencia * 0.30) + (temporal * 0.20) + (hierarquia * 0.15)
```

A compatibilidade funcional e a dimensao mais pesada porque:
- Define se a pessoa pode falar com propriedade sobre o trabalho do candidato
- Uma referencia da mesma area entende o que o candidato faz, os desafios, e pode avaliar qualidade

#### Interacao com outras dimensoes

- **Evidencia de conexao**: Alta compatibilidade funcional SEM evidencia de conexao sugere que trabalharam na mesma area mas podem nao ter interagido. A evidencia valida o que a compatibilidade sugere.
- **Sobreposicao temporal**: Compatibilidade funcional alta com overlap baixo (3-6 meses) ainda e relevante, mas a confianca diminui.
- **Proximidade hierarquica**: Um gestor direto com compatibilidade funcional alta e a referencia ideal. Um gestor de outra area com compatibilidade funcional baixa e menos relevante.

---

## Cobertura e lacunas

### Areas bem cobertas

| Area | Nivel de cobertura | Notas |
|------|-------------------|-------|
| Sales | Alta | Todas as subareas mapeadas. Relacoes com Marketing, CS, Produto bem documentadas |
| Marketing | Alta | Subareas completas. Relacoes cross-area com Sales, Produto, Dados cobertas |
| Produto | Alta | PM, PO, Analytics, Growth bem cobertos. Relacoes com Eng, Design, CS documentadas |
| Engenharia | Alta | Backend, Frontend, SRE, QA, Data Eng cobertos. Relacoes com Produto, Design, Dados |
| Customer Success | Alta | CSM, Onboarding, Ops, Renewals cobertos. Relacoes com Sales, Produto, Suporte |
| Financeiro | Alta | FP&A, Contabilidade, Controladoria, Ops cobertos. Relacoes com RH, Legal, Procurement |
| RH | Alta | TA, People Ops, HRBP, Comp&Ben cobertos. Relacoes com Finance, Legal |
| Design | Media-Alta | Product Design, UX, UI cobertos. Visual Design e Design Ops com menos detalhe |
| Dados e BI | Media-Alta | BI, Analytics, Data Science, Data Eng cobertos. ML com menos detalhe |

### Areas que precisam de mais pesquisa

| Area | Nivel de cobertura | O que falta |
|------|-------------------|-------------|
| Juridico | Media | Subareas especializadas (IP, Regulatorio, Privacidade) precisam de mais relacoes cross-area |
| Tecnologia e Seguranca | Media | AppSec e Cloud Security cobertos; SOC, GRC, IAM precisam de mais relacoes |
| Compras e Procurement | Baixa-Media | Relacoes basicas cobertas; Category Management e Contract Management precisam de mais detalhamento |
| Estrategia e BizOps | Media | Corporate Strategy e BizOps cobertos; PMO e Transformacao Digital precisam de mais relacoes |
| Supply Chain | Baixa | Cobertura basica. Subareas internas (Demand Planning, Logistics, Warehouse) precisam de mais relacoes entre si e com outras areas |
| Comunicacao e RP | Baixa | Relacoes basicas com Marketing e Finance. Falta profundidade em relacoes cross-area |
| Atendimento e Suporte | Baixa-Media | Relacoes com CS cobertas. Suporte N1/N2/N3 internamente precisam de mais detalhamento |

### Relacoes incertas que precisam de validacao

1. **Growth Marketing vs Growth Product**: Em muitas empresas sao a mesma pessoa ou reportam ao mesmo gestor. Em outras, sao areas completamente separadas. O score base (85) pode ser alto demais para empresas onde sao areas distintas.

2. **Revenue Operations como umbrella**: RevOps engloba Sales Ops + Marketing Ops + CS Ops em teoria, mas na pratica muitas empresas tem RevOps como outro nome para Sales Ops. O score entre RevOps e Marketing Ops (88) pode ser alto demais nesses casos.

3. **Data Engineering: Engenharia ou Dados?**: Data Eng esta em ambas areas. Quando reporta a Engenharia, o score com Backend e alto (78). Quando reporta a Dados, o score com Data Science e alto (90). O motor precisa desambiguar pela estrutura da empresa ou pelo headline do perfil.

4. **Product Marketing: Marketing ou Produto?**: PMM pode reportar a Marketing ou a Produto. Quando reporta a Produto, o score com PM e mais alto. Quando reporta a Marketing, o score com Demand Gen e mais alto. O motor deve considerar o headline para desambiguar.

5. **IT Operations vs Engineering**: Em muitas empresas, IT Ops (helpdesk, endpoints) e completamente separado de Engineering. Em outras, SRE e IT Ops se sobrepoem. O score entre IT Ops e SRE (65, estimado) precisa de validacao.

### Fontes que podem melhorar a matriz

1. **Dados reais de org charts**: Se tivermos acesso a dados de estrutura organizacional (via API de org chart ou descricoes de experiencia), podemos validar quais areas realmente interagem.

2. **Analise de endorsements do LinkedIn**: Skills endorsadas por pessoas de areas diferentes podem indicar interacao funcional.

3. **Analise de posts e comentarios**: Quando duas pessoas de areas diferentes interagem publicamente, isso pode indicar proximidade funcional.

4. **Feedback dos usuarios**: Apos o motor estar em producao, feedback sobre se as referencias sugeridas sao relevantes pode calibrar a matriz.

5. **Dados de org design**: Pesquisas sobre estruturas organizacionais (McKinsey, Deloitte, etc.) podem fornecer benchmarks para relacoes cross-area por industria.

### Proximos passos sugeridos

1. **Revisar scores base**: Verificar se os scores fazem sentido para o caso de uso (reference check)
2. **Testar com dados reais**: Aplicar a matriz aos resultados ja obtidos na Push Matcha e verificar se os rankings melhoram
3. **Validar modificadores**: Os modificadores de contexto sao estimativas e precisam de calibracao
4. **Expandir areas com baixa cobertura**: Supply Chain, Comunicacao, Juridico especializado
5. **Implementar lookup algorithm**: Traduzir o algoritmo documentado em codigo TypeScript
6. **Criar testes unitarios**: Para cada regra de lookup e fallback

---

> **Versao**: 1.0
> **Ultima atualizacao**: 2026-10-30
> **Status**: Rascunho para revisao. Nao implementado no motor.
