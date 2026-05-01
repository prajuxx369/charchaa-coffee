"use client";

import HotCoffee from "./HotCoffee";
import IcedCoffee from "./IcedCoffee";
import BrewBar from "./BrewBar";

export default function Menu() {
  return (
    <section id="menu" className="bg-cream pt-24">
      <div className="container mx-auto px-6">
        <div className="relative rounded-[2rem] overflow-hidden mb-20 shadow-2xl h-64 md:h-96 flex items-center justify-center mt-12 border-4 border-maroon/20">
          <div className="absolute inset-0 bg-gradient-to-r from-dark/90 via-dark/60 to-dark/90 z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=2000" 
            alt="Our Menu Banner" 
            className="absolute inset-0 w-full h-full object-cover origin-center hover:scale-105 transition-transform duration-[2s]" 
          />
          <div className="relative z-20 text-center px-6">
            <h2 className="font-playfair text-6xl md:text-8xl text-cream font-bold mb-4 drop-shadow-xl tracking-tight">Our Menu</h2>
            <div className="h-1 w-24 bg-maroon mx-auto mb-6 rounded-full"></div>
            <p className="text-beige md:text-xl max-w-2xl mx-auto font-light tracking-wider uppercase">Discover our handcrafted beverages and treats.</p>
          </div>
        </div>

        <HotCoffee />
      </div>

      <IcedCoffee />
      
      <BrewBar />

      <div className="container mx-auto px-6 py-24">
        <div className="flex items-center mb-10">
          <h3 className="font-playfair text-3xl font-bold text-maroon">Desserts</h3>
          <div className="flex-1 h-px bg-maroon/20 ml-6"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div className="rounded-3xl overflow-hidden aspect-[4/3] border-4 border-maroon/10 shadow-xl lg:order-2">
            <img 
              src="https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=1000" 
              alt="Desserts" 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="space-y-6 lg:order-1">
            {[
              { name: "Affogato", price: "₹90", desc: "A scoop of vanilla ice cream 'drowned' with a shot of hot espresso." },
              { name: "Mocha Affogato", price: "₹110", desc: "Vanilla ice cream with a shot of espresso and rich chocolate sauce." }
            ].map((item, idx) => (
              <div 
                key={idx} 
                className="group relative bg-beige p-8 rounded-xl border border-maroon/20 hover:border-maroon transition-all duration-300 flex flex-col justify-center items-center text-center overflow-hidden"
              >
                <div className="absolute inset-0 bg-maroon/5 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
                
                <div className="relative z-10 w-full">
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="font-playfair text-2xl font-bold text-dark">{item.name}</h4>
                    <span className="text-maroon font-bold text-xl">{item.price}</span>
                  </div>
                  <p className="text-coffee-brown italic">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
