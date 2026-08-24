import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, MessageCircle, Instagram, Facebook, Heart } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { openWhatsAppGeneralQuery } from '../utils/whatsapp';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-espresso-900 text-cream-100 pt-16 pb-12 border-t border-espresso-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-espresso-800/80">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-rose-soft/20 border border-gold/40 flex items-center justify-center text-gold-light">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight text-cream-50">
                {SITE_CONFIG.SPA_NAME}
              </span>
            </Link>

            <p className="text-xs text-espresso-100/70 leading-relaxed max-w-sm">
              {SITE_CONFIG.TAGLINE}. Un concepto exclusivo de manicure, pedicure, estilismo capilar y spa facial.
            </p>

            <div className="flex items-center space-x-3 pt-2">
              <a
                href={SITE_CONFIG.SOCIAL.INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-espresso-800 hover:bg-gold hover:text-espresso-900 text-cream-100 flex items-center justify-center transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={SITE_CONFIG.SOCIAL.FACEBOOK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-espresso-800 hover:bg-gold hover:text-espresso-900 text-cream-100 flex items-center justify-center transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <button
                onClick={() => openWhatsAppGeneralQuery()}
                className="w-9 h-9 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center transition-all duration-300"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-bold text-gold-light uppercase tracking-wider">
              Navegación
            </h4>
            <ul className="space-y-2 text-xs text-cream-200/80">
              <li><Link to="/" className="hover:text-gold transition-colors">Inicio</Link></li>
              <li><Link to="/servicios" className="hover:text-gold transition-colors">Servicios</Link></li>
              <li><Link to="/galeria" className="hover:text-gold transition-colors">Galería</Link></li>
              <li><Link to="/nosotros" className="hover:text-gold transition-colors">Nosotros</Link></li>
              <li><Link to="/contacto" className="hover:text-gold transition-colors">Contacto</Link></li>
              <li><Link to="/agendamiento" className="hover:text-gold transition-colors font-semibold">Agendar Cita</Link></li>
            </ul>
          </div>

          {/* Main Services */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-bold text-gold-light uppercase tracking-wider">
              Servicios Destacados
            </h4>
            <ul className="space-y-2 text-xs text-cream-200/80">
              <li><Link to="/servicios" className="hover:text-gold transition-colors">Manicure Semipermanente</Link></li>
              <li><Link to="/servicios" className="hover:text-gold transition-colors">Uñas Esculpidas en Acrílico</Link></li>
              <li><Link to="/servicios" className="hover:text-gold transition-colors">Pedicure Spa Deluxe</Link></li>
              <li><Link to="/servicios" className="hover:text-gold transition-colors">Coloración & Balayage</Link></li>
              <li><Link to="/servicios" className="hover:text-gold transition-colors">Diseño de Cejas & Pestañas</Link></li>
            </ul>
          </div>

          {/* Schedule */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-bold text-gold-light uppercase tracking-wider">
              Horario
            </h4>
            <p className="text-xs text-cream-200/80 leading-relaxed">
              {SITE_CONFIG.SCHEDULE.WEEKDAYS}
            </p>
            <p className="text-xs text-cream-200/80 leading-relaxed">
              {SITE_CONFIG.SCHEDULE.SUNDAYS}
            </p>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-cream-200/60 gap-4">
          <p>© {currentYear} {SITE_CONFIG.SPA_NAME}. Todos los derechos reservados.</p>
          <div className="flex items-center gap-1">
            <span>Hecho con</span>
            <Heart className="w-3.5 h-3.5 text-rose-deep fill-rose-deep" />
            <span>para amantes del bienestar</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
