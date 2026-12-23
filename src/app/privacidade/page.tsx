import { LegalPage } from "@/components/legal-page";

export const metadata = { title: "Privacidade | Trust Work" };

export default function Page() {
  return (
    <LegalPage title="Política de privacidade" updated="23/12/2026">
      <section><h2>O que coletamos</h2>
        <ul>
          <li>Do login com LinkedIn: nome, foto e e-mail.</li>
          <li>Do seu perfil público do LinkedIn: empresas, cargos e datas, lidos por um provedor de dados. Guardamos uma cópia pra conferir vínculos.</li>
          <li>O que você escreve aqui: indicações, pedidos, candidaturas, links e preferências.</li>
          <li>De quem é indicado sem ter conta: nome e experiências do perfil público, só pra ligar a indicação a ele.</li>
        </ul>
      </section>
      <section><h2>Pra que usamos</h2>
        <ul>
          <li>Ligar indicações ao perfil certo e conferir que as pessoas trabalharam juntas.</li>
          <li>Calcular a Força das indicações e a credibilidade de quem indica.</li>
          <li>Mostrar candidatos às empresas, só os que se candidataram com indicação.</li>
          <li>Avisar você sobre pedidos, indicações e candidaturas.</li>
        </ul>
      </section>
      <section><h2>Quem vê o quê</h2>
        <ul>
          <li>Seu empregador atual nunca vê seu perfil nas buscas dele.</li>
          <li>Indicações só aparecem no perfil depois que a pessoa indicada aceita.</li>
          <li>Candidatos não veem indicações de terceiros no feed.</li>
          <li>A credibilidade como indicador só você vê.</li>
        </ul>
      </section>
      <section><h2>Com quem compartilhamos</h2><p>Com provedores que fazem o serviço funcionar: hospedagem, banco de dados, leitura de perfis do LinkedIn, análise de texto por IA e envio de e-mails. Não vendemos seus dados.</p></section>
      <section><h2>Seus direitos (LGPD)</h2><p>Você pode pedir acesso, correção, exportação ou exclusão dos seus dados, e retirar o consentimento a qualquer momento. Pra isso, fale com a gente pelo e-mail de suporte informado no site. Respondemos em até 15 dias.</p></section>
      <section><h2>Por quanto tempo guardamos</h2><p>Enquanto sua conta existir. Ao excluir a conta, apagamos seus dados, exceto o que a lei exigir guardar.</p></section>
    </LegalPage>
  );
}
