import { Navbar } from './components/Navbar';
import { WhatsAppButton } from './components/WhatsAppButton';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Menu } from './sections/Menu';

// Página principal — seções montadas na ordem
function App() {
  return (
    <div id="top" className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Menu />
      </main>
      <WhatsAppButton />
    </div>
  );
}

export default App;