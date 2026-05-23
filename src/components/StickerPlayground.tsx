import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Trash2, HelpCircle, Star, Heart, Flower } from 'lucide-react';
import { Sticker } from '../types';

interface StickerPlaygroundProps {
  stickers: Sticker[];
  setStickers: React.Dispatch<React.SetStateAction<Sticker[]>>;
  isDecorationMode: boolean;
  setIsDecorationMode: (val: boolean) => void;
}

// Vector renderings for cute stickers
export const STICKER_TEMPLATES = {
  flower: {
    label: "櫻櫻小花",
    emoji: "🌸",
    icon: (cls: string) => (
      <svg className={cls} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 8C10.5 5 7.5 4.5 6 6s-1 4.5 2 6c-3 1.5-3.5 4.5-2 6s4.5 1 6-2c1.5 3 4.5 3.5 6 2s1-4.5-2-6c3-1.5 3.5-4.5 2-6s-4.5-1-6 2z" fill="#FFF0F2" stroke="#FFBAC5" strokeWidth="2" strokeLinejoin="round"/>
        <circle cx="12" cy="12" r="3" fill="#FFF2CC" stroke="#FFD8A8" strokeWidth="1.5"/>
      </svg>
    ),
    defaultColor: "text-[#FFE0E4]"
  },
  flowerTulip: {
    label: "鬱金香香",
    emoji: "🌷",
    icon: (cls: string) => (
      <svg className={cls} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 21C12 21 8 16 8 12C8 9 9 7 12 7C15 7 16 9 16 12C16 16 12 21 12 21Z" fill="#FFEBF0" stroke="#FFAEC1" strokeWidth="2"/>
        <path d="M8 12C8 9.5 9.5 8 11.5 8" stroke="#FFAEC1" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M16 12C16 9.5 14.5 8 12.5 8" stroke="#FFAEC1" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M11 21V19C11 15 13 15 13 19V21" stroke="#A3D9A5" strokeWidth="2" strokeLinecap="round"/>
        <path d="M12 21C9 21 8 19 8 19" stroke="#A3D9A5" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    defaultColor: "text-[#FFEBF0]"
  },
  clover: {
    label: "幸運草草",
    emoji: "🍀",
    icon: (cls: string) => (
      <svg className={cls} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 12C10.5 9 8 9.5 7.5 11.5S9 14.5 12 14.5M12 12C13.5 9 16 9.5 16.5 11.5S15 14.5 12 14.5M12 12C9 13.5 9.5 16 11.5 16.5S14.5 15 14.5 12M12 12C9 10.5 9.5 8 11.5 7.5S14.5 9 14.5 12" fill="#EDF4EC" stroke="#9ED09C" strokeWidth="2"/>
        <path d="M12 14.5C12 17 9 19.5 9 22" stroke="#9ED09C" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    defaultColor: "text-[#EDF4EC]"
  },
  star: {
    label: "熠熠晨星",
    emoji: "✨",
    icon: (cls: string) => (
      <svg className={cls} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C12 2 13.5 7.5 16.5 10.5C19.5 13.5 25 15 25 15C25 15 19.5 16.5 16.5 19.5C13.5 22.5 12 28 12 28C12 28 10.5 22.5 7.5 19.5C4.5 16.5 -1 15 -1 15C-1 15 4.5 13.5 7.5 10.5C10.5 7.5 12 2 12 2Z" fill="#FFFCE6" stroke="#FFE97F" strokeWidth="2" strokeLinejoin="round"/>
        <path d="M19 6C19 6 19.5 8 20.5 9C21.5 10 22.5 10 22.5 10C22.5 10 21.5 10 20.5 11C19.5 12 19 14 19 14C19 14 18.5 12 17.5 11C16.5 10 15.5 10 15.5 10C15.5 10 16.5 10 17.5 9C18.5 8 19 6 19 6Z" fill="#FFFCE6" stroke="#FFE97F" strokeWidth="1.5"/>
      </svg>
    ),
    defaultColor: "text-[#FFFCE6]"
  },
  heart: {
    label: "怦怦粉心",
    emoji: "💖",
    icon: (cls: string) => (
      <svg className={cls} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="#FFF0F2" stroke="#FFBAC5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M17.5 6C19 7 19.5 9 19.5 9" stroke="#FFBAC5" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    defaultColor: "text-[#FFF0F2]"
  },
  smile: {
    label: "奶油笑臉",
    emoji: "☀️",
    icon: (cls: string) => (
      <svg className={cls} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" fill="#FFF5E6" stroke="#FFD8A8" strokeWidth="2"/>
        <circle cx="8" cy="10" r="1.5" fill="#C58548"/>
        <circle cx="16" cy="10" r="1.5" fill="#C58548"/>
        <path d="M8 14.5C9.5 16.5 14.5 16.5 16 14.5" stroke="#C58548" strokeWidth="1.8" strokeLinecap="round"/>
        <path d="M5 11C4.5 11 4 12 4.5 12" stroke="#C58548" strokeWidth="1"/>
        <path d="M19 11C19.5 11 20 12 19.5 12" stroke="#C58548" strokeWidth="1"/>
      </svg>
    ),
    defaultColor: "text-[#FFF5E6]"
  },
  bubble: {
    label: "軟蓬泡泡",
    emoji: "💭",
    icon: (cls: string) => (
      <svg className={cls} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 4C7.5 4 4 7 4 10.5c0 1.5.7 3 2 4.1L5 19l4.5-1.8c.8.3 1.7.4 2.5.4 4.5 0 8-3 8-6.5S16.5 4 12 4z" fill="#ECF7FE" stroke="#A7D7FA" strokeWidth="2"/>
        <circle cx="15.5" cy="8.5" r="1" fill="#A7D7FA"/>
        <circle cx="12.5" cy="8.5" r="1" fill="#A7D7FA"/>
        <circle cx="9.5" cy="8.5" r="1" fill="#A7D7FA"/>
      </svg>
    ),
    defaultColor: "text-[#ECF7FE]"
  }
};

export function StickerPlayground({
  stickers,
  setStickers,
  isDecorationMode,
  setIsDecorationMode
}: StickerPlaygroundProps) {
  const [selectedSticker, setSelectedSticker] = useState<keyof typeof STICKER_TEMPLATES>('flower');
  const [showTooltip, setShowTooltip] = useState(true);

  // Automatically dismiss tooltip after 8s
  useEffect(() => {
    const timer = setTimeout(() => setShowTooltip(false), 8000);
    return () => clearTimeout(timer);
  }, []);

  // Listen to mouse clicks on the window to place a sticker
  useEffect(() => {
    if (!isDecorationMode) return;

    const handleWindowClick = (e: MouseEvent) => {
      // Direct clicks on action bar, buttons, or modals should not trigger sticker placement
      const target = e.target as HTMLElement;
      if (
        target.closest('.sticker-toolbar') || 
        target.closest('.interactive-modal') ||
        target.closest('button') || 
        target.closest('a') ||
        target.closest('input') ||
        target.closest('textarea') ||
        e.clientY < 70 // Leave space for headers
      ) {
        return;
      }

      const randomAngle = Math.floor(Math.random() * 40) - 20; // -20deg to 20deg
      const randomScale = 0.8 + Math.random() * 0.4; // 0.8 to 1.2
      const newSticker: Sticker = {
        id: `sticker_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
        type: selectedSticker as any,
        x: e.pageX,
        y: e.pageY,
        rotation: randomAngle,
        scale: randomScale,
        color: STICKER_TEMPLATES[selectedSticker].defaultColor
      };

      setStickers((prev) => [...prev, newSticker]);
    };

    window.addEventListener('click', handleWindowClick);
    return () => window.removeEventListener('click', handleWindowClick);
  }, [isDecorationMode, selectedSticker, setStickers]);

  const removeSticker = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setStickers((prev) => prev.filter((s) => s.id !== id));
  };

  const clearAllStickers = (e: React.MouseEvent) => {
    e.stopPropagation();
    setStickers([]);
  };

  return (
    <>
      {/* 1. Global Placed Stickers Rendering */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden z-10">
        <AnimatePresence>
          {stickers.map((sticker) => {
            const template = STICKER_TEMPLATES[sticker.type as keyof typeof STICKER_TEMPLATES] || STICKER_TEMPLATES.flower;
            return (
              <motion.div
                key={sticker.id}
                initial={{ scale: 0, opacity: 0, rotate: sticker.rotation - 30 }}
                animate={{ scale: sticker.scale, opacity: 1, rotate: sticker.rotation }}
                exit={{ scale: 0, opacity: 0 }}
                className="absolute pointer-events-auto"
                style={{
                  left: `${sticker.x - 28}px`,
                  top: `${sticker.y - 28}px`,
                  width: '56px',
                  height: '56px',
                }}
                whileHover={{ scale: sticker.scale * 1.15, rotate: sticker.rotation + 10 }}
              >
                {/* Sticker Render */}
                <div className="relative group w-full h-full cursor-pointer">
                  {template.icon("w-full h-full drop-shadow-[0_4px_6px_rgba(0,0,0,0.06)]")}
                  
                  {/* Remove hover button */}
                  {isDecorationMode && (
                    <button
                      onClick={(e) => removeSticker(sticker.id, e)}
                      className="absolute -top-1 -right-1 w-5 h-5 bg-white border border-[#FFE0E4] hover:bg-[#FFF0F2] text-[#FC8395] rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm text-[10px] pointer-events-auto"
                      title="移除貼紙"
                    >
                      ✕
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* 2. Floating Toggle & Sticker Toolbar */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 sticker-toolbar">
        {/* Toggle Notification Banner */}
        <AnimatePresence>
          {isDecorationMode && showTooltip && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10 }}
              className="bg-white/95 backdrop-blur border border-[#FFF0F2] rounded-2xl p-4 shadow-xl max-w-sm text-sm text-[#5C5651] leading-relaxed relative"
            >
              <button
                onClick={() => setShowTooltip(false)}
                className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 font-sans"
              >
                ✕
              </button>
              <div className="flex items-start gap-3">
                <span className="text-xl mt-0.5">💡</span>
                <div>
                  <h4 className="font-bold text-[#E28743] font-display mb-1">插畫貼貼樂模式已開啟！</h4>
                  <p className="text-xs text-gray-500 font-sans">
                    在網頁的任何「空白留白處」單擊滑鼠，即可貼上你選擇的花卉或閃星。hover 貼貼更可旋轉，點選貼紙邊角 ✕ 可移除。
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Toolbar Body */}
        <div className="flex items-center gap-2 bg-white/90 backdrop-blur-md border border-[#F3EEFF] px-4 py-3 rounded-full shadow-lg transition-all duration-300">
          {/* Main Mode Toggle Button */}
          <button
            onClick={() => {
              setIsDecorationMode(!isDecorationMode);
              if (!isDecorationMode) setShowTooltip(true);
            }}
            className={`flex items-center gap-2 px-4 py-2 rounded-full font-display font-semibold text-xs transition-all duration-300 shadow-sm ${
              isDecorationMode
                ? 'bg-[#EADEF7] text-[#7C3AED] hover:bg-[#DED2FA] ring-2 ring-[#7C3AED]/20 animate-pulse'
                : 'bg-[#FFF0F2] text-[#FC8395] hover:bg-[#FFE0E4] border border-[#FFAEC1]/30'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isDecorationMode ? "退出裝飾模式" : "手繪貼貼樂 🎨"}</span>
          </button>

          {/* Sticker Palette Selector (Vis when mode is on) */}
          <AnimatePresence>
            {isDecorationMode && (
              <motion.div
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: "auto", opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                className="flex items-center gap-1.5 overflow-hidden pl-2 border-l border-gray-100"
              >
                {Object.entries(STICKER_TEMPLATES).map(([key, value]) => (
                  <button
                    key={key}
                    onClick={() => setSelectedSticker(key as any)}
                    className={`p-1.5 rounded-full transition-transform hover:scale-110 relative ${
                      selectedSticker === key
                        ? 'bg-[#FFF9E6] border border-[#FFD8A8]'
                        : 'hover:bg-gray-50'
                    }`}
                    title={value.label}
                  >
                    <span className="text-xl filter drop-shadow-sm">{value.emoji}</span>
                    {selectedSticker === key && (
                      <span className="absolute -bottom-1 left-12 transform -translate-x-12 w-1 h-1 bg-[#EE9B00] rounded-full" />
                    )}
                  </button>
                ))}

                {/* Clear Button */}
                {stickers.length > 0 && (
                  <button
                    onClick={clearAllStickers}
                    className="p-1.5 hover:bg-[#FFF0F2] text-[#FC8395] rounded-full transition-colors ml-1"
                    title="清空所有貼貼"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </>
  );
}
