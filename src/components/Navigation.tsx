'use client';

import TransitionLink from './TransitionLink';

interface NavigationProps {
  isOpen: boolean;
  onClose: () => void;
}

const links = [
  { href: '/', label: 'Home' },
  { href: '/expertise/architecture', label: 'Architecture' },
  { href: '/expertise/urban-design', label: 'Urban Design' },
  { href: '/expertise/interior-spaces', label: 'Interior Spaces' },
];

export default function Navigation({ isOpen, onClose }: NavigationProps) {
  return (
    <div
      className={`fixed inset-0 z-40 bg-charcoal text-white flex flex-col justify-center px-6 md:px-24 transition-transform duration-[800ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${isOpen ? 'translate-y-0' : '-translate-y-full'
        }`}
    >
      <div className="max-w-7xl w-full mx-auto flex flex-col gap-6 md:gap-12">
        {links.map((link, index) => (
          <div key={link.href} className="overflow-hidden py-2 cursor-pointer">
            <div
              className={`transition-all duration-700 ease-[cubic-bezier(0.33,1,0.68,1)] ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-[120%] opacity-0'
                }`}
              style={{ transitionDelay: isOpen ? `${200 + index * 100}ms` : '0ms' }}
            >
              <div onClick={onClose} className="inline-block">
                <TransitionLink
                  href={link.href}
                  className="font-sans font-bold text-5xl md:text-8xl tracking-tighter uppercase hover:text-white/50 transition-colors duration-500 block"
                >
                  {link.label}
                </TransitionLink>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
