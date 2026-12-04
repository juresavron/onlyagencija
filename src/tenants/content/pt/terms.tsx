// TODO(legal): European Portuguese (pt-PT) adaptation — native-speaker AND
// legal review required before launch. Not legal advice in its current form.
import { Link } from "@tanstack/react-router";
import { ProseSection } from "@/components/ProseSection";

/** Portugal — terms-of-use body (European Portuguese, pt-PT). */
export function TermsBodyPt() {
  return (
    <div className="space-y-5">
      <ProseSection title="1. O site">
        O PortugalFans é um diretório português independente que lista perfis de
        criadoras publicamente disponíveis na plataforma. Não temos qualquer
        ligação oficial com a plataforma e não alojamos qualquer conteúdo para
        adultos.
      </ProseSection>
      <ProseSection title="2. Idade mínima (18+)">
        O acesso ao site está estritamente reservado a maiores de idade (18+).
        Ao entrar, confirma ter pelo menos 18 anos.
      </ProseSection>
      <ProseSection title="3. Utilização dos conteúdos">
        Todos os conteúdos presentes no PortugalFans (descrições, imagens, dados
        dos perfis) são fornecidos a título meramente informativo. Ao clicar nas
        ligações externas, abandona o nosso site e fica sujeito aos termos da
        plataforma de destino.
      </ProseSection>
      <ProseSection title="4. Envio de um perfil">
        Ao enviar um pedido através do formulário «Adicionar perfil», garante
        dispor do direito de utilizar as informações que declara e ser a
        titular do perfil indicado.
      </ProseSection>
      <ProseSection title="5. Responsabilidade">
        O PortugalFans não é responsável pelos conteúdos publicados em
        plataformas externas. Não garantimos a disponibilidade nem a exatidão
        das informações em qualquer momento.
      </ProseSection>
      <ProseSection title="6. Contacto">
        Para qualquer questão relativa a estes termos, utilize a página{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Contacto
        </Link>
        .
      </ProseSection>
    </div>
  );
}
