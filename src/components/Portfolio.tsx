import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Layers, Copy, Check, Type, Info, Tag, ExternalLink, X, Coffee } from 'lucide-react';
import { PORTFOLIO_LIST } from '../data';
import { PortfolioItem } from '../types';
import { PortfolioMockup } from './PortfolioMockups';

export function Portfolio() {
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  
  // Font typing simulator text state
  const [customTypingText, setCustomTypingText] = useState<string>("你好，春日的美好！");
  
  // Copy to clipboard notification toast state
  const [copiedColorHex, setCopiedColorHex] = useState<string | null>(null);

  const filterCategories = [
    { id: 'All', label: '全部作品' },
    { id: 'CIS', label: '品牌 / CIS' },
    { id: 'UI Mockup', label: 'UI Mockup' },
    { id: 'Poster', label: '海報設計' },
    { id: 'Illustration', label: '手繪插畫' },
    { id: 'Social Post', label: '品牌包裝設計' },
    { id: 'Logo', label: '標誌標準字' }
  ];

  const filteredItems = selectedFilter === 'All'
    ? PORTFOLIO_LIST
    : PORTFOLIO_LIST.filter(item => item.category === selectedFilter);

  const handleCopyColorHex = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedColorHex(hex);
    setTimeout(() => {
      setCopiedColorHex(null);
    }, 2000);
  };

  const openExternalLink = (url: string) => {
    // Some browsers/webviews block <a target="_blank">; fallback to same-tab navigation.
    try {
      const w = window.open(url, '_blank', 'noopener,noreferrer');
      if (!w) window.location.href = url;
    } catch {
      window.location.href = url;
    }
  };

  return (
    <section 
      id="portfolio" 
      className="py-24 px-4 md:px-8 bg-gradient-to-b from-white to-[#FFFDF9] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Title Unit */}
        <div className="flex flex-col items-center text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#FFF0F2] text-[#FC8395] rounded-full text-xs font-semibold font-display">
            <Layers className="w-3.5 h-3.5" />
            <span>PORTFOLIO</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#5C5651] font-display">
            精選設計作品選粹
          </h2>
          <p className="text-sm text-gray-400 font-sans max-w-md pt-0.5">
            點擊任一作品卡片，即可進入「沉浸式設計診斷室」觀看配色、實用字體和可互動高保真 UI 模型。
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-[#FFF0F2] to-[#FFF4EA] rounded-full mt-2" />
        </div>

        {/* Categories Tab selectors */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {filterCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedFilter(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold cursor-pointer transition-all duration-300 ${
                selectedFilter === cat.id
                  ? 'bg-[#373330] text-white shadow-md scale-102 font-display'
                  : 'bg-white border text-gray-500 hover:bg-gray-50 border-[#EFE4DC]/60 font-display'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Portfolio grid display */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layoutId={`card_container_${item.id}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -8 }}
                onClick={() => setSelectedItem(item)}
                className="group bg-white border border-[#FFF2F4] rounded-[28px] overflow-hidden shadow-sm hover:shadow-[0_20px_40px_rgba(253,243,244,0.6)] cursor-pointer transition-all duration-500 flex flex-col h-full"
              >
                {/* Thumbnail Picture Area (styled dynamically with item concept color as background wrapper) */}
                <div 
                  className="aspect-[4/3] p-6 flex items-center justify-center relative overflow-hidden transition-colors"
                  style={{ backgroundColor: `${item.conceptColor}50` }} // add opacity of 30% to pastel background
                >
                  {/* Subtle vector grid backdrop representation simulating design paper */}
                  <div className="absolute inset-x-0 inset-y-0 opacity-15 pattern-grid pointer-events-none" />
                  
                  {/* Floating abstract decorative badge */}
                  <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-xs border border-pink-100 px-3 py-1 rounded-full text-[10px] font-bold text-gray-500 font-display shadow-xs flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FC8395]" />
                    <span>{item.categoryLabel}</span>
                  </div>

                  {/* High Quality Abstract Vector Art on the card */}
                  <div className="transform scale-85 group-hover:scale-92 transition-transform duration-500 w-full h-full flex items-center justify-center">
                    <PortfolioMockup type={item.mockupType} />
                  </div>

                  {/* Dark Glassmorphism overlay on hover (do not block clicks) */}
                  <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none" />
                </div>

                {/* Card Title Bio Section */}
                <div className="p-6 text-left flex-1 flex flex-col justify-between">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono font-bold text-[#FC8395] tracking-wider uppercase">{item.category} // CASE_STUDY</span>
                    <h3 className="text-base font-bold text-[#5C5651] font-display group-hover:text-[#FC8395] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-400 font-sans leading-relaxed line-clamp-2 pt-1">
                      {item.description}
                    </p>
                  </div>

                  {/* Colors swatches preview bar */}
                  <div className="flex items-center justify-between pt-4 mt-4 border-t border-gray-50">
                    <div className="flex gap-1.5">
                      {item.colors.slice(0, 3).map((col) => (
                        <span 
                          key={col.hex}
                          className="w-4.5 h-4.5 rounded-full border border-black/5 block shadow-inner"
                          style={{ backgroundColor: col.hex }}
                          title={`${col.name}: ${col.hex}`}
                        />
                      ))}
                      {item.colors.length > 3 && (
                        <span className="text-[9px] font-bold text-gray-400 bg-gray-50 border px-1.5 py-0.5 rounded-full font-mono">
                          +{item.colors.length - 3}
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] font-display font-black text-gray-400 group-hover:text-[#FC8395] flex items-center gap-1 transition-colors">
                      <span>檢視細節</span>
                      <span>→</span>
                    </span>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Floating toast notification for copy color success */}
        <AnimatePresence>
          {copiedColorHex && (
            <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-[#E9F5F0] border border-[#A2D4C0] px-5 py-3 rounded-2xl shadow-xl flex items-center gap-2 text-xs font-display font-semibold text-[#1F5F45] animate-bounce">
              <Check className="w-4 h-4" />
              <span>色碼已複製到剪貼簿：{copiedColorHex} 🌸</span>
            </div>
          )}
        </AnimatePresence>

        {/* Full Interactive Immersive Details Modal */}
        <AnimatePresence>
          {selectedItem && (
            <div className="fixed inset-0 z-50 overflow-y-auto interactive-modal">
              {/* Backing dark overlay screen */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.4 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedItem(null)}
                className="fixed inset-0 bg-black/60 backdrop-blur-xs"
              />

              {/* Modal Body card */}
              <div className="min-h-screen px-4 py-12 flex items-center justify-center">
                <motion.div
                  layoutId={`card_container_${selectedItem.id}`}
                  initial={{ opacity: 0, scale: 0.95, y: 30 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 30 }}
                  className="bg-white border border-[#FFF2F4] rounded-[36px] shadow-2xl max-w-5xl w-full overflow-hidden relative text-left"
                >
                  {/* Sticky close button in top right corner */}
                  <button
                    onClick={() => setSelectedItem(null)}
                    className="absolute top-6 right-6 z-40 bg-white/90 border border-[#FFF2F4] hover:bg-[#FFF0F2] text-gray-500 hover:text-[#FC8395] rounded-full p-2 shadow-md transition-colors cursor-pointer"
                    title="關閉作品視窗"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  {/* Core Content Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    
                    {/* Left Column (5-cols on desktop): High Fidelity Interactive Vector Applet Frame */}
                    <div 
                      className="lg:col-span-5 p-8 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-gray-100"
                      style={{ backgroundColor: `${selectedItem.conceptColor}35` }}
                    >
                      <div className="space-y-4 w-full">
                        <div className="flex items-center gap-1.5">
                          <Tag className="w-3.5 h-3.5 text-[#FC8395]" />
                          <span className="text-xs font-display font-semibold text-gray-500 uppercase tracking-widest">
                            {selectedItem.categoryLabel}
                          </span>
                        </div>
                        
                        <div className="rounded-3xl overflow-hidden bg-white/50 border border-white/40 p-4 shadow-sm relative grow">
                          {/* Main Visualization Canvas Render */}
                          <PortfolioMockup type={selectedItem.mockupType} />
                        </div>

                        <div className="text-[10px] text-gray-400 font-sans text-center bg-white/30 p-2.5 rounded-xl border border-white/20">
                          🌟 上方均為<strong>可互動、高保真網頁向量設計稿</strong>。你可以自由點按、切換配色或模擬購物，展示卓越的數位視覺實效。
                        </div>
                      </div>
                    </div>

                    {/* Right Column (7-cols on desktop): Comprehensive Design Diagnosis Sheet */}
                    <div className="lg:col-span-7 p-8 md:p-10 space-y-6 max-h-[85vh] overflow-y-auto">
                      
                      {/* Section 1: Title and Core Description */}
                      <div className="space-y-2">
                        <span className="text-[10px] font-mono text-pink-500 font-bold bg-[#FFF0F2] border border-[#FFE0E4] px-2 py-0.5 rounded">
                          {selectedItem.category} // CASE STUDY SPEC-INFO
                        </span>
                        <h3 className="text-xl md:text-2xl font-bold text-gray-800 font-display">
                          {selectedItem.title}
                        </h3>
                        <p className="text-sm text-gray-500 leading-relaxed font-sans">
                          {selectedItem.description}
                        </p>
                        {selectedItem.externalUrls?.length ? (
                          <div className="flex flex-wrap gap-2">
                            {selectedItem.externalUrls.map((link) => (
                              <div key={link.url} className="flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    openExternalLink(link.url);
                                  }}
                                  className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#373330] hover:bg-[#4C4743] text-white text-xs font-bold font-display w-fit cursor-pointer transition-colors"
                                  title={link.label}
                                >
                                  <ExternalLink className="w-4 h-4" />
                                  <span>{link.label}</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    navigator.clipboard.writeText(link.url);
                                  }}
                                  className="px-2.5 py-2 rounded-xl bg-gray-50 border border-gray-150 hover:bg-gray-100 text-gray-600 text-xs font-bold cursor-pointer transition-colors"
                                  title="複製連結"
                                >
                                  <Copy className="w-4 h-4" />
                                </button>
                              </div>
                            ))}
                          </div>
                        ) : null}
                      </div>

                      {/* Divider */}
                      <div className="h-[1px] bg-gray-100" />

                      {/* Section 2: 設計理念 (Design Concept) */}
                      <div className="space-y-2 text-left">
                        <h4 className="font-display font-bold text-[#5C5651] text-xs flex items-center gap-1.5 uppercase tracking-wider">
                          <span className="w-1.5 h-1.5 bg-[#FC8395] rounded-full" />
                          設計理念 (Design Narrative)
                        </h4>
                        <p className="text-xs text-gray-500 leading-relaxed font-sans pl-3">
                          {selectedItem.designConcept}
                        </p>
                      </div>

                      {/* Section 3: 配色概念 (Color Swatches) */}
                      <div className="space-y-4">
                        <h4 className="font-display font-bold text-[#5C5651] text-xs flex items-center gap-1.5 uppercase tracking-wider">
                          <span className="w-1.5 h-1.5 bg-[#A78BFA] rounded-full" />
                          調色專案配載 (Color Swatches) — 點擊複製代碼
                        </h4>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 pl-3">
                          {selectedItem.colors.map((col) => (
                            <button
                              key={col.hex}
                              onClick={() => handleCopyColorHex(col.hex)}
                              className="bg-white border rounded-2xl p-2.5 flex items-center gap-2.5 text-left cursor-pointer transition-all hover:scale-103 hover:shadow-xs group"
                            >
                              <span 
                                className="w-6.5 h-6.5 rounded-xl border border-black/5 block shadow-inner shrink-0"
                                style={{ backgroundColor: col.hex }}
                              />
                              <div className="overflow-hidden">
                                <p className="text-[10px] font-bold text-gray-700 font-display max-w-full truncate">{col.name}</p>
                                <p className="text-[9px] font-mono text-gray-400 flex items-center gap-1 mt-0.5 font-semibold group-hover:text-[#FC8395] transition-colors">
                                  <span>{col.hex}</span>
                                  <Copy className="w-2.5 h-2.5 shrink-0" />
                                </p>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Section 4: Typography Testing Interface (字體配置) */}
                      <div className="space-y-3">
                        <h4 className="font-display font-bold text-[#5C5651] text-xs flex items-center gap-1.5 uppercase tracking-wider">
                          <span className="w-1.5 h-1.5 bg-[#60A5FA] rounded-full" />
                          使用字型搭配 (Typography pairing)
                        </h4>
                        <div className="bg-gray-50 border p-4 rounded-2xl space-y-3.5 text-left pl-4">
                          <div className="flex items-center justify-between text-[10px] font-mono text-gray-400">
                            <span>FONTS USED: {selectedItem.fontsUsed.join(" + ")}</span>
                            <span>LIVE PREVIEWER</span>
                          </div>
                          
                          {/* Live Text Area Rendering in specific mock styling */}
                          <div className="space-y-2 py-1">
                            {/* Rendering styled font title using Google fonts based on properties */}
                            <p 
                              className="text-lg tracking-wide font-semibold text-gray-800"
                              style={{ 
                                fontFamily: selectedItem.fontsUsed[0].includes("Playfair") 
                                  ? '"Playfair Display", serif' 
                                  : selectedItem.fontsUsed[0].includes("Quicksand") 
                                    ? '"Quicksand", sans-serif'
                                    : '"Comfortaa", sans-serif',
                                fontStyle: selectedItem.fontsUsed[0].includes("Italic") ? 'italic' : 'normal'
                              }}
                            >
                              {customTypingText}
                            </p>
                            <p className="text-[11px] text-gray-400 font-mono italic">
                              {selectedItem.fontsUsed[0]} Display Specimens
                            </p>
                          </div>

                          {/* Dynamic Input simulator */}
                          <div className="flex items-center gap-2 bg-white border px-3 py-1.5 rounded-xl">
                            <Type className="w-3.5 h-3.5 text-gray-400" />
                            <input
                              type="text"
                              value={customTypingText}
                              onChange={(e) => setCustomTypingText(e.target.value)}
                              className="text-xs text-gray-600 focus:outline-none w-full font-sans bg-transparent"
                              placeholder="在上方輸入中英文字型進行極致字形預覽..."
                            />
                          </div>
                        </div>
                      </div>

                      {/* Section 5: 應用與產出 (Deliverables) */}
                      <div className="space-y-2">
                        <h4 className="font-display font-bold text-[#5C5651] text-xs flex items-center gap-1.5 uppercase tracking-wider">
                          <span className="w-1.5 h-1.5 bg-[#5EA451] rounded-full" />
                          應用與交付產出 (Deliverables)
                        </h4>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 pl-3.5 list-disc text-xs text-gray-550 leading-relaxed font-sans">
                          {selectedItem.useCases.map((use, idx) => (
                            <li key={idx}>
                              {use}
                            </li>
                          ))}
                        </ul>
                      </div>

                    </div>

                  </div>
                </motion.div>
              </div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
