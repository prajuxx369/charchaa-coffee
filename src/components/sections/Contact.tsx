"use client";

import { MapPin, Phone, Clock, Camera, MessageCircle } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-cream relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 flex flex-col items-center">
          <div className="mb-6">
            <span className="flex flex-col items-center gap-1 text-maroon tracking-tight">
              <span style={{ fontFamily: 'var(--font-rozha), serif' }} className="text-5xl md:text-6xl font-bold">चर्चा</span>
              <span className="font-playfair text-xl md:text-2xl font-light uppercase tracking-[0.2em] mt-1">Coffee</span>
            </span>
          </div>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-dark mb-4">Let&apos;s Have Charchaa Over Coffee</h2>
          <p className="text-coffee-brown max-w-xl mx-auto">Drop by for a cup, or reach out to us for reservations and inquiries.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 bg-beige p-8 md:p-12 rounded-3xl border border-maroon/20 shadow-sm">
          {/* Contact Details */}
          <div className="space-y-8">
            <h3 className="font-playfair text-3xl font-bold text-dark mb-6">Visit Us</h3>
            
            <div className="flex items-start space-x-4">
              <div className="bg-maroon/10 p-3 rounded-full">
                <MapPin className="text-maroon" size={24} />
              </div>
              <div>
                <h4 className="font-bold text-dark text-lg">Address</h4>
                <p className="text-coffee-brown mt-1">Pal Chowk<br />Gondia, Maharashtra</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-maroon/10 p-3 rounded-full">
                <Clock className="text-maroon" size={24} />
              </div>
              <div>
                <h4 className="font-bold text-dark text-lg">Opening Hours</h4>
                <p className="text-coffee-brown mt-1">Monday - Sunday<br />8:00 AM - 10:00 PM</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-maroon/10 p-3 rounded-full">
                <Phone className="text-maroon" size={24} />
              </div>
              <div>
                <h4 className="font-bold text-dark text-lg">Phone</h4>
                <p className="text-coffee-brown mt-1">
                  <a href="tel:+919518761875" className="hover:text-maroon transition-colors">+91 95187 61875</a><br />
                  <a href="tel:+917620344209" className="hover:text-maroon transition-colors">+91 76203 44209</a>
                </p>
              </div>
            </div>

            <div className="pt-8 flex flex-wrap gap-4">
              <a 
                href="https://wa.me/919518761875" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center space-x-2 bg-[#25D366] text-white px-6 py-3 rounded-full font-bold hover:bg-[#1ebd5b] transition-colors shadow-md"
              >
                <MessageCircle size={20} />
                <span>WhatsApp Us</span>
              </a>
              <a 
                href="https://www.instagram.com/charchacoffee.co?igsh=MW0yczhlNjhwcThqcQ==" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center space-x-2 bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F56040] text-white px-6 py-3 rounded-full font-bold hover:opacity-90 transition-opacity shadow-md"
              >
                <Camera size={20} />
                <span>Follow on Instagram</span>
              </a>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="w-full h-80 lg:h-full min-h-[300px] rounded-2xl overflow-hidden border border-maroon/20 relative bg-gray-200">
            {/* Placeholder for iframe map */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.11609823277!2d72.74109995!3d19.0821978!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 grayscale contrast-125 opacity-80 mix-blend-multiply"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
