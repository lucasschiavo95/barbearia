import Header from "@/components/Header";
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
