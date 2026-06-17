import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/ServicesSection";
import WhyChooseUs from "./components/WhyChooseUs";
import BookingForm from "./components/BookingForm";

import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <WhyChooseUs />
      <BookingForm />

      <Footer />
    </>
  );
}

export default App;