import { motion } from 'framer-motion';
import { SectionTitle } from '../components/SectionTitle';

// Seção Sobre — história e diferenciais do café
export function About() {
  return (
    <section id="sobre" className="py-20 px-4 max-w-6xl mx-auto">
      <SectionTitle
        eyebrow="Nuestra Historia"
        title="Un rincón de Cochabamba"
        subtitle="Café Quillacollo nace del amor por la gastronomía valluna y el deseo de compartirla con locales y visitantes."
      />

      <div className="grid md:grid-cols-2 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-4 text-coffee-700 dark:text-coffee-200"
        >
          <p>
            En el corazón de Quillacollo, abrimos nuestras puertas para ofrecer
            lo mejor de la cocina cochabambina: salteñas jugosas, silpancho
            generoso, api caliente y café de altura.
          </p>
          <p>
            Cada plato es preparado con ingredientes locales y recetas
            familiares que han pasado de generación en generación.
          </p>
          <p>
            Somos un espacio para compartir, estudiar, conversar y disfrutar.
            ¡Te esperamos!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <img
            src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&q=80"
            alt="Interior del café"
            className="rounded-2xl shadow-lg w-full h-80 object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}