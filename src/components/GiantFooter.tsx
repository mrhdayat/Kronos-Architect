'use client';

import { useState } from 'react';
import { useFormStatus } from 'react-dom';
import MagneticButton from '@/components/MagneticButton';

function FormButton() {
  const { pending } = useFormStatus();

  return (
    <MagneticButton strength={40} className="w-48">
      <button
        type="submit"
        disabled={pending}
        className={`group relative overflow-hidden font-mono uppercase tracking-widest text-sm py-4 border-b border-charcoal/30 flex justify-between items-center transition-colors duration-300 w-full ${pending ? 'opacity-50 cursor-not-allowed' : 'hover:border-bronze cursor-pointer'}`}
      >
        <span className="relative z-10">{pending ? 'Sending...' : 'Send Inquiry'}</span>
        {/* Small arrow indicator */}
        <span className={`relative z-10 transition-transform duration-300 ${pending ? 'translate-x-0' : 'group-hover:translate-x-2'}`}>
          →
        </span>
        {/* Background fill on hover (optional subtle effect) */}
        <div className="absolute inset-0 bg-bronze/5 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />
      </button>
    </MagneticButton>
  );
}

// Dummy server action to simulate realistic Form CRO setup
async function simulateSubmit(formData: FormData) {
  // Wait to show "loading" status per form-cro requirements
  await new Promise(resolve => setTimeout(resolve, 1500));

  const email = formData.get('email');
  if (!email || typeof email !== 'string' || !email.includes('@')) {
    return { error: 'Please enter a valid email address.' };
  }

  return { success: true };
}

export default function GiantFooter() {
  const [status, setStatus] = useState<{ error?: string, success?: boolean } | null>(null);

  const handleSubmit = async (formData: FormData) => {
    setStatus(null);
    const result = await simulateSubmit(formData);
    setStatus(result);
  };

  return (
    <footer className="w-full min-h-[90svh] flex flex-col justify-end bg-charcoal text-base px-8 lg:px-24 py-16 relative overflow-hidden group">
      {/* Hover background interaction */}
      <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-40 transition-opacity duration-1000 ease-in-out pointer-events-none" />

      <div className="relative z-10 flex flex-col lg:flex-row justify-between items-end gap-16">

        {/* Contact Form Section */}
        <div className="w-full lg:w-1/3 flex flex-col">
          <h3 className="font-sans font-bold tracking-tighter uppercase text-2xl mb-8">Start a Conversation</h3>

          <form action={handleSubmit} className="flex flex-col gap-6">

            <div className="relative flex flex-col">
              <label htmlFor="email" className="sr-only">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Your email address"
                required
                className="bg-transparent border-b border-base/30 py-4 focus:outline-none focus:border-bronze focus:ring-0 transition-colors duration-300 font-mono text-sm placeholder:text-base/40 peer"
              />
              {/* Form CRO: Inline Error Handling */}
              {status?.error && (
                <span className="text-red-400 font-mono text-xs mt-2 flex items-center gap-2">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-400" />
                  {status.error}
                </span>
              )}
              {status?.success && (
                <span className="text-green-400 font-mono text-xs mt-2 flex items-center gap-2">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-400" />
                  Inquiry received. We will be in touch.
                </span>
              )}
            </div>

            <FormButton />
          </form>
        </div>

        {/* Giant Typography Address */}
        <div className="w-full lg:w-2/3 flex flex-col items-start lg:items-end">
          <a
            href="mailto:contact@kronosarch.com"
            className="font-sans font-bold text-4xl sm:text-6xl md:text-7xl lg:text-9xl tracking-tighter uppercase hover:text-bronze transition-colors duration-500 will-change-transform transform hover:-translate-y-2 origin-bottom block"
          >
            hello@kronos
          </a>
          <div className="flex gap-12 mt-8 font-mono text-xs uppercase tracking-widest text-base/60">
            <a href="#" className="hover:text-base transition-colors">Instagram</a>
            <a href="#" className="hover:text-base transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-base transition-colors">Are.na</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
