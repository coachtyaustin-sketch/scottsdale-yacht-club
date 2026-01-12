import { motion } from "framer-motion";
import heroImage from "@assets/generated_images/desert_meets_calm_water.png";
import atmosphereImage from "@assets/generated_images/vintage_sailboat_on_calm_water.png";
import objectsImage from "@assets/generated_images/minimal_leather_goods_still_life.png";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Opening />
      <Atmosphere />
      <WhatThisIs />
      <Objects />
      <Access />
      <Continuity />
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 mix-blend-difference">
      <nav className="px-8 py-6 md:px-12 lg:px-16">
        <p 
          className="font-display text-lg tracking-wide text-white"
          data-testid="nav-logo"
        >
          Scottsdale Yacht Club
        </p>
      </nav>
    </header>
  );
}

function Opening() {
  return (
    <section className="relative h-screen w-full overflow-hidden grain" data-testid="section-opening">
      <motion.div 
        className="absolute inset-0"
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.8, ease: "easeOut" }}
      >
        <img
          src={heroImage}
          alt="Desert meeting water at golden hour"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/30" />
      </motion.div>
      
      <div className="absolute inset-0 flex items-end pb-24 md:pb-32">
        <div className="px-8 md:px-12 lg:px-16">
          <motion.p
            className="font-display text-2xl md:text-3xl lg:text-4xl text-white/90 font-light italic max-w-xl leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
            data-testid="text-opening-statement"
          >
            Where the desert ends and the water begins.
          </motion.p>
        </div>
      </div>
    </section>
  );
}

function Atmosphere() {
  return (
    <section className="relative grain" data-testid="section-atmosphere">
      <div className="h-[70vh] md:h-[80vh] w-full overflow-hidden">
        <motion.img
          src={atmosphereImage}
          alt="Vintage sailboat on calm turquoise water"
          className="h-full w-full object-cover"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
          viewport={{ once: true }}
        />
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-background to-transparent" />
      
      <motion.div 
        className="absolute bottom-12 right-8 md:right-12 lg:right-16"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
        viewport={{ once: true }}
      >
        <p className="font-sans text-sm tracking-widest text-foreground/60 uppercase" data-testid="text-atmosphere">
          Somewhere between sun and time
        </p>
      </motion.div>
    </section>
  );
}

function WhatThisIs() {
  return (
    <section className="py-32 md:py-48 px-8 md:px-12 lg:px-16 grain" data-testid="section-what">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="font-display text-2xl md:text-3xl lg:text-4xl text-foreground font-light leading-relaxed text-balance" data-testid="text-what-statement">
            A desert born yacht club. For people with good lives who want more range. 
            Movement without making life into a project.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function Objects() {
  return (
    <section className="py-24 md:py-32 grain" data-testid="section-objects">
      <motion.div 
        className="px-8 md:px-12 lg:px-16 mb-12"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <p className="font-sans text-xs tracking-widest text-muted-foreground uppercase">
          Objects
        </p>
      </motion.div>
      
      <motion.div 
        className="px-8 md:px-12 lg:px-16 max-w-4xl"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <div className="aspect-[4/3] overflow-hidden">
          <img
            src={objectsImage}
            alt="Minimal leather goods"
            className="h-full w-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700"
            data-testid="img-objects"
          />
        </div>
        <p className="mt-6 font-sans text-sm text-muted-foreground" data-testid="text-objects-caption">
          Things that get better with time.
        </p>
      </motion.div>
    </section>
  );
}

function Access() {
  return (
    <section className="py-32 md:py-48 px-8 md:px-12 lg:px-16 grain" data-testid="section-access">
      <div className="max-w-xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="font-sans text-xs tracking-widest text-muted-foreground uppercase mb-8">
            Access
          </p>
          <p className="font-display text-xl md:text-2xl text-foreground font-light leading-relaxed mb-8" data-testid="text-access-statement">
            Membership is quiet. By introduction or inquiry.
          </p>
          <a 
            href="mailto:hello@scottsdaleyachtclub.com" 
            className="inline-block font-sans text-sm text-muted-foreground hover:text-foreground transition-colors duration-300 border-b border-muted-foreground/30 hover:border-foreground/50 pb-1"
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
    <section className="py-24 md:py-32 px-8 md:px-12 lg:px-16 border-t border-border grain" data-testid="section-continuity">
      <div className="max-w-xl">
        <motion.p
          className="font-display text-lg md:text-xl text-muted-foreground font-light italic"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          data-testid="text-continuity"
        >
          Objects, experiences, and moments arrive when they arrive.
        </motion.p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-16 md:py-24 px-8 md:px-12 lg:px-16 grain" data-testid="section-footer">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
        <div>
          <p className="font-display text-lg tracking-wide text-foreground" data-testid="footer-logo">
            Scottsdale Yacht Club
          </p>
          <p className="font-sans text-xs text-muted-foreground mt-2">
            Est. Arizona
          </p>
        </div>
        <p className="font-sans text-xs text-muted-foreground/60" data-testid="footer-copyright">
          {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
