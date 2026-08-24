import React from 'react';
import { MessageCircle } from 'lucide-react';
import { openWhatsAppGeneralQuery } from '../utils/whatsapp';

export const WhatsAppButton = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center group">
      
      {/* Tooltip Popup on Hover */}
      <div className="mr-3 px-3.5 py-2 rounded-2xl bg-espresso-900 text-cream-100 text-xs font-semibold shadow-xl opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300 pointer-events-none hidden sm:block border border-gold/30">
        ¡Agenda tu cita por WhatsApp! ✨
      </div>

      {/* Floating Action Button */}
      <button
        onClick={() => openWhatsAppGeneralQuery("Hola, quisiera obtener información sobre los servicios y agendar una cita.")}
        className="w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white shadow-2xl shadow-emerald-500/40 animate-pulse-glow hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center border-2 border-white/80"
        aria-label="Contactar por WhatsApp"
      >
        <MessageCircle className="w-7 h-7 stroke-[2.2]" />
      </button>

    </div>
  );
};
