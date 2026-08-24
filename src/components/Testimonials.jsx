import React from 'react';
import { TESTIMONIALS } from '../data/testimonials';
import { Star, Sparkles, Quote } from 'lucide-react';

export const Testimonials = () => {
  return (
    <section className="py-24 bg-cream-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-soft/60 text-gold-dark text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Opiniones Reales</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-espresso-900 tracking-tight">
            Lo que dicen nuestras clientas
          </h2>

          <p className="text-espresso-700 text-sm sm:text-base">
            La satisfacción y sonrisa de quienes nos visitan es nuestra mayor recompensa.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="p-6 rounded-3xl bg-cream-50 border border-cream-300/80 shadow-soft-ambient flex flex-col justify-between h-full hover:border-gold/40 transition-all duration-300 relative group"
            >
              <Quote className="w-8 h-8 text-rose-soft absolute top-5 right-5 group-hover:text-gold-light transition-colors" />

              <div>
                {/* Rating Stars */}
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                </div>

                {/* Comment Text */}
                <p className="text-xs text-espresso-800 leading-relaxed italic mb-6">
                  "{item.comment}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="flex items-center gap-3 pt-4 border-t border-cream-200">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="w-10 h-10 rounded-full object-cover border border-gold/30"
                />
                <div>
                  <h4 className="text-xs font-bold text-espresso-900">{item.name}</h4>
                  <p className="text-[10px] text-gold-dark font-medium">{item.service}</p>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
