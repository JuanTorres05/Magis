import React from 'react';
import { BookingForm } from '../components/BookingForm';

export const BookingPage = ({ cart, onAddToCart, onRemoveFromCart, onClearCart }) => {
  return (
    <div className="pt-24 min-h-screen bg-cream-200/50">
      <BookingForm
        cart={cart}
        onAddToCart={onAddToCart}
        onRemoveFromCart={onRemoveFromCart}
        onClearCart={onClearCart}
      />
    </div>
  );
};
