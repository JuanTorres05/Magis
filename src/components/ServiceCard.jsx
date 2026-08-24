import React from 'react';
import { Clock, Check, Plus, Sparkles } from 'lucide-react';

export const ServiceCard = ({ service, isInCart, onToggleCart }) => {
  const { id, name, category, description, price, duration, image, popular } = service;

  return (
    <div className={`group relative p-2.5 rounded-3xl bg-cream-50 border transition-all duration-500 flex flex-col justify-between h-full ${
      isInCart 
        ? 'border-gold ring-2 ring-gold/20 shadow-card-hover bg-rose-soft/10' 
        : 'border-cream-300/60 hover:border-gold/40 shadow-soft-ambient hover:shadow-card-hover'
    }`}>
      
      {/* Top Image Box */}
      <div className="relative rounded-[1.25rem] overflow-hidden aspect-[4/3] mb-4 bg-cream-200">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
          loading="lazy"
        />

        {/* Category Badge */}
        <div className="absolute top-3 left-3 bg-cream-100/90 backdrop-blur-md px-3 py-1 rounded-full border border-cream-200 text-[11px] font-semibold text-espresso-800 tracking-wide">
          {category === 'unas' ? 'Uñas' : category === 'peluqueria' ? 'Peluquería' : 'Belleza'}
        </div>

        {/* Popular Tag */}
        {popular && (
          <div className="absolute top-3 right-3 bg-gradient-to-r from-gold to-gold-dark text-white px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase flex items-center gap-1 shadow-md">
            <Sparkles className="w-3 h-3" />
            <span>Popular</span>
          </div>
        )}

        {/* Price Tag Overlay */}
        <div className="absolute bottom-3 right-3 bg-espresso-900/90 backdrop-blur-md text-gold-light px-3.5 py-1.5 rounded-full text-xs font-bold shadow-lg border border-gold/20">
          {price}
        </div>
      </div>

      {/* Content Area */}
      <div className="px-2 flex flex-col flex-grow justify-between space-y-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-espresso-700 mb-1.5">
            <Clock className="w-3.5 h-3.5 text-gold-dark" />
            <span>{duration}</span>
          </div>

          <h3 className="font-serif text-xl font-bold text-espresso-900 group-hover:text-gold-dark transition-colors leading-snug">
            {name}
          </h3>

          <p className="text-xs text-espresso-700 mt-2 line-clamp-3 leading-relaxed">
            {description}
          </p>
        </div>

        {/* Toggle Cart Action Button */}
        <div className="pt-2">
          <button
            onClick={() => onToggleCart(service)}
            className={`w-full py-3 px-4 rounded-2xl font-semibold text-xs transition-all duration-300 flex items-center justify-center gap-2 ${
              isInCart
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20 hover:bg-emerald-700'
                : 'bg-cream-200/80 hover:bg-gold hover:text-white text-espresso-900 group-hover:shadow-md'
            }`}
          >
            {isInCart ? (
              <>
                <Check className="w-4 h-4 stroke-[3]" />
                <span>Añadido a mi Cita</span>
              </>
            ) : (
              <>
                <Plus className="w-4 h-4 text-gold-dark group-hover:text-white" />
                <span>Agregar a mi Cita</span>
              </>
            )}
          </button>
        </div>
      </div>

    </div>
  );
};
