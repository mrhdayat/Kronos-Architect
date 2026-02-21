
import GiantFooter from '@/components/GiantFooter';

export default function StudioPage() {
  return (
    <main className="w-full relative flex flex-col">
      <div className="w-full min-w-0">

        <section className="w-full min-h-[90svh] px-8 lg:px-24 flex items-center">
          <div className="max-w-4xl pt-32">
            <h1 className="text-6xl md:text-8xl font-sans text-charcoal font-bold tracking-tighter uppercase mb-12">
              Our Studio
            </h1>
            <p className="font-mono text-charcoal/70 leading-relaxed text-sm max-w-2xl mb-8">
              Kronos Arch is a research-driven architectural practice based in Jakarta. We believe that true luxury lies in absolute restraint and spatial clarity. Eliminating the unnecessary so the essential may speak.
            </p>
            <p className="font-mono text-charcoal/70 leading-relaxed text-sm max-w-2xl">
              Our methodology revolves around "Ketenangan dalam Struktur" — finding silence within complex urban fabrics. We collaborate with craftspeople, engineers, and environment specialists to forge monoliths that endure.
            </p>

            <div className="grid grid-cols-2 gap-12 mt-24">
              <div>
                <h3 className="font-sans text-xs uppercase tracking-widest text-bronze mb-4">Leadership</h3>
                <ul className="font-mono text-sm text-charcoal/80 space-y-2">
                  <li>Adrian Kronos — Principal</li>
                  <li>Elena Rostova — Head of Design</li>
                </ul>
              </div>
              <div>
                <h3 className="font-sans text-xs uppercase tracking-widest text-bronze mb-4">Focus Areas</h3>
                <ul className="font-mono text-sm text-charcoal/80 space-y-2">
                  <li>Cultural Institutions</li>
                  <li>Minimalist Residential</li>
                  <li>Urban Intervention</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full h-screen bg-charcoal/5 relative overflow-hidden my-32">
          {/* A large interior studio placeholder image */}
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=3000&auto=format&fit=crop')] bg-cover bg-center object-cover mix-blend-luminosity grayscale opacity-60"></div>
        </section>

        <GiantFooter />
      </div>
    </main>
  );
}
