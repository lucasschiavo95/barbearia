import { linkWhatsapp } from "@/lib/links";
import { site } from "@/lib/site";
import LinkWhatsapp from "./LinkWhatsapp";
import MenuCelular from "./MenuCelular";

export type ItemMenu = { href: string; texto: string };

export function itensMenu(): ItemMenu[] {
  return [
    { href: "#servicos", texto: "Serviços" },
    ...(site.equipe?.length ? [{ href: "#equipe", texto: "Equipe" }] : []),
    ...(site.galeria.length ? [{ href: "#galeria", texto: "Galeria" }] : []),
    ...(site.perguntas?.length ? [{ href: "#perguntas", texto: "Dúvidas" }] : []),
    { href: "#localizacao", texto: "Onde estamos" },
  ];
}

export default function Header() {
  const itens = itensMenu();
  const agendar = linkWhatsapp(site);

  return (
    <header className="header">
      <div className="container header-conteudo">
        <a href="#inicio" className="logo">
          {site.nome}
        </a>
        <nav className="nav" aria-label="Principal">
          {itens.map((i) => (
            <a key={i.href} href={i.href}>
              {i.texto}
            </a>
          ))}
          <LinkWhatsapp href={agendar} origem="cabecalho" className="botao botao-pequeno">
            Agendar
          </LinkWhatsapp>
        </nav>
        <MenuCelular itens={itens} linkAgendar={agendar} />
      </div>
    </header>
  );
}
