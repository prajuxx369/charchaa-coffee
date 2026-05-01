"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

export default function Showcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Simple parallax effect for the full width image
      gsap.to(imageRef.current, {
        yPercent: 20,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative w-full h-[60vh] md:h-[80vh] overflow-hidden bg-dark">
      <div className="absolute inset-0 z-10 bg-dark/40 mix-blend-multiply pointer-events-none"></div>
      
      <img 
        ref={imageRef}
        src="/images/barista-art.jpeg" 
        alt="Barista brewing coffee" 
        className="absolute top-[-10%] left-0 w-full h-[120%] object-cover"
        onError={(e) => {
          (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?auto=format&fit=crop&q=80&w=2000";
        }}
      />
      
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6">
        
        <motion.h2 
          animate={{ backgroundPosition: ["0% 50%", "200% 50%"] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="font-playfair text-5xl md:text-7xl font-bold mb-6 text-transparent bg-clip-text"
          style={{
            backgroundImage: "linear-gradient(90deg, #F4EFE3 0%, #FFFFFF 25%, #F4EFE3 50%, #FFFFFF 75%, #F4EFE3 100%)",
            backgroundSize: "200% auto",
            filter: "drop-shadow(0px 0px 20px rgba(255, 255, 255, 0.4))",
          }}
        >
          The Art of Brewing
        </motion.h2>
        
        <motion.p 
          animate={{ opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="text-sm md:text-lg max-w-2xl font-medium tracking-widest uppercase"
          style={{
            color: "rgba(255, 255, 255, 0.15)", // Highly transparent body for hollow glass look
            WebkitTextStroke: "1px rgba(255, 255, 255, 0.5)", // Crisp glassy edge
            textShadow: "0 10px 20px rgba(0,0,0,0.8), inset 0 0 10px rgba(255,255,255,0.5)", // Depth and internal reflection illusion
          }}
        >
          Handcrafted, beautifully poured, and served with passion.
        </motion.p>
      </div>
    </section>
  );
}
