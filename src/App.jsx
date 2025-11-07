import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Portfolio from './components/Portfolio';
import ContactForm from './components/ContactForm';
import  {Toaster} from 'react-hot-toast';
function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <About />
      <Testimonials />
      <Portfolio />
      <ContactForm />
      <Toaster position="top-right"  />
    </>
  );
}

export default App;
