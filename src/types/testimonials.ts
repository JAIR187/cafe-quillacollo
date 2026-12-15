import type { Testimonial } from '../types';

// Testimonios de clientes (ficticios) - Comentarios basicmanete
export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'María Fernanda Quispe',
    role: 'Vecina de Quillacollo',
    message:
      'Las salteñas son idénticas a las de mi abuela. El ambiente es acogedor y el café pasankalla es único.',
    rating: 5,
  },
  {
    id: 't2',
    name: 'Carlos Mendoza',
    role: 'Turista de La Paz',
    message:
      'Vine por recomendación y el silpancho me conquistó. Atención excelente y precios justos.',
    rating: 5,
  },
  {
    id: 't3',
    name: 'Ana Belén Rojas',
    role: 'Estudiante universitaria',
    message:
      'Es mi lugar favorito para estudiar. El api con pastel y el wifi hacen la combinación perfecta.',
    rating: 4,
  },
];