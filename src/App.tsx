import { Navbar } from './components/Navbar';
import { WhatsAppButton } from './components/WhatsAppButton';
import { SectionTitle } from './components/SectionTitle';

// Esqueleto da página — seções completas virão na Fase 3
function App() {
  return (
    <div id="top" className="min-h-screen">
      <Navbar />

      {/* Espaço para compensar a navbar fixa */}
      <main className="pt-24 px-4 max-w-6xl mx-auto">
        <SectionTitle
          eyebrow="Bienvenidos"
          title="Café Quillacollo"
          subtitle="Ainda em desenvolvimento"
        />
      </main>

      <WhatsAppButton />
    </div>
  );
}

export default App;