# Kronos Architect — Portfolio Website

A premium, brutalist-inspired architectural portfolio website built with Next.js 15, React 19, and Tailwind CSS. The project features luxurious typography, high-performance CSS transitions, and an immersive user experience designed to showcase monumental architecture.

![Architecture Showcase](https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80)

## 🏛 Visual Identity
The visual identity of Kronos Architect is defined by **Monumental Minimalism**. It relies on raw material honesty, avoiding superfluous decoration. 
- **Typography:** Swiss/Brutalist combinations using a sharp sans-serif (Inter/Helvetica style) for massive headings and a technical monospaced font for details, metadata, and timestamps.
- **Color Palette:** A highly restrained palette consisting strictly of 'Base' (an off-white, raw canvas color) and 'Charcoal' (a deep, almost black tone for stark contrast).
- **Interactions:** Subtle, sophisticated animations that simulate physical weight, such as custom character-staggered typing reveals and high-end CSS page transitions.

## 🚀 Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router)
- **Library:** [React 19](https://react.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations:** Custom CSS3 Transitions & Keyframes (formerly GSAP, refactored for Next.js 15 SSR compatibility)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Typography:** Next.js Font Optimization (`next/font/google`)

## ✨ Key Features

- **Immersive Preloader:** A brutally minimalist CSS preloader that perfectly masks the initial load and sets the tone before elegantly sliding away to reveal the hero section.
- **Custom Page Transitions:** An architectural "iron curtain" overlay that physically drops and rises between route changes to provide a seamless, SPA-like navigation experience without hydration mismatches.
- **Staggered Text Reveals:** A custom React component that splits massive typography into individual characters to simulate an editorial, high-speed decoding/typing unveil on scroll.
- **60fps Infinite Marquee:** A purely CSS-driven marquee running seamlessly behind the awards section, avoiding JavaScript overhead for constant background movement.
- **Fullscreen Navigation:** A stark, full-bleed menu overlay that interrupts the viewport to focus solely on primary routing.

## ⚙️ Getting Started

First, ensure you have Node.js installed, then clone the repository and install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📂 Project Structure

- `src/app/`: Next.js 15 App Router pages and layouts.
  - `page.tsx`: The primary landing page.
  - `layout.tsx`: Root layout containing the global `PageTransition` and Context Providers.
  - `expertise/[slug]/page.tsx`: Dynamic routes for individual architectural disciplines.
- `src/components/`: Reusable React components.
  - `PageTransition.tsx`: State-driven curtain animation orchestrator.
  - `TransitionLink.tsx`: The custom `<a>` replacement that triggers exit animations before routing.
  - `VisionSection.tsx`: Features the character-stagger animation and the firm's manifesto.
  - `Header.tsx` & `Navigation.tsx`: The fixed header bar and the fullscreen menu logic.
  - `AwardsSection.tsx`: Contains the CSS marquee and recognition grid.
- `src/app/globals.css`: Tailwind layer directives, custom CSS variables, the noise background overlay, and `@keyframes` definitions.

## 🛠 Advanced Features implemented
* **Dark Mode Adaptability:** The site utilizes a global SVG noise filter (`body::before`) rendered natively in CSS that adds a physical paper/concrete texture, seamlessly blending with the extreme monochrome palette.
* **Scroll Integrity:** Native CSS scroll-snapping and smooth behavior mapped conditionally to prevent stuttering on iOS/Safari engines.

## 📝 License
Proprietary / Closed Source. Design and concept inspired by ultra-modern architectural portfolios like Telha Clarke.
