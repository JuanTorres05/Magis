import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { SERVICES } from '../data/services';
import { openWhatsAppBooking, parsePrice, parseDuration, formatCurrency } from '../utils/whatsapp';
import { Calendar, Clock, User, Phone, MessageSquare, Sparkles, CheckCircle2, AlertCircle, Trash2, Plus, ShoppingBag } from 'lucide-react';

export const BookingForm = ({ cart = [], onAddToCart, onRemoveFromCart, onClearCart }) => {
  const [formData, setFormData] = useState({
    date: '',
    time: '10:00 AM',
    name: '',
    phone: '',
    comment: ''
  });

  const [extraServiceId, setExtraServiceId] = useState('');
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Set default date to tomorrow
  useEffect(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const dateStr = tomorrow.toISOString().split('T')[0];
    setFormData((prev) => ({ ...prev, date: dateStr }));
  }, []);

  // Compute calculated totals
  const totalPrice = cart.reduce((sum, item) => sum + parsePrice(item.price), 0);
  const totalDuration = cart.reduce((sum, item) => sum + parseDuration(item.duration), 0);

  const timeSlots = [
    '08:30 AM', '10:00 AM', '11:30 AM', 
    '01:30 PM', '03:00 PM', '04:30 PM', '06:00 PM'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleAddExtraService = (e) => {
    const serviceId = e.target.value;
    if (!serviceId) return;
    const targetService = SERVICES.find((s) => s.id === serviceId);
    if (targetService) {
      onAddToCart(targetService);
    }
    setExtraServiceId('');
    if (errors.cart) {
      setErrors((prev) => ({ ...prev, cart: null }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (cart.length === 0) newErrors.cart = 'Debes seleccionar al menos un servicio para tu cita.';
    if (!formData.date) newErrors.date = 'Selecciona una fecha para tu cita.';
    if (!formData.time) newErrors.time = 'Selecciona una hora conveniente.';
    if (!formData.name || formData.name.trim() === '') newErrors.name = 'Ingresa tu nombre completo.';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Trigger WhatsApp Redirection with Multi-Service Data
    openWhatsAppBooking({
      services: cart,
      date: formData.date,
      time: formData.time,
      name: formData.name,
      phone: formData.phone,
      comment: formData.comment,
      totalPrice,
      totalDuration
    });

    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  // Available services not yet in cart
  const unselectedServices = SERVICES.filter(s => !cart.some(item => item.id === s.id));

  return (
    <section className="py-24 bg-cream-200/50 relative overflow-hidden">
      
      {/* Background Mesh Orbs */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-rose-soft/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-gold-light/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Header */}
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-soft/60 text-gold-dark text-xs font-semibold uppercase tracking-widest">
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Resumen Multi-Servicio</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-espresso-900 tracking-tight">
            Agenda tu cita
          </h2>

          <p className="text-espresso-700 text-sm sm:text-base max-w-xl mx-auto">
            Revisa tus servicios seleccionados, elige fecha y hora, y confirma directamente por WhatsApp.
          </p>
        </div>

        {/* Double-Bezel Card Enclosure for Form */}
        <div className="p-3 sm:p-5 rounded-[2.5rem] bg-cream-100 border border-cream-300 shadow-soft-ambient">
          <div className="p-6 sm:p-10 rounded-[calc(2.5rem-0.75rem)] bg-cream-50 border border-cream-200">
            
            <form onSubmit={handleSubmit} className="space-y-8">
              
              {/* SECTION 1: SERVICES CART SUMMARY */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-bold uppercase tracking-wider text-espresso-800 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-gold-dark" />
                    <span>1. Tus Servicios Seleccionados ({cart.length})</span>
                  </label>

                  {cart.length > 0 && (
                    <button
                      type="button"
                      onClick={onClearCart}
                      className="text-xs text-rose-deep hover:underline font-medium"
                    >
                      Vaciar lista
                    </button>
                  )}
                </div>

                {/* Empty Cart Warning */}
                {cart.length === 0 ? (
                  <div className="p-6 rounded-2xl bg-cream-100 border border-dashed border-cream-300 text-center space-y-3">
                    <ShoppingBag className="w-8 h-8 text-gold-dark mx-auto opacity-60" />
                    <p className="text-xs text-espresso-700 font-medium">
                      No has agregado ningún servicio a tu cita todavía.
                    </p>
                    <Link
                      to="/servicios"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gold text-white text-xs font-semibold hover:bg-gold-dark transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Explorar Catálogo de Servicios</span>
                    </Link>
                  </div>
                ) : (
                  /* Cart Items List */
                  <div className="space-y-3">
                    {cart.map((item) => (
                      <div
                        key={item.id}
                        className="p-3 sm:p-4 rounded-2xl bg-cream-100 border border-cream-300/80 flex items-center justify-between gap-4 transition-all hover:border-gold/30"
                      >
                        <div className="flex items-center gap-3.5">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-12 h-12 rounded-xl object-cover border border-cream-300 shrink-0"
                          />
                          <div>
                            <h4 className="text-sm font-bold text-espresso-900">{item.name}</h4>
                            <div className="flex items-center gap-3 text-[11px] text-espresso-700 mt-0.5">
                              <span className="font-semibold text-gold-dark">{item.price}</span>
                              <span>•</span>
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3 text-espresso-700" />
                                {item.duration}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Remove item button */}
                        <button
                          type="button"
                          onClick={() => onRemoveFromCart(item.id)}
                          className="p-2 rounded-full hover:bg-rose-soft/80 text-espresso-700 hover:text-rose-deep transition-colors"
                          title="Eliminar de la cita"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Add Extra Service Dropdown */}
                {unselectedServices.length > 0 && (
                  <div className="pt-2">
                    <select
                      value={extraServiceId}
                      onChange={handleAddExtraService}
                      className="w-full px-4 py-3 rounded-2xl bg-cream-100/80 border border-cream-300 text-espresso-800 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-gold/40"
                    >
                      <option value="">+ Agregar otro servicio a esta cita...</option>
                      {unselectedServices.map((srv) => (
                        <option key={srv.id} value={srv.id}>
                          + {srv.name} ({srv.price} - {srv.duration})
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Validation error for empty cart */}
                {errors.cart && (
                  <p className="text-rose-600 text-xs mt-1.5 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.cart}</span>
                  </p>
                )}

                {/* Calculated Totals Summary Box */}
                {cart.length > 0 && (
                  <div className="p-4 rounded-2xl bg-rose-soft/30 border border-rose-accent/40 flex flex-wrap items-center justify-between gap-4 text-xs font-semibold text-espresso-900">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-gold-dark" />
                      <span>Duración estimada total: <strong className="text-gold-dark">~{totalDuration} min</strong></span>
                    </div>
                    <div className="text-sm font-bold text-espresso-900">
                      Total aproximado: <span className="text-gold-dark font-serif text-base">{formatCurrency(totalPrice)}</span>
                    </div>
                  </div>
                )}

              </div>

              <hr className="border-cream-300/60" />

              {/* SECTION 2: DATE & TIME */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Date Picker */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-espresso-800 mb-2 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-gold-dark" />
                    <span>2. Fecha deseada *</span>
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    min={new Date().toISOString().split('T')[0]}
                    className={`w-full px-4 py-3.5 rounded-2xl bg-cream-100 border ${
                      errors.date ? 'border-rose-500' : 'border-cream-300'
                    } text-espresso-900 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all`}
                  />
                  {errors.date && (
                    <p className="text-rose-600 text-xs mt-1.5 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.date}</span>
                    </p>
                  )}
                </div>

                {/* Time Picker */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-espresso-800 mb-2 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-gold-dark" />
                    <span>3. Hora sugerida *</span>
                  </label>
                  <select
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    className={`w-full px-4 py-3.5 rounded-2xl bg-cream-100 border ${
                      errors.time ? 'border-rose-500' : 'border-cream-300'
                    } text-espresso-900 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all`}
                  >
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot}>{slot}</option>
                    ))}
                  </select>
                  {errors.time && (
                    <p className="text-rose-600 text-xs mt-1.5 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.time}</span>
                    </p>
                  )}
                </div>

              </div>

              {/* SECTION 3: PERSONAL INFO */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Name */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-espresso-800 mb-2 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-gold-dark" />
                    <span>4. Tu Nombre Completo *</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Ej. María Restrepo"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3.5 rounded-2xl bg-cream-100 border ${
                      errors.name ? 'border-rose-500' : 'border-cream-300'
                    } text-espresso-900 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all`}
                  />
                  {errors.name && (
                    <p className="text-rose-600 text-xs mt-1.5 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-espresso-800 mb-2 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-gold-dark" />
                    <span>5. Teléfono (Opcional)</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Ej. 300 123 4567"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 rounded-2xl bg-cream-100 border border-cream-300 text-espresso-900 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all"
                  />
                </div>

              </div>

              {/* Additional Comments */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-espresso-800 mb-2 flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-gold-dark" />
                  <span>6. Comentarios adicionales (Opcional)</span>
                </label>
                <textarea
                  name="comment"
                  rows="3"
                  placeholder="Ej. Me gustaría diseño de uñas ombré o tengo el cabello largo..."
                  value={formData.comment}
                  onChange={handleChange}
                  className="w-full px-4 py-3.5 rounded-2xl bg-cream-100 border border-cream-300 text-espresso-900 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all resize-none"
                />
              </div>

              {/* Success Feedback Alert */}
              {submitted && (
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>¡Abriendo WhatsApp con el resumen completo de tu cita! Por favor presiona "Enviar" en la aplicación.</span>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-4 rounded-full bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-600 text-white font-semibold text-sm sm:text-base shadow-lg shadow-emerald-600/20 hover:shadow-emerald-600/35 hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 flex items-center justify-center gap-2"
              >
                <span>Confirmar cita por WhatsApp ({cart.length} {cart.length === 1 ? 'servicio' : 'servicios'})</span>
              </button>

            </form>

          </div>
        </div>

      </div>
    </section>
  );
};
