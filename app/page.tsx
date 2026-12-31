import Header from "@/components/Header";
import FaixaPromocao from "@/components/FaixaPromocao";
import { site } from "@/lib/site";
import { linkWhatsapp } from "@/lib/links";
import Hero from "@/components/Hero";
import Servicos from "@/components/Servicos";
import Equipe from "@/components/Equipe";
import Galeria from "@/components/Galeria";
import Depoimentos from "@/components/Depoimentos";
import Perguntas from "@/components/Perguntas";
import Localizacao from "@/components/Localizacao";
import Footer from "@/components/Footer";
import BotaoWhatsapp from "@/components/BotaoWhatsapp";

export default function Home() {
  return (
    <>
      {site.promocao && (
        <FaixaPromocao
          promocao={site.promocao}
          fuso={site.fusoHorario}
          link={linkWhatsapp(site, site.promocao.mensagemWhatsapp)}
        />
      )}
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <Servicos />
        <Equipe />
        <Galeria />
        <Depoimentos />
        <Perguntas />
        <Localizacao />
      </main>
      <Footer />
      <BotaoWhatsapp />
    </>
  );
}
