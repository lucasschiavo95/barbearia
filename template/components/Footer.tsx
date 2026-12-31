import { site } from "@/site.config";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>
          © {new Date().getFullYear()} {site.nome}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
