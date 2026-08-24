/**
 * SERVICIOS DE MAGICSPA
 * Archivo modular para agregar, modificar o eliminar servicios fácilmente.
 */

export const CATEGORIES = [
  { id: 'todos', name: 'Todos los Servicios' },
  { id: 'unas', name: 'Uñas & Manicure' },
  { id: 'peluqueria', name: 'Peluquería & Cabello' },
  { id: 'belleza', name: 'Rostro & Belleza' }
];

export const SERVICES = [
  // --- UÑAS ---
  {
    id: 'manicure-tradicional',
    name: 'Manicure Tradicional',
    category: 'unas',
    description: 'Limpieza profunda, exfoliación, limado perfecto, masaje hidratante y esmaltado convencional de larga duración.',
    price: '$35.000',
    duration: '45 min',
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80&w=600',
    popular: false
  },
  {
    id: 'manicure-semipermanente',
    name: 'Manicure Semipermanente',
    category: 'unas',
    description: 'Cuidado completo de uñas con esmaltado en gel secado en lámpara UV/LED. Brillo impecable por más de 20 días.',
    price: '$65.000',
    duration: '60 min',
    image: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&q=80&w=600',
    popular: true
  },
  {
    id: 'unas-acrilico',
    name: 'Uñas en Acrílico Esculpidas',
    category: 'unas',
    description: 'Extensión y esculpido profesional de uñas en acrílico con acabados naturales o vanguardistas.',
    price: '$120.000',
    duration: '120 min',
    image: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&q=80&w=600',
    popular: true
  },
  {
    id: 'pedicure-clasico',
    name: 'Pedicure Clínico & Tradicional',
    category: 'unas',
    description: 'Tratamiento renovador de pies con retiro de durezas, exfoliación con sales minerales y esmaltado.',
    price: '$45.000',
    duration: '50 min',
    image: 'https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?auto=format&fit=crop&q=80&w=600',
    popular: false
  },
  {
    id: 'pedicure-spa',
    name: 'Pedicure Spa Deluxe',
    category: 'unas',
    description: 'Experiencia sensitiva con tina de hidromasaje, mascarilla nutritiva, chocolaterapia y masaje relajante.',
    price: '$80.000',
    duration: '75 min',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=600',
    popular: true
  },
  {
    id: 'disenos-personalizados',
    name: 'Nail Art & Diseños Personalizados',
    category: 'unas',
    description: 'Mano alzada, pedrería fina, efectos encapsulados, degradados ombré o lámina de oro a tu gusto.',
    price: 'Desde $20.000',
    duration: '30 min extra',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=600',
    popular: false
  },

  // --- PELUQUERÍA ---
  {
    id: 'corte-cabello',
    name: 'Corte de Cabello & Visagismo',
    category: 'peluqueria',
    description: 'Asesoría de imagen según tu forma de rostro, lavado con masaje capilar, corte estilizado y secado.',
    price: '$70.000',
    duration: '60 min',
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=600',
    popular: true
  },
  {
    id: 'cepillado-modelado',
    name: 'Cepillado & Ondas Glamour',
    category: 'peluqueria',
    description: 'Lavadocon champú orgánico, secado profesional con volumen y moldeado en ondas elegantes o liso perfecto.',
    price: '$45.000',
    duration: '45 min',
    image: 'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&q=80&w=600',
    popular: false
  },
  {
    id: 'peinados-eventos',
    name: 'Peinados de Novias & Eventos',
    category: 'peluqueria',
    description: 'Recogidos sofisticados, semirecogidos románticos y estilos de pasarela para momentos inolvidables.',
    price: '$130.000',
    duration: '90 min',
    image: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&q=80&w=600',
    popular: false
  },
  {
    id: 'coloracion-balayage',
    name: 'Coloración & Balayage Premium',
    category: 'peluqueria',
    description: 'Técnica de iluminaciones balayage, babylights o tinte completo con protectores de fibra capilar de alta gama.',
    price: '$250.000',
    duration: '180 min',
    image: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&q=80&w=600',
    popular: true
  },
  {
    id: 'tratamiento-hidratante',
    name: 'Tratamiento Repolarizador Capilar',
    category: 'peluqueria',
    description: 'Cauterización con queratina vegetal, ácido hialurónico y botox capilar para devolver brillo y vitalidad.',
    price: '$95.000',
    duration: '75 min',
    image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&q=80&w=600',
    popular: false
  },

  // --- BELLEZA ---
  {
    id: 'diseno-cejas-henna',
    name: 'Diseño de Cejas & Henna',
    category: 'belleza',
    description: 'Depilación con hilo o cera elástica, visagismo proporcional y pigmentación semipermanente con Henna.',
    price: '$40.000',
    duration: '40 min',
    image: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=600',
    popular: false
  },
  {
    id: 'pestanas-pelo-a-pelo',
    name: 'Extensión de Pestañas Pelo a Pelo',
    category: 'belleza',
    description: 'Pestañas ultraligeras efecto seda para una mirada expresiva, sofisticada y de apariencia 100% natural.',
    price: '$110.000',
    duration: '100 min',
    image: 'https://images.unsplash.com/photo-1583001809863-2882ff029746?auto=format&fit=crop&q=80&w=600',
    popular: true
  },
  {
    id: 'limpieza-facial-spa',
    name: 'Limpieza Facial Profunda Glow',
    category: 'belleza',
    description: 'Higienización con peeling ultrasónico, extracción de impurezas, alta frecuencia y mascarilla iluminadora.',
    price: '$120.000',
    duration: '75 min',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=600',
    popular: false
  }
];
