import Link from 'next/link';
import MagneticButton from '@/components/MagneticButton';

export default function VerticalNav() {
  return (
    <nav className="fixed left-0 top-0 w-32 h-full border-r border-charcoal/10 flex flex-col justify-between py-12 px-0 bg-base/80 backdrop-blur-md z-40 hidden md:flex">
      {/* Brand / Logo */}
      <div className="flex-1 flex items-start justify-center pt-8">
        <MagneticButton strength={20}>
          <div className="text-sm font-mono tracking-widest uppercase origin-center -rotate-90 whitespace-nowrap">
            <Link href="/" className="hover:text-bronze transition-colors duration-300">
              Kronos Arch
            </Link>
          </div>
        </MagneticButton>
      </div>

      {/* Navigation Links */}
      <ul className="flex flex-col gap-8 text-sm font-mono tracking-wider items-center w-full">
        <li>
          <MagneticButton>
            <Link href="/" className="hover:text-bronze transition-colors duration-300">
              Index
            </Link>
          </MagneticButton>
        </li>
        <li>
          <MagneticButton>
            <Link href="/studio" className="hover:text-bronze transition-colors duration-300">
              Studio
            </Link>
          </MagneticButton>
        </li>
        <li>
          <MagneticButton>
            <Link href="/contact" className="hover:text-bronze transition-colors duration-300">
              Contact
            </Link>
          </MagneticButton>
        </li>
      </ul>

      {/* Aesthetic Spacer / Year */}
      <div className="flex-1 flex items-end justify-center">
        <span className="text-xs font-mono text-charcoal/40">©26</span>
      </div>
    </nav>
  );
}
