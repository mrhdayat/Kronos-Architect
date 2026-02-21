'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projects } from '@/lib/data';
import WebGLImageEffect from '@/components/WebGLImageEffect';

gsap.registerPlugin(ScrollTrigger);

export default function ProjectGrid() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const slider = sliderRef.current;
      if (!slider) return;

      // We scroll the container to the left by the width of its overflow
      const totalWidth = slider.scrollWidth - window.innerWidth;

      gsap.to(slider, {
        x: -totalWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 1,
          snap: 1 / (projects.length - 1),
          end: () => `+=${totalWidth}`,
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative h-[100svh] w-full bg-base overflow-hidden flex flex-col justify-center">

      {/* Absolute Header mapping the section */}
      <div className="absolute top-8 md:top-24 left-6 md:left-12 z-20 flex w-[calc(100%-3rem)] md:w-[calc(100%-6rem)] justify-between items-center text-sm md:text-base font-semibold tracking-widest uppercase">
        <span className="text-charcoal/50">02 &nbsp; Selected Works</span>
        <span className="text-charcoal/50">( {projects.length} )</span>
      </div>

      {/* Slider Track */}
      <div
        ref={sliderRef}
        className="flex h-full items-center gap-12 md:gap-32 px-12 md:px-32 w-max pb-12"
      >
        {projects.map((project: import('@/lib/data').Project) => (
          <div key={project.id} className="relative w-[85vw] md:w-[75vw] h-[60vh] md:h-[75vh] flex-shrink-0 group overflow-hidden">

            {/* Massive Hovering Title (Mix difference) */}
            <div className="absolute inset-0 z-20 pointer-events-none flex items-center justify-center mix-blend-difference">
              <h2 className="text-white text-[10vw] md:text-[8vw] font-bold tracking-tighter uppercase whitespace-nowrap">
                [ {project.title} ]
              </h2>
            </div>

            {/* Image Container */}
            <div className="relative w-full h-full overflow-hidden cursor-pointer">
              <WebGLImageEffect
                src={project.image}
                className="w-full h-full absolute inset-0 z-0"
              />

              {/* Overlay Meta Info */}
              <div className="absolute inset-0 z-10 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex flex-col justify-end p-6 md:p-12 pointer-events-none">
                <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4 md:gap-6 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-700 ease-out">
                  <p className="font-mono text-xs md:text-sm text-white/90 max-w-lg leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-col items-start md:items-end gap-1 font-sans font-semibold text-xs md:text-sm text-white tracking-widest uppercase">
                    <span>{project.category}</span>
                    <span className="text-white/60">{project.year} — {project.location}</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}
