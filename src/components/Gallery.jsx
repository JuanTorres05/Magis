import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/gallery';
import { LightboxModal } from './LightboxModal';
import { Sparkles, Maximize2 } from 'lucide-react';

export const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeFilter, setActiveFilter] = useState('Todos');

  const filters = ['Todos', 'Uñas', 'Peluquería', 'Tratamientos', 'Instalaciones'];

  const filteredItems = activeFilter === 'Todos'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  return (
    <section id="galeria" className="py-24 bg-cream-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-soft/60 text-gold-dark text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Portafolio de Resultados</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-espresso-900 tracking-tight">
            Nuestro trabajo
          </h2>

          <p className="text-espresso-700 text-sm sm:text-base">
            Una muestra visual del amor, la dedicación y el detalle que imprimimos en cada diseño de uñas, corte, peinado e instalación.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2 pt-4">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 ${
                  activeFilter === filter
                    ? 'bg-espresso-900 text-cream-100 shadow-md'
                    : 'bg-cream-200 text-espresso-800 hover:bg-rose-soft'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedImage(item)}
              className="group relative rounded-3xl overflow-hidden bg-cream-200 border border-cream-300/80 cursor-pointer shadow-soft-ambient hover:shadow-card-hover transition-all duration-500"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />

                {/* Gradient Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-espresso-900/80 via-espresso-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-left">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gold-light mb-1">
                    {item.category}
                  </span>
                  <h4 className="font-serif text-lg font-bold text-cream-50 leading-snug">
                    {item.title}
                  </h4>
                  <div className="mt-3 inline-flex items-center text-xs font-medium text-cream-200">
                    <Maximize2 className="w-3.5 h-3.5 mr-1" />
                    <span>Ampliar imagen</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal Component */}
      <LightboxModal
        item={selectedImage}
        onClose={() => setSelectedImage(null)}
      />
    </section>
  );
};
