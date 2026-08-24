import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { WhatsAppButton } from './WhatsAppButton';

export const Layout = ({ cartCount }) => {
  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-rose-soft selection:text-espresso-900 bg-cream-100">
      <Navbar cartCount={cartCount} />
      
      <main className="flex-grow">
        <Outlet />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};
