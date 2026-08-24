import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Sparkles, Menu, X, Calendar, ShoppingBag } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

export const Navbar = ({ cartCount = 0 }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', path: '/' },
    { name: 'Servicios', path: '/servicios' },
    { name: 'Galería', path: '/galeria' },
    { name: 'Nosotros', path: '/nosotros' },
    { name: 'Contacto', path: '/contacto' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-4 py-4 sm:px-6 lg:px-8">
      <nav className={`max-w-7xl mx-auto rounded-full transition-all duration-500 border ${
        isScrolled 
          ? 'bg-cream-100/90 backdrop-blur-md border-rose-soft/60 shadow-soft-ambient py-3 px-6' 
          : 'bg-cream-50/70 backdrop-blur-sm border-cream-300/40 py-4 px-6 sm:px-8'
      }`}>
        <div className="flex items-center justify-between">
          
          {/* Logo & Brand */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-full bg-rose-soft/80 border border-gold/30 flex items-center justify-center text-gold transition-transform duration-500 group-hover:rotate-12 shadow-bezel-inset">
              <Sparkles className="w-5 h-5 text-gold" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-espresso-900 leading-none">
                {SITE_CONFIG.SPA_NAME}
              </span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-gold-dark font-medium mt-0.5">
                Spa & Peluquería
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-2 bg-cream-200/50 p-1.5 rounded-full border border-cream-300/30">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-full text-xs lg:text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? 'bg-espresso-900 text-cream-100 shadow-sm'
                      : 'text-espresso-800 hover:text-gold hover:bg-cream-50'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Action Button & Cart Badge Counter */}
          <div className="hidden sm:flex items-center gap-3">
            <Link
              to="/agendamiento"
              className="group relative inline-flex items-center justify-center p-0.5 overflow-hidden rounded-full font-medium text-xs lg:text-sm tracking-wide transition-all duration-300 hover:shadow-card-hover active:scale-95"
            >
              <span className="w-full h-full bg-gradient-to-r from-gold-light via-gold to-gold-dark p-0.5 rounded-full">
                <span className="px-5 py-2.5 rounded-full bg-espresso-900 text-cream-100 flex items-center gap-2 group-hover:bg-opacity-0 group-hover:text-espresso-900 font-semibold transition-all duration-300">
                  <Calendar className="w-4 h-4 text-gold-light group-hover:text-espresso-900 transition-colors" />
                  <span>Agendar Cita</span>
                  
                  {cartCount > 0 && (
                    <span className="ml-1 px-2 py-0.5 rounded-full bg-rose-deep text-white text-[11px] font-extrabold animate-pulse">
                      {cartCount}
                    </span>
                  )}
                </span>
              </span>
            </Link>
          </div>

          {/* Mobile Hamburger Toggle & Mobile Cart Badge */}
          <div className="flex md:hidden items-center gap-2">
            <Link
              to="/agendamiento"
              className="relative p-2.5 rounded-full bg-gold/15 text-gold-dark font-medium text-xs flex items-center gap-1 sm:hidden"
              aria-label="Ir al carrito de agendamiento"
            >
              <ShoppingBag className="w-4 h-4" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-rose-deep text-white text-[10px] font-bold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="w-10 h-10 rounded-full bg-cream-200/80 border border-cream-300 flex items-center justify-center text-espresso-900 focus:outline-none"
              aria-label="Menú principal"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-gold-dark" /> : <Menu className="w-5 h-5 text-espresso-800" />}
            </button>
          </div>

        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-4 top-20 bg-cream-50/95 backdrop-blur-2xl border border-rose-soft/60 rounded-3xl p-6 shadow-2xl transition-all duration-300 animate-in fade-in slide-in-from-top-4 z-40">
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-2xl text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-espresso-900 text-cream-100'
                      : 'text-espresso-900 hover:bg-rose-soft/40 hover:text-gold-dark'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

            <hr className="border-cream-300/60 my-2" />

            <Link
              to="/agendamiento"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3.5 rounded-full bg-gradient-to-r from-gold via-gold-dark to-espresso-900 text-white font-medium text-center flex items-center justify-center gap-2 shadow-lg shadow-gold/20"
            >
              <Calendar className="w-4 h-4" />
              <span>Agendar Cita ({cartCount} {cartCount === 1 ? 'servicio' : 'servicios'})</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
