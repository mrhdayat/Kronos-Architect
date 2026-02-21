'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import TransitionLink from './TransitionLink';
import Navigation from './Navigation';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  // Automatically close the menu whenever the rote changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 px-6 py-4 md:px-12 md:py-6 flex justify-between items-center bg-base/80 backdrop-blur-md text-charcoal border-b border-charcoal/5 transition-all">
        <TransitionLink href="/" className="font-sans font-bold text-xl md:text-2xl tracking-tighter uppercase whitespace-nowrap">
          Kronos Arch
        </TransitionLink>

        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="font-sans font-semibold text-sm md:text-lg tracking-tight uppercase hover:opacity-50 transition-opacity"
        >
          {isMenuOpen ? 'Close' : 'Menu'}
        </button>
      </header>

      <Navigation isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
}
