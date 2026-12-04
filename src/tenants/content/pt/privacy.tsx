// TODO(legal): European Portuguese (pt-PT) adaptation — native-speaker AND
// legal review (RGPD / Regulamento UE 2016/679, Lei n.º 58/2019, orientações
// da CNPD) required before launch.
import { Link } from "@tanstack/react-router";
import { ProseSection } from "@/components/ProseSection";

/** Portugal — privacy-policy body (European Portuguese, pt-PT). */
export function PrivacyBodyPt() {
  return (
    <div className="space-y-5">
      <ProseSection title="Que dados recolhemos">
        Através dos formulários fornece-nos os dados que nos transmite
        voluntariamente através dos formulários «{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Contacto
        </Link>
        » ou «Adicionar perfil»: nome, endereço de correio eletrónico e o
        conteúdo da sua mensagem.
      </ProseSection>
      {/* ANALYTICS-DISCLOSURE — mirrors src/lib/tracking.ts. Every pack
          described the contact/submission forms only, so the page-view log
          (a persistent visitor id, user agent, referrer, CDN country, UTMs)
          went undisclosed on all 25 sites. */}
      <ProseSection title="Dados que recolhemos automaticamente">
        A navegação no site regista também uma visualização de página. Esse
        registo contém um identificador aleatório de visitante guardado no
        armazenamento local do navegador (não é um cookie), o endereço da
        página, o site que o encaminhou, a cadeia user-agent do navegador,
        eventuais parâmetros de campanha no link usado e o país que a nossa CDN
        deduz do seu endereço IP. Usamo-lo apenas para perceber que páginas e
        perfis são úteis. Não é vendido nem utilizado para criar perfis
        publicitários.
      </ProseSection>
      <ProseSection title="Finalidades do tratamento">
        Tratamos os seus dados unicamente para responder ao seu pedido e para a
        gestão do diretório, em conformidade com o RGPD (Regulamento UE
        2016/679). Não vendemos nem partilhamos os seus dados com terceiros.
      </ProseSection>
      <ProseSection title="Cookies">
        Utilizamos cookies técnicos necessários (por exemplo, para a confirmação
        de idade 18+) e estatísticas de tráfego essenciais. Pode eliminá-los a
        qualquer momento a partir das definições do seu navegador.
      </ProseSection>
      <ProseSection title="Os seus direitos">
        Ao abrigo do RGPD, dispõe do direito de acesso aos seus dados, de
        retificação e de eliminação. Envie o seu pedido através da página{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Contacto
        </Link>
        . Se considerar que o tratamento infringe a regulamentação, pode
        apresentar reclamação junto da CNPD (Comissão Nacional de Proteção de
        Dados).
      </ProseSection>
      <ProseSection title="Responsável pelo tratamento">
        PortugalFans. Contacto através do{" "}
        <Link to="/contact" className="text-primary hover:underline">
          formulário do site
        </Link>
        .
      </ProseSection>
      {/* RETENTION-SECTION — GDPR Art. 13(2)(a) wants the storage period
          or the criteria for it, and this pack shipped without one while
          fifteen siblings had it. The page-view window is stated explicitly:
          it is the larger dataset and no pack gave it a bound. */}
      <ProseSection title="Durante quanto tempo conservamos os dados">
        Os pedidos são conservados apenas pelo tempo necessário ao seu
        tratamento. Os dados associados a um perfil publicado são conservados
        enquanto o perfil estiver online e eliminados após a remoção. Os
        registos de visualizações de página são conservados no máximo 24 meses e
        depois eliminados.
      </ProseSection>
    </div>
  );
}
