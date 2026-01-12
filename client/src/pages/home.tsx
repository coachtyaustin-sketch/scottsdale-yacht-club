import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import logoSimple from "@assets/1000011255_1768245810036.png";
import heroIllustration from "@assets/1000011251_1768245810034.png";
import waterskiLady from "@assets/1000011259_1768245810017.png";
import sunsetScene from "@assets/1000011245_1768245810015.png";
import logoMark from "@assets/1000011257_1768245810035.png";
import speedboat from "@assets/generated_images/luxury_speedboat_at_golden_hour.png";
import poolside from "@assets/generated_images/desert_resort_poolside_sunset.png";
import aerialLake from "@assets/generated_images/aerial_desert_lake_yacht_sunset.png";
import cocktailHands from "@assets/generated_images/hands_holding_sunset_cocktail.png";
import heroBackground from "@assets/generated_images/cinematic_desert_lake_golden_hour.png";

export default function Home() {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Header />
      <HeroSection />
      <FeelingSplit />
      <FullBleedImage src={speedboat} alt="Luxury speedboat at golden hour" />
      <LifestyleGrid />
      <ParallaxQuote />
      <FullBleedImage src={aerialLake} alt="Aerial view of desert lake" overlay />
      <WhatThisIs />
      <ObjectsSection />
      <FullBleedImage src={poolside} alt="Desert resort poolside" />
      <Access />
      <Continuity />
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 mix-blend-difference pointer-events-none">
      <nav className="px-6 py-5 md:px-10 lg:px-14 flex justify-between items-center pointer-events-auto">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <p 
            className="font-display text-white text-lg tracking-wide italic"
            data-testid="nav-logo"
          >
            SYC
          </p>
        </motion.div>
        <motion.p 
          className="font-sans text-xs tracking-widest text-white/80 uppercase"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Est. 1977
        </motion.p>
      </nav>
    </header>
  );
}

function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const boxY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  return (
    <section ref={ref} className="relative h-screen w-full overflow-hidden" data-testid="section-hero">
      <motion.div 
        className="absolute inset-0"
        style={{ y, scale }}
      >
        <img
          src={heroBackground}
          alt="Desert lake at golden hour"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/20" />
      </motion.div>
      
      <div className="absolute inset-0 flex items-center justify-center px-6">
        <motion.div 
          className="bg-white/95 backdrop-blur-sm px-12 py-14 md:px-20 md:py-20 lg:px-28 lg:py-24 shadow-2xl"
          style={{ y: boxY }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <motion.img
            src={logoSimple}
            alt="Scottsdale Yacht Club"
            className="w-56 md:w-72 lg:w-80 h-auto mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            data-testid="img-hero-logo"
          />
          <motion.p
            className="mt-6 font-sans text-xs tracking-[0.25em] text-navy/50 uppercase text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            Desert Surf & Sunsets
          </motion.p>
        </motion.div>
      </div>

      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.4 }}
      >
        <motion.div 
          className="w-px h-16 bg-gradient-to-b from-white/60 to-transparent"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}

function FeelingSplit() {
  return (
    <section className="py-28 md:py-40 px-6 md:px-10 lg:px-14 grain" data-testid="section-feeling">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-navy leading-tight" data-testid="text-feeling-main">
            You built a good life.
          </h2>
          <p className="font-display text-4xl md:text-5xl lg:text-6xl text-navy/50 italic mt-2" data-testid="text-feeling-sub">
            Now live one.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function FullBleedImage({ src, alt, overlay = false }: { src: string; alt: string; overlay?: boolean }) {
  return (
    <section className="relative h-[60vh] md:h-[80vh] w-full overflow-hidden">
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.1, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2 }}
        viewport={{ once: true }}
      >
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover"
        />
        {overlay && (
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        )}
      </motion.div>
    </section>
  );
}

function LifestyleGrid() {
  return (
    <section className="py-20 md:py-28 px-6 md:px-10 grain" data-testid="section-lifestyle">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          <motion.div
            className="relative aspect-[4/3] overflow-hidden rounded-sm"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <img
              src={cocktailHands}
              alt="Sunset cocktail moment"
              className="h-full w-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </motion.div>
          
          <motion.div
            className="flex items-center justify-center p-8 md:p-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            viewport={{ once: true }}
          >
            <div className="text-center md:text-left">
              <p className="font-display text-xl md:text-2xl text-navy leading-relaxed" data-testid="text-lifestyle">
                More stories. More sun. More of whatever makes you feel alive.
              </p>
              <p className="font-sans text-sm text-navy/50 mt-4">
                Stop saving the good wine.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ParallaxQuote() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);

  return (
    <section ref={ref} className="py-32 md:py-48 px-6 overflow-hidden grain" data-testid="section-quote">
      <motion.div 
        className="max-w-3xl mx-auto text-center"
        style={{ y }}
      >
        <motion.p
          className="font-display text-2xl md:text-3xl lg:text-4xl text-navy/80 italic leading-relaxed"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          data-testid="text-quote"
        >
          "Laugh harder. Love bigger. Leave the table once in a while."
        </motion.p>
      </motion.div>
    </section>
  );
}

function WhatThisIs() {
  return (
    <section className="py-24 md:py-32 px-6 md:px-10 lg:px-14 grain" data-testid="section-what">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <img
              src={heroIllustration}
              alt="Desert surf scene"
              className="w-full h-auto"
            />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <p className="font-sans text-xs tracking-widest text-navy/40 uppercase mb-6">
              What This Is
            </p>
            <p className="font-display text-xl md:text-2xl text-navy leading-relaxed mb-4" data-testid="text-what-statement">
              A place for people who earned their seat at the table—and now want to leave it once in a while.
            </p>
            <p className="font-sans text-sm text-navy/50 leading-relaxed" data-testid="text-what-detail">
              Movement and cocktails. Sun and water. Experiences over acquisitions. No projects. No pressure.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ObjectsSection() {
  return (
    <section className="py-20 md:py-28 grain" data-testid="section-objects">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <motion.div 
          className="mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="font-sans text-xs tracking-widest text-navy/40 uppercase">
            Objects
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-3 gap-8 items-end">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="md:col-span-1"
          >
            <p className="font-display text-xl md:text-2xl text-navy leading-relaxed mb-4" data-testid="text-objects-title">
              Things for people who show up.
            </p>
            <p className="font-sans text-sm text-navy/50">
              Hats. Bags. Things that go places with you.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            viewport={{ once: true }}
            className="md:col-span-2"
          >
            <img
              src={waterskiLady}
              alt="Vintage water ski illustration"
              className="w-full max-w-md mx-auto md:mx-0 md:ml-auto h-auto"
              data-testid="img-objects"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Access() {
  return (
    <section className="py-28 md:py-36 grain" data-testid="section-access">
      <div className="max-w-4xl mx-auto px-6 md:px-10 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <img
            src={logoMark}
            alt="Scottsdale Yacht Club logo"
            className="w-40 md:w-48 h-auto mx-auto mb-12 opacity-80"
            data-testid="img-access-logo"
          />
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <p className="font-sans text-xs tracking-widest text-navy/40 uppercase mb-6">
            Access
          </p>
          <p className="font-display text-2xl md:text-3xl text-navy leading-relaxed mb-3" data-testid="text-access-statement">
            Membership is quiet.
          </p>
          <p className="font-sans text-base text-navy/50 mb-10" data-testid="text-access-subtext">
            By introduction or inquiry.
          </p>
          <a 
            href="mailto:hello@scottsdaleyachtclub.com" 
            className="inline-block font-sans text-base text-navy hover:text-sunset transition-colors duration-300 border-b-2 border-navy/20 hover:border-sunset pb-1"
            data-testid="link-contact"
          >
            hello@scottsdaleyachtclub.com
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function Continuity() {
  return (
    <section className="py-20 md:py-28 px-6 md:px-10 lg:px-14 border-t border-navy/10 grain" data-testid="section-continuity">
      <div className="max-w-xl mx-auto text-center">
        <motion.p
          className="font-display text-lg md:text-xl text-navy/60 italic"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.9 }}
          viewport={{ once: true }}
          data-testid="text-continuity"
        >
          Experiences and objects arrive when they arrive.
        </motion.p>
        <motion.p
          className="font-sans text-sm text-navy/40 mt-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          viewport={{ once: true }}
        >
          No schedule. No pressure. Just more life.
        </motion.p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-14 md:py-20 px-6 md:px-10 lg:px-14 bg-navy grain" data-testid="section-footer">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div>
            <p className="font-display text-xl text-white/90 italic mb-2" data-testid="footer-logo">
              Scottsdale Yacht Club
            </p>
            <p className="font-sans text-xs text-white/40">
              Arizona · Since 1977
            </p>
          </div>
          <div className="flex flex-col md:items-end gap-2">
            <p className="font-sans text-sm text-white/50 tracking-wide">
              Desert Surf & Sunsets
            </p>
            <a 
              href="mailto:hello@scottsdaleyachtclub.com" 
              className="font-sans text-xs text-white/40 hover:text-white/70 transition-colors"
            >
              hello@scottsdaleyachtclub.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
