"use client";

import { Camera, Globe } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-dark text-cream py-12 border-t-[8px] border-maroon">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 text-center md:text-left">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start">
            <div className="flex flex-col items-center md:items-start mb-4">
              {/* <img src="/logo.png" alt="Charchaa Logo" className="h-16 w-auto mix-blend-screen brightness-0 invert" onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
                (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
              }} /> */}
              <span className="flex items-center gap-3 text-cream tracking-tight">
                <span style={{ fontFamily: 'var(--font-rozha), serif' }} className="text-4xl font-bold">चर्चा</span>
                <span className="font-playfair text-2xl font-light uppercase tracking-widest mt-1">Coffee</span>
              </span>
            </div>
            <p className="text-beige/70 mb-6 max-w-xs">Where every cup starts a conversation.</p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-maroon transition-colors">
                <Camera size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-maroon transition-colors">
                <Globe size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="font-playfair text-xl font-bold text-maroon mb-4">Quick Links</h3>
            <div className="flex flex-col space-y-2">
              <a href="#home" className="text-beige/70 hover:text-cream transition-colors">Home</a>
              <a href="#about" className="text-beige/70 hover:text-cream transition-colors">About Us</a>
              <a href="#menu" className="text-beige/70 hover:text-cream transition-colors">Menu</a>
              <a href="#gallery" className="text-beige/70 hover:text-cream transition-colors">Gallery</a>
              <a href="#contact" className="text-beige/70 hover:text-cream transition-colors">Contact</a>
            </div>
          </div>

          {/* Opening Hours */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="font-playfair text-xl font-bold text-maroon mb-4">Working Hours</h3>
            <p className="text-beige/70 mb-2">Monday - Friday:<br />8:00 AM - 10:00 PM</p>
            <p className="text-beige/70">Saturday - Sunday:<br />9:00 AM - 11:00 PM</p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 text-center flex flex-col md:flex-row justify-between items-center text-sm text-beige/50">
          <p>&copy; {new Date().getFullYear()} Charchaa Coffee. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-cream transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-cream transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
