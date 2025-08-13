/**
 * The home page eagerly imported all of its child components.  This meant the
 * entire bundle had to be downloaded and parsed up‑front even though most
 * sections are below the fold.  To improve perceived performance we use
 * React.lazy to defer loading each component until it is actually needed.
 * When combined with Suspense this enables code‑splitting without any
 * additional configuration in Vite or Next.js.
 */
import React, { lazy, Suspense } from "react";

// Lazily import top‑level layout components.  These imports return a Promise
// which causes the bundler to create separate chunks.  See the React docs
// for details on lazy loading.
const Header = lazy(() => import("@/components/layout/Header"));
const Footer = lazy(() => import("@/components/layout/Footer"));

// Lazily load section components.  Each section will only be downloaded
// when it first needs to render.  Fallbacks can be customised to show
// skeletons or spinners; here we opt for `null` to avoid additional DOM.
const Hero = lazy(() => import("@/components/sections/Hero"));
const Features = lazy(() => import("@/components/sections/Features"));
const HealthcareSection = lazy(() => import("@/components/sections/HealthcareSection"));
const Instructions = lazy(() => import("@/components/sections/Instructions"));
const Products = lazy(() => import("@/components/sections/Products"));
const About = lazy(() => import("@/components/sections/About"));
const Contact = lazy(() => import("@/components/sections/Contact"));

const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Wrap lazily loaded components in Suspense.  Each fallback is kept
          intentionally small; replace `null` with a skeleton component or
          spinner to improve perceived performance when appropriate. */}
      <Suspense fallback={null}>
        <Header />
      </Suspense>
      <main>
        <Suspense fallback={null}>
          <Hero />
        </Suspense>
        <Suspense fallback={null}>
          <Features />
        </Suspense>
        <Suspense fallback={null}>
          <HealthcareSection />
        </Suspense>
        <Suspense fallback={null}>
          <Instructions />
        </Suspense>
        <Suspense fallback={null}>
          <Products />
        </Suspense>
        <Suspense fallback={null}>
          <About />
        </Suspense>
        <Suspense fallback={null}>
          <Contact />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );
};

// Export a memoised component to prevent unnecessary re‑renders of the
// top‑level page component.  The memoised version will only update when
// its props change which is never for this page.
export default React.memo(Index);
/**
 * Note: React.memo is used above to memoise the Index component.  Without
 * memoisation this component would re‑render whenever its parent renders,
 * even though its output is deterministic.  Memoisation avoids that
 * overhead.  See https://react.dev/reference/react/memo for details.
 */
