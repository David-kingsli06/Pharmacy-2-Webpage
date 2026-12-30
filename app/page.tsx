import { Bioavailable } from "./components/Bioavailable";
import { Exposed } from "./components/Exposed";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Intro } from "./components/Intro";
import { Products } from "./components/Products";
import { Trusted } from "./components/Trusted";

export default function Home() {
  return (
    <>
      <main className="flex-1">
        <Hero />
        <Intro />
        <Exposed />
        <Bioavailable />
        <Products />
        <Trusted />
      </main>
      <Footer />
    </>
  );
}
