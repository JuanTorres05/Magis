import React from 'react';
import { Sparkles, Heart, Feather, Award } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

export const About = () => {
  return (
    <section id="nosotros" className="py-24 bg-cream-200/40 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Double-Bezel Image Layout */}
          <div className="lg:col-span-6 relative">
            <div className="p-3.5 rounded-[2.5rem] bg-gradient-to-tr from-cream-300 via-rose-soft/40 to-cream-100 border border-gold/20 shadow-soft-ambient">
              <div className="rounded-[calc(2.5rem-0.75rem)] overflow-hidden aspect-[4/3] relative bg-espresso-900">
                <img
                  src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=1000"
                  alt="Instalaciones y equipo de atención en MagicSpa"
                  className="w-full h-full object-cover"
                />
                
                {/* Floating Glass Pill Card */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-cream-100/90 backdrop-blur-md border border-cream-300/60 shadow-lg flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center text-gold-dark shrink-0">
                    <Heart className="w-5 h-5 fill-gold-dark" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-espresso-900">Atención Personalizada</h4>
                    <p className="text-[11px] text-espresso-700">Nos tomamos el tiempo para escuchar lo que deseas.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative Content */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-soft/60 text-gold-dark text-xs font-semibold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Nuestra Filosofía</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-espresso-900 tracking-tight leading-tight">
              Un espacio diseñado para ti
            </h2>

            <p className="text-espresso-700 text-sm sm:text-base leading-relaxed">
              En <strong>{SITE_CONFIG.SPA_NAME}</strong> creemos que el cuidado personal es mucho más que un tratamiento estético; es un ritual de desconexión, amor propio y renovación interior.
            </p>

            <p className="text-espresso-700 text-sm sm:text-base leading-relaxed">
              Hemos conceptualizado cada rincón pensando en tu comodidad absoluta. Desde la música suave y la aromaterapia hasta la selección rigurosa de esmaltes, tintes y productos capilares de alta gama libres de químicos agresivos.
            </p>

            {/* Feature Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              
              <div className="p-4 rounded-2xl bg-cream-50 border border-cream-300/60 flex items-start gap-3">
                <div className="p-2 rounded-xl bg-rose-soft text-gold-dark shrink-0">
                  <Feather className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-espresso-900 mb-1">Ambiente Relajante</h4>
                  <p className="text-[11px] text-espresso-700">Música suave, aromas calmantes y bebidas de cortesía.</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-cream-50 border border-cream-300/60 flex items-start gap-3">
                <div className="p-2 rounded-xl bg-rose-soft text-gold-dark shrink-0">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-espresso-900 mb-1">Insumos de Alta Gama</h4>
                  <p className="text-[11px] text-espresso-700">Productos profesionales que garantizan tu salud y cuidado.</p>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
