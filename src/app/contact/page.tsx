
import GiantFooter from '@/components/GiantFooter';

export default function ContactPage() {
  return (
    <main className="w-full relative flex flex-col">
      <div className="w-full min-w-0 flex flex-col justify-between">

        <section className="w-full min-h-[50svh] px-8 lg:px-24 flex items-center pt-32 pb-16">
          <div className="max-w-4xl">
            <h1 className="text-6xl md:text-8xl font-sans text-charcoal font-bold tracking-tighter uppercase mb-12">
              Contact
            </h1>
            <p className="font-mono text-charcoal/70 leading-relaxed text-sm max-w-xl">
              We take on a limited number of commissions per year to ensure absolute focus on each structure. For new inquiries, please provide a brief overview of your vision.
            </p>
          </div>
        </section>

        <GiantFooter />
      </div>
    </main>
  );
}
