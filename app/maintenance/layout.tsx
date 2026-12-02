import Header from "../components/Header";
import DivisionJsonLd from "../components/DivisionJsonLd";
import Footer from "../components/Footer";
import BitrixWidget from "../components/BitrixWidget";

export default function MaintenanceLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <DivisionJsonLd brand="maintenance" name="Lukos Maintenance" description="Обслуживание и ремонт динамического оборудования на производстве" />
      <BitrixWidget brand="maintenance" />
      <Header brand="maintenance" />
      {children}
      <Footer brand="maintenance" />
    </>
  );
}
