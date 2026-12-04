// TODO(legal): European Portuguese (pt-PT) adaptation — native-speaker AND
// legal review required before launch (DMCA / EU copyright takedown wording,
// Código do Direito de Autor e dos Direitos Conexos).
import { Link } from "@tanstack/react-router";

/** Portugal — DMCA / content-report body (European Portuguese, pt-PT). */
export function DmcaBodyPt() {
  return (
    <>
      <p className="text-muted-foreground">
        O PortugalFans é um diretório e não aloja qualquer conteúdo para
        adultos. Todas as fotografias e descrições remetem para informações
        publicamente disponíveis. Se pretender que o seu perfil seja removido ou
        comunicar uma violação de direitos de autor, utilize o formulário da
        página{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Contacto
        </Link>{" "}
        indicando na sua mensagem:
      </p>
      <ul className="mt-6 space-y-2 text-muted-foreground">
        <li>O URL do perfil no PortugalFans</li>
        <li>O motivo (titular do perfil, direitos de autor, outro)</li>
        <li>Uma prova de titularidade ou de identidade (se aplicável)</li>
        <li>O seu endereço de correio eletrónico de contacto</li>
      </ul>
      <p className="mt-6 text-muted-foreground">
        Os perfis são removidos em 48 horas após verificação do pedido.
      </p>
    </>
  );
}
