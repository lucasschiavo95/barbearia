import { site, linkWhatsapp } from "@/site.config";

export default function Header() {
  return (
    <header className="header">
      <div className="container header-conteudo">
        <a href="#inicio" className="logo">{site.nome}</a>
        <nav className="nav">
          <a href="#servicos">Serviços</a>
          <a href="#galeria">Galeria</a>
          <a href="#localizacao">Onde estamos</a>
          <a href={linkWhatsapp()} className="botao botao-pequeno" target="_blank" rel="noopener noreferrer">
            Agendar
          </a>
        </nav>
      </div>
    </header>
  );
}
