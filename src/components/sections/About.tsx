"use client";

import { useRef, useEffect } from "react";
import { Coffee, Users, Heart } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-img", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        },
        x: -50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });
      
      gsap.from(".about-content", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        },
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
      });
      
      gsap.from(".about-card", {
        scrollTrigger: {
          trigger: ".cards-container",
          start: "top 85%",
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "back.out(1.7)",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={containerRef} className="py-24 bg-beige relative">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-maroon to-transparent opacity-20"></div>
      
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="about-img rounded-3xl overflow-hidden aspect-video lg:aspect-square border-4 border-maroon/10 shadow-xl">
            <img 
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=1000" 
              alt="Café Interior" 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="text-center lg:text-left">
            <h2 className="about-content font-playfair text-4xl md:text-5xl text-maroon font-bold mb-6">
              A Place for Coffee, Conversations & Comfort
            </h2>
            <p className="about-content text-lg md:text-xl text-dark leading-relaxed">
              Charchaa Coffee is a warm café space made for meaningful conversations, handcrafted coffee, and relaxed moments. Every drink is prepared with care, balance, and café-style comfort.
            </p>
          </div>
        </div>

        <div className="cards-container grid md:grid-cols-3 gap-8">
          {[
            { icon: <Coffee size={40} className="text-maroon mb-4" />, title: "Handcrafted Coffee", desc: "Expertly brewed beans sourced from the finest estates." },
            { icon: <Users size={40} className="text-maroon mb-4" />, title: "Meaningful Conversations", desc: "A space designed to connect, collaborate, and chat." },
            { icon: <Heart size={40} className="text-maroon mb-4" />, title: "Café-style Comfort", desc: "Cozy seating, warm lights, and an ambiance like home." },
          ].map((item, index) => (
            <div 
              key={index} 
              className="about-card bg-cream p-8 rounded-2xl border-handdrawn shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col items-center text-center"
            >
              {item.icon}
              <h3 className="font-playfair text-2xl font-bold text-dark mb-3">{item.title}</h3>
              <p className="text-coffee-brown">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
