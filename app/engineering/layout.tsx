import Header from "../components/Header";
import DivisionJsonLd from "../components/DivisionJsonLd";
import Footer from "../components/Footer";
import CTAConsultation from "../components/CTAConsultation";
import BitrixWidget from "../components/BitrixWidget";

export default function EngineeringLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <DivisionJsonLd brand="engineering" name="Lukos Engineering" description="Техническое обследование и дефектоскопия" />
      <BitrixWidget brand="engineering" />
      <Header brand="engineering" />
      {children}
      <CTAConsultation />
      <Footer brand="engineering" />
    </>
  );
}
