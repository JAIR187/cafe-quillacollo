import { motion } from 'framer-motion';
import { SectionTitle } from '../components/SectionTitle';
import { galleryImages } from '../data/gallery';

// Seção Galería — grid de fotos con efecto hover
export function Gallery() {
  return (
    <section id="galeria" className="py-20 px-4 max-w-6xl mx-auto">
      <SectionTitle
        eyebrow="Galería"
        title="Nuestro espacio"
        subtitle="Un vistazo a lo que te espera en Café Quillacollo."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {galleryImages.map((img, index) => (
          <motion.figure
            key={img.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="relative overflow-hidden rounded-2xl group"
          >
            <img
              src={img.src}
              alt={img.alt}
              loading="lazy"
              className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
            />
            {img.caption && (
              <figcaption className="absolute inset-0 bg-coffee-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <span className="text-coffee-50 font-semibold">
                  {img.caption}
                </span>
              </figcaption>
            )}
          </motion.figure>
        ))}
      </div>
    </section>
  );
}