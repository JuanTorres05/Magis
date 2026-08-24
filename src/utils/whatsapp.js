import { SITE_CONFIG } from '../config/site.js';

/**
 * Helper para extraer valor numérico de precios en texto (ej "$65.000" -> 65000)
 */
export const parsePrice = (priceStr) => {
  if (!priceStr) return 0;
  const cleaned = priceStr.replace(/[^0-9]/g, '');
  return parseInt(cleaned, 10) || 0;
};

/**
 * Helper para formatear número como moneda colombiana/pesos (ej 145000 -> "$145.000")
 */
export const formatCurrency = (amount) => {
  return `$${amount.toLocaleString('es-CO')}`;
};

/**
 * Helper para extraer minutos aproximados (ej "60 min" -> 60)
 */
export const parseDuration = (durationStr) => {
  if (!durationStr) return 0;
  const match = durationStr.match(/\d+/);
  return match ? parseInt(match[0], 10) : 0;
};

/**
 * Genera y abre un enlace directo a WhatsApp con un mensaje de agendamiento multi-servicio.
 */
export const openWhatsAppBooking = ({ services, date, time, name, phone, comment, totalPrice, totalDuration }) => {
  const cleanNumber = SITE_CONFIG.WHATSAPP_NUMBER.replace(/\D/g, '');
  
  let message = `Hola, quiero agendar una cita en *${SITE_CONFIG.SPA_NAME}*.\n\n`;
  message += `👤 *Nombre:* ${name}\n`;
  
  if (services && services.length > 0) {
    message += `\n✨ *Servicios Seleccionados (${services.length}):*\n`;
    services.forEach((item, index) => {
      message += `  ${index + 1}. ${item.name} (${item.price})\n`;
    });

    if (totalPrice > 0) {
      message += `\n💰 *Total Estimado:* ${formatCurrency(totalPrice)}\n`;
    }
    if (totalDuration > 0) {
      message += `⏱️ *Duración Aproximada:* ~${totalDuration} min\n`;
    }
  }

  message += `\n📅 *Fecha:* ${date}\n`;
  message += `⏰ *Hora:* ${time}\n`;
  
  if (phone && phone.trim() !== '') {
    message += `📞 *Teléfono:* ${phone}\n`;
  }
  
  if (comment && comment.trim() !== '') {
    message += `\n📝 *Comentarios:* ${comment}\n`;
  } else {
    message += `\n📝 *Comentarios:* Me gustaría confirmar disponibilidad.`;
  }

  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encodedMessage}`;

  window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
};

/**
 * Enlace de consulta general para WhatsApp.
 */
export const openWhatsAppGeneralQuery = (customMsg) => {
  const cleanNumber = SITE_CONFIG.WHATSAPP_NUMBER.replace(/\D/g, '');
  const defaultMsg = customMsg || `Hola, quisiera obtener información sobre los servicios de ${SITE_CONFIG.SPA_NAME} y agendar una cita.`;
  
  const encodedMessage = encodeURIComponent(defaultMsg);
  const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encodedMessage}`;

  window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
};
