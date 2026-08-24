import React from 'react';
import { Sparkles, ShieldCheck, Award, Heart, Coffee } from 'lucide-react';

export const WhyUs = () => {
  const pillars = [
    {
      icon: Heart,
      title: "Atención VIP & Personalizada",
      description: "Nos tomamos el tiempo para escuchar tus gustos y asesorarte para lograr el resultado exacto que deseas."
    },
    {
      icon: Award,
      title: "Insumos de Alta Gama",
      description: "Utilizamos marcas profesionales reconocidas a nivel internacional que cuidan la salud de tu fibra capilar y uñas."
    },
    {
      icon: ShieldCheck,
      title: "Protocolo 100% Esterilizado",
      description: "Garantizamos la máxima higiene clínica en nuestro instrumental con esterilización por autoclave y kit desechable."
    },
    {
      icon: Coffee,
      title: "Ritual Sensorial de Confort",
      description: "Disfruta de bebidas de cortesía, aromaterapia relajante y un ambiente silencioso concebido para tu desconexión."
    }
  ];

  return (
    <section className="py-24 bg-cream-200/40 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-soft/60 text-gold-dark text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Nuestra Garantía</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-espresso-900 tracking-tight">
            ¿Por qué elegir MagicSpa?
          </h2>

          <p className="text-espresso-700 text-sm sm:text-base leading-relaxed">
            Hemos diseñado cada aspecto de nuestra experiencia para ofrecerte estándares superiores de calidad, higiene y relajación.
          </p>
        </div>

        {/* Pillars Grid (Double Bezel Aesthetic) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="p-3 rounded-3xl bg-cream-100 border border-cream-300/80 shadow-soft-ambient hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between"
              >
                <div className="p-6 rounded-[calc(1.5rem-0.375rem)] bg-cream-50 border border-cream-200 h-full flex flex-col justify-between">
                  <div className="space-y-4 text-left">
                    <div className="w-12 h-12 rounded-2xl bg-rose-soft flex items-center justify-center text-gold-dark">
                      <Icon className="w-6 h-6" />
                    </div>

                    <h3 className="font-serif text-xl font-bold text-espresso-900 leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-xs text-espresso-700 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
