import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES, SERVICES } from '../data/services';
import { ServiceCard } from './ServiceCard';
import { Sparkles, ArrowRight } from 'lucide-react';

export const Services = ({ cart = [], onToggleCart }) => {
  const [activeCategory, setActiveCategory] = useState('todos');

  const filteredServices = activeCategory === 'todos' 
    ? SERVICES 
    : SERVICES.filter(service => service.category === activeCategory);

  const cartServiceIds = cart.map(s => s.id);

  return (
    <section className="py-24 bg-cream-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-soft/50 text-gold-dark text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Selección Múltiple Disponible</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-espresso-900 tracking-tight">
            Nuestros Servicios
          </h2>

          <p className="text-espresso-700 text-sm sm:text-base leading-relaxed">
            Puedes seleccionar más de un servicio para tu cita. Agrega las experiencias de manicure, pedicure o estilismo que deseas combinar.
          </p>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2 pt-6">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 ${
                  activeCategory === cat.id
                    ? 'bg-espresso-900 text-cream-100 shadow-md shadow-espresso-900/10 scale-105'
                    : 'bg-cream-200/80 text-espresso-800 hover:bg-rose-soft/60 hover:text-gold-dark'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              isInCart={cartServiceIds.includes(service.id)}
              onToggleCart={onToggleCart}
            />
          ))}
        </div>

        {/* Floating Cart Indicator Bar if items selected */}
        {cart.length > 0 && (
          <div className="sticky bottom-6 mt-12 z-30 max-w-xl mx-auto p-4 rounded-full bg-espresso-900/95 backdrop-blur-xl border border-gold/40 text-cream-100 shadow-2xl flex items-center justify-between animate-in slide-in-from-bottom-4">
            <div className="flex items-center gap-3 pl-2">
              <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center text-gold-light font-bold text-sm border border-gold/30">
                {cart.length}
              </div>
              <div className="text-left">
                <p className="text-xs font-bold text-cream-50">
                  {cart.length === 1 ? '1 Servicio seleccionado' : `${cart.length} Servicios seleccionados`}
                </p>
                <p className="text-[11px] text-gold-light">Listos para agendar</p>
              </div>
            </div>

            <Link
              to="/agendamiento"
              className="px-6 py-2.5 rounded-full bg-gradient-to-r from-gold via-gold-light to-gold text-espresso-900 font-bold text-xs hover:scale-105 transition-transform flex items-center gap-1.5 shadow-md"
            >
              <span>Ir a Agendar</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}

      </div>
    </section>
  );
};
