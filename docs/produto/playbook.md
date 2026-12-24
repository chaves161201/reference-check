# Trust Work: playbook de produto e design

Como o Arthur pensa, o que ele gosta, o que não quer. Consolidado de todas as correções feitas até 23/12. Leia antes de construir qualquer tela ou mudar qualquer coisa. Se uma regra aqui conflitar com o que ele disser na hora, vale o que ele disser, e este documento é atualizado.

## 1. Como trabalhar com o Arthur

- Construa direto. Só pare pra avisar ao fechar um pedaço ou quando algo só ele resolve (chave, aprovação, decisão de produto).
- Passo a passo pra ele tem que ser curto, exato, por tela e botão. Ele se irrita com instrução longa. Se der pra fazer sem ele, faça.
- Resposta em português, tom de WhatsApp profissional, direta, sem enrolação. Sem travessão. Sem "IA" robótica. Comece pelo resultado.
- Nunca peça nem repita segredo no chat (senha do banco, chaves, tokens). Segredo só vai nas variáveis de ambiente. Se ele colar um, diga pra rotacionar.
- Commit e push na branch `claude/project-thread-imitke` sem perguntar. PR e merge só com o OK dele.
- Mudou o banco? Gere SQL idempotente em `/mnt/project-files/trust-work/`, segure o push e espere o "rodei".
- Decisão que muda o objetivo vai pra ele com recomendação. O resto, faça e conte o que escolheu.
- Quando ele manda print sem texto, o print é o pedido: ache o que está feio ou quebrado e conserte. Se ficar ambíguo, diga qual leitura você escolheu.
- Antes de entregar tela, rode e olhe (screenshot com dados fake). Ele percebe quando você não olhou.

## 2. Princípios de produto

- A indicação é do perfil da pessoa, nunca de uma vaga. Vale pra qualquer vaga.
- Só se candidata quem tem pelo menos 1 indicação aceita (1 a 3 em destaque). Sem indicação, a tela precisa empurrar o caminho: **Pedir indicação**, com ênfase.
- Indicação só por empresa onde os dois trabalharam. O sistema confere nos dois LinkedIns. O indicador escolhe a empresa entre as que os dois têm em comum, nunca digita livre.
- Colega atual pode indicar, mas a indicação não vale pra vagas da empresa onde os dois trabalham hoje. Ex-colega vale sempre.
- Nota: 70% credibilidade de quem indica, 30% texto (analisado por IA, mas na tela é "indicação analisada", nunca "IA").
- Qualidade da escrita é incentivada com régua e dicas, não com bloqueio chato. Mínimo de 140 caracteres sem escrever "140" no título.
- Sem bônus, sem dinheiro. Sem prazo de expiração em pedidos e indicações. Sem status "aberto/fechado". Sem aba Preferências.
- Vínculo não confirmado não pesa menos. Empresa nova passa por revisão manual. Segredos e consentimento (LGPD) levados a sério.
- Empresa que ainda não usa a plataforma pode ser seguida e sugerida. Quando entrar, a pessoa é avisada.
- Cargos são uma lista fixa **sem nível** (sem júnior, pleno, sênior). Quem digita vê opções só depois de começar a escrever. Nada de lista aberta.
- Pesquisa vai sempre pra página de busca, nunca fica no feed. Vagas e Empresas se diferenciam de forma sutil, no próprio campo.
- Entrada de dados do LinkedIn precisa ser rápida: primeiro resultado local na hora, depois o LinkedIn.

## 3. Design: identidade

- Fundo branco e cinza #f3f3f7. Texto #15191e. Fonte Inter. Rótulos em Space Mono maiúsculo pequeno.
- Laranja #ff3d00 **só em ação** (botão principal, link de ação). Preto #000710 pra blocos de destaque.
- Botões de 10px de raio, cards de 12px. Sem sombras pesadas. **Sem animações.**
- Logo: quadrado laranja com "T" branco. Topo branco com busca, sino e foto do usuário (foto no lugar de "Meu perfil").
- Logo da empresa: imagem real quando existe, senão iniciais sobre cor estável.
- Referência: o protótipo em `docs/prototipo/`. Quando ele disser "igual ao artefato", copie o protótipo, não reinterprete.

## 4. Design: padrões de tela

- Toda tela de candidato começa com o topo padrão (logo T, busca, sino, foto). Ele notou quando faltou.
- Voltar: **só o texto "Voltar"**, sem seta, e volta pra tela de onde a pessoa veio.
- Pouco espaço em branco. Telas de sucesso são cards compactos, não páginas vazias com o formulário embaixo.
- Depois de enviar algo, esconda o formulário e mostre só o que importa (o aviso por WhatsApp).
- Listas longas mostram 3 itens e "Ver todas (N)", que abre janela rolável, como seguidores do Instagram. Cada linha com logo, nome e botão pequeno "Seguindo".
- Perfil: empresa em uma linha ("Trabalha hoje na X"), cargo na linha de baixo. Sempre separado.
- Lápis de edição: simples, sem bola em volta. Fecha ao clicar fora, no Esc e ao salvar. Nada de marcador "editado".
- Vaga: cabeçalho com logo, título grande, local, modelo, salário, selos e ações. Abaixo, seções como RH de verdade (sobre, o que fazer, requisitos, diferenciais, benefícios, processo em passos, informações). Lateral com bloco preto de indicação, card da empresa e vagas parecidas.
- Filtros: poucos e úteis. Modelo de trabalho, cargos (vários), "só empresas que sigo", "só cargos que sigo". Sem cidade, sem salário, sem ordenação por salário.
- Formulários: campos que o usuário não precisa digitar quando o sistema sabe (empresa em comum). Seleção em vez de texto livre. Pergunta clara ("Qual era a sua relação com a pessoa indicada?").

## 5. Copy e tom

- Frases curtas, humanas, de WhatsApp. "Leva 2 minutos." "Você topa?"
- Nada de travessão. Nada de "IA" na cara do usuário. Nada de jargão ("sincronizar" só quando for mesmo isso).
- Exemplos de placeholder devem fazer sentido pro contexto (nunca "github" em campo de portfólio).
- Mensagem de WhatsApp: cumprimenta pelo nome, explica o Trust Work em uma frase, diz que é rápido, pede a ação e manda o link, em parágrafos separados.
- Erros em português claro, dizendo o que fazer ("Escolha uma empresa em que vocês dois trabalharam"), nunca texto técnico. Detalhe técnico só pra admin.
- Rótulo de login: "Entrar com LinkedIn". Página de login explica o fluxo e a empresa de forma simples, com a faixa branca e logo que leva pro site.

## 6. O que ele NÃO quer

- Setas em botões de voltar. Emojis em excesso. Travessões.
- "Feito com IA" aparecendo pro usuário.
- Listas abertas de cargos, níveis de senioridade nos cargos.
- Páginas com muito espaço em branco e proporção ruim.
- Formulário gigante e feio. Passo a passo longo pra ele executar.
- Você parando a cada pedaço pra perguntar. Ou entregando sem ter olhado.
- Regras que bloqueiam casos reais (a amiga que ainda trabalha com você e quer sair).
- Segredos no chat. Mudança de banco sem SQL pronto.

## 7. Checklist antes de entregar qualquer tela

1. Segue o protótipo e a identidade (cores, raios, Inter, laranja só em ação)?
2. Tem o topo padrão e o "Voltar" só com texto?
3. Sem travessão, sem "IA", sem texto técnico, sem emoji solto?
4. Sem animação? Sem espaço em branco sobrando?
5. Estado vazio, erro e sucesso desenhados e com texto claro?
6. A ação principal está óbvia e a ação que o usuário precisa tomar tem ênfase?
7. Funciona no celular (largura 390)?
8. Rodei com dados fake e olhei o screenshot?
9. Testes, tipos e build passam? `AGENTS.md` não foi commitado?
10. Mudou banco? SQL pronto, push segurado até o "rodei"?

## 8. Contexto técnico que não esquece

- Next.js 16 com Cache Components: tudo que lê cookies, headers, params ou `auth()` fica dentro de `<Suspense>` (padrão: função `Inner` + export com Suspense).
- Auth.js LinkedIn (jwt). `AUTH_URL` fixa `https://trustworkoficial.vercel.app`; endereços de deploy redirecionam pra ele.
- Banco Supabase pelo pooler na porta 6543, poucas conexões por instância.
- HDW (Anysite) pago: usar com cache e só quando necessário. Claude Haiku analisa o texto das indicações.
- Dados fake: `/mnt/project-files/trust-work/dados-fake/` (popular e apagar). Marca: e-mail `@demo.trustwork.test` e slug `demo-`.
