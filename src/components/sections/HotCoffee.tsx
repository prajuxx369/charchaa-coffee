"use client";

import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Coffee } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

const hotCoffees = [
  { name: "Espresso", price: "₹60", desc: "A concentrated, bold shot of pure Arabica coffee. Carefully extracted to deliver a rich, golden crema and an intense, lingering flavor profile.", img: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&q=80&w=1000" },
  { name: "Americano / Long Black", price: "₹90", desc: "A double shot of our signature espresso poured over perfectly heated water, preserving the delicate crema while offering a smooth, prolonged finish.", img: "https://images.unsplash.com/photo-1551030173-122aabc4489c?auto=format&fit=crop&q=80&w=1000" },
  { name: "Cappuccino", price: "₹80", desc: "A classic Italian balance of equal parts rich espresso, silky steamed milk, and a deep layer of airy micro-foam, finished with a subtle dust of cocoa.", img: "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&q=80&w=1000" },
  { name: "Flat White", price: "₹90", desc: "A double ristretto shot blended intimately with velvety micro-foamed milk. A smooth, creamy texture that beautifully highlights the coffee's natural sweetness.", img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&q=80&w=1000" },
  { name: "Latte", price: "₹100", desc: "A comforting cafe classic featuring our rich espresso completely enveloped in sweet, gently steamed milk and topped with masterful, flowing latte art.", img: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&q=80&w=1000" },
  { name: "Mocha", price: "₹110", desc: "The perfect harmony of our bold espresso, premium melted dark chocolate ganache, and steamed milk, creating a deeply indulgent, comforting experience.", img: "https://images.unsplash.com/photo-1558403194-611308249627?auto=format&fit=crop&q=80&w=1000" },
];

export default function HotCoffee() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeImage, setActiveImage] = useState(hotCoffees[0].img);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hot-card", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        },
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="py-16">
      <div className="flex items-center mb-10">
        <h3 className="font-playfair text-3xl font-bold text-maroon">Hot Coffee</h3>
        <div className="flex-1 h-px bg-maroon/20 ml-6"></div>
      </div>
      
      <div className="grid lg:grid-cols-12 gap-12 items-stretch">
        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
          {hotCoffees.map((item, idx) => (
            <div 
              key={idx} 
              onMouseEnter={() => setActiveImage(item.img)}
              className="hot-card group relative overflow-hidden bg-beige p-6 rounded-xl border border-maroon/20 hover:border-maroon transition-colors duration-300 cursor-pointer shadow-sm hover:shadow-md"
            >
              {/* Steam animation on hover */}
              <div className="absolute top-2 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Coffee size={24} className="text-maroon/50" />
              </div>
              
              <div className="flex justify-between items-center relative z-10">
                <h4 className="font-playfair text-xl font-bold text-dark group-hover:text-maroon transition-colors duration-300 pr-6">{item.name}</h4>
                <span className="text-maroon font-bold text-lg whitespace-nowrap">{item.price}</span>
              </div>
              
              {/* Expandable description wrapper */}
              <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-500 ease-in-out">
                <div className="overflow-hidden">
                  <div className="border-t border-dashed border-maroon/30 mt-4 mb-3"></div>
                  <p className="text-sm text-coffee-brown pb-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    {item.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="lg:col-span-5 hidden lg:block rounded-3xl overflow-hidden h-full border-4 border-maroon/10 shadow-2xl relative">
          <AnimatePresence mode="wait">
            <motion.img 
              key={activeImage}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              src={activeImage} 
              alt="Hot Coffee Highlight" 
              className="absolute inset-0 w-full h-full object-cover"
            />
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
