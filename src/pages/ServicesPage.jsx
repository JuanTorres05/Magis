import React from 'react';
import { Services } from '../components/Services';
import { Sparkles } from 'lucide-react';

export const ServicesPage = ({ cart, onToggleCart }) => {
  return (
    <div className="pt-24 min-h-screen bg-cream-100">
      <Services cart={cart} onToggleCart={onToggleCart} />
    </div>
  );
};
