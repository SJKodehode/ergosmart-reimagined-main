import { Button, Image } from "@heroui/react";
import { motion } from "framer-motion";
import React, { memo, useCallback } from "react";
import heroImage1 from "@/assets/resized/hero-img-1.jpg";
import heroImage2 from "@/assets/resized/hero-image-2.jpg";
import heroImage3 from "@/assets/resized/product-collection.jpg";

/**
 * Hero section.  Memoising this component prevents unnecessary re‑renders.
 * The scroll handler is wrapped in useCallback to preserve its identity.  We
 * also set appropriate loading priorities on images: the primary hero image is
 * eagerly loaded while secondary images are lazily loaded.  This helps the
 * browser prioritise the most important assets without blocking the initial
 * render【378229351337888†L120-L137】.
 */
const Hero: React.FC = () => {
  const scrollToContact = useCallback(() => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <section className="relative min-h-screen bg-hero-bg overflow-hidden md:max-w-full max-w-lg mx-auto">
      <div className="container mx-auto px-4 pb-20 pt-6">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold mb-8"
          >
            En <span className="text-hero-accent">enklere</span> hverdag.
          </motion.h1>
          
          <motion.div 

            className="grid grid-cols-1 xl:grid-cols-6 md:gap-4 gap-2 md:gap-y-3 max-w-2xl xl:max-w-7xl mx-4 sm:mx-auto mb-16"
          >
            <motion.div 
            initial={{ opacity: 0, scale: 0.8}}
            animate={{ opacity: 1, scale: 1}}
            transition={{duration: 0.6, delay: 0}}
            className="md:col-span-1 md:row-span-2 xl:grid hidden xl:col-start-2">
              <Image
                src={heroImage1}
                alt="Ergonomisk klut i bruk"
                className="rounded-3xl shadow-lg opacity-100 hidden md:grid"
                /**
                 * This secondary image is marked as lazy to prevent it from
                 * blocking the critical rendering path.  The browser will
                 * initiate loading only when it’s near the viewport.
                 */
                loading="lazy"
                fetchPriority="auto"
                classNames={{
                  wrapper: "w-full h-full"
                }}
              />
            </motion.div>
            
            <motion.div 
            initial={{ opacity: 0, scale: 0.9}}
            animate={{ opacity: 1, scale: 1}}
            transition={{duration: 0.6, delay: 0.3}}
            className="xl:col-span-3 xl:row-span-3 mt-10 xl:mt-0">
              <Image
                src={heroImage2}
                alt="Person bruker ergonomisk håndkle"
                className="rounded-3xl shadow-lg opacity-100 xl:h-[449px]"
                /**
                 * The main hero image is eager because it is above the fold and
                 * should be loaded as soon as possible.  We still specify
                 * fetchPriority=high to hint to the browser that this asset is
                 * critical.
                 */
                loading="eager"
                fetchPriority="high"
                classNames={{
                  wrapper: " w-full h-full"
                }}
              />
            </motion.div>
            <motion.div 
            initial={{ opacity: 0, scale: 0.8}}
            animate={{ opacity: 1, scale: 1}}
            transition={{duration: 0.6, delay: 0.6}}
            className="md:col-span-1 md:row-span-1 xl:grid hidden xl:col-start-2">
              <Image
                src={heroImage3}
                alt="Ergonomisk klut i bruk"
                className="rounded-3xl shadow-lg opacity-100 hidden md:grid"
                /**
                 * This tertiary image is also lazily loaded.  A height is set
                 * explicitly to prevent layout shifts when the image loads.
                 */
                loading="lazy"
                fetchPriority="auto"
                height={134.88}
                classNames={{
                  wrapper: "w-full h-full"
                }}
              />
            </motion.div>
            
            
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <p className="text-base md:text-lg max-w-4xl mx-auto text-muted-foreground">
              Våre ergonomiske kluter er utviklet for å gjøre daglige oppgaver enklere. 
              Gjennom innovativ utforming skaper vi en enklere, mer effektiv hverdag.
            </p>
            
            <Button
              size="lg"
              className="bg-hero-accent text-white font-semibold px-8 py-6 text-lg rounded-md"
              onClick={scrollToContact}
            >
              Kontakt oss
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Memoise and export.  Export both named and default versions so that
// existing imports continue to work.  Without memoisation this component
// would re-render on each parent update even if its props never change.
export const HeroMemo = memo(Hero);
export { HeroMemo as Hero };
export default HeroMemo;