import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Smile, Compass, Palette } from 'lucide-react';
import { DESIGNER_INFO } from '../data';

export function AboutMe() {
  const [activeTab, setActiveTab] = useState<'philosophy' | 'personality' | 'journey'>('philosophy');
  const [activeCertificate, setActiveCertificate] = useState<{ src: string; label: string } | null>(null);
  
  // Local color tone customizer for About Me section
  const [aboutTone, setAboutTone] = useState<'sage' | 'pink' | 'apricot' | 'lavender'>('sage');

  useEffect(() => {
    if (!activeCertificate) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveCertificate(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeCertificate]);

  const toneConfig = {
    sage: {
      bg: "bg-[#EDF4EC]",
      border: "border-[#D6E8D4]",
      accent: "text-[#4E7356]",
      gradient: "from-[#EDF4EC] to-[#FDFBF7]",
      title: "鼠尾草療癒綠"
    },
    pink: {
      bg: "bg-[#FFF0F2]",
      border: "border-[#FFE0E4]",
      accent: "text-[#FC8395]",
      gradient: "from-[#FFF0F2] to-[#FFFDF9]",
      title: "蜜桃草莓粉"
    },
    apricot: {
      bg: "bg-[#FFF4EA]",
      border: "border-[#FFEBC8]",
      accent: "text-[#ED8936]",
      gradient: "from-[#FFF4EA] to-[#FFFDF9]",
      title: "焦糖烤杏色"
    },
    lavender: {
      bg: "bg-[#F3EEFF]",
      border: "border-[#E7DDFF]",
      accent: "text-[#7C3AED]",
      gradient: "from-[#F3EEFF] to-[#FFFDF9]",
      title: "夢幻薰衣紫"
    }
  };

  return (
    <section 
      id="about" 
      className="py-24 px-4 md:px-8 bg-white relative overflow-hidden pattern-dots"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Title Unit */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#EDF4EC] text-[#5EA451] rounded-full text-xs font-semibold font-display">
            <Smile className="w-3.5 h-3.5" />
            <span>ABOUT ME</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#5C5651] font-display">
            用視覺述說故事 • {DESIGNER_INFO.name} 的設計日常
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-[#EDF4EC] to-[#FFBAC5] rounded-full mt-1" />
        </div>

        {/* Outer Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column (8-col width on small, 5-col on desktop): Interactive polaroid layout & custom dynamic theme picker */}
          <div className="lg:col-span-5 flex flex-col space-y-8">
            
            {/* Tone Panel Customizer (Demonstrates user interface customisation) */}
            <div className="bg-white border border-[#FFF0F2] rounded-3xl p-5 shadow-[0_12px_24px_rgba(253,243,244,0.3)]">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-[#5C5651] font-display flex items-center gap-1">
                  <Palette className="w-3.5 h-3.5 text-[#FC8395]" />
                  客製卡片調性 (Color Mood)
                </span>
                <span className="text-[10px] font-mono text-gray-400 bg-gray-50 border px-1.5 py-0.5 rounded">
                  active: {aboutTone}
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {Object.entries(toneConfig).map(([key, value]) => (
                  <button
                    key={key}
                    onClick={() => {
                      setAboutTone(key as any);
                    }}
                    className={`p-2 rounded-2xl border text-xs font-semibold cursor-pointer transition-all duration-300 flex flex-col items-center gap-2 ${
                      aboutTone === key
                        ? `${value.bg} ${value.border} ${value.accent} scale-102 ring-2 ring-pink-100`
                        : "bg-white border-gray-100 hover:bg-gray-50 text-gray-500"
                    }`}
                  >
                    <span className={`w-4 h-4 rounded-full ${value.bg} shadow-inner border border-black/5`} />
                    <span className="text-[10px] whitespace-nowrap">{value.title.slice(3)}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Interactive Polaroid Snapshot Frame */}
            <motion.div
              layout
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className={`p-6 rounded-3xl border shadow-xl transition-all duration-500 ${toneConfig[aboutTone].bg} ${toneConfig[aboutTone].border}`}
            >
              {/* Photo Area */}
              <div className="bg-white p-3 pb-6 rounded-2xl shadow-inner border border-black/5 aspect-[4/3] relative overflow-hidden flex flex-col justify-between group">
                <div className={`absolute inset-0 bg-gradient-to-tr ${toneConfig[aboutTone].gradient} mix-blend-multiply opacity-70`} />
                
                {/* Simulated Hand-styled illustration layout inside snapshot */}
                <div className="relative w-full h-full flex flex-col items-center justify-center space-y-2">
                  {/* Glowing cute smiley face / bloom */}
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    className="w-16 h-16 rounded-full bg-white flex items-center justify-center border shadow-sm"
                  >
                    <span className="text-3xl">🧸</span>
                  </motion.div>

                  <div className="text-center space-y-1 z-10 px-4">
                    <p className="font-serif italic text-sm text-[#5C5651]">
                      &ldquo;溫柔，是最有力量的視覺。&rdquo;
                    </p>
                    <p className="text-[11px] text-gray-400 font-mono tracking-wider text-center">
                      peichi_diary.png // ISO 400
                    </p>
                  </div>
                </div>

                {/* Simulated vintage tape */}
                <div className="absolute top-2 left-6 w-20 h-5 bg-[#FFE0E4]/40 border border-[#FFEBF0]/30 transform -rotate-12 rounded-sm" />
              </div>

              {/* Bottom handwriting caption */}
              <div className="pt-4 text-center space-y-1">
                <p className="font-display font-bold text-lg text-gray-700 tracking-wide">
                  在輕盈的色彩裡，尋找故事的安身之處 🌷
                </p>
                <p className="text-xs text-gray-500 font-sans px-2 pt-1 leading-relaxed">
                  喜歡調配令人呼吸順暢的配色，結合乾淨、俐落的 UI 圓角框架；不只是做一張好看的圖，更是構築一座有溫度的視覺林園。
                </p>
              </div>
            </motion.div>

          </div>

          {/* Right Column: Key Bio Stories / Dynamic Accordion Profile & Things I Love Grid */}
          <div className="lg:col-span-7 flex flex-col space-y-8">
            
            {/* Core Story Tabs: Philosophy, Personality, Journey */}
            <div className="bg-white border border-[#FFF2F4] rounded-3xl p-6 shadow-sm">
              {/* Tab Toggles header */}
              <div className="flex border-b border-gray-100 pb-3 gap-2">
                {[
                  { id: 'philosophy', label: '🌸 我的設計哲學', icon: Palette },
                  { id: 'personality', label: '✨ 關於細心與生活', icon: Heart },
                  { id: 'journey', label: '🏆 學習成長之路', icon: Compass }
                ].map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold font-display transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#FFF0F2] text-[#FC8395] border border-[#FFE0E4]'
                          : 'text-gray-500 hover:bg-[#FFFDF9]/60 hover:text-gray-700'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{tab.label.slice(2)}</span>
                    </button>
                  );
                })}
              </div>

              {/* Tab Contents */}
              <div className="pt-6 min-h-64">
                <AnimatePresence mode="wait">
                  {activeTab === 'philosophy' && (
                    <motion.div
                      key="philosophy"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-4"
                    >
                      <p className="text-sm text-gray-500 leading-relaxed">
                        「溫柔、療癒、故事感」並不是刻意為之的風格，而是我對日常生活的凝視與感受。我熱愛探詢每個品牌、每份稿件背後的初心，將其轉譯為溫柔且深具故事感的視覺。對我而言，最完美的排版往往透露著輕柔的呼吸感：
                      </p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                        {DESIGNER_INFO.philosophies.map((item, idx) => (
                          <div 
                            key={idx} 
                            className={`p-4 rounded-2xl border text-left flex flex-col justify-between ${
                              idx === 0 ? "bg-[#FFF0F2]/50 border-[#FFE0E4]/50" :
                              idx === 1 ? "bg-[#EDF4EC]/50 border-[#D6E8D4]/50" :
                              "bg-[#F3EEFF]/50 border-[#E7DDFF]/50"
                            }`}
                          >
                            <span className="text-xs font-bold text-gray-800 font-display flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 bg-[#FC8395] rounded-full" />
                              {item.title}
                            </span>
                            <p className="text-[11px] text-gray-500 leading-relaxed pt-2">
                              {item.desc}
                            </p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'personality' && (
                    <motion.div
                      key="personality"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-4"
                    >
                      <div className="flex flex-col sm:flex-row gap-6 items-start">
                        <div className="space-y-3 flex-1 text-left">
                          <h4 className="font-display font-bold text-[#5C5651] text-sm">關於我與專長</h4>
                          <p className="text-sm text-gray-500 leading-relaxed">
                            我擅長以清楚的版面與色彩規劃，將資訊整理成<strong>好讀、好看、好用</strong>的視覺呈現。主要專長包含 <strong>Photoshop／Illustrator 視覺設計</strong>、<strong>UI/UX 介面設計</strong>與<strong>品牌視覺規劃</strong>；並熟悉 Photoshop、Illustrator、XD、Figma、Canva、Notion 等工具，具備 Photoshop／Illustrator 相關證照。
                          </p>
                          <p className="text-xs text-amber-500 flex items-center gap-1.5 font-semibold bg-[#FFF9E6] border border-[#FFD8A8]/50 px-3 py-1.5 rounded-xl w-fit">
                            <span>🌿 擅長領域：視覺設計、UI/UX、品牌視覺規劃</span>
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'journey' && (
                    <motion.div
                      key="journey"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-4 text-left"
                    >
                      <p className="text-sm text-gray-500">
                        從美術與插畫訓練出發，我持續在工作與專案中累積經驗，並將所學應用到視覺設計與介面排版之中。以下整理我的學習與工作經歷重點：
                      </p>
                      
                      <div className="relative border-l border-[#FFF0F2] pl-6 ml-3 space-y-6 pt-2">
                        {DESIGNER_INFO.milestones.map((item, idx) => (
                          <div key={idx} className="relative group text-left">
                            {/* Dot */}
                            <span className="absolute -left-[30px] top-1.5 w-3.5 h-3.5 bg-white border-2 border-[#FC8395] rounded-full group-hover:scale-120 transition-transform" />
                            
                            <span className="text-[10px] font-mono text-gray-400 font-bold">{item.year}</span>
                            <h5 className="font-display font-medium text-[#5C5651] text-xs pt-0.5">{item.title}</h5>
                            <p className="text-xs text-gray-400 pt-1 leading-relaxed">{item.desc}</p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Certifications */}
            <div className="bg-[#FFFDF9] border border-[#EFE4DC] rounded-3xl p-6 shadow-sm">
              <div className="text-left mb-4">
                <span className="text-xs font-bold text-[#5C5651] font-display flex items-center gap-1.5">
                  <span className="text-base leading-none">🏅</span>
                  證照 (Certifications)
                </span>
                <p className="text-[10px] text-gray-400 font-sans pt-0.5">
                  點擊縮圖可放大檢視（按 ESC 或點背景關閉）
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {[
                  { src: "/certificates/certificate-photoshop.png", label: "Adobe Photoshop" },
                  { src: "/certificates/certificate-illustrator.png", label: "Adobe Illustrator" },
                  { src: "/certificates/certificate-visual-design.png", label: "Adobe Visual Design" }
                ].map((item) => (
                  <button
                    key={item.src}
                    type="button"
                    onClick={() => setActiveCertificate(item)}
                    className="group block bg-white rounded-2xl border border-[#F7EFE9] overflow-hidden hover:border-[#FFAEC1] transition-colors cursor-pointer text-left"
                    title={item.label}
                  >
                    <div className="aspect-[4/3] bg-gray-50">
                      <img
                        src={item.src}
                        alt={item.label + " 證照"}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-[1.01] transition-transform duration-300"
                      />
                    </div>
                    <div className="px-3 py-2">
                      <span className="text-[11px] font-semibold text-gray-700">{item.label}</span>
                    </div>
                  </button>
                ))}
              </div>

              {/* Lightbox preview */}
              <AnimatePresence>
                {activeCertificate && (
                  <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 0.6 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-black"
                      onClick={() => setActiveCertificate(null)}
                    />

                    <motion.div
                      initial={{ opacity: 0, y: 16, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 16, scale: 0.98 }}
                      className="relative w-full max-w-5xl bg-white rounded-3xl border border-gray-100 shadow-2xl overflow-hidden"
                      role="dialog"
                      aria-modal="true"
                    >
                      <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-gray-100">
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-gray-700 font-display truncate">{activeCertificate.label}</p>
                          <a
                            href={activeCertificate.src}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[10px] text-gray-400 hover:text-gray-600 underline underline-offset-2"
                          >
                            在新分頁開啟原圖
                          </a>
                        </div>
                        <button
                          type="button"
                          onClick={() => setActiveCertificate(null)}
                          className="shrink-0 px-2.5 py-1.5 bg-gray-50 border border-gray-150 hover:bg-[#FFE0E4] text-gray-600 hover:text-[#FC8395] rounded-lg text-xs font-bold cursor-pointer"
                          title="關閉"
                        >
                          ✕
                        </button>
                      </div>

                      <div className="max-h-[78vh] overflow-auto bg-gray-50">
                        <img
                          src={activeCertificate.src}
                          alt={activeCertificate.label + " 證照放大檢視"}
                          className="w-full h-auto object-contain"
                        />
                      </div>
                    </motion.div>
                  </div>
                )}
              </AnimatePresence>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
