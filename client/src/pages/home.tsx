import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import logoSimple from "@assets/SYC_Logo_PNG_1768511743308.png";
import heroIllustration from "@assets/1000011251_1768245810034.png";
import waterskiLady from "@assets/1000011259_1768245810017.png";
import sunsetScene from "@assets/1000011245_1768245810015.png";
import logoMark from "@assets/1000011257_1768245810035.png";
import speedboat from "@assets/generated_images/luxury_speedboat_at_golden_hour.png";
import poolside from "@assets/generated_images/desert_resort_poolside_sunset.png";
import aerialLake from "@assets/generated_images/aerial_desert_lake_yacht_sunset.png";
import cocktailHands from "@assets/generated_images/hands_holding_sunset_cocktail.png";
import heroBackground from "@assets/generated_images/vintage_seaplane_at_dock_with_syc77_tail_number.png";
import dinnerParty from "@assets/generated_images/elegant_dinner_party_with_branded_attire.png";
import friendsFun from "@assets/generated_images/friends_at_sunset_party_with_branded_clothing.png";
import convertibleSunset from "@assets/generated_images/convertible_drive_with_branded_cap.png";
import poolsideCheers from "@assets/generated_images/poolside_toast_with_branded_resort_wear.png";
import desertFirepit from "@assets/generated_images/firepit_gathering_with_branded_clothing.png";
import bigBrothers from "@assets/stock_images/big_brothers_big_sis_4c54bf07.jpg";
import feedingAmerica from "@assets/stock_images/feeding_america_logo_e8e36372.jpg";
import bestFriends from "@assets/stock_images/best_friends_animal__63f19bd0.jpg";

export default function Home() {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Header />
      <HeroSection />
      <FeelingSplit />
      <LifestyleGrid />
      <TheCode />
      <GetStarted />
      <ParallaxQuote />
      <WhatThisIs />
      <ObjectsSection />
      <FullBleedImage src={heroBackground} alt="Vintage seaplane adventure" />
      <Access />
      <Continuity />
      <Contribution />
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
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const logoY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section ref={ref} className="relative h-screen w-full overflow-hidden" data-testid="section-hero">
      <motion.div 
        className="absolute inset-0"
        style={{ y }}
      >
        <img
          src={heroBackground}
          alt="Desert lake at golden hour"
          className="h-full w-full object-cover object-[center_75%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
      </motion.div>
      
      <div className="absolute inset-0 flex items-end justify-center pb-24 md:pb-32 px-6 pointer-events-none">
        <motion.div 
          className="text-center w-full"
          style={{ y: logoY, opacity }}
        >
          <motion.img
            src={logoSimple}
            alt="Scottsdale Yacht Club"
            className="w-full max-w-xl md:max-w-3xl h-auto mx-auto drop-shadow-lg opacity-90"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            data-testid="img-hero-logo"
          />
          <motion.p
            className="font-sans text-white/90 text-sm md:text-base tracking-[0.2em] uppercase mt-6 drop-shadow-md"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            data-testid="text-hero-tagline"
          >
            Exclusive club for those who want to feel more alive
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}

function FeelingSplit() {
  return (
    <section className="py-24 md:py-36 px-6 md:px-10 lg:px-14 grain" data-testid="section-feeling">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="mb-20 text-center"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl text-navy leading-[0.9] tracking-tight" data-testid="text-feeling-main">
            Let life surprise you again.
          </h2>
        </motion.div>
        
        <div className="grid md:grid-cols-12 gap-8 md:gap-12 items-start">
          <motion.div 
            className="md:col-span-5"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <p className="font-display text-2xl md:text-3xl text-navy leading-relaxed">
              Somewhere between a country club and a dive bar. An adventure that proves you really can have it all.
            </p>
          </motion.div>
          
          <motion.div 
            className="md:col-span-7"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <p className="font-sans text-lg text-navy/70 leading-relaxed mb-8">
              We help you break the routine without breaking your life. More movement, better stories, and days that feel a little more alive than yesterday.
            </p>
            <p className="font-sans text-lg text-navy/70 leading-relaxed">
              Less autopilot, more daylight, and the quiet confidence that there’s still plenty left to explore.
            </p>
          </motion.div>
        </div>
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
              src={friendsFun}
              alt="Friends laughing at desert sunset party"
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
                New friends, new job, new destinations... whatever makes you feel alive.
              </p>
              <p className="font-display text-xl md:text-2xl text-navy mt-4 font-bold leading-relaxed">
                -Stop saving the good wine
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function TheCode() {
  const items = [
    { title: "On Purpose", text: "It’s not found in a seminar. It’s found at the end of a dock, in a conversation that goes all night, or halfway up a mountain you didn't think you could climb." },
    { title: "On Happiness", text: "Less to prove. More to share. The sun on your face and nowhere to be for at least an hour." },
    { title: "On Living", text: "Turn off the autopilot. Take the long way home. Say yes to the things that scare you just a little bit." },
    { title: "On Wealth", text: "Money matters, but it's just the ticket to the show. Real wealth is found in memories, relationships, and the luxury of time." }
  ];

  return (
    <section className="py-24 md:py-32 px-6 md:px-10 lg:px-14 grain border-t border-navy/5" data-testid="section-code">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <p className="font-display text-2xl text-navy mb-4 italic">{item.title}</p>
              <p className="font-sans text-base md:text-lg text-navy/70 leading-relaxed">
                {item.text}
              </p>
            </motion.div>
          ))}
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
        className="max-w-4xl mx-auto text-center"
        style={{ y }}
      >
        <motion.p
          className="font-display text-3xl md:text-4xl lg:text-5xl text-navy/80 italic leading-relaxed"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          data-testid="text-quote"
        >
          "If we couldn't laugh, we would all go insane."
        </motion.p>
      </motion.div>
    </section>
  );
}

import essentialsFlatlay from "@assets/generated_images/yacht_club_essentials_flatlay.png";

function GetStarted() {
  return (
    <section className="py-24 md:py-32 px-6 md:px-10 lg:px-14 grain bg-navy/5" data-testid="section-get-started">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="order-2 md:order-1"
          >
            <img
              src={essentialsFlatlay}
              alt="Yacht Club Essentials Collection"
              className="w-full h-auto shadow-xl rounded-sm"
            />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="order-1 md:order-2"
          >
            <p className="font-sans text-xs tracking-widest text-navy/40 uppercase mb-6">
              The Essentials
            </p>
            <h3 className="font-display text-3xl md:text-4xl text-navy leading-tight mb-6">
              You don't need a yacht to join the club.
            </h3>
            <p className="font-sans text-lg text-navy/70 leading-relaxed mb-8">
              You just need the right state of mind—and maybe a few provisions. Start your journey with the pieces designed to take you from sunrise coffee to sunset cocktails.
            </p>
            <button className="px-8 py-4 bg-navy text-white font-sans text-sm tracking-widest uppercase hover:bg-navy/90 transition-colors duration-300">
              Shop the Collection
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function InspireGrid() {
  const panels = [
    {
      img: convertibleSunset,
      title: "Break Away",
      subtitle: "Why wait for 'someday'?"
    },
    {
      img: poolsideCheers,
      title: "Come Together",
      subtitle: "Good company makes the journey."
    },
    {
      img: desertFirepit,
      title: "Stay Awhile",
      subtitle: "This is what you've been working for."
    }
  ];

  return (
    <section className="py-2 grain">
      <div className="flex flex-col md:grid md:grid-cols-3 h-auto md:h-[80vh]">
        {panels.map((panel, i) => (
          <div key={i} className="relative h-[50vh] md:h-full w-full group overflow-hidden border-b md:border-b-0 md:border-r border-white/10 last:border-b-0 last:border-r-0">
             <img src={panel.img} alt={panel.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"/>
             <div className="absolute inset-0 bg-navy/20 group-hover:bg-navy/10 transition-colors duration-500" />
             <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                <h3 className="font-display text-3xl text-white drop-shadow-md opacity-90 group-hover:opacity-100 transition-opacity transform translate-y-4 group-hover:translate-y-0 duration-500">{panel.title}</h3>
                <p className="font-sans text-sm tracking-widest text-white/80 uppercase mt-2 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0 delay-100">{panel.subtitle}</p>
             </div>
          </div>
        ))}
      </div>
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
              Adventures. Tall tales. Cold drinks. Good friends.
            </p>
            <p className="font-sans text-sm text-navy/50 leading-relaxed" data-testid="text-what-detail">
              We take our leisure seriously. Whether it's a sunrise ski session or a sunset cocktail, we believe time wasted enjoying yourself is not wasted time.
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
          className="font-display text-2xl md:text-3xl text-navy/80 italic leading-relaxed"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.9 }}
          viewport={{ once: true }}
          data-testid="text-continuity"
        >
          No schedule. No pressure. Just more life.
        </motion.p>
      </div>
    </section>
  );
}

function Contribution() {
  return (
    <section className="py-20 md:py-28 px-6 md:px-10 lg:px-14 grain border-t border-navy/10 bg-navy/5" data-testid="section-contribution">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="font-display text-xl md:text-2xl text-navy leading-relaxed italic">
            Contribution changes how you feel and see the world. 
          </p>
          <p className="font-display text-xl md:text-2xl text-navy leading-relaxed mt-2">
            Helping create opportunities to live bigger, better, and bolder.
          </p>
        </motion.div>

        <motion.div 
          className="flex flex-wrap justify-center items-center gap-12 md:gap-20 grayscale opacity-80 mix-blend-multiply"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.8 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <img 
            src={bigBrothers} 
            alt="Big Brothers Big Sisters" 
            className="h-12 md:h-16 w-auto object-contain"
          />
          <img 
            src={feedingAmerica} 
            alt="Feeding America" 
            className="h-12 md:h-16 w-auto object-contain"
          />
          <img 
            src={bestFriends} 
            alt="Best Friends Animal Society" 
            className="h-12 md:h-16 w-auto object-contain"
          />
        </motion.div>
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
