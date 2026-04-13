/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Phone, 
  Mail, 
  Globe, 
  MapPin, 
  Instagram, 
  Facebook, 
  Twitter, 
  Linkedin, 
  Pin,
  Home,
  MessageCircle,
  Youtube
} from "lucide-react";

export default function App() {
  return (
    <main className="min-h-screen bg-[#fdf5e6] flex flex-col items-center justify-center p-4 sm:p-8">
      {/* Vertical Business Card Container */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-md bg-[#f5f5dc] shadow-2xl rounded-lg overflow-hidden border border-[#e3dac9]"
        id="business-card"
      >
        {/* Top Banner - Interior */}
        <div className="relative h-64 overflow-hidden" id="banner-container">
          <img 
            src="https://lh3.googleusercontent.com/d/1AimqpiXkD0dQHfxEi0Xvb57fnvza2Ffh" 
            alt="Luxury modern interior" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
            id="banner-image"
          />
          
        </div>

        {/* Name and Title Section */}
        <div className="pt-8 pb-4 px-8 text-center group cursor-default" id="header-section">
          <h1 className="font-display text-[14px] sm:text-[16px] font-bold tracking-widest text-black uppercase group-hover:text-red-600 transition-colors leading-tight" id="agent-name">
            Ing. GUSTAVO LOPEZ ARIAS
          </h1>
          <p className="font-display text-[10px] sm:text-[12px] font-medium tracking-[0.2em] text-gray-600 mt-1 uppercase group-hover:text-red-500 transition-colors" id="agent-title">
            Gerente de Operaciones
          </p>
        </div>

        {/* Divider Line */}
        <div className="px-12" id="divider-1">
          <hr className="border-t border-black w-full" />
        </div>

        {/* Contact Information Section */}
        <div className="py-6 px-8 flex flex-col items-center space-y-5 text-gray-800" id="contact-section">
          <a href="tel:+51943800581" className="flex items-center gap-4 hover:text-red-600 group transition-colors" id="contact-phone">
            <Phone className="w-6 h-6 text-black shrink-0 group-hover:text-red-600 transition-colors" strokeWidth={1.5} />
            <span className="text-[16px] sm:text-[18px] font-medium tracking-wide">+51 943 800 581</span>
          </a>
          <a href="mailto:alnortesac@mail.com" className="flex items-center gap-4 hover:text-red-600 group transition-colors" id="contact-email">
            <Mail className="w-6 h-6 text-black shrink-0 group-hover:text-red-600 transition-colors" strokeWidth={1.5} />
            <span className="text-[16px] sm:text-[18px] font-medium tracking-wide">alnortesac@mail.com</span>
          </a>
          <a href="https://wa.me/51943800581" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 hover:text-red-600 group transition-colors" id="contact-website">
            <MessageCircle className="w-6 h-6 text-black shrink-0 group-hover:text-red-600 transition-colors" strokeWidth={1.5} />
            <span className="text-[16px] sm:text-[18px] font-medium tracking-wide">WhatsApp: +51 943 800 581</span>
          </a>
          <div className="flex items-center gap-4 hover:text-red-600 group transition-colors cursor-default text-center" id="contact-location">
            <MapPin className="w-6 h-6 text-black shrink-0 group-hover:text-red-600 transition-colors" strokeWidth={1.5} />
            <span className="text-[16px] sm:text-[18px] font-medium tracking-wide leading-tight">
              Plaza 2 de Mayo Mz. C Lte. 26 Nepeña
            </span>
          </div>
        </div>

        {/* Divider Line between Address and Logo */}
        <div className="px-12" id="divider-2">
          <hr className="border-t border-black w-full" />
        </div>

        {/* QR Code / Additional Image from Google Drive */}
        <div className="flex justify-center pt-2 pb-2" id="additional-image">
          <div className="w-40 h-40">
            <img 
              src="https://lh3.googleusercontent.com/d/164avLwgPN2EYmm0DWTRdjcxOSR3TUgfS" 
              alt="QR Code / Contact Info" 
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Social Media Footer Band */}
        <div className="bg-[#1a3a5a] pt-4 pb-6 px-8 flex flex-col items-center gap-3" id="footer-band">
          <span className="text-[10px] font-bold tracking-[0.2em] text-blue-100/70 uppercase" id="connect-text">
            Conéctate conmigo
          </span>
          <div className="flex gap-5" id="social-icons">
            <a href="https://www.instagram.com/antoniogustavo.lopezarias?utm_source=qr&igsh=MWg2dTZ0ZnV6MTB2aA==" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-red-600 transition-colors border border-white/20" id="social-instagram">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="https://www.facebook.com/share/p/18Q6zJU4d9/" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-red-600 transition-colors border border-white/20" id="social-facebook">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="https://m.youtube.com/watch?v=5RC9S7BD858&pp=ygUbQ29sZWdpbyBkZSBpbmdlbmllcm9zIGhpbW5v" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-red-600 transition-colors border border-white/20" id="social-youtube">
              <Youtube className="w-4 h-4" />
            </a>
          </div>
        </div>
      </motion.div>
    </main>
  );
}
