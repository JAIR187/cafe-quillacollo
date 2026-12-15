import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { SectionTitle } from '../components/SectionTitle';
import { testimonials } from '../data/testimonials';

// Seção Testimonios — opiniones de clientes
export function Testimonials() {
  return (
    <section
      id="testimonios"
      className="py-20 px-4 bg-coffee-100 dark:bg-coffee-800"
    >
      <div className="max-w-6xl mx-auto">
        <SectionTitle
          eyebrow="Testimonios"
          title="Lo que dicen nuestros clientes"
          subtitle="Opiniones reales de quienes nos visitan."
        />

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-white dark:bg-coffee-900 rounded-2xl p-6 shadow-sm"
            >
              {/* Estrellas */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < t.rating
                        ? 'fill-accent-500 text-accent-500'
                        : 'text-coffee-300'
                    }`}
                  />
                ))}
              </div>

              <p className="text-coffee-700 dark:text-coffee-200 mb-4 italic">
                “{t.message}”
              </p>

              <div>
                <p className="font-semibold text-coffee-700 dark:text-coffee-100">
                  {t.name}
                </p>
                <p className="text-sm text-coffee-500 dark:text-coffee-300">
                  {t.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}