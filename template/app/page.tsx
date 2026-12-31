import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Servicos from "@/components/Servicos";
import Galeria from "@/components/Galeria";
import Depoimentos from "@/components/Depoimentos";
import Localizacao from "@/components/Localizacao";
import Footer from "@/components/Footer";
import BotaoWhatsapp from "@/components/BotaoWhatsapp";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Servicos />
        <Galeria />
        <Depoimentos />
        <Localizacao />
      </main>
      <Footer />
      <BotaoWhatsapp />
    </>
  );
}
