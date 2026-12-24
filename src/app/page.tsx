import type { Metadata } from "next";
import { DM_Serif_Display, Inter, Space_Mono } from "next/font/google";
import "./_tw/landing.css";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600"] });
const mono = Space_Mono({ subsets: ["latin"], weight: "400" });
const serif = DM_Serif_Display({ subsets: ["latin"], weight: "400" });

export const metadata: Metadata = {
  title: "Trust Work: vagas tech com indicação de quem já trabalhou com você",
  description:
    "No Trust Work você só se candidata com uma indicação de quem já trabalhou com você. Empresas recebem candidatos com credencial.",
};

export default function Landing() {
  return (
    <div
      className="tw"
      style={{
        ["--f-inter" as string]: inter.style.fontFamily,
        ["--f-mono" as string]: mono.style.fontFamily,
        ["--f-serif" as string]: serif.style.fontFamily,
      }}
    >

<header className="nav"><div><a className="lgo" href="/" aria-label="Trust Work">T</a><b>Trust Work</b><span className="sp"></span><a className="l" href="#como">Como funciona</a><a className="l" href="#empresas">Para empresas</a><a className="l" href="#faq">Dúvidas</a><a className="l" href="/empresa/entrar">Sou empresa</a><a className="l" href="/entrar">Entrar</a><a className="b1" href="/entrar">Entrar com LinkedIn</a></div></header>

<section className="hero"><div className="in"><div><span className="mono">Vagas tech · São Paulo e remoto</span><h1>Vaga boa começa com quem já trabalhou com você.</h1><p className="lead">No Trust Work você se candidata com a indicação de quem viu seu trabalho de perto. A empresa recebe menos currículo e mais confiança.</p>
<div className="cta"><a className="b1" href="/entrar">Entrar com LinkedIn</a><a className="b2" href="/empresa/cadastro">Cadastrar minha empresa</a></div><p className="fine">Grátis pra quem se candidata. Você usa o LinkedIn só pra confirmar quem é e onde trabalha.</p></div>
<div className="mock"><div className="job"><div className="lg">nu</div><div><b style={{fontWeight:"500"}}>Backend Sênior, Plataforma de Crédito</b><small>Nubank · São Paulo · Híbrido</small></div></div>
<div className="q"><p>&ldquo;Liderou o redesenho do checkout e a conversão subiu 12%. É quem o time procura quando algo trava.&rdquo;</p><span>Indicação de Carolina Mendes, que trabalhou 3 anos com você</span><div className="sc"><i>Força 92</i><i>Indicação verificada</i></div></div></div></div></section>

<section id="como"><div className="in"><span className="mono">Como funciona</span><h2>Três passos, sem currículo solto.</h2>
<div className="g3"><div className="card"><div className="n">01</div><h3>Peça ou receba indicações</h3><p>Pessoas que trabalharam com você escrevem o que viram. Você também indica quem merece.</p></div><div className="card"><div className="n">02</div><h3>Candidate-se com destaque</h3><p>Escolha de 1 a 3 indicações pra aparecer junto da sua candidatura, mais um texto se quiser.</p></div><div className="card"><div className="n">03</div><h3>A empresa responde</h3><p>Ela vê sua Força, as indicações em destaque e acompanha tudo num funil. Você vê cada etapa.</p></div></div></div></section>

<section className="rule"><div className="in"><div><span className="mono">A regra que protege a confiança</span><h2>Colega atual indica, mas não vale pra vaga da própria empresa.</h2><p>Seu colega atual pode indicar você, mas essa indicação não vale pra vagas da empresa onde vocês trabalham hoje. Pra vagas em outras empresas, vale normalmente.</p></div>
<div className="ex"><div><span>Ex-colega, saiu em 2022</span><span className="ok">Pode indicar</span></div><div><span>Colega atual, vaga da mesma empresa</span><span className="no">Não vale</span></div><div><span>Colega atual, vaga em outra empresa</span><span className="ok">Vale</span></div><div><span>Indicado precisa aceitar</span><span className="ok">Antes de ir pra empresa</span></div></div></div></section>

<section id="empresas"><div className="in"><span className="mono">Pra quem entra e pra quem contrata</span><h2>Dois lados, o mesmo critério.</h2>
<div className="two"><div className="pane"><h3>Pra quem busca vaga</h3><ul><li>Vagas de empresas tech, com filtros por cargo, país e modelo de trabalho</li><li>Siga empresas e veja vagas novas no feed</li><li>Indique ex-colegas e ajude quem merece a ser visto</li><li>Seu empregador atual nunca vê o seu perfil nas buscas dele</li></ul><a className="b1" href="/entrar">Entrar com LinkedIn</a></div>
<div className="pane dk"><h3>Pra empresas</h3><ul><li>Só recebe candidatos com pelo menos uma indicação</li><li>Funil de candidatos, entrevistas e propostas num painel só</li><li>Busca ativa de talentos, sem quem já trabalha na sua empresa</li><li>Cadastro com e-mail profissional e CNPJ conferido</li></ul><a className="b1" href="/empresa/cadastro">Cadastrar minha empresa</a></div></div></div></section>

<section style={{background:"var(--wash)"}}><div className="in" style={{maxWidth:"760px",textAlign:"center"}}><span className="mono">Não achou sua empresa?</span><h2>Sugira pra ela entrar.</h2><p className="lead" style={{margin:"0 auto 24px"}}>Pesquise uma empresa. Se ela ainda não usa o Trust Work, você sugere o convite e a gente avisa quando ela chegar.</p><a className="b2" href="/empresas">Pesquisar empresas</a></div></section>

<section id="faq"><div className="in" style={{maxWidth:"820px"}}><span className="mono">Dúvidas</span><h2>O que mais perguntam.</h2><div style={{marginTop:"28px"}}>
<details><summary>Preciso de indicação pra me candidatar?</summary><p>Sim. É a base do Trust Work: toda candidatura chega com pelo menos uma indicação. Se você ainda não tem, o app ajuda a pedir pra quem já trabalhou com você.</p></details>
<details><summary>Meu chefe atual vai ver o meu perfil?</summary><p>Não. Na busca de candidatos, quem trabalha hoje na empresa nunca aparece pra ela, e você ainda pode bloquear outras empresas.</p></details>
<details><summary>Como a empresa confere a Força das indicações?</summary><p>É uma média ponderada das suas 3 melhores indicações recebidas. Cada uma pesa 70% pela credibilidade de quem indicou e 30% pelo texto.</p></details>
<details><summary>Quanto custa?</summary><p>Pra quem se candidata, nada. Os planos pra empresas ainda estão em definição.</p></details>
<details><summary>Como a empresa prova que é a empresa?</summary><p>Com e-mail profissional do mesmo domínio do site, página no LinkedIn, CNPJ ativo e revisão do nosso time antes de publicar vagas.</p></details></div></div></section>

<section className="fin"><div className="in"><h2>Entre com quem já viu você trabalhar.</h2><div className="cta" style={{justifyContent:"center",marginTop:"24px"}}><a className="b1" href="/entrar">Entrar com LinkedIn</a><a className="b2" href="/empresa/cadastro">Cadastrar minha empresa</a></div></div></section>
<footer><div className="in"><span className="lgo" style={{width:"28px",height:"28px",fontSize:"16px"}}>T</span><span>Trust Work</span><span style={{flex:"1"}}></span><a href="/termos">Termos</a><a href="/privacidade">Privacidade</a><a href="/empresa/entrar">Sou empresa</a><a href="/entrar">Entrar</a></div></footer>

    </div>
  );
}
