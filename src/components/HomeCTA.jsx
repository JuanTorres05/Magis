import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Calendar, Sparkles } from 'lucide-react';
import { openWhatsAppGeneralQuery } from '../utils/whatsapp';

export const HomeCTA = () => {
  return (
    <section className="py-20 bg-cream-100 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Double Bezel Banner */}
        <div className="p-3 sm:p-5 rounded-[2.5rem] bg-gradient-to-br from-espresso-900 via-espresso-800 to-espresso-900 text-cream-50 shadow-2xl relative overflow-hidden">
          
          {/* Subtle Background Orbs */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-gold/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="p-8 sm:p-14 rounded-[calc(2.5rem-0.75rem)] border border-espresso-700/60 text-center space-y-6 relative z-10">
            
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/20 text-gold-light text-xs font-semibold uppercase tracking-widest border border-gold/30">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Reserva Tu Espacio</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-cream-50 leading-tight">
              Regálate el momento de belleza que mereces
            </h2>

            <p className="text-cream-200/80 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              Agendar es rápido y sencillo. Selecciona los servicios que deseas o contáctanos directamente para recibir atención personalizada.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/agendamiento"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-gold via-gold-light to-gold text-espresso-900 font-bold text-sm sm:text-base shadow-lg hover:scale-105 transition-transform flex items-center justify-center gap-2"
              >
                <Calendar className="w-5 h-5" />
                <span>Agendar Cita en Línea</span>
              </Link>

              <button
                onClick={() => openWhatsAppGeneralQuery("Hola, me gustaría solicitar información y agendar una cita.")}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm sm:text-base shadow-lg transition-colors flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Escribir por WhatsApp</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
