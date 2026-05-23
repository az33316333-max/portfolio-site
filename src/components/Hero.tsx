import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, MousePointerClick, Star, Heart } from 'lucide-react';
import { DESIGNER_INFO } from '../data';

interface HeroProps {
  isDecorationMode: boolean;
  setIsDecorationMode: (val: boolean) => void;
}

export function Hero({ isDecorationMode, setIsDecorationMode }: HeroProps) {
  const scrollToPortfolio = () => {
    const element = document.getElementById('portfolio');
    if (element) {
      const offset = 90;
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
    <section 
      id="hero" 
      className="min-h-screen relative pt-32 pb-20 px-4 md:px-8 flex items-center justify-center overflow-hidden pattern-dots"
    >
      {/* Drifting Organic Blobs for dream atmosphere */}
      <div className="absolute top-1/4 left-1/10 w-72 h-72 md:w-96 md:h-96 rounded-full bg-[#FFF0F2]/60 filter blur-3xl -z-20 animate-blob-drift" />
      <div className="absolute bottom-1/4 right-1/10 w-80 h-80 md:w-[450px] md:h-[450px] rounded-full bg-[#F3EEFF]/50 filter blur-3xl -z-20 animate-blob-drift [animation-delay:4s]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-[#FFF4EA]/50 filter blur-3xl -z-20 animate-blob-drift [animation-delay:8s]" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative">
        
        {/* Left Grid: Bio and core action buttons */}
        <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6 md:space-y-8">
          
          {/* Tagline pill with subtle sparkle effect */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[#FFF0F2] rounded-full shadow-[0_4px_16px_rgba(255,240,242,0.5)] text-[#FC8395] text-xs font-semibold font-display"
          >
            <Sparkles className="w-4 h-4 text-amber-300 fill-amber-300 animate-spin [animation-duration:8s]" />
            <span>{DESIGNER_INFO.title} 🌸</span>
          </motion.div>

          {/* Designer Main Big Heading */}
          <div className="space-y-3">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="text-4xl sm:text-5xl md:text-6xl font-black text-[#5C5651] font-display leading-[1.2] tracking-tight"
            >
              心之所向，皆是 <br />
              <span className="relative inline-block text-[#FC8395]">
                療癒生活
                <svg className="absolute left-0 bottom-0.5 w-full h-3 -z-10 text-[#FFF0F2] fill-current" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0,8 Q50,0 100,8 L100,10 L0,10 Z" />
                </svg>
              </span>
               的溫柔視覺。
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-sm md:text-base text-gray-500 leading-relaxed font-sans max-w-lg pt-2"
            >
              哈囉！我是 <span className="font-semibold text-[#5C5651]">{DESIGNER_INFO.name}</span>。{DESIGNER_INFO.tagline}
            </motion.p>
          </div>

          {/* Bouncing Tags indicators (styled as cute decorative beads) */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-2 max-w-md pt-1"
          >
            {["🌸 日韓小清新", "🎨 插畫主視覺", "💻 UI 圓角美學", "🌿 品牌色彩調研", "🧸 貼心極致細節"].map((tag, idx) => (
              <motion.span
                key={tag}
                whileHover={{ scale: 1.08 }}
                className={`text-[11px] font-semibold px-3 py-1.5 rounded-full border shadow-sm transition-all cursor-default ${
                  idx === 0 ? "bg-[#FFF0F2] border-[#FFE0E4] text-[#FC8395]" :
                  idx === 1 ? "bg-[#F3EEFF] border-[#E7DDFF] text-[#A78BFA]" :
                  idx === 2 ? "bg-[#E8F4FD] border-[#D0E9FD] text-[#60A5FA]" :
                  idx === 3 ? "bg-[#EDF4EC] border-[#D6E8D4] text-[#5EA451]" :
                  "bg-[#FFF4EA] border-[#FFEBC8] text-[#ED8936]"
                }`}
              >
                {tag}
              </motion.span>
            ))}
          </motion.div>

          {/* Call-to-action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto pt-3"
          >
            {/* View Portfolio (Floating primary button) */}
            <button
              onClick={scrollToPortfolio}
              className="group w-full sm:w-auto px-7 py-4 bg-[#FC8395] hover:bg-[#FD7085] text-white font-display font-bold rounded-2xl shadow-[0_12px_24px_-8px_rgba(252,131,149,0.5)] hover:shadow-[0_16px_28px_-6px_rgba(252,131,149,0.7)] transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>查看設計作品集</span>
              <ArrowRight className="w-4.5 h-4.5 group-hover:translate-x-1.5 transition-transform" />
            </button>

            {/* Quick Play Sticker Button */}
            <button
              onClick={() => setIsDecorationMode(!isDecorationMode)}
              className="w-full sm:w-auto px-6 py-4 bg-white border border-[#FFF0F2] hover:bg-[#FFF0F2]/40 text-[#FC8395] font-display font-semibold rounded-2xl shadow-[0_4px_16px_rgba(0,0,0,0.02)] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <MousePointerClick className="w-4 h-4 animate-bounce" />
              <span>
                {isDecorationMode ? "選個貼紙裝飾囉！" : "戳我開啟貼貼模式 🌸"}
              </span>
            </button>
          </motion.div>
        </div>

        {/* Right Grid: Elegant UI Mockup Illustration Panel */}
        <div className="lg:col-span-5 relative flex items-center justify-center pt-8 lg:pt-0">
          
          {/* Outer Rotating Flower Outline Vector */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="absolute w-80 h-80 md:w-110 md:h-110 rounded-full border border-dashed border-[#F3EEFF] -z-10 flex items-center justify-center"
          >
            <div className="absolute top-10 left-10 w-4 h-4 bg-[#FFF0F2] border border-[#FFAEC1] rounded-full shadow-sm" />
            <div className="absolute bottom-12 right-12 w-3 h-3 bg-[#FFFCE6] border border-[#FFE97F] rounded-full shadow-sm" />
          </motion.div>

          {/* Cozy Illustrator Character Frame (Styled beautifully like Japanese pastel catalog card) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="relative bg-white border border-[#FFF2F4] p-5 pb-7 rounded-3xl shadow-[0_24px_48px_rgba(253,243,244,0.6)] max-w-sm w-full hover:scale-103 transition-transform duration-500 hover:shadow-[0_32px_56px_rgba(253,243,244,0.8)]"
          >
            {/* Top tiny washi tape decoration */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-36 h-9 rotate-1 select-none pointer-events-none">
              <svg viewBox="0 0 240 64" className="w-full h-full drop-shadow-[0_6px_16px_rgba(0,0,0,0.06)]">
                {/* Tape body with torn edges */}
                <path
                  d="M10 18 L22 12 L36 18 L52 12 L70 18 L86 12 L104 18 L122 12 L140 18 L156 12 L174 18 L190 12 L206 18 L220 14
                     L230 18 L230 46
                     L220 52 L206 46 L190 52 L174 46 L156 52 L140 46 L122 52 L104 46 L86 52 L70 46 L52 52 L36 46 L22 52 L10 46
                     Z"
                  fill="#FCF6ED"
                  fillOpacity="0.85"
                  stroke="#EFE4DC"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                {/* Soft cute dots texture */}
                <g opacity="0.35">
                  {Array.from({ length: 14 }).map((_, i) => (
                    <circle key={i} cx={28 + i * 14} cy={32 + (i % 2) * 6} r="2.1" fill="#FFBAC5" />
                  ))}
                </g>
                {/* Tiny heart stamp */}
                <path
                  d="M120 39c-3.6-4.2-10.4-2.5-10.4 3.1 0 6.2 10.4 11.3 10.4 11.3S130.4 48.3 130.4 42.1c0-5.6-6.8-7.3-10.4-3.1Z"
                  fill="#FC8395"
                  opacity="0.5"
                />
              </svg>
            </div>

            {/* Main Picture Box with warm illustrations overlay */}
            <div className="relative rounded-2xl overflow-hidden aspect-[1/1] bg-[#FCF6ED] border border-[#EFE4DC] mb-4 group flex items-center justify-center">
              
              {/* Cute Vector shapes inside picture box */}
              <div className="absolute inset-0 bg-cover bg-center mix-blend-multiply opacity-55 pattern-grid" />
              
              {/* Tulip/Bloom illustration vector using pure CSS */}
              <div className="absolute w-56 h-56 flex items-center justify-center select-none pointer-events-none">
                {/* Organic wavy blob */}
                <svg className="w-full h-full p-2" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Lavender backdrop shadow */}
                  <path d="M35,-42C48,-31,63,-20,67,-5C72,9,66,28,54,42C42,55,24,64,4,67C-15,70,-36,68,-50,57C-63,45,-68,25,-67,7C-66,-11,-59,-26,-48,-38C-36,-49,-18,-57,-2,-55C14,-52,22,-52,35,-42Z" fill="#F3EEFF" transform="translate(100 100)" className="animate-blob-drift" />
                  
                  {/* Apricot secondary blob */}
                  <path d="M41,-15C47,-4,41,12,31,23C21,34,7,41,-8,42C-23,42,-39,36,-45,24C-50,12,-46,-7,-37,-19C-28,-31,-14,-35,1,-36C16,-36,36,-27,41,-15Z" fill="#FFF4EA" transform="translate(130 80)" className="animate-blob-drift [animation-delay:2s]" />

                  {/* Elegant central hand-drawn flower */}
                  <g transform="translate(90 60) scale(1.1)">
                    {/* STEM */}
                    <path d="M20 70C20 40 10 30 10 10" stroke="#9ED09C" strokeWidth="3.5" strokeLinecap="round" />
                    <path d="M10 30C-5 25 -10 15 -10 15" stroke="#9ED09C" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                    <path d="M10 20C25 15 30 5 30 5" stroke="#9ED09C" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                    
                    {/* Bloom flower head (Cute stylized tulip) */}
                    <path d="M5-2C5-2 -10-2 -10-15C-10-30 0-45 10-45C20-45 30-30 30-15C30-2 15-2 15-2" fill="#FFF0F2" stroke="#FFBAC5" strokeWidth="2.5" strokeLinejoin="round"/>
                    <path d="M2-25C10-25 10-40 10-40" stroke="#FFBAC5" strokeWidth="2" strokeLinecap="round" />
                    <path d="M18-25C10-25 10-40 10-40" stroke="#FFBAC5" strokeWidth="2" strokeLinecap="round" />
                  </g>

                  {/* Cute floating sparkles */}
                  <g transform="translate(45 50)">
                    <polygon points="5,0 7,3 10,5 7,7 5,10 3,7 0,5 3,3" fill="#FFFCE6" stroke="#FFE97F" strokeWidth="1" />
                  </g>
                  <g transform="translate(150 145)">
                    <polygon points="4,0 5.5,2.5 8,4 5.5,5.5 4,8 2.5,5.5 0,4 2.5,2.5" fill="#FFEBF0" stroke="#FFAEC1" strokeWidth="1" />
                  </g>
                </svg>
              </div>

              {/* Floating Profile Badge */}
              <div className="absolute top-3 left-3 bg-white/95 backdrop-blur px-2.5 py-1 rounded-full border border-pink-100 shadow-sm flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-emerald-300 rounded-full animate-ping" />
                <span className="text-[9px] font-bold text-gray-500 font-mono tracking-wider">ONLINE & OPEN FOR WORK</span>
              </div>
            </div>

            {/* Design elements specifications caption (UI / Spec sheet theme) */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-mono text-gray-400 font-medium">
                <span>SPEC-ID: portfolio // P01</span>
                <span>2001</span>
              </div>

              {/* Soft divider line */}
              <div className="h-[1px] bg-gradient-to-r from-transparent via-[#FFE0E4] to-transparent w-full" />

              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-display font-bold text-[#5C5651] text-base">{DESIGNER_INFO.name}</h3>
                  <p className="text-[11px] text-[#A89D95] font-semibold tracking-wider font-display pt-0.5">
                    {DESIGNER_INFO.englishName} • {DESIGNER_INFO.birthdate} • {DESIGNER_INFO.location}
                  </p>
                </div>
                <div className="w-14 shrink-0 flex flex-col justify-end text-right">
                  {DESIGNER_INFO.mbti ? (
                    <span className="text-[9px] font-mono font-bold text-amber-500 bg-[#FFF9E6] border border-[#FFD8A8] px-1 rounded block text-center uppercase">
                      {DESIGNER_INFO.mbti}
                    </span>
                  ) : null}
                  <span className="text-[10px] text-gray-400 font-mono mt-1">100% warm</span>
                </div>
              </div>
            </div>

            {/* Decorative stamp flower */}
            <div className="absolute bottom-5 right-5 opacity-40 select-none transform rotate-12 flex items-center justify-center">
              <div className="w-10 h-10 border border-double border-[#A78BFA] text-[#A78BFA] flex items-center justify-center rounded-full text-[9px] font-mono p-1 text-center font-bold">
                M DESIGN
              </div>
            </div>
          </motion.div>

          {/* Whimsical Floating Mini Badges around card */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-12 left-10 md:-left-8 bg-white border border-[#F3EEFF] px-3.5 py-2 rounded-2xl shadow-md rotate-12 flex items-center gap-1.5"
          >
            <span className="text-[#A78BFA]">🎨</span>
            <span className="text-xs font-display font-bold text-gray-600">日系小清新</span>
          </motion.div>

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-10 -right-4 bg-white border border-[#FFF4EA] px-3.5 py-2 rounded-2xl shadow-md -rotate-6 flex items-center gap-1.5"
          >
            <span className="text-[#ED8936]">💫</span>
            <span className="text-xs font-display font-bold text-gray-600">夢幻設計細節</span>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
