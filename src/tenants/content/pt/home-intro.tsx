import { Link } from "@tanstack/react-router";

/** Factual directory guidance. Inventory and locations are rendered by the roster. */
export function HomeIntroPt() {
  return (
    <>
      <p>
        {
          "OnlyFans Portugal no PortugalFans: um diretório independente com uma seleção de perfis públicos. Compare as contas por categoria, cidade indicada e preço, e consulte o perfil oficial para conhecer a oferta atual."
        }
      </p>
      <p>
        {
          "As páginas das cidades agrupam perfis pela localização registada. Uma localização não divulgada permanece por especificar. Também podem surgir perfis internacionais em destaque; uma ficha não comprova nacionalidade nem residência."
        }
      </p>
      <p>
        {
          "Os preços são indicativos e apresentados em dólares americanos (USD). Consulte a conta oficial antes de subscrever: preços e ofertas podem mudar. Um período experimental gratuito não é uma subscrição permanentemente gratuita; os extras podem ser pagos."
        }
      </p>
      <p>
        {
          "Consultar o diretório é gratuito e reservado a pessoas com 18 anos ou mais. As subscrições e os pagamentos são feitos na plataforma externa."
        }
      </p>
      <p className="flex flex-wrap gap-x-5 gap-y-2">
        <Link
          to="/add-profile"
          className="font-medium text-primary hover:underline"
        >
          {"Propor um perfil"}
        </Link>
        <Link to="/faq" className="font-medium text-primary hover:underline">
          {"Como funciona o diretório"}
        </Link>
        <Link to="/terms" className="font-medium text-primary hover:underline">
          {"Termos de utilização"}
        </Link>
      </p>
    </>
  );
}
