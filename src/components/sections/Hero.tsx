"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(titleRef.current, {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        delay: 0.2,
      });
      gsap.from(subtitleRef.current, {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        delay: 0.4,
      });
      gsap.from(buttonsRef.current, {
        y: 20,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        delay: 0.6,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="home" 
      ref={containerRef} 
      className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-dark"
    >
      {/* Cinematic Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-dark/80 via-dark/40 to-dark/95 z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=2000" 
          alt="Cinematic Coffee Background" 
          className="w-full h-full object-cover origin-center"
        />
      </div>

      <div className="container mx-auto px-6 z-20 flex flex-col items-center justify-center text-center mt-16">
        
        {/* Logo Text (Fallback or Primary if no image) */}
        <div ref={titleRef} className="mb-8 flex flex-col items-center">
          {/* Un-comment the img tag below if you want to use the logo.png image */}
          {/* <img 
            src="/logo.png" 
            alt="Charchaa Coffee Logo" 
            className="w-64 md:w-80 lg:w-[28rem] drop-shadow-2xl mix-blend-screen brightness-0 invert mb-6" 
          /> */}
          
          <h1 className="flex flex-col items-center drop-shadow-2xl">
            {/* The Devanagari text "चर्चा" */}
            <span 
              className="text-8xl md:text-[10rem] font-bold text-cream leading-none tracking-tight mb-2" 
              style={{ fontFamily: 'var(--font-rozha), serif' }}
            >
              चर्चा
            </span>
            {/* The English text "COFFEE" in Cinzel */}
            <span className="font-playfair text-2xl md:text-4xl text-beige tracking-[0.3em] font-light uppercase">
              Coffee
            </span>
          </h1>
        </div>

        {/* Subtitle */}
        <p 
          ref={subtitleRef}
          className="text-xl md:text-3xl text-beige/90 mb-12 max-w-2xl font-light tracking-wide drop-shadow-lg"
        >
          Where every cup starts a conversation.
        </p>
        
        {/* Buttons */}
        <div ref={buttonsRef} className="flex flex-col sm:flex-row gap-6 justify-center">
          <a 
            href="#menu" 
            className="px-10 py-4 bg-cream text-dark rounded-full font-bold hover:bg-beige transition-colors duration-300 shadow-[0_0_20px_rgba(244,239,227,0.3)] hover:shadow-[0_0_30px_rgba(244,239,227,0.5)]"
          >
            View Menu
          </a>
          <a 
            href="#contact" 
            className="px-10 py-4 border-2 border-cream/50 text-cream rounded-full font-bold hover:border-cream hover:bg-cream/10 transition-all duration-300 backdrop-blur-sm"
          >
            Visit Café
          </a>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20"
      >
        <div className="w-[30px] h-[50px] border-2 border-cream/50 rounded-full flex justify-center p-2 opacity-70">
          <div className="w-1 h-3 bg-cream rounded-full"></div>
        </div>
      </motion.div>
    </section>
  );
}
