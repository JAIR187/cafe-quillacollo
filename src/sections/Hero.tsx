import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { businessInfo } from '../data/business';

// Seção Hero — primeira impressão da página
export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Imagem de fundo com overlay escuro para legibilidade */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1600&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-coffee-900/60" />

      {/* Conteúdo */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center px-4 max-w-3xl"
      >
        <h1 className="text-5xl md:text-7xl font-display font-bold text-coffee-50 mb-4">
          {businessInfo.name}
        </h1>
        <p className="text-xl md:text-2xl text-coffee-100 mb-8">
          {businessInfo.tagline}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#menu"
            className="px-6 py-3 rounded-full bg-accent-500 text-white font-semibold hover:bg-accent-500/90 transition"
          >
            Ver Menú
          </a>
          <a
            href={`https://wa.me/${businessInfo.whatsapp}?text=${encodeURIComponent(
              'Hola, quiero hacer una reserva en Café Quillacollo'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-full border-2 border-coffee-50 text-coffee-50 font-semibold hover:bg-coffee-50 hover:text-coffee-900 transition"
          >
            Reservar por WhatsApp
          </a>
        </div>
      </motion.div>

      {/* Indicador de scroll */}
      <motion.a
        href="#sobre"
        aria-label="Bajar a la sección Sobre"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-coffee-50"
      >
        <ArrowDown className="w-6 h-6" />
      </motion.a>
    </section>
  );
}