import { motion } from "framer-motion";
import logoSimple from "@assets/1000011255_1768245810036.png";
import heroIllustration from "@assets/1000011251_1768245810034.png";
import waterskiLady from "@assets/1000011259_1768245810017.png";
import sunsetScene from "@assets/1000011245_1768245687622.png";
import logoMark from "@assets/1000011257_1768245810035.png";

export default function Home() {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Header />
      <Opening />
      <Feeling />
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
    <header className="absolute top-0 left-0 right-0 z-50">
      <nav className="px-6 py-5 md:px-10 lg:px-14 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <p 
            className="font-display text-navy text-lg tracking-wide italic"
            data-testid="nav-logo"
          >
            SYC
          </p>
        </motion.div>
        <motion.p 
          className="font-sans text-xs tracking-widest text-navy/60 uppercase"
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

function Opening() {
  return (
    <section className="min-h-screen w-full flex flex-col items-center justify-center px-6 py-24 grain" data-testid="section-opening">
      <motion.div 
        className="max-w-md md:max-w-lg mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <img
          src={logoSimple}
          alt="Scottsdale Yacht Club Est. 1977"
          className="w-full h-auto"
          data-testid="img-logo"
        />
      </motion.div>
      
      <motion.p
        className="mt-12 font-sans text-sm tracking-widest text-navy/50 uppercase text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        data-testid="text-tagline"
      >
        Desert Surf & Sunsets
      </motion.p>
    </section>
  );
}

function Feeling() {
  return (
    <section className="py-20 md:py-28 px-6 md:px-10 lg:px-14 grain" data-testid="section-feeling">
      <div className="max-w-2xl mx-auto text-center">
        <motion.p
          className="font-display text-2xl md:text-3xl lg:text-4xl text-navy leading-snug italic"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          data-testid="text-feeling"
        >
          You built a good life.<br />
          <span className="text-navy/70">Now live one.</span>
        </motion.p>
      </div>
    </section>
  );
}

function Atmosphere() {
  return (
    <section className="relative py-12 md:py-20 grain" data-testid="section-atmosphere">
      <div className="max-w-4xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          viewport={{ once: true }}
        >
          <img
            src={heroIllustration}
            alt="Desert surf scene with surfer and mountains"
            className="w-full h-auto"
            data-testid="img-atmosphere"
          />
        </motion.div>
      </div>
      
      <motion.div 
        className="max-w-xl mx-auto text-center mt-10 md:mt-14 px-6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        viewport={{ once: true }}
      >
        <p className="font-sans text-sm md:text-base text-navy/60 leading-relaxed" data-testid="text-atmosphere-caption">
          More stories. More sun. More of whatever makes you feel alive.
        </p>
      </motion.div>
    </section>
  );
}

function WhatThisIs() {
  return (
    <section className="py-24 md:py-32 px-6 md:px-10 lg:px-14 grain" data-testid="section-what">
      <div className="max-w-xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <p className="font-display text-xl md:text-2xl text-navy leading-relaxed" data-testid="text-what-statement">
            For people who earned their seat at the table—and now want to leave it once in a while.
          </p>
          <p className="font-sans text-sm text-navy/50 mt-6" data-testid="text-what-subtext">
            Laugh harder. Love bigger. Stop saving the good wine.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function Objects() {
  return (
    <section className="py-16 md:py-24 grain" data-testid="section-objects">
      <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center max-w-5xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="order-2 md:order-1"
        >
          <p className="font-sans text-xs tracking-widest text-navy/40 uppercase mb-4">
            Objects
          </p>
          <p className="font-display text-lg md:text-xl text-navy leading-relaxed mb-4" data-testid="text-objects-description">
            Things for people who show up.
          </p>
          <p className="font-sans text-sm text-navy/50" data-testid="text-objects-detail">
            Hats. Bags. Things that go places with you.
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="order-1 md:order-2"
        >
          <img
            src={waterskiLady}
            alt="Vintage water ski illustration"
            className="w-full max-w-sm mx-auto h-auto"
            data-testid="img-objects"
          />
        </motion.div>
      </div>
    </section>
  );
}

function Access() {
  return (
    <section className="py-24 md:py-32 grain" data-testid="section-access">
      <div className="max-w-5xl mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <img
              src={logoMark}
              alt="Scottsdale Yacht Club logo"
              className="w-full max-w-xs mx-auto md:mx-0 h-auto opacity-90"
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
            <p className="font-display text-lg md:text-xl text-navy leading-relaxed mb-3" data-testid="text-access-statement">
              Membership is quiet.
            </p>
            <p className="font-sans text-sm text-navy/50 mb-8" data-testid="text-access-subtext">
              By introduction or inquiry.
            </p>
            <a 
              href="mailto:hello@scottsdaleyachtclub.com" 
              className="inline-block font-sans text-sm text-navy/70 hover:text-navy transition-colors duration-300 border-b border-navy/20 hover:border-navy/50 pb-0.5"
              data-testid="link-contact"
            >
              hello@scottsdaleyachtclub.com
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Continuity() {
  return (
    <section className="py-20 md:py-28 px-6 md:px-10 lg:px-14 border-t border-navy/10 grain" data-testid="section-continuity">
      <div className="max-w-xl mx-auto text-center">
        <motion.p
          className="font-display text-base md:text-lg text-navy/60 italic"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.9 }}
          viewport={{ once: true }}
          data-testid="text-continuity"
        >
          Experiences and objects arrive when they arrive.
        </motion.p>
        <motion.p
          className="font-sans text-xs text-navy/40 mt-4"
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
    <footer className="py-12 md:py-16 px-6 md:px-10 lg:px-14 grain" data-testid="section-footer">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex items-center gap-3">
            <p className="font-display text-navy italic" data-testid="footer-logo">
              Scottsdale Yacht Club
            </p>
            <span className="text-navy/30">·</span>
            <p className="font-sans text-xs text-navy/40">
              Arizona
            </p>
          </div>
          <div className="flex items-center gap-6">
            <p className="font-sans text-xs text-navy/40 tracking-wide">
              Desert Surf & Sunsets
            </p>
            <p className="font-sans text-xs text-navy/30" data-testid="footer-year">
              Since '77
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
