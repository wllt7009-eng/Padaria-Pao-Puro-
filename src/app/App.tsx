import { Hero } from './components/Hero';
import { Products } from './components/Products';
import { About } from './components/About';
import { Differentials } from './components/Differentials';
import { Location } from './components/Location';
import { WhatsAppButton } from './components/WhatsAppButton';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen">
      <Hero />
      <Products />
      <About />
      <Differentials />
      <Location />
      <WhatsAppButton />
      <Footer />
    </div>
  );
}
