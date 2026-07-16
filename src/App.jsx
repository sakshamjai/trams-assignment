import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Team from './components/Team/Team';
import BetterTomorrow from './components/BetterTomorrow/BetterTomorrow';
import Services from './components/Services/Services';
import Offer from './components/Offer/Offer';
import Testimonials from './components/Testimonials/Testimonials';
import Newsletter from './components/Newsletter/Newsletter';
import Footer from './components/Footer/Footer';

const App = () => {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Team />
        <BetterTomorrow />
        <Services />
        <Offer />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
};

export default App;
