'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Helper to split text into words and characters for GSAP staggering
// Guarantees words don't break across lines awkwardly
const AnimatedText = ({ text, className }: { text: string, className?: string }) => {
  return (
    <span className={`inline-block ${className || ''}`}>
      {text.split(' ').map((word, wordIndex) => (
        <span key={wordIndex} className="inline-block whitespace-nowrap mr-[0.25em] overflow-hidden leading-[1.1] pb-2">
          {word.split('').map((char, charIndex) => (
            <span key={charIndex} className="inline-block char translate-y-[120%] opacity-0">
              {char}
            </span>
          ))}
        </span>
      ))}
    </span>
  );
};

export default function VisionSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate the enormous heading characters
      gsap.to('.char', {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.015, // Creates the fast luxurious "typing"/unveiling effect
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 75%',
        },
      });

      // Animate the manifesto paragraphs fading in smoothly
      gsap.fromTo('.manifesto-p',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.5,
          ease: 'power3.out',
          stagger: 0.2, // Stagger paragraphs
          scrollTrigger: {
            trigger: '.manifesto-container',
            start: 'top 85%',
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const headlineLines = [
    "ARCHITECTURE AS ABSOLUTE RESTRAINT.",
    "FINDING PROFOUND SILENCE WITHIN STRUCTURE.",
    "SHAPING SPACES THAT ENDURE.",
    "RATHER THAN DEMAND ATTENTION."
  ];

  return (
    <section ref={containerRef} className="w-full py-32 md:py-48 bg-base px-6 md:px-12 flex flex-col relative z-10">

      {/* 1. Luxurious Animated Headings */}
      <div className="max-w-7xl mx-auto w-full flex flex-col items-start gap-4">
        {headlineLines.map((line, index) => (
          <h2
            key={index}
            className="font-sans font-bold text-[6vw] md:text-[4vw] tracking-tighter uppercase text-charcoal"
          >
            <AnimatedText text={line} />
          </h2>
        ))}
      </div>

      {/* 2. Expanded Firm Manifesto (Adding "Proper" Content) */}
      <div className="manifesto-container max-w-7xl mx-auto w-full mt-24 md:mt-40 flex flex-col md:flex-row justify-between items-start gap-12 md:gap-24">

        {/* Left Column: Metadata / Philosophy Tag */}
        <div className="md:w-1/3 flex flex-col gap-6">
          <div className="w-16 h-1 bg-charcoal/20 manifesto-p" />
          <h3 className="font-mono text-sm md:text-base text-charcoal/60 uppercase tracking-widest leading-relaxed manifesto-p">
            Est. 2024 — Based in Jakarta.
            <br /><br />
            Our methodology rejects the superfluous, focusing instead on monumental minimalism, material honesty, and the geometric precision of the void.
          </h3>
        </div>

        {/* Right Column: Deep Architectural Copy */}
        <div className="md:w-2/3 flex flex-col gap-8 md:gap-12">
          <p className="font-sans text-xl md:text-3xl text-charcoal font-medium leading-snug tracking-tight manifesto-p">
            We believe that true luxury in the built environment is not found in excessive ornamentation, but in the deliberate curation of space, scale, and natural light. Every structure we design is a testament to the enduring power of raw materials.
          </p>
          <p className="font-sans text-lg md:text-2xl text-charcoal/80 leading-snug tracking-tight manifesto-p">
            Our practice operates at the intersection of brutalist engineering and human intimacy. Whether masterplanning urban districts or crafting bespoke residential sanctuaries, we strip away the non-essential until only the pure structural truth remains. The result is architecture that breathes, casting commanding shadows while providing profound sanctuary for the human condition.
          </p>
          <p className="font-mono text-sm md:text-base text-charcoal/60 uppercase tracking-widest leading-relaxed manifesto-p">
            // We do not just build. We author permanence.
          </p>
        </div>

      </div>
    </section>
  );
}
