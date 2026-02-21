'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 1.5 });

      // 1. Image reveal mask (from bottom to top)
      tl.fromTo(
        imageRef.current,
        { clipPath: 'inset(100% 0 0 0)' },
        { clipPath: 'inset(0% 0 0 0)', duration: 1.8, ease: 'power3.inOut' }
      );

      // 2. Fade in the quote
      tl.fromTo(
        quoteRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1.2, ease: 'power2.out' },
        "-=0.5"
      );

      // 3. Subtle Parallax on scroll
      gsap.to(imageRef.current, {
        yPercent: 15,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative w-full h-[100svh] flex items-end justify-end overflow-hidden px-6 pb-8 md:px-12 md:pb-12 text-base">

      {/* Background Image Container */}
      <div className="absolute inset-0 w-full h-full" ref={imageRef}>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center object-cover"></div>
        {/* Subtle dark gradient at the bottom to ensure text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
      </div>

      {/* Bottom Right Quote */}
      <div ref={quoteRef} className="relative z-10 max-w-sm text-right lg:text-left lg:max-w-md">
        <h2 className="font-sans text-xl md:text-3xl font-medium tracking-tight leading-tight text-white">
          Architecture as Absolute Restraint, Finding Silence within Structure.
        </h2>
      </div>

    </section>
  );
}
