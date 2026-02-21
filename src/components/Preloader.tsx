'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function Preloader() {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<{ value: number }>({ value: 0 });

  useEffect(() => {
    // Lock scroll during loading
    document.body.style.overflow = 'hidden';

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = '';
          setIsLoading(false);
        }
      });

      // 1. Simulate loading progress
      tl.to(counterRef.current, {
        value: 100,
        duration: 2.5,
        ease: 'power3.inOut',
        onUpdate: () => {
          setProgress(Math.round(counterRef.current.value));
        }
      })
        // 2. Hide Counter
        .to('.counter-text', {
          opacity: 0,
          duration: 0.5,
        }, "-=0.2")
        // 3. Sweep the background away like a curtain
        .to(containerRef.current, {
          yPercent: -100,
          duration: 1.2,
          ease: 'power4.inOut',
          delay: 0.2
        });

    }, containerRef);

    return () => {
      ctx.revert();
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`fixed inset-0 z-[999] bg-base text-charcoal flex flex-col items-center justify-center pointer-events-none ${!isLoading ? 'hidden' : ''}`}
    >
      <div className="counter-text font-mono text-4xl md:text-6xl font-medium tracking-tighter">
        {progress}%
      </div>
    </div>
  );
}
