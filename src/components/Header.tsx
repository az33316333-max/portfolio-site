import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Heart } from 'lucide-react';
import { DESIGNER_INFO } from '../data';

interface HeaderProps {
  isDecorationMode: boolean;
  setIsDecorationMode: (val: boolean) => void;
  activeSection: string;
}

export function Header({ isDecorationMode, setIsDecorationMode, activeSection }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { id: 'hero', label: '首頁' },
    { id: 'about', label: '關於我' },
    { id: 'portfolio', label: '作品集' },
    { id: 'skills', label: '技能工具' },
    { id: 'contact', label: '聯絡合作' }
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 90; // offset due to sticky header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className={`fixed top-0 left-0 w-full z-45 transition-all duration-500 px-4 md:px-8 pt-4 pb-2 ${
        isScrolled 
          ? 'bg-white/85 backdrop-blur-md shadow-[0_8px_32px_rgba(253,243,244,0.3)] border-b border-[#FFF0F2]/10' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo Block */}
        <button 
          onClick={() => scrollToSection('hero')}
          className="flex items-center gap-2 group cursor-pointer text-left focus:outline-none"
        >
          <div className="relative w-9 h-9 rounded-full bg-[#FFF0F2] flex items-center justify-center border border-[#FFE0E4] group-hover:scale-110 transition-transform">
            <Heart className="w-5.5 h-5.5 text-[#FC8395] group-hover:fill-[#FC8395] transition-all" />
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-1 border border-dashed border-[#FFAEC1]/30 rounded-full scale-110"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-sm tracking-wide text-[#5C5651] group-hover:text-[#FC8395] transition-colors">
              {DESIGNER_INFO.englishName}
            </span>
            <span className="text-[10px] font-mono tracking-widest text-[#B5A8A0] font-medium leading-none">
              DESIGN & ART
            </span>
          </div>
        </button>

        {/* Floating rounded Navigation Pill */}
        <nav className="hidden md:flex items-center gap-1 bg-[#FFFDF9]/60 border border-[#FFF0F2] p-1.5 rounded-full shadow-sm hover:shadow-md transition-shadow">
          {menuItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`relative px-4 py-1.5 rounded-full text-xs font-display font-semibold transition-all cursor-pointer ${
                  isActive 
                    ? 'text-[#FC8395]' 
                    : 'text-[#877D74] hover:text-[#5C5651]'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute inset-0 bg-[#FFF0F2] border border-[#FFE0E4] rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Extra Toolbar (Quick switch to Sticker Mode) */}
        <div className="flex items-center gap-2.5">
          {/* Quick-play mode pill */}
          <button
            onClick={() => setIsDecorationMode(!isDecorationMode)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-display font-semibold cursor-pointer transition-all ${
              isDecorationMode
                ? 'bg-[#EADEF7] text-[#7C3AED] hover:bg-[#DED2FA] ring-2 ring-[#7C3AED]/20'
                : 'bg-[#FFF9E6] text-[#ED8936] hover:bg-[#FFF4EA] border border-[#FFD8A8]/40'
            }`}
          >
            <Sparkles className={`w-3.5 h-3.5 ${isDecorationMode ? 'animate-spin' : 'animate-pulse'}`} />
            <span className="hidden sm:inline">
              {isDecorationMode ? "裝飾中 ✨" : "貼貼樂 🌸"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile nav indicator bar (at the top of screen below header) */}
      <div className="md:hidden flex justify-around border-t border-[#FFF2F4] mt-2.5 pt-1.5">
        {menuItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`text-[10px] font-semibold py-1 px-2.5 rounded-full transition-all ${
                isActive 
                  ? 'bg-[#FFF0F2] text-[#FC8395]' 
                  : 'text-[#877D74]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </motion.header>
  );
}
