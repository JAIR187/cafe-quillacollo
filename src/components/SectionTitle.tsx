import { motion } from 'framer-motion';

interface SectionTitleProps {
  eyebrow?: string; // texto pequeno acima do título (ex.: "NUESTRO MENÚ")
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

// Título padronizado para as seções da página
export function SectionTitle({
  eyebrow,
  title,
  subtitle,
  align = 'center',
}: SectionTitleProps) {
  const alignment = align === 'center' ? 'text-center items-center' : 'text-left items-start';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
      className={`flex flex-col gap-2 mb-10 ${alignment}`}
    >
      {eyebrow && (
        <span className="text-xs font-semibold tracking-widest uppercase text-accent-500">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl font-display font-bold text-coffee-700 dark:text-coffee-100">
        {title}
      </h2>
      {subtitle && (
        <p className="max-w-2xl text-coffee-600 dark:text-coffee-200">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}