import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, ArrowRight, Sparkles, Star, ShieldCheck, HeartHandshake } from 'lucide-react';
import { openWhatsAppGeneralQuery } from '../utils/whatsapp';
import { SITE_CONFIG } from '../config/site';

export const Hero = () => {
  return (
    <section className="relative min-h-[92dvh] pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden flex items-center bg-noise">
      
      {/* Background Decorative Mesh Orbs */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-rose-soft/40 rounded-full blur-3xl pointer-events-none -z-10 animate-float-slow" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-gold-light/20 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headlines & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6 text-left">
            
            {/* Eyebrow Tag */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-light border border-rose-accent/40 text-gold-dark text-xs font-semibold uppercase tracking-widest shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-gold animate-spin-slow" />
              <span>Experiencia Premium de Spa & Peluquería</span>
            </div>

            {/* Main Heading */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-espresso-900 leading-[1.12]">
              Tu momento de <span className="italic font-normal text-gold-gradient">belleza</span> comienza aquí
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-espresso-700 font-normal max-w-2xl leading-relaxed">
              Cuida de ti, relájate y descubre una experiencia exclusiva diseñada para consentirte. Servicios de manicure, pedicure, estilismo capilar y cuidado facial en un santuario de elegancia.
            </p>

            {/* CTAs Group */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
              
              {/* Primary WhatsApp CTA */}
              <button
                onClick={() => openWhatsAppGeneralQuery("Hola, me gustaría agendar una cita en MagicSpa directamente por WhatsApp.")}
                className="group relative inline-flex items-center justify-center px-8 py-4 rounded-full bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-600 text-white font-medium text-sm sm:text-base shadow-xl shadow-emerald-500/20 hover:shadow-emerald-500/35 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
              >
                <MessageCircle className="w-5 h-5 mr-2.5 transition-transform group-hover:rotate-12" />
                <span>Agendar Cita por WhatsApp</span>
              </button>

              {/* Secondary Services Page Link */}
              <Link
                to="/servicios"
                className="inline-flex items-center justify-center px-7 py-4 rounded-full bg-cream-50 border border-cream-300/80 text-espresso-900 font-medium text-sm sm:text-base hover:bg-rose-light hover:border-rose-accent transition-all duration-300 shadow-sm"
              >
                <span>Ver Servicios</span>
                <ArrowRight className="w-4 h-4 ml-2 text-gold-dark" />
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="pt-8 border-t border-cream-300/50 grid grid-cols-3 gap-4 w-full max-w-lg text-center sm:text-left">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-rose-soft/60 flex items-center justify-center text-gold-dark shrink-0">
                  <Star className="w-4 h-4 fill-gold text-gold" />
                </div>
                <div>
                  <p className="text-xs font-bold text-espresso-900">4.9 / 5.0</p>
                  <p className="text-[10px] text-espresso-700">Satisfacción</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-rose-soft/60 flex items-center justify-center text-gold-dark shrink-0">
                  <ShieldCheck className="w-4 h-4 text-gold-dark" />
                </div>
                <div>
                  <p className="text-xs font-bold text-espresso-900">100% Higiene</p>
                  <p className="text-[10px] text-espresso-700">Esterilización</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-rose-soft/60 flex items-center justify-center text-gold-dark shrink-0">
                  <HeartHandshake className="w-4 h-4 text-gold-dark" />
                </div>
                <div>
                  <p className="text-xs font-bold text-espresso-900">Personalizado</p>
                  <p className="text-[10px] text-espresso-700">Atención VIP</p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: High-End Floating Image Composition (Double-Bezel) */}
          <div className="lg:col-span-5 relative flex justify-center">
            
            {/* Outer Hardware Shell */}
            <div className="relative w-full max-w-md lg:max-w-none p-3 rounded-[2.5rem] bg-gradient-to-b from-cream-200 via-rose-light/50 to-cream-300/40 border border-gold/20 shadow-soft-ambient">
              
              {/* Inner Core Container */}
              <div className="relative rounded-[calc(2.5rem-0.75rem)] overflow-hidden bg-espresso-900 aspect-[4/5] shadow-inner">
                <img
                  src="https://images.unsplash.com/photo-1560750588-73207b1ef5b8?auto=format&fit=crop&q=80&w=1000"
                  alt="Experiencia de spa de uñas y peluquería en MagicSpa"
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-1000"
                />

                {/* Gradient Overlay for Readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-espresso-900/80 via-transparent to-transparent" />

                {/* Floating Glass Badge inside Hero Photo */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-cream-50/90 backdrop-blur-md border border-cream-200/80 shadow-lg flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-rose-soft flex items-center justify-center text-gold-dark font-serif font-bold text-lg">
                      M
                    </div>
                    <div>
                      <p className="text-xs font-bold text-espresso-900">{SITE_CONFIG.SPA_NAME}</p>
                      <p className="text-[11px] text-gold-dark font-medium">Uñas • Estilismo • Estética</p>
                    </div>
                  </div>

                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-semibold bg-emerald-100 text-emerald-800">
                    Abierto Hoy
                  </span>
                </div>

              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
