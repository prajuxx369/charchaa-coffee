"use client";

import { motion } from "framer-motion";
import { Plus, Coffee, CupSoda, Droplets } from "lucide-react";
import { Canvas } from "@react-three/fiber";
import { MeshDistortMaterial, Float, Sparkles } from "@react-three/drei";

function LiquidGlass3D() {
  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none z-0 right-[-10%] md:right-[-20%]">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
        <ambientLight intensity={1.5} />
        <directionalLight position={[5, 5, 5]} intensity={2} />
        <directionalLight position={[-5, -5, -5]} intensity={0.5} />
        
        <Float speed={2} rotationIntensity={0.2} floatIntensity={1}>
          {/* Glass */}
          <mesh>
            <cylinderGeometry args={[1.2, 1, 3, 32]} />
            <meshPhysicalMaterial 
              transmission={0.9} 
              roughness={0.1} 
              thickness={1} 
              color="#ffffff" 
              transparent
              opacity={0.5}
            />
          </mesh>
          
          {/* Coffee Liquid */}
          <mesh position={[0, -0.2, 0]}>
            <cylinderGeometry args={[1.15, 0.95, 2.6, 32]} />
            <MeshDistortMaterial 
              color="#2A1005" 
              distort={0.15} 
              speed={2} 
              roughness={0.2} 
            />
          </mesh>
          
          {/* Ice Cubes */}
          <Float speed={3} rotationIntensity={1} floatIntensity={2}>
            <mesh position={[0, 1.2, 0]} rotation={[0.4, 0.2, 0.5]}>
              <boxGeometry args={[0.5, 0.5, 0.5]} />
              <meshPhysicalMaterial transmission={0.9} roughness={0.1} color="#e0f2fe" />
            </mesh>
          </Float>
          <Float speed={2} rotationIntensity={1.5} floatIntensity={1.5}>
            <mesh position={[0.4, 0.9, 0.3]} rotation={[0.1, 0.6, 0.2]}>
              <boxGeometry args={[0.4, 0.4, 0.4]} />
              <meshPhysicalMaterial transmission={0.9} roughness={0.1} color="#e0f2fe" />
            </mesh>
          </Float>
        </Float>
        
        {/* Floating Coffee Beans (Sparkles) */}
        <Sparkles count={20} scale={6} size={4} speed={0.4} opacity={0.8} color="#5A3825" />
      </Canvas>
    </div>
  );
}

const smallCards = [
  { name: "Highland Vanilla Cloud", price: "₹140", icon: CupSoda },
  { name: "Taazi Ki Charcha", price: "₹130", icon: Coffee },
  { name: "Strawberry Iced Brew", price: "₹130", icon: Droplets },
  { name: "Orange Espresso Tonic", price: "₹130", icon: CupSoda },
  { name: "Espresso Tonic", price: "₹130", icon: Coffee },
  { name: "Golden Hour in a Glass", price: "₹130", icon: CupSoda },
  { name: "Tangy Brew", price: "₹130", icon: Droplets },
];

export default function BrewBar() {
  return (
    <section id="brew-bar" className="py-24 bg-[#F4EFE3] relative overflow-hidden">
      
      {/* Background Handwritten Text */}
      <div className="absolute top-20 left-10 opacity-[0.03] pointer-events-none select-none transform -rotate-6">
        <span style={{ fontFamily: 'var(--font-rozha), serif' }} className="text-[12rem] whitespace-nowrap text-[#1B1713]">Crafted Conversations</span>
      </div>

      <div className="container mx-auto px-6 relative z-10 max-w-7xl">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-playfair text-5xl md:text-6xl font-bold text-[#1B1713] mb-4">Charchaa Brew Bar</h2>
          <p className="text-[#5A3825] font-medium tracking-[0.2em] uppercase text-sm md:text-base">Cold. Crafted. Conversational.</p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          
          {/* 1. Large Featured Card */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            whileHover={{ y: -5 }}
            className="col-span-1 md:col-span-2 lg:row-span-2 bg-[#EFE4D0] rounded-[2rem] border border-[#5B1F2A]/20 p-8 md:p-10 relative overflow-hidden group shadow-[0_10px_30px_rgba(90,56,37,0.05)] hover:shadow-[0_20px_40px_rgba(91,31,42,0.1)] transition-shadow duration-500 flex flex-col justify-between min-h-[380px]"
          >
            {/* Subtle Grain Overlay */}
            <div className="absolute inset-0 opacity-[0.03] mix-blend-multiply pointer-events-none" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/stardust.png")' }}></div>
            
            <LiquidGlass3D />
            
            <div className="relative z-10 max-w-[80%] md:max-w-[60%] pointer-events-auto">
              <span className="inline-block px-3 py-1 bg-[#5B1F2A]/10 text-[#5B1F2A] rounded-full text-xs font-bold uppercase tracking-widest mb-4">Featured Signature</span>
              <h3 className="font-playfair text-4xl md:text-5xl font-bold text-[#1B1713] mb-4">House Cold Brew</h3>
              <p className="text-[#5A3825] text-lg mb-8 font-light">Slow-steeped for 18 hours. Smooth, bold, and brilliantly refreshing.</p>
              
              <div className="flex items-center gap-4">
                <span className="text-[#5B1F2A] font-bold text-2xl">₹110</span>
                <button className="h-10 w-10 rounded-full bg-[#1B1713] text-[#F4EFE3] flex items-center justify-center hover:bg-[#5B1F2A] transition-colors shadow-lg opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 duration-300">
                  <Plus size={20} />
                </button>
              </div>
            </div>
            
            {/* Cold Vapor CSS Animation */}
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/20 blur-[50px] rounded-full mix-blend-overlay animate-pulse pointer-events-none"></div>
          </motion.div>

          {/* 2. Medium Card 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
            whileHover={{ y: -5 }}
            className="col-span-1 md:col-span-2 bg-[#EFE4D0] rounded-[2rem] border border-[#5B1F2A]/20 p-6 md:p-8 relative overflow-hidden group shadow-[0_10px_30px_rgba(90,56,37,0.05)] flex items-center justify-between min-h-[180px]"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#5A3825]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative z-10 w-2/3">
              <h3 className="font-playfair text-2xl md:text-3xl font-bold text-[#1B1713] mb-2">Mocha Cold Brew</h3>
              <p className="text-[#5A3825] font-light text-sm md:text-base">Rich chocolate meets cold brew intensity.</p>
              <div className="mt-4 flex items-center gap-4">
                <span className="text-[#5B1F2A] font-bold text-xl">₹120</span>
                <button className="text-xs uppercase font-bold tracking-widest text-[#A87845] opacity-0 group-hover:opacity-100 transition-opacity hidden sm:block">Add to Order</button>
              </div>
            </div>
            <img src="https://images.unsplash.com/photo-1599305090598-fe179d501227?auto=format&fit=crop&q=80&w=300" alt="Mocha" className="w-24 h-24 md:w-28 md:h-28 rounded-full object-cover shadow-lg group-hover:rotate-12 transition-transform duration-700 relative z-10" />
          </motion.div>

          {/* 3. Medium Card 2 */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            whileHover={{ y: -5 }}
            className="col-span-1 md:col-span-2 bg-[#EFE4D0] rounded-[2rem] border border-[#5B1F2A]/20 p-6 md:p-8 relative overflow-hidden group shadow-[0_10px_30px_rgba(90,56,37,0.05)] flex items-center justify-between min-h-[180px]"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#A87845]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative z-10 w-2/3">
              <h3 className="font-playfair text-2xl md:text-3xl font-bold text-[#1B1713] mb-2">Ginger Buzz</h3>
              <p className="text-[#5A3825] font-light text-sm md:text-base">Spiced kick with a refreshing coffee base.</p>
              <div className="mt-4 flex items-center gap-4">
                <span className="text-[#5B1F2A] font-bold text-xl">₹120</span>
                <button className="text-xs uppercase font-bold tracking-widest text-[#A87845] opacity-0 group-hover:opacity-100 transition-opacity hidden sm:block">Add to Order</button>
              </div>
            </div>
            <img src="https://images.unsplash.com/photo-1553530666-ba11a769d0c3?auto=format&fit=crop&q=80&w=300" alt="Ginger Buzz" className="w-24 h-24 md:w-28 md:h-28 rounded-full object-cover shadow-lg group-hover:-rotate-12 transition-transform duration-700 relative z-10" />
          </motion.div>

          {/* 4. Small Cards Grid */}
          {smallCards.map((item, idx) => {
            const Icon = item.icon;
            // Make the last item span 2 columns on medium screens to balance the grid
            const spanClass = idx === smallCards.length - 1 ? "md:col-span-2 lg:col-span-1" : "col-span-1";
            
            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 * idx }}
                whileHover={{ y: -6, scale: 1.03 }}
                className={`${spanClass} bg-[#EFE4D0] rounded-3xl border border-[#5B1F2A]/10 hover:border-[#5B1F2A]/40 p-6 relative overflow-hidden group shadow-sm hover:shadow-[0_0_25px_rgba(91,31,42,0.15)] transition-all duration-300 flex flex-col justify-between min-h-[160px]`}
              >
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 group-hover:scale-110 transition-all duration-500">
                  <Icon size={40} className="text-[#5B1F2A]" />
                </div>
                
                <div>
                  <h4 className="font-playfair text-lg font-bold text-[#1B1713] pr-4 leading-tight group-hover:text-[#5B1F2A] transition-colors">{item.name}</h4>
                </div>
                
                <div className="flex justify-between items-end mt-4">
                  <span className="text-[#5A3825] font-bold">{item.price}</span>
                  <div className="h-8 w-8 rounded-full bg-transparent border border-[#5B1F2A]/30 text-[#5B1F2A] flex items-center justify-center group-hover:bg-[#5B1F2A] group-hover:text-[#F4EFE3] transition-colors">
                    <Plus size={16} />
                  </div>
                </div>
                
                {/* Hover Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-tr from-[#A87845]/0 to-[#5B1F2A]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </motion.div>
            )
          })}
          
          {/* An empty ornamental block to fill the 8th small spot in a 4-col grid (since we have 7 small cards) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="col-span-1 bg-[#5B1F2A] rounded-3xl p-6 relative overflow-hidden flex flex-col items-center justify-center text-center shadow-inner hidden lg:flex min-h-[160px]"
          >
            <Coffee size={32} className="text-[#F4EFE3]/50 mb-2" />
            <span className="font-playfair text-[#F4EFE3]/80 italic text-sm">Discover more at the bar</span>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
