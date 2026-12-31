import { linkInstagram, linkWhatsapp } from "@/lib/links";
import { site } from "@/lib/site";
import LinkWhatsapp from "./LinkWhatsapp";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p className="footer-nome">{site.nome}</p>
        <p>
          {site.endereco.rua} · {site.endereco.bairro}, {site.endereco.cidade} - {site.endereco.estado}
        </p>
        <p className="footer-links">
          <LinkWhatsapp href={linkWhatsapp(site)} origem="rodape">
            WhatsApp
          </LinkWhatsapp>
          {site.instagram && (
            <a href={linkInstagram(site.instagram)} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          )}
        </p>
        <p>
          © {new Date().getFullYear()} {site.nome}. Todos os direitos reservados.
        </p>
        {site.avisoPortfolio && <p className="aviso-portfolio">{site.avisoPortfolio}</p>}
      </div>
    </footer>
  );
}
