import React from 'react';
import { MapPin, Clock, Phone, MessageCircle, Instagram, Facebook, Sparkles, Navigation } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { openWhatsAppGeneralQuery } from '../utils/whatsapp';

export const Contact = () => {
  return (
    <section id="contacto" className="py-24 bg-cream-200/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-soft/60 text-gold-dark text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Ubicación & Atención</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-espresso-900 tracking-tight">
            Visítanos
          </h2>

          <p className="text-espresso-700 text-sm sm:text-base">
            Estamos listas para recibirte. Agenda tu cita previa para garantizar tu espacio exclusivo.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Contact Cards & Details */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            {/* Address Card */}
            <div className="p-6 rounded-3xl bg-cream-50 border border-cream-300 shadow-soft-ambient space-y-4">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-rose-soft text-gold-dark shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-espresso-900 mb-1">Dirección del Spa</h3>
                  <p className="text-xs text-espresso-700 leading-relaxed">{SITE_CONFIG.ADDRESS}</p>
                  <p className="text-xs text-gold-dark font-semibold mt-1">{SITE_CONFIG.CITY}</p>
                  <p className="text-[10px] text-espresso-700 italic mt-1">(Ubicación de ejemplo - reemplazable)</p>
                </div>
              </div>
            </div>

            {/* Schedule Card */}
            <div className="p-6 rounded-3xl bg-cream-50 border border-cream-300 shadow-soft-ambient space-y-4">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-rose-soft text-gold-dark shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-espresso-900 mb-1">Horario de Atención</h3>
                  <p className="text-xs text-espresso-700 font-medium">{SITE_CONFIG.SCHEDULE.WEEKDAYS}</p>
                  <p className="text-xs text-espresso-700 font-medium mt-1">{SITE_CONFIG.SCHEDULE.SUNDAYS}</p>
                </div>
              </div>
            </div>

            {/* WhatsApp Direct Action */}
            <div className="p-6 rounded-3xl bg-gradient-to-br from-espresso-900 via-espresso-800 to-espresso-900 text-cream-50 shadow-xl space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-emerald-500/20 text-emerald-400">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold">Atención por WhatsApp</h3>
                  <p className="text-xs text-cream-200">Respuesta rápida e inquietudes</p>
                </div>
              </div>

              <button
                onClick={() => openWhatsAppGeneralQuery("Hola, me gustaría obtener más información sobre los servicios de MagicSpa.")}
                className="w-full py-3.5 px-4 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-2 shadow-lg"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Escribir por WhatsApp</span>
              </button>
            </div>

          </div>

          {/* Right Column: Visual Map Container Placeholder */}
          <div className="lg:col-span-7">
            <div className="h-full min-h-[380px] p-3 rounded-[2.5rem] bg-cream-100 border border-cream-300 shadow-soft-ambient flex flex-col">
              <div className="relative w-full h-full rounded-[calc(2.5rem-0.75rem)] overflow-hidden bg-cream-200 border border-cream-300 flex items-center justify-center">
                
                {/* Map Mockup Background Pattern */}
                <div className="absolute inset-0 bg-noise opacity-60" />

                <div className="relative z-10 p-8 text-center max-w-md space-y-4 bg-cream-50/95 backdrop-blur-md rounded-3xl border border-cream-300 shadow-xl">
                  <div className="w-12 h-12 rounded-full bg-rose-soft flex items-center justify-center text-gold-dark mx-auto">
                    <Navigation className="w-6 h-6 animate-bounce" />
                  </div>

                  <div>
                    <h4 className="font-serif text-xl font-bold text-espresso-900">Mapa Interactivo</h4>
                    <p className="text-xs text-espresso-700 mt-1 leading-relaxed">
                      Espacio preparado para integrar Google Maps de forma sencilla utilizando un `iframe` o API de mapas.
                    </p>
                  </div>

                  <div className="pt-2">
                    <a
                      href={`https://maps.google.com/?q=${encodeURIComponent(SITE_CONFIG.ADDRESS)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-espresso-900 text-cream-100 text-xs font-semibold hover:bg-gold transition-colors"
                    >
                      <MapPin className="w-3.5 h-3.5 text-gold-light" />
                      <span>Abrir en Google Maps</span>
                    </a>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
