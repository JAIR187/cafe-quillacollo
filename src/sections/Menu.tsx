import { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionTitle } from '../components/SectionTitle';
import { menuCategories } from '../data/menu';

// Seção Menú — categorías con tabs y tarjetas de platos
export function Menu() {
  const [activeId, setActiveId] = useState(menuCategories[0].id);
  const activeCategory =
    menuCategories.find((c) => c.id === activeId) ?? menuCategories[0];

  return (
    <section
      id="menu"
      className="py-20 px-4 bg-coffee-100 dark:bg-coffee-800"
    >
      <div className="max-w-6xl mx-auto">
        <SectionTitle
          eyebrow="Nuestro Menú"
          title="Sabores de la tierra"
          subtitle="Platos típicos, bebidas tradicionales y postres caseros."
        />

        {/* Tabs de categorías */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {menuCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveId(cat.id)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition ${
                activeId === cat.id
                  ? 'bg-coffee-500 text-white'
                  : 'bg-white text-coffee-700 hover:bg-coffee-200 dark:bg-coffee-700 dark:text-coffee-100'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Descripción de la categoría activa */}
        <p className="text-center text-coffee-600 dark:text-coffee-200 mb-8">
          {activeCategory.description}
        </p>

        {/* Grid de items */}
        <motion.div
          key={activeCategory.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {activeCategory.items.map((item) => (
            <div
              key={item.id}
              className="bg-white dark:bg-coffee-900 rounded-2xl p-5 shadow-sm hover:shadow-md transition flex flex-col"
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <h3 className="font-display font-bold text-lg text-coffee-700 dark:text-coffee-100">
                  {item.name}
                </h3>
                {item.featured && (
                  <span className="text-xs font-semibold px-2 py-1 rounded-full bg-accent-500/10 text-accent-500">
                    Popular
                  </span>
                )}
              </div>
              <p className="text-sm text-coffee-600 dark:text-coffee-200 flex-1">
                {item.description}
              </p>
              <p className="mt-4 font-bold text-coffee-500 dark:text-coffee-300">
                Bs {item.price}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}