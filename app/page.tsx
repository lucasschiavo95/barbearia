import BotaoWhatsapp from "@/components/BotaoWhatsapp";
import Depoimentos from "@/components/Depoimentos";
import Equipe from "@/components/Equipe";
import FaixaPromocao from "@/components/FaixaPromocao";
import Footer from "@/components/Footer";
import Galeria from "@/components/Galeria";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Localizacao from "@/components/Localizacao";
import Perguntas from "@/components/Perguntas";
import Servicos from "@/components/Servicos";
import { linkWhatsapp } from "@/lib/links";
import { site } from "@/lib/site";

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
