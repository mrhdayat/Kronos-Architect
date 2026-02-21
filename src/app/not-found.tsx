import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 text-center bg-base text-charcoal">
      <h2 className="text-8xl font-sans font-bold tracking-tighter mb-4 text-bronze uppercase">404</h2>
      <h3 className="text-2xl font-sans font-bold mb-8 uppercase tracking-widest">Page Not Found</h3>
      <p className="font-mono text-charcoal/60 mb-12 max-w-md">
        The structural element you are looking for does not exist in our current blueprints.
      </p>
      <Link
        href="/"
        className="px-8 py-4 border border-charcoal/20 hover:border-bronze font-mono uppercase tracking-widest text-sm transition-colors"
      >
        Return to Index
      </Link>
    </div>
  );
}
