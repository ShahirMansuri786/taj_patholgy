import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Services from "./components/Services/Services";
import WhyChooseUs from "./components/WhyChooseUs/WhyChooseUs";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import TestCarousel from "./components/TestCarousel/TestCarousel";
import Team from "./components/Team/Team";

function App() {
  return (
    <>
      <Hero />
      {/* <About /> */}
      <Services />
      <TestCarousel />
      <WhyChooseUs />
      <Team/>
      <Contact />
      <Footer />
    </>
  );
}

export default App;