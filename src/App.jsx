import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { ScrollToTop } from './components/ScrollToTop';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { BookingPage } from './pages/BookingPage';
import { GalleryPage } from './pages/GalleryPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

export default function App() {
  const [cart, setCart] = useState([]);

  // Toggle service inclusion in cart
  const handleToggleCart = (service) => {
    setCart((prev) => {
      const exists = prev.some((s) => s.id === service.id);
      if (exists) {
        return prev.filter((s) => s.id !== service.id);
      } else {
        return [...prev, service];
      }
    });
  };

  // Add single service
  const handleAddToCart = (service) => {
    setCart((prev) => {
      if (prev.some((s) => s.id === service.id)) return prev;
      return [...prev, service];
    });
  };

  // Remove single service by ID
  const handleRemoveFromCart = (serviceId) => {
    setCart((prev) => prev.filter((s) => s.id !== serviceId));
  };

  // Clear entire cart
  const handleClearCart = () => {
    setCart([]);
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout cartCount={cart.length} />}>
          <Route
            path="/"
            element={<HomePage cart={cart} onToggleCart={handleToggleCart} />}
          />
          <Route
            path="/servicios"
            element={<ServicesPage cart={cart} onToggleCart={handleToggleCart} />}
          />
          <Route
            path="/agendamiento"
            element={
              <BookingPage
                cart={cart}
                onAddToCart={handleAddToCart}
                onRemoveFromCart={handleRemoveFromCart}
                onClearCart={handleClearCart}
              />
            }
          />
          <Route path="/galeria" element={<GalleryPage />} />
          <Route path="/nosotros" element={<AboutPage />} />
          <Route path="/contacto" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
