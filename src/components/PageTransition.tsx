'use client';

import { ReactNode, useEffect, useState, createContext, useContext } from 'react';
import { usePathname, useRouter } from 'next/navigation';

interface TransitionContextType {
  navigate: (url: string) => void;
}

const TransitionContext = createContext<TransitionContextType>({ navigate: () => { } });

export const useTransition = () => useContext(TransitionContext);

export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  // State: 'idle' (curtain up/hidden), 'exiting' (curtain down/covering), 'entering' (curtain sweeping down/revealing)
  const [transitionState, setTransitionState] = useState<'idle' | 'exiting' | 'entering'>('idle');
  const [targetUrl, setTargetUrl] = useState<string | null>(null);

  // Handle Entrance (Reveal the new page seamlessly)
  useEffect(() => {
    // Whenever pathname changes, force the curtain to reveal state.
    // This guarantees we never get stuck on a black screen if the route actually changed.
    if (transitionState === 'exiting') {
      setTransitionState('entering');

      // Clean up to idle after the CSS transition finishes
      const timer = setTimeout(() => {
        setTransitionState('idle');
      }, 800); // match CSS duration

      return () => clearTimeout(timer);
    }
  }, [pathname, transitionState]);

  // Handle Exit (Cover the current page before routing)
  const navigate = (url: string) => {
    if (pathname === url) return;

    setTargetUrl(url);
    setTransitionState('exiting');

    // Wait for the black screen to cover the viewport before telling Next.js to push the new route
    setTimeout(() => {
      router.push(url);
    }, 600); // 600ms matches the CSS transition duration
  };

  // Determine the CSS transforms based on state
  let curtainClasses = "fixed inset-0 z-[998] bg-charcoal pointer-events-none transition-transform duration-[600ms] ease-[cubic-bezier(0.76,0,0.24,1)] ";

  if (transitionState === 'idle') {
    curtainClasses += "translate-y-full"; // Hidden below
  } else if (transitionState === 'exiting') {
    // Coming from top to cover the screen
    curtainClasses += "translate-y-0 duration-[600ms] !ease-[cubic-bezier(0.85,0,0.15,1)] origin-top";
  } else if (transitionState === 'entering') {
    // Sliding away to the bottom to reveal the screen
    curtainClasses += "translate-y-full duration-[800ms] !ease-[cubic-bezier(0.25,1,0.5,1)] origin-bottom";
  }

  // Safety override inline style to fix any GSAP stuck positions from previous renders
  return (
    <TransitionContext.Provider value={{ navigate }}>
      <div
        className={curtainClasses}
        style={transitionState === 'exiting' ? { transform: 'translateY(0%)' } : {}}
      />
      {children}
    </TransitionContext.Provider>
  );
}
