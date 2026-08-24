import React, { useEffect } from 'react';
import { X, Sparkles } from 'lucide-react';

export const LightboxModal = ({ item, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-espresso-900/90 backdrop-blur-xl animate-in fade-in duration-300">
      
      {/* Close Backdrop Overlay */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal Card */}
      <div className="relative z-10 max-w-4xl w-full bg-cream-100 p-3 sm:p-4 rounded-3xl border border-gold/30 shadow-2xl overflow-hidden flex flex-col md:flex-row gap-6">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-espresso-900/80 text-cream-100 hover:bg-gold hover:text-espresso-900 transition-all duration-300 flex items-center justify-center"
          aria-label="Cerrar modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Image Display */}
        <div className="w-full md:w-2/3 rounded-2xl overflow-hidden bg-espresso-900 aspect-[4/3] md:aspect-auto">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Info Column */}
        <div className="w-full md:w-1/3 flex flex-col justify-between p-2 sm:p-4 text-left">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-soft text-gold-dark text-xs font-semibold uppercase tracking-wider mb-3">
              <Sparkles className="w-3 h-3" />
              <span>{item.category}</span>
            </div>

            <h3 className="font-serif text-2xl font-bold text-espresso-900 mb-2">
              {item.title}
            </h3>

            <p className="text-xs text-espresso-700 leading-relaxed">
              Fotografía de muestra tomada directamente en nuestras instalaciones de MagicSpa. Calidad, pulcritud y detalle en cada tratamiento.
            </p>
          </div>

          <div className="pt-6">
            <button
              onClick={() => {
                onClose();
                const el = document.getElementById('agendamiento');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full py-3 px-4 rounded-full bg-gold hover:bg-gold-dark text-white font-semibold text-xs transition-colors flex items-center justify-center gap-2"
            >
              <span>Agendar este diseño</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
