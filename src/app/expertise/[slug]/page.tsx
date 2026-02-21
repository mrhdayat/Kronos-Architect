import { notFound } from 'next/navigation';
import Image from 'next/image';
import GiantFooter from '@/components/GiantFooter';

const expertiseData = {
  'architecture': {
    title: 'Architecture',
    description: 'Monumental and brutalist structures that define the skyline and endure the test of time.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80',
    content: [
      "Our architectural approach is defined by an absolute refusal of the superfluous. We build with the rawest elements—concrete, steel, glass, and light—to create structures that speak a language of permanence.",
      "Every project begins with a deep forensic analysis of the site, investigating not just the topography, but the cultural and historical memory of the ground we build upon. We believe that true architecture does not just occupy space; it commands it.",
      "By embracing brutalist principles and structural honesty, our buildings scale from intimate residential sanctuaries to imposing civic monuments, all sharing the same DNA of uncompromising material integrity."
    ],
    principles: [
      "Structural Honesty above Decoration",
      "Mastery of Geometric Proportion",
      "Raw Material Expression",
      "Light as a Sculptural Element"
    ]
  },
  'urban-design': {
    title: 'Urban Design',
    description: 'Masterplanning spaces that breathe life into the dense urban fabric, prioritizing human scale.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80',
    content: [
      "Urban design is the architecture of the spaces between buildings. Our masterplans are conceived as living, breathing ecosystems that prioritize pedestrian flows, spatial tension, and public accessibility.",
      "We design cities as mechanisms for human interaction, breaking down monolithic blocks into porous, walkable tapestries. Our approach challenges conventional zoning, proposing hybrid typologies that mix living, working, and civic functions into a singular coherent organism.",
      "Through rigorous analysis of density and transport topologies, we shape environments that are resilient, adaptable, and profoundly human-centric, even at the largest civic scales."
    ],
    principles: [
      "Pedestrian-First Typologies",
      "Porous Civic Boundaries",
      "Resilient Infrastructure Integration",
      "Micro-climate Optimization"
    ]
  },
  'interior-spaces': {
    title: 'Interior Spaces',
    description: 'Crafting the void. Minimalist interiors that focus on material honesty and spatial silence.',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09be15c7?auto=format&fit=crop&q=80',
    content: [
      "The interior is where architecture meets the human body. Our interior spaces are conceived as atmospheric voids, stripped of noise and visual clutter to allow for profound psychological silence.",
      "We treat interior volumes as subtractive sculptures, carving spaces out of solid mass. Material palettes are severely restricted to natural stone, untreated timber, and raw concrete, allowing the subtle interplay of shadow and texture to become the primary decoration.",
      "Every fixture, transition, and threshold is obsessively detailed. We believe that true interior luxury is not found in accumulation, but in the perfect execution of emptiness."
    ],
    principles: [
      "Subtractive Spatial Carving",
      "Restricted Material Palettes",
      "Atmospheric Lighting Design",
      "Obsessive Detailing of Thresholds"
    ]
  },
  'research': {
    title: 'Research',
    description: 'Academic and material studies exploring the boundaries of concrete, light, and geometry.',
    image: 'https://images.unsplash.com/photo-1541888086225-ee5b307cc2ef?auto=format&fit=crop&q=80',
    content: [
      "Innovation in architecture requires rigorous, unbroken investigation. Our research division operates parallel to our built projects, exploring the theoretical and material limits of the discipline.",
      "We conduct exhaustive studies into advanced concrete formulations, high-performance glass technologies, and parametric optimization. This empirical data directly feeds back into our architectural and urban design studios, ensuring our practice remains at the absolute bleeding edge.",
      "Beyond materials, our research encompasses urban sociology, investigating how post-industrial societies inhabit and interact with high-density environments in the 21st century."
    ],
    principles: [
      "Advanced Material Formulation",
      "Parametric Environment Analysis",
      "Sociological Urban Studies",
      "Theoretical Prototyping"
    ]
  }
};

export default async function ExpertisePage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const data = expertiseData[resolvedParams.slug as keyof typeof expertiseData];

  if (!data) return notFound();

  return (
    <main className="w-full relative flex flex-col pt-32 min-h-screen bg-base">

      {/* Hero Section */}
      <div className="w-full px-6 md:px-12 max-w-7xl mx-auto flex flex-col justify-end min-h-[40vh] pb-12">
        <h1 className="font-sans font-bold text-5xl md:text-8xl tracking-tighter uppercase text-charcoal mb-8">
          {data.title}
        </h1>
        <p className="font-mono text-charcoal/70 max-w-2xl text-lg md:text-xl leading-relaxed">
          {data.description}
        </p>
      </div>

      {/* Massive Architecture Image */}
      <div className="w-full h-[60vh] md:h-[80vh] relative mb-24 md:mb-40 px-6 md:px-12 max-w-[100vw]">
        <div className="relative w-full h-full overflow-hidden">
          <Image
            src={data.image}
            alt={data.title}
            fill
            className="object-cover grayscale"
          />
        </div>
      </div>

      {/* Expanded Detailed Content Section */}
      <div className="w-full px-6 md:px-12 max-w-7xl mx-auto flex flex-col md:flex-row gap-16 md:gap-32 mb-32 md:mb-48">

        {/* Principles / Core List (Left Column) */}
        <div className="md:w-1/3 flex flex-col gap-8">
          <h3 className="font-mono text-charcoal/50 text-sm tracking-widest uppercase">
            Core Principles
          </h3>
          <ul className="flex flex-col gap-6">
            {data.principles.map((principle, idx) => (
              <li key={idx} className="font-sans font-medium text-xl md:text-2xl text-charcoal tracking-tight flex items-start">
                <span className="font-mono text-xs text-charcoal/40 mr-4 mt-2">0{idx + 1}</span>
                {principle}
              </li>
            ))}
          </ul>
        </div>

        {/* Deep Architectural Copy (Right Column) */}
        <div className="md:w-2/3 flex flex-col gap-8 md:gap-12">
          {data.content.map((paragraph, idx) => (
            <p key={idx} className="font-sans text-xl md:text-3xl text-charcoal/90 leading-[1.3] tracking-tight">
              {paragraph}
            </p>
          ))}
          <div className="w-24 h-[2px] bg-charcoal/20 mt-8" />
        </div>

      </div>

      <GiantFooter />
    </main>
  );
}
