"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

const icedCoffees = [
  { name: "Iced Americano", price: "₹90", img: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&q=80&w=800" },
  { name: "Iced Latte", price: "₹110", img: "https://images.unsplash.com/photo-1589396575653-c09c794ff6a6?auto=format&fit=crop&q=80&w=800" },
  { name: "Hazelnut Iced Latte", price: "₹130", img: "https://images.unsplash.com/photo-1599305090598-fe179d501227?auto=format&fit=crop&q=80&w=800" },
  { name: "Vanilla Iced Latte", price: "₹130", img: "https://images.unsplash.com/photo-1499961024600-ad094db62acd?auto=format&fit=crop&q=80&w=800" },
  { name: "Strawberry Iced Latte", price: "₹140", img: "https://images.unsplash.com/photo-1595981267035-7b04d84b51ad?auto=format&fit=crop&q=80&w=800" },
  { name: "Iced Cortado", price: "₹130", img: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=800" },
  { name: "Classic Cold Coffee", price: "₹90", img: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&q=80&w=800" },
  { name: "Caramel Iced Latte", price: "₹110", img: "https://images.unsplash.com/photo-1557142046-c704a3adf364?auto=format&fit=crop&q=80&w=800" },
];

export default function IcedCoffee() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const scrollElement = scrollRef.current;
      if (scrollElement) {
        // Calculate the amount to scroll horizontally
        const amountToScroll = scrollElement.scrollWidth - scrollElement.clientWidth;
        
        gsap.to(scrollElement, {
          x: -amountToScroll,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 10%",
            end: `+=${amountToScroll}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          }
        });
      }
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="py-24 overflow-hidden relative">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-dark/80 z-10 mix-blend-multiply"></div>
        <img 
          src="https://images.unsplash.com/photo-1461023058943-07cb1ceac002?auto=format&fit=crop&q=80&w=2000" 
          alt="Iced Coffee Background" 
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-10">
        <div className="container mx-auto px-6 mb-12">
          <div className="flex items-center">
            <h3 className="font-playfair text-4xl font-bold text-cream">Iced Coffee</h3>
            <div className="flex-1 h-px bg-cream/20 ml-6"></div>
          </div>
        </div>
        
        <div className="flex px-6 pb-12 w-[100vw]" ref={scrollRef}>
          <div className="flex gap-8 px-6">
            {icedCoffees.map((item, idx) => (
              <div 
                key={idx} 
                className="w-72 sm:w-80 h-96 relative flex-shrink-0 group overflow-hidden rounded-2xl bg-dark border border-white/20 shadow-2xl"
              >
                {/* Background Image for Card */}
                <img 
                  src={item.img} 
                  alt={item.name} 
                  className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out opacity-70 group-hover:opacity-100"
                />
                
                {/* Gradient Overlay for Text Readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/40 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-70"></div>
                
                {/* Floating Ice Cubes */}
                <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <motion.div 
                    animate={{ y: [-10, 10, -10], rotate: [0, 45, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-10 left-10 w-8 h-8 border border-white/30 bg-white/20 backdrop-blur-md rounded-md"
                  />
                  <motion.div 
                    animate={{ y: [10, -10, 10], rotate: [0, -45, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-20 right-12 w-6 h-6 border border-white/30 bg-white/20 backdrop-blur-md rounded-md"
                  />
                </div>

                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <h4 className="font-playfair text-2xl font-bold text-cream mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{item.name}</h4>
                  <div className="flex justify-between items-center opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">
                    <span className="text-white/80 text-sm tracking-widest uppercase">Chilled</span>
                    <span className="text-beige font-bold text-xl">{item.price}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
