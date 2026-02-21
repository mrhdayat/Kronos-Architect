'use client';

import TransitionLink from './TransitionLink';

const services = [
  { id: '01', title: 'Architecture', description: 'Monumental and brutalist structures that define the skyline and endure the test of time.' },
  { id: '02', title: 'Urban Design', description: 'Masterplanning spaces that breathe life into the dense urban fabric, prioritizing human scale.' },
  { id: '03', title: 'Interior Spaces', description: 'Crafting the void. Minimalist interiors that focus on material honesty and spatial silence.' },
  { id: '04', title: 'Research', description: 'Academic and material studies exploring the boundaries of concrete, light, and geometry.' },
];

export default function ExpertiseSection() {
  return (
    <section className="w-full py-24 sm:py-32 bg-base relative z-10">
      <div className="w-full px-6 md:px-12 mb-16 flex justify-between items-center text-sm md:text-base font-semibold tracking-widest uppercase">
        <span className="text-charcoal/50">02 &nbsp; Expertise</span>
      </div>

      <div className="flex flex-col w-full px-6 md:px-12 max-w-7xl mx-auto">
        {services.map((service) => {
          const slug = service.title.toLowerCase().replace(/\s+/g, '-');

          return (
            <div key={service.id}>
              <TransitionLink
                href={`/expertise/${slug}`}
                className="group flex flex-col md:flex-row md:items-center justify-between border-b border-charcoal/20 py-8 md:py-12 cursor-pointer hover:bg-charcoal/5 transition-colors duration-500 block w-full"
              >
                <div className="flex items-center gap-8 md:gap-16 mb-4 md:mb-0">
                  <span className="font-mono text-charcoal/40 text-lg">{service.id}</span>
                  <h3 className="font-sans font-bold text-3xl md:text-5xl tracking-tighter uppercase group-hover:translate-x-4 transition-transform duration-500">
                    {service.title}
                  </h3>
                </div>
                <p className="font-mono text-sm md:text-base text-charcoal/70 max-w-md leading-relaxed md:text-right group-hover:-translate-x-4 transition-transform duration-500">
                  {service.description}
                </p>
              </TransitionLink>
            </div>
          );
        })}
      </div>
    </section>
  );
}
