import type { MenuCategory } from '../types';

// Menu do café — categorias e itens em espanhol (es-BO)
export const menuCategories: MenuCategory[] = [
  {
    id: 'desayunos',
    name: 'Desayunos',
    description: 'Para empezar el día con energía',
    items: [
      {
        id: 'saltena',
        name: 'Salteña',
        description: 'Jugosa salteña cochabambina con carne, papa y huevo.',
        price: 8,
        featured: true,
      },
      {
        id: 'api-pastel',
        name: 'Api con Pastel',
        description: 'Api caliente de maíz morado acompañado de pastel de queso.',
        price: 10,
        featured: true,
      },
      {
        id: 'sandwich',
        name: 'Sándwich de Chola',
        description: 'Pan artesanal con pernil de cerdo y salsa criolla.',
        price: 12,
      },
      {
        id: 'tucumana',
        name: 'Tucumana',
        description: 'Empanada frita típica de Tucumán con carne y especias.',
        price: 7,
      },
    ],
  },
  {
    id: 'almuerzos',
    name: 'Almuerzos',
    description: 'Platos típicos de Cochabamba',
    items: [
      {
        id: 'silpancho',
        name: 'Silpancho',
        description: 'Clásico cochabambino: arroz, papa, carne empanizada y huevo.',
        price: 25,
        featured: true,
      },
      {
        id: 'pique-macho',
        name: 'Pique Macho',
        description: 'Carne de res, papas fritas, cebolla, locoto y huevo.',
        price: 35,
        featured: true,
      },
      {
        id: 'chairo',
        name: 'Chairo',
        description: 'Sopa andina con chuño, trigo, carne y verduras.',
        price: 18,
      },
      {
        id: 'fricase',
        name: 'Fricase',
        description: 'Sopa de cerdo con mote y especias tradicionales.',
        price: 20,
      },
    ],
  },
  {
    id: 'bebidas',
    name: 'Bebidas',
    description: 'Cafés, jugos y bebidas tradicionales',
    items: [
      {
        id: 'cafe-pasankalla',
        name: 'Café Pasankalla',
        description: 'Café de altura con maíz pasankalla tostado.',
        price: 12,
        featured: true,
      },
      {
        id: 'jugo-tumbo',
        name: 'Jugo de Tumbo',
        description: 'Jugo natural de tumbo, refrescante y local.',
        price: 8,
      },
      {
        id: 'api-blanco',
        name: 'Api Blanco',
        description: 'Api de maíz blanco con canela.',
        price: 7,
      },
      {
        id: 'chicha',
        name: 'Chicha Morada',
        description: 'Bebida tradicional de maíz morado.',
        price: 6,
      },
    ],
  },
  {
    id: 'postres',
    name: 'Postres',
    description: 'Dulces caseros para cerrar la comida',
    items: [
      {
        id: 'pastel-queso',
        name: 'Pastel de Queso',
        description: 'Pastel horneado de queso con masa crocante.',
        price: 9,
        featured: true,
      },
      {
        id: 'buñuelo',
        name: 'Buñuelo',
        description: 'Buñuelo frito con miel de caña.',
        price: 6,
      },
      {
        id: 'gelatina',
        name: 'Gelatina de Leche',
        description: 'Gelatina casera de leche con canela.',
        price: 5,
      },
      {
        id: 'torta-tres-leches',
        name: 'Torta Tres Leches',
        description: 'Clásica torta tres leches con merengue.',
        price: 14,
      },
    ],
  },
];