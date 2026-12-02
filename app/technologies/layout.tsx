import Header from "../components/Header";
import DivisionJsonLd from "../components/DivisionJsonLd";
import Footer from "../components/Footer";
import BitrixWidget from "../components/BitrixWidget";

export default function TechnologiesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <DivisionJsonLd brand="technologies" name="Lukos Technologies" description="Поставка серверного и сетевого оборудования" />
      <BitrixWidget brand="technologies" />
      <Header brand="technologies" />
      {children}
      <Footer brand="technologies" />
    </>
  );
}
