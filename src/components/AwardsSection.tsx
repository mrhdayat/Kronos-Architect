'use client';

export default function AwardsSection() {
  const awards = [
    { year: '2024', title: 'ArchDaily Building of the Year', project: 'Silent House, Bali' },
    { year: '2023', title: 'Dezeen Awards — Highly Commended', project: 'The Void Pavilion' },
    { year: '2022', title: 'AIA International Region Design Award', project: 'Concrete Sanctuary' },
    { year: '2021', title: 'World Architecture Festival (WAF) Finalist', project: 'Monolith Corporate HQ' },
  ];

  return (
    <section className="w-full bg-base py-24 md:py-40 relative z-10 overflow-hidden">

      {/* Infinite Marquee Decorative Element */}
      <div className="w-full border-y border-charcoal/20 py-4 mb-24 md:mb-40 flex overflow-hidden whitespace-nowrap">
        <div className="animate-marquee inline-block font-sans font-bold text-6xl md:text-9xl tracking-tighter uppercase text-charcoal/5">
          KRONOS ARCHITECTURE — MONUMENTAL MINIMALISM — STRUCTURAL HONESTY — KRONOS ARCHITECTURE — MONUMENTAL MINIMALISM — STRUCTURAL HONESTY —&nbsp;
        </div>
        <div className="animate-marquee inline-block font-sans font-bold text-6xl md:text-9xl tracking-tighter uppercase text-charcoal/5 absolute top-4">
          KRONOS ARCHITECTURE — MONUMENTAL MINIMALISM — STRUCTURAL HONESTY — KRONOS ARCHITECTURE — MONUMENTAL MINIMALISM — STRUCTURAL HONESTY —&nbsp;
        </div>
      </div>

      {/* Awards Content */}
      <div className="w-full px-6 md:px-12 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-16 md:gap-24">

        <div className="md:w-1/3 flex flex-col gap-6">
          <span className="text-sm md:text-base font-semibold tracking-widest uppercase text-charcoal/50">
            04 &nbsp; Recognition
          </span>
          <h2 className="font-sans font-bold text-4xl md:text-6xl tracking-tighter uppercase text-charcoal">
            Selected<br />Awards
          </h2>
          <p className="font-mono text-sm leading-relaxed text-charcoal/70 mt-4 max-w-xs">
            Global recognition for our uncompromising pursuit of architectural purity and structural honesty.
          </p>
        </div>

        <div className="md:w-2/3 w-full flex flex-col">
          {awards.map((award, index) => (
            <div
              key={index}
              className="group flex flex-col sm:flex-row sm:items-center justify-between border-b border-charcoal/20 py-8 cursor-default hover:bg-charcoal/5 transition-colors duration-500"
            >
              <div className="flex items-center gap-6 sm:gap-12 mb-4 sm:mb-0">
                <span className="font-mono text-charcoal/40 text-sm">{award.year}</span>
                <h3 className="font-sans font-semibold text-xl sm:text-2xl tracking-tight text-charcoal group-hover:translate-x-4 transition-transform duration-500">
                  {award.title}
                </h3>
              </div>
              <span className="font-mono text-xs sm:text-sm text-charcoal/60 uppercase tracking-widest sm:text-right group-hover:-translate-x-4 transition-transform duration-500">
                {award.project}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
