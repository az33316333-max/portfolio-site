import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles, Smile, MessageCircle } from 'lucide-react';

// Custom modular components
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutMe } from './components/AboutMe';
import { Portfolio } from './components/Portfolio';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';
import { StickerPlayground } from './components/StickerPlayground';
import { Sticker } from './types';
import { DESIGNER_INFO } from './data';

export default function App() {
  // Placement of custom sticker playground
  const [stickers, setStickers] = useState<Sticker[]>([]);
  const [isDecorationMode, setIsDecorationMode] = useState(false);

  // Active section tracking state
  const [activeSection, setActiveSection] = useState('hero');

  // Interactive styling studio variables
  const [cardRounding, setCardRounding] = useState<'lg' | 'xl' | '3xl' | '4xl'>('3xl');
  const [shadowStrength, setShadowStrength] = useState<'none' | 'sm' | 'md' | 'xl' | '2xl'>('md');
  const [accentVibe, setAccentVibe] = useState<'strawberry' | 'sage' | 'lavender' | 'apricot'>('strawberry');

  // Mapping configurations to inject custom CSS or classes
  const roundingMap = {
    lg: 'rounded-xl',
    xl: 'rounded-2xl',
    '3xl': 'rounded-3xl',
    '4xl': 'rounded-[36px]'
  };

  const shadowMap = {
    none: 'shadow-none',
    sm: 'shadow-sm',
    md: 'shadow-md shadow-[#FFF0F2]/50',
    xl: 'shadow-xl shadow-[#FFF0F2]/60',
    '2xl': 'shadow-2xl shadow-[#FFF0F2]/75'
  };

  const accentVibeBgMap = {
    strawberry: 'bg-[#FFF0F2]',
    sage: 'bg-[#EDF4EC]',
    lavender: 'bg-[#F3EEFF]',
    apricot: 'bg-[#FFF4EA]'
  };

  const accentVibeTextMap = {
    strawberry: 'text-[#FC8395]',
    sage: 'text-[#4E7356]',
    lavender: 'text-[#7C3AED]',
    apricot: 'text-[#ED8936]'
  };

  const accentVibeBorderMap = {
    strawberry: 'border-[#FFE0E4]',
    sage: 'border-[#D6E8D4]',
    lavender: 'border-[#E7DDFF]',
    apricot: 'border-[#FFEBC8]'
  };

  // Section observer to detect which tab is active during mouse scrolling
  useEffect(() => {
    const sections = ['hero', 'about', 'portfolio', 'skills', 'contact'];
    
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200; // offset

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`selection:bg-[#FFF0F2] selection:text-[#FC8395] transition-all duration-700 min-h-screen relative overflow-hidden bg-[#FFFDF9]`}>
      
      {/* 1. Sticky Navigation Header */}
      <Header 
        isDecorationMode={isDecorationMode} 
        setIsDecorationMode={setIsDecorationMode}
        activeSection={activeSection}
      />

      {/* 2. Primary Sections Layout */}
      <main className="transition-all duration-300">
        
        {/* Floating background decorative vectors */}
        <div className="absolute top-10 right-10 opacity-30 pointer-events-none select-none z-0">
          <svg className="w-16 h-16 text-[#FFF0F2] fill-current animate-float-slow" viewBox="0 0 24 24">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
          </svg>
        </div>
        <div className="absolute top-[120vh] left-12 opacity-30 pointer-events-none select-none z-0">
          <svg className="w-24 h-24 text-[#EDF4EC] fill-none stroke-current stroke-[1.5] animate-float-medium" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="40" strokeDasharray="4 4" />
          </svg>
        </div>

        {/* Home / Hero Layout */}
        <Hero 
          isDecorationMode={isDecorationMode} 
          setIsDecorationMode={setIsDecorationMode}
        />

        {/* Separator shape (handdrawn wave edge) */}
        <div className="w-full overflow-hidden leading-none relative z-10 bg-white">
          <svg className="relative block w-full h-8 text-[#FFFDF9] fill-current" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V12H1105.7" />
          </svg>
        </div>

        {/* About Me Layout */}
        <AboutMe />

        {/* Portfolio Showcase Layout */}
        <Portfolio />

        {/* Interactive Skills Card Grid & Control Panel */}
        <Skills 
          cardRounding={cardRounding}
          setCardRounding={setCardRounding}
          shadowStrength={shadowStrength}
          setShadowStrength={setShadowStrength}
          accentVibe={accentVibe}
          setAccentVibe={setAccentVibe}
        />

        {/* Contact Letter Postcard Creator */}
        <Contact />

      </main>

      {/* 3. Global Sticker Stamping Module Overlay */}
      <StickerPlayground 
        stickers={stickers}
        setStickers={setStickers}
        isDecorationMode={isDecorationMode}
        setIsDecorationMode={setIsDecorationMode}
      />

      {/* 4. Tiny Decorative Footer */}
      <footer className="bg-white border-t border-[#FFF2F4] py-8 text-center text-xs text-gray-400 font-sans mt-12 relative z-20">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 justify-center">
            <Heart className="w-4 h-4 fill-[#FC8395] text-[#FC8395]" />
            <span className="font-display font-bold text-gray-600">{DESIGNER_INFO.englishName}'s Visual Garden</span>
            <span>© 2026. All rights and stories reserved.</span>
          </div>
          <div className="flex items-center gap-3 text-[10px] font-mono">
            <span>DEVELOPED WITH BEAUTIFUL PASSION</span>
            <span>★</span>
            <span>A4 PRINT READY</span>
          </div>
        </div>
      </footer>

      {/* Embedded Global Styles reflecting sliders adjustments */}
      <style>{`
        /* Dynamic card styling matching the custom Layout Studio controls */
        #portfolio .group,
        #skills div[class*="bg-white border"] {
          border-radius: ${cardRounding === 'lg' ? '12px' : cardRounding === 'xl' ? '18px' : cardRounding === '3xl' ? '28px' : '36px'} !important;
          box-shadow: ${
            shadowStrength === 'none' ? 'none' :
            shadowStrength === 'sm' ? '0 2px 8px rgba(253,243,244,0.1)' :
            shadowStrength === 'md' ? '0 10px 24px -4px rgba(253,243,244,0.45)' :
            shadowStrength === 'xl' ? '0 20px 36px -6px rgba(253,243,244,0.6)' :
            '0 32px 56px -8px rgba(253,243,244,0.8), 0 12px 24px -4px rgba(253,243,244,0.3)'
          } !important;
        }

        /* Color Vibe dynamic background modifiers */
        .color-accent-vibe-bg {
          background-color: ${
            accentVibe === 'strawberry' ? '#FFF0F2' :
            accentVibe === 'sage' ? '#EDF4EC' :
            accentVibe === 'lavender' ? '#F3EEFF' : '#FFF4EA'
          } !important;
        }

        /* Active highlight accents */
        .color-accent-vibe-text {
          color: ${
            accentVibe === 'strawberry' ? '#FC8395' :
            accentVibe === 'sage' ? '#4E7356' :
            accentVibe === 'lavender' ? '#7C3AED' : '#ED8936'
          } !important;
        }
      `}</style>

    </div>
  );
}
