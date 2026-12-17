import Header from "@/components/Header";
import { Effects, Starfield } from "@/components/Effects";
import {
  About, Band, Cuisine, Feast, Footer, Hero, Masterpieces,
  PrivateDining, Reserve, Reviews, Room, Signatures, TaleSoFar,
} from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Starfield />
      <Header />
      <main>
        <Hero />
        <About />
        <Masterpieces />
        <Band />
        <Cuisine />
        <Feast />
        <Signatures />
        <TaleSoFar />
        <Room />
        <Reviews />
        <PrivateDining />
        <Reserve />
      </main>
      <Footer />
      <Effects />
    </>
  );
}
