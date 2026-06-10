import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import HeroImages from "./components/HeroImages";
import Services from "./components/Servies";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";
import SectionsLayout from "./components/InfoSectionsLayout";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <HeroImages />
      <SectionsLayout />
      <Services />
      <Testimonials />
      <Footer />
    </>
  );
}

export default App;