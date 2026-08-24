import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES } from '../data/services';
import { ServiceCard } from './ServiceCard';
import { Sparkles, ArrowRight } from 'lucide-react';

export const FeaturedServices = ({ cart = [], onToggleCart }) => {
  // Filter popular services for Home page preview
  const popularServices = SERVICES.filter((s) => s.popular).slice(0, 3);
  const cartServiceIds = cart.map((s) => s.id);

  return (
    <section className="py-24 bg-cream-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3 text-left max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-soft/60 text-gold-dark text-xs font-semibold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Lo Más Solicitado</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-espresso-900 tracking-tight">
              Servicios Destacados
            </h2>

            <p className="text-espresso-700 text-sm sm:text-base">
              Descubre nuestras experiencias más aclamadas por nuestras clientas. Agrega tus favoritas directamente a tu cita.
            </p>
          </div>

          <Link
            to="/servicios"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-cream-200 hover:bg-gold hover:text-white text-espresso-900 font-semibold text-xs transition-all duration-300 shadow-sm self-start md:self-auto"
          >
            <span>Ver todos los servicios ({SERVICES.length})</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Featured Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {popularServices.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              isInCart={cartServiceIds.includes(service.id)}
              onToggleCart={onToggleCart}
            />
          ))}
        </div>

        {/* Bottom Link to Full Catalog */}
        <div className="text-center pt-12">
          <Link
            to="/servicios"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gold-dark hover:text-espresso-900 transition-colors"
          >
            <span>Explorar menú completo de Uñas, Peluquería & Estética</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
};
