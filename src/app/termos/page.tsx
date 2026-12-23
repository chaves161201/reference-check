import { LegalPage } from "@/components/legal-page";

export const metadata = { title: "Termos de uso | Trust Work" };

export default function Page() {
  return (
    <LegalPage title="Termos de uso" updated="23/12/2026">
      <section><h2>O que é o Trust Work</h2><p>Um lugar onde pessoas indicam ex-colegas de trabalho e empresas contratam a partir dessas indicações. Entramos com o seu LinkedIn pra ler seu perfil e ligar as indicações a ele.</p></section>
      <section><h2>Regras de uso</h2>
        <ul>
          <li>Indique só quem você realmente conhece e com quem trabalhou. Indicação falsa ou combinada pode levar à remoção da conta.</li>
          <li>Você só pode indicar por uma empresa em que os dois trabalharam, conforme os perfis do LinkedIn.</li>
          <li>Quem trabalha hoje na mesma empresa da vaga pode indicar, mas a indicação não vale pra vagas dessa empresa.</li>
          <li>Quem recebe uma indicação decide se aceita antes de ela aparecer no perfil.</li>
          <li>Não vendemos nem compramos indicações. Não há bônus ou pagamento por indicar.</li>
        </ul>
      </section>
      <section><h2>Empresas</h2><p>Empresas passam por revisão antes de publicar vagas. Podemos recusar ou suspender empresas que não comprovem quem são.</p></section>
      <section><h2>Conteúdo</h2><p>Os textos de indicação são de quem escreveu. Analisamos a qualidade do texto com inteligência artificial pra compor a nota, e podemos remover conteúdo ofensivo ou falso.</p></section>
      <section><h2>Responsabilidade</h2><p>O Trust Work não garante contratação nem a veracidade de cada indicação. Fazemos checagens, mas a decisão de contratar é sempre da empresa.</p></section>
      <section><h2>Contato</h2><p>Dúvidas sobre estes termos: fale com a gente pelo e-mail de suporte informado no site. Podemos atualizar este texto e avisaremos quando a mudança for relevante.</p></section>
    </LegalPage>
  );
}
