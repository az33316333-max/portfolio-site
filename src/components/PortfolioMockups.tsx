import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Eye, RefreshCw, ZoomIn, Grid, Heart, Layout, Calendar, Layers, Image as ImageIcon } from 'lucide-react';

interface MockupProps {
  type:
    | 'cafeApp'
    | 'weddingUiux'
    | 'jiajiaSingleCover'
    | 'sweetAlbumCover'
    | 'jiajiaBirthdayPoster'
    | 'birthdaySupportGoods'
    | 'stardustLogoSlides'
    | 'stardustPackagingSlides'
    | 'diffuserCis'
    | 'stardustSweetsCis'
    | 'sunsetPoster'
    | 'plantCalendar'
    | 'sweetSocial'
    | 'ceramicBrand';
}

export function PortfolioMockup({ type }: MockupProps) {
  switch (type) {
    case 'diffuserCis':
      return <DiffuserCisMockup />;
    case 'stardustSweetsCis':
      return <StardustSweetsCisMockup />;
    case 'weddingUiux':
      return <WeddingUiuxMockup />;
    case 'jiajiaSingleCover':
      return (
        <ImageSlidesMockup
          label="單曲封面"
          basePath="/portfolio/music/jiajia-single"
          totalPages={2}
          aspectClass="aspect-[1/1]"
          imgFit="cover"
        />
      );
    case 'sweetAlbumCover':
      return (
        <ImageSlidesMockup
          label="專輯封面"
          basePath="/portfolio/music/sweet-album"
          totalPages={4}
          aspectClass="aspect-[1/1]"
          imgFit="cover"
        />
      );
    case 'jiajiaBirthdayPoster':
      return (
        <ImageSlidesMockup
          label="海報 / 主視覺"
          basePath="/portfolio/posters/jiajia-birthday"
          totalPages={1}
          imgFit="contain"
        />
      );
    case 'birthdaySupportGoods':
      return (
        <ImageSlidesMockup
          label="插畫 / 週邊設計"
          basePath="/portfolio/illustration/birthday-support"
          totalPages={9}
          imgFit="contain"
        />
      );
    case 'stardustLogoSlides':
      return (
        <ImageSlidesMockup
          label="LOGO 設計"
          basePath="/portfolio/stardust-logo/pages"
          totalPages={7}
          imgFit="contain"
        />
      );
    case 'stardustPackagingSlides':
      return (
        <ImageSlidesMockup
          label="名片 / 包裝設計"
          basePath="/portfolio/stardust-packaging/pages"
          totalPages={9}
          imgFit="contain"
        />
      );
    case 'cafeApp':
      return <CafeAppMockup />;
    case 'sunsetPoster':
      return <SunsetPosterMockup />;
    case 'plantCalendar':
      return <PlantCalendarMockup />;
    case 'sweetSocial':
      return <SweetSocialMockup />;
    case 'ceramicBrand':
      return <CeramicBrandMockup />;
    default:
      return (
        <div className="aspect-[4/3] bg-gray-50 flex items-center justify-center rounded-2xl">
          <ImageIcon className="w-8 h-8 text-gray-400" />
        </div>
      );
  }
}

function ImageSlidesMockup({
  label,
  basePath,
  totalPages,
  aspectClass,
  imgFit = 'cover'
}: {
  label: string;
  basePath: string;
  totalPages: number;
  aspectClass?: string;
  imgFit?: 'cover' | 'contain';
}) {
  const [pageIdx, setPageIdx] = useState(1);
  const [isZoomOpen, setIsZoomOpen] = useState(false);

  const src = `${basePath}/page-${String(pageIdx).padStart(2, '0')}.png`;

  const prev = () => setPageIdx((p) => (p <= 1 ? totalPages : p - 1));
  const next = () => setPageIdx((p) => (p >= totalPages ? 1 : p + 1));

  useEffect(() => {
    if (!isZoomOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsZoomOpen(false);
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isZoomOpen]);

  return (
    <div className="relative w-full aspect-[4/3] bg-[#FFFDF9] border border-[#EFE4DC] rounded-2xl p-3 flex flex-col overflow-hidden">
      <div className="flex items-center justify-between">
        <span className="text-[9px] font-mono text-gray-400 tracking-wider font-bold">
          {label.toUpperCase()} PREVIEW
        </span>
        <span className="text-[9px] font-mono text-gray-400 bg-white/70 border border-[#EFE4DC] px-2 py-0.5 rounded-full font-bold">
          {pageIdx}/{totalPages}
        </span>
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setIsZoomOpen(true);
        }}
        className={`mt-2 flex-1 bg-white border border-[#F7EFE9] rounded-2xl overflow-hidden relative group cursor-zoom-in ${aspectClass || ''}`}
        title="點擊放大檢視"
      >
        <img
          src={src}
          alt={`${label} 第 ${pageIdx} 張`}
          loading="lazy"
          className={`w-full h-full ${imgFit === 'contain' ? 'object-contain' : 'object-cover'} bg-white`}
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
        <div className="absolute bottom-2 right-2 text-[9px] font-mono text-gray-500 bg-white/85 border border-[#EFE4DC] px-2 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
          點擊放大
        </div>
      </button>

      <div className="mt-2 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={prev}
          className="flex-1 py-1.5 rounded-xl bg-white border border-[#EFE4DC] text-[10px] font-bold text-gray-600 hover:bg-gray-50 cursor-pointer disabled:opacity-40"
          disabled={totalPages <= 1}
        >
          ‹ 上一張
        </button>
        <button
          type="button"
          onClick={next}
          className="flex-1 py-1.5 rounded-xl bg-white border border-[#EFE4DC] text-[10px] font-bold text-gray-600 hover:bg-gray-50 cursor-pointer disabled:opacity-40"
          disabled={totalPages <= 1}
        >
          下一張 ›
        </button>
      </div>

      <AnimatePresence>
        {isZoomOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black"
              onClick={() => setIsZoomOpen(false)}
            />

            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl bg-white rounded-3xl border border-gray-100 shadow-2xl overflow-hidden"
              role="dialog"
              aria-modal="true"
            >
              <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-gray-100">
                <div className="min-w-0">
                  <p className="text-xs font-bold text-gray-700 font-display truncate">
                    {label}（第 {pageIdx}/{totalPages} 張）
                  </p>
                  <p className="text-[10px] text-gray-400 font-sans">
                    提示：方向鍵 ← / → 可切換、ESC 可關閉
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsZoomOpen(false)}
                  className="shrink-0 px-2.5 py-1.5 bg-gray-50 border border-gray-150 hover:bg-[#FFE0E4] text-gray-600 hover:text-[#FC8395] rounded-lg text-xs font-bold cursor-pointer"
                  title="關閉"
                >
                  ✕
                </button>
              </div>

              <div className="max-h-[78vh] overflow-auto bg-gray-50 p-2">
                <img
                  src={src}
                  alt={`${label} 放大檢視 第 ${pageIdx} 張`}
                  className="w-full h-auto object-contain bg-white rounded-2xl border border-gray-100"
                />
              </div>

              {totalPages > 1 ? (
                <div className="flex items-center justify-between gap-2 px-4 py-3 border-t border-gray-100 bg-white">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      prev();
                    }}
                    className="flex-1 py-2 rounded-xl bg-white border border-[#EFE4DC] text-xs font-bold text-gray-700 hover:bg-gray-50 cursor-pointer"
                  >
                    ‹ 上一張
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      next();
                    }}
                    className="flex-1 py-2 rounded-xl bg-white border border-[#EFE4DC] text-xs font-bold text-gray-700 hover:bg-gray-50 cursor-pointer"
                  >
                    下一張 ›
                  </button>
                </div>
              ) : null}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ==========================================
   1. Bloom CIS Tulip Geometric Grid Mockup
   ========================================== */
function DiffuserCisMockup() {
  const [showGrids, setShowGrids] = useState(true);

  return (
    <div className="relative w-full aspect-[4/3] bg-[#FCF6ED] border border-[#EFE4DC] rounded-2xl p-6 flex flex-col justify-between overflow-hidden">
      {/* Decorative dots in corners */}
      <div className="absolute top-4 left-4 text-[9px] font-mono text-gray-400 tracking-wider">CIS-VER: 1.04</div>
      <div className="absolute top-4 right-4 flex items-center gap-2">
        <button
          onClick={() => setShowGrids(!showGrids)}
          className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-wide transition-all ${
            showGrids ? 'bg-[#7C3AED] text-white shadow-sm' : 'bg-white border text-gray-500 hover:bg-gray-50'
          }`}
        >
          <Grid className="w-3 h-3" />
          <span>{showGrids ? "幾何骨架：顯" : "幾何骨架：隱"}</span>
        </button>
      </div>

      {/* Main Drawing Stage Area */}
      <div className="flex-1 flex items-center justify-center relative">
        <div className="relative w-48 h-48 flex items-center justify-center">
          {/* Base drawing grid canvas */}
          {showGrids && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.15 }}
              className="absolute inset-0 pattern-grid pointer-events-none"
            />
          )}

          {/* Golden circles and construction guidelines overlay */}
          <AnimatePresence>
            {showGrids && (
              <motion.svg
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 w-full h-full text-indigo-400 pointer-events-none stroke-current stroke-[1] stroke-dasharray-[3_3]"
                viewBox="0 0 200 200"
              >
                {/* Outermost boundaries */}
                <circle cx="100" cy="100" r="88" fill="none" className="stroke-indigo-300" />
                <circle cx="100" cy="115" r="54" fill="none" className="stroke-indigo-300" />
                <circle cx="100" cy="85" r="34" fill="none" className="stroke-pink-300" />
                {/* Horizontal & vertical layout rules */}
                <line x1="12" y1="100" x2="188" y2="100" className="stroke-indigo-200" />
                <line x1="100" y1="12" x2="100" y2="188" className="stroke-indigo-200" />
                <line x1="45" y1="45" x2="155" y2="155" className="stroke-gray-200" />
                {/* Dimension calculations and guides */}
                <text x="104" y="45" fontSize="8" fill="#B5A8A0" className="font-mono">R1 = 1.00x</text>
                <text x="104" y="65" fontSize="8" fill="#B5A8A0" className="font-mono">R2 = 1.618x</text>
                <text x="45" y="94" fontSize="8" fill="#FC8395" className="font-mono">54° angle</text>
              </motion.svg>
            )}
          </AnimatePresence>

          {/* Standard central Tulip Logo Seal */}
          <div className="relative z-10 flex flex-col items-center justify-center">
            {/* The Tulip Logo Shape */}
            <motion.svg
              className="w-24 h-24 filter drop-shadow-[0_4px_12px_rgba(124,58,237,0.06)]"
              viewBox="0 0 100 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              whileHover={{ scale: 1.05 }}
            >
              {/* Tulip bulb background petals */}
              <path d="M50 85C50 85 24 55 24 35C24 20 30 10 50 10C70 10 76 20 76 35C76 55 50 85 50 85Z" fill="#F3EEFF" stroke={showGrids ? "#7C3AED" : "#C7B2F4"} strokeWidth={showGrids ? "1.5" : "3"} />
              <path d="M24 35C24 18 36 15 47 15" stroke={showGrids ? "#7C3AED" : "#C7B2F4"} strokeWidth="1.5" strokeLinecap="round" />
              <path d="M76 35C76 18 64 15 53 15" stroke={showGrids ? "#7C3AED" : "#C7B2F4"} strokeWidth="1.5" strokeLinecap="round" />
              
              {/* Inner scent drop */}
              <path d="M50 65C55 65 59 61 59 55C59 45 50 32 50 32C50 32 41 45 41 55C41 61 45 65 50 65Z" fill="#FFEBF0" stroke={showGrids ? "#FC8395" : "#FFBAC5"} strokeWidth="1.5" />
            </motion.svg>
            
            {/* Standards text */}
            <span className="font-serif italic font-semibold text-lg text-gray-700 tracking-wider mt-2">
              B l o o m
            </span>
          </div>
        </div>
      </div>

      {/* Grid instructions footer */}
      <div className="text-[10px] text-gray-400 font-sans text-center">
        {showGrids ? "★ 幾何網格可用於在紙盒模版印刷、緞帶印花上做完美 1:1 精準佈設" : "★ 關閉骨架即可檢視對外的真實包裝印刷實體調性"}
      </div>
    </div>
  );
}

/* ==========================================
   1.1 Stardust Sweets CIS PDF Preview
   ========================================== */
function StardustSweetsCisMockup() {
  const totalPages = 24;
  const [pageIdx, setPageIdx] = useState(1);
  const [isZoomOpen, setIsZoomOpen] = useState(false);

  const src = `/portfolio/stardust-sweets/pages/page-${String(pageIdx).padStart(2, '0')}.png`;

  const prev = () => setPageIdx((p) => (p <= 1 ? totalPages : p - 1));
  const next = () => setPageIdx((p) => (p >= totalPages ? 1 : p + 1));

  useEffect(() => {
    if (!isZoomOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsZoomOpen(false);
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isZoomOpen]);

  return (
    <div className="relative w-full aspect-[4/3] bg-[#FDFBF7] border border-[#EFE4DC] rounded-2xl p-3 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="text-[9px] font-mono text-gray-400 tracking-wider font-bold">
          CIS PDF PREVIEW
        </span>
        <span className="text-[9px] font-mono text-gray-400 bg-white/70 border border-[#EFE4DC] px-2 py-0.5 rounded-full font-bold">
          {pageIdx}/{totalPages}
        </span>
      </div>

      {/* Canvas */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setIsZoomOpen(true);
        }}
        className="mt-2 flex-1 bg-white border border-[#F7EFE9] rounded-2xl overflow-hidden relative group cursor-zoom-in"
        title="點擊放大檢視"
      >
        <img
          src={src}
          alt={`Stardust Sweets 星塵甜語 CIS 第 ${pageIdx} 頁`}
          loading="lazy"
          className="w-full h-full object-contain bg-white"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
        <div className="absolute bottom-2 right-2 text-[9px] font-mono text-gray-500 bg-white/85 border border-[#EFE4DC] px-2 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
          點擊放大
        </div>
      </button>

      {/* Controls */}
      <div className="mt-2 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={prev}
          className="flex-1 py-1.5 rounded-xl bg-white border border-[#EFE4DC] text-[10px] font-bold text-gray-600 hover:bg-gray-50 cursor-pointer"
        >
          ‹ 上一頁
        </button>
        <button
          type="button"
          onClick={next}
          className="flex-1 py-1.5 rounded-xl bg-white border border-[#EFE4DC] text-[10px] font-bold text-gray-600 hover:bg-gray-50 cursor-pointer"
        >
          下一頁 ›
        </button>
      </div>

      {/* Lightbox zoom */}
      <AnimatePresence>
        {isZoomOpen && (
          <div className="fixed inset-0 z-60 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black"
              onClick={() => setIsZoomOpen(false)}
            />

            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-6xl bg-white rounded-3xl border border-gray-100 shadow-2xl overflow-hidden"
              role="dialog"
              aria-modal="true"
            >
              <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-gray-100">
                <div className="min-w-0">
                  <p className="text-xs font-bold text-gray-700 font-display truncate">
                    Stardust Sweets 星塵甜語｜CIS（第 {pageIdx}/{totalPages} 頁）
                  </p>
                  <p className="text-[10px] text-gray-400 font-sans">
                    提示：方向鍵 ← / → 可切頁，ESC 可關閉
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsZoomOpen(false)}
                  className="shrink-0 px-2.5 py-1.5 bg-gray-50 border border-gray-150 hover:bg-[#FFE0E4] text-gray-600 hover:text-[#FC8395] rounded-lg text-xs font-bold cursor-pointer"
                  title="關閉"
                >
                  ✕
                </button>
              </div>

              <div className="max-h-[78vh] overflow-auto bg-gray-50 p-2">
                <img
                  src={src}
                  alt={`Stardust Sweets 星塵甜語 CIS 放大檢視 第 ${pageIdx} 頁`}
                  className="w-full h-auto object-contain bg-white rounded-2xl border border-gray-100"
                />
              </div>

              <div className="flex items-center justify-between gap-2 px-4 py-3 border-t border-gray-100 bg-white">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    prev();
                  }}
                  className="flex-1 py-2 rounded-xl bg-white border border-[#EFE4DC] text-xs font-bold text-gray-700 hover:bg-gray-50 cursor-pointer"
                >
                  ‹ 上一頁
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    next();
                  }}
                  className="flex-1 py-2 rounded-xl bg-white border border-[#EFE4DC] text-xs font-bold text-gray-700 hover:bg-gray-50 cursor-pointer"
                >
                  下一頁 ›
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ==========================================
   2. Wedding UI/UX Mobile Mockup (Screenshots)
   ========================================== */
function WeddingUiuxMockup() {
  const totalPages = 3;
  const [pageIdx, setPageIdx] = useState(1);
  const [isZoomOpen, setIsZoomOpen] = useState(false);

  const src = `/portfolio/wedding-uiux/mobile/page-${String(pageIdx).padStart(2, '0')}.png`;

  const prev = () => setPageIdx((p) => (p <= 1 ? totalPages : p - 1));
  const next = () => setPageIdx((p) => (p >= totalPages ? 1 : p + 1));

  useEffect(() => {
    if (!isZoomOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsZoomOpen(false);
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isZoomOpen]);

  return (
    <div className="relative w-full aspect-[4/3] bg-[#FFFDF9] border border-[#EFE4DC] rounded-2xl p-3 flex flex-col overflow-hidden">
      <div className="flex items-center justify-between">
        <span className="text-[9px] font-mono text-gray-400 tracking-wider font-bold">
          UI/UX MOBILE PREVIEW
        </span>
        <span className="text-[9px] font-mono text-gray-400 bg-white/70 border border-[#EFE4DC] px-2 py-0.5 rounded-full font-bold">
          {pageIdx}/{totalPages}
        </span>
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setIsZoomOpen(true);
        }}
        className="mt-2 flex-1 bg-white border border-[#F7EFE9] rounded-2xl overflow-hidden relative group cursor-zoom-in"
        title="點擊放大檢視"
      >
        <img
          src={src}
          alt={`婚禮網站 UI/UX 手機版 第 ${pageIdx} 張`}
          loading="lazy"
          className="w-full h-full object-contain bg-white"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
        <div className="absolute bottom-2 right-2 text-[9px] font-mono text-gray-500 bg-white/85 border border-[#EFE4DC] px-2 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
          點擊放大
        </div>
      </button>

      <div className="mt-2 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={prev}
          className="flex-1 py-1.5 rounded-xl bg-white border border-[#EFE4DC] text-[10px] font-bold text-gray-600 hover:bg-gray-50 cursor-pointer disabled:opacity-40"
          disabled={totalPages <= 1}
        >
          ‹ 上一張
        </button>
        <button
          type="button"
          onClick={next}
          className="flex-1 py-1.5 rounded-xl bg-white border border-[#EFE4DC] text-[10px] font-bold text-gray-600 hover:bg-gray-50 cursor-pointer disabled:opacity-40"
          disabled={totalPages <= 1}
        >
          下一張 ›
        </button>
      </div>

      <AnimatePresence>
        {isZoomOpen && (
          <div className="fixed inset-0 z-60 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black"
              onClick={() => setIsZoomOpen(false)}
            />

            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl bg-white rounded-3xl border border-gray-100 shadow-2xl overflow-hidden"
              role="dialog"
              aria-modal="true"
            >
              <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-gray-100">
                <div className="min-w-0">
                  <p className="text-xs font-bold text-gray-700 font-display truncate">
                    婚禮網站 UI/UX｜手機版（第 {pageIdx}/{totalPages} 張）
                  </p>
                  <p className="text-[10px] text-gray-400 font-sans">
                    提示：ESC 可關閉
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsZoomOpen(false)}
                  className="shrink-0 px-2.5 py-1.5 bg-gray-50 border border-gray-150 hover:bg-[#FFE0E4] text-gray-600 hover:text-[#FC8395] rounded-lg text-xs font-bold cursor-pointer"
                  title="關閉"
                >
                  ✕
                </button>
              </div>

              <div className="max-h-[78vh] overflow-auto bg-gray-50 p-2">
                <img
                  src={src}
                  alt={`婚禮網站 UI/UX 手機版 放大檢視 第 ${pageIdx} 張`}
                  className="w-full h-auto object-contain bg-white rounded-2xl border border-gray-100"
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ==========================================
   2. Cozy Café Mobile Order App Mockup
   ========================================== */
function CafeAppMockup() {
  const [selectedBake, setSelectedBake] = useState<'croissant' | 'cinnamon' | 'macaron'>('croissant');
  const [bagCount, setBagCount] = useState(0);
  const [addedItemName, setAddedItemName] = useState<string | null>(null);

  const bakes = {
    croissant: {
      name: "奶油焦糖可頌",
      desc: "雙重發酵、帶有海鹽焦糖脆口的金黃可頌",
      price: "$ 85 NTD",
      emoji: "🥐",
      accent: "from-[#FFEBC8] to-[#FFD8A8]"
    },
    cinnamon: {
      name: "烤蘋果肉桂捲",
      desc: "辛甜肉桂交雜著鮮烤微酸蘋果丁與核桃",
      price: "$ 110 NTD",
      emoji: "🥯",
      accent: "from-[#EDD5BE] to-[#C59B76]"
    },
    macaron: {
      name: "春泥抹茶馬卡龍",
      desc: "小山園厚抹茶夾心、點綴玫瑰鹽糖霜",
      price: "$ 90 NTD",
      emoji: "🧁",
      accent: "from-[#EDF4EC] to-[#CBE2C8]"
    }
  };

  const handleAddToBag = () => {
    setBagCount(prev => prev + 1);
    setAddedItemName(bakes[selectedBake].name);
    setTimeout(() => {
      setAddedItemName(null);
    }, 1800);
  };

  return (
    <div className="relative w-full aspect-[4/3] bg-[#FFF4EA] border border-[#FFEBC8] rounded-2xl p-4 flex items-center justify-center overflow-hidden">
      
      {/* Outer abstract shape */}
      <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-white/20 rounded-full blur-2xl" />
      <div className="absolute top-4 left-6 text-xs text-[#E28743] font-display font-bold flex items-center gap-1.5">
        <span>● APP INTERACTIVE PREVIEW</span>
      </div>

      {/* Floating alert toast */}
      <AnimatePresence>
        {addedItemName && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="absolute top-12 z-30 bg-white border border-[#FFEBC8] px-4 py-2.5 rounded-full shadow-lg text-xs font-display font-semibold text-[#E28743]"
          >
            ➕ 已加進購物袋！ ({addedItemName})
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile phone frame */}
      <div className="bg-[#FFFDF9] w-56 h-80 rounded-[32px] border-4 border-[#373330] shadow-[0_16px_36px_rgba(226,135,67,0.15)] overflow-hidden flex flex-col justify-between relative relative">
        
        {/* Top Speaker/Camera notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-4 bg-[#373330] rounded-b-xl z-20 flex items-center justify-center">
          <div className="w-6 h-1 bg-gray-600 rounded-full mb-1" />
        </div>

        {/* Dynamic header of the App */}
        <div className="pt-6 px-4 flex items-center justify-between">
          <div className="flex flex-col text-left">
            <span className="text-[10px] text-gray-400 font-bold font-mono">11:15 AM</span>
            <span className="text-xs font-display font-bold text-[#E28743]">日常烘焙坊 Cozy Café</span>
          </div>
          <div className="relative">
            <div className="w-8 h-8 rounded-full bg-[#FFF4EA] flex items-center justify-center text-[#E28743]">
              <ShoppingBag className="w-4 h-4" />
            </div>
            {bagCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#FC8395] text-white rounded-full text-[8px] w-4.5 h-4.5 flex items-center justify-center font-bold font-sans">
                {bagCount}
              </span>
            )}
          </div>
        </div>

        {/* Dynamic App content display area */}
        <div className="flex-1 px-4 py-2 flex flex-col justify-between text-left">
          
          {/* Bread Category Pill button switchers */}
          <div className="flex gap-1">
            {(Object.keys(bakes) as Array<keyof typeof bakes>).map((key) => (
              <button
                key={key}
                onClick={() => setSelectedBake(key)}
                className={`text-[9px] font-bold font-display px-2.5 py-1 rounded-full transition-all cursor-pointer ${
                  selectedBake === key ? 'bg-[#E28743] text-white shadow-sm' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                }`}
              >
                {key === 'croissant' ? "🥐 可頌" : key === 'cinnamon' ? "🥯 肉桂捲" : "🧁 抹茶"}
              </button>
            ))}
          </div>

          {/* Selected Product Card inside App */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedBake}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className={`rounded-2xl p-3 bg-gradient-to-br ${bakes[selectedBake].accent} flex items-center justify-between border border-white/20`}
            >
              <div className="flex-1">
                <span className="text-[9px] text-orange-850 font-bold bg-white/75 px-1.5 py-0.5 rounded-full inline-block">BEST</span>
                <h4 className="text-xs font-bold text-gray-800 font-display mt-1 tracking-tight">{bakes[selectedBake].name}</h4>
                <p className="text-[8px] text-gray-600 font-sans pt-0.5 leading-snug line-clamp-2">{bakes[selectedBake].desc}</p>
                <span className="text-xs font-bold font-mono text-[#E28743] block mt-1">{bakes[selectedBake].price}</span>
              </div>
              <span className="text-4xl pr-0.5 transform rotate-6 select-none">{bakes[selectedBake].emoji}</span>
            </motion.div>
          </AnimatePresence>

          {/* Action trigger button */}
          <button
            onClick={handleAddToBag}
            className="w-full bg-[#373330] hover:bg-[#4C4743] text-white rounded-xl py-2 text-[10px] font-bold font-display tracking-wider flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-sm active:scale-97"
          >
            <span>加 入 美 味 購 物 車</span>
            <span>🥐</span>
          </button>
        </div>

        {/* Simulated iOS slide indicator */}
        <div className="w-16 h-1 bg-gray-300 rounded-full mx-auto mb-1.5" />
      </div>
    </div>
  );
}

/* ==========================================
   3. Sunset Serenade Poster Color Mood Visualizer
   ========================================== */
function SunsetPosterMockup() {
  const [timeOfDay, setTimeOfDay] = useState<'sunset' | 'sunrise' | 'midnight'>('sunset');

  const times = {
    sunrise: {
      name: "春櫻晨曦",
      gradient: "from-[#FFF1F2] via-[#E8F4FD] to-[#FFF9E6]",
      textColor: "text-[#FC8395]",
      stripeColor: "bg-[#FFF1F2]",
      starColor: "text-amber-400 fill-amber-400"
    },
    sunset: {
      name: "盛夏暮色 (原色)",
      gradient: "from-[#FFB0B3] via-[#EADEF7] to-[#2E3B5E]",
      textColor: "text-[#2E3B5E]",
      stripeColor: "bg-[#FFB0B3]",
      starColor: "text-amber-300 fill-amber-300"
    },
    midnight: {
      name: "靜謐深夜",
      gradient: "from-[#1E1B4B] via-[#4C1D95] to-[#0F172A]",
      textColor: "text-[#EADEF7]",
      stripeColor: "bg-[#1E1B4B]",
      starColor: "text-indigo-200 fill-indigo-200"
    }
  };

  return (
    <div className="relative w-full aspect-[4/3] bg-white border border-[#EFE4DC] rounded-2xl p-4 flex flex-col justify-between overflow-hidden">
      {/* Visual Settings Header */}
      <div className="flex items-center justify-between pb-2">
        <span className="text-[10px] font-mono text-gray-400">POSTER THEME TESTING</span>
        <div className="flex bg-gray-50 border p-0.5 rounded-full gap-0.5">
          {(Object.keys(times) as Array<keyof typeof times>).map((key) => (
            <button
              key={key}
              onClick={() => setTimeOfDay(key)}
              className={`text-[9px] font-bold px-2 py-0.5 rounded-full transition-all cursor-pointer ${
                timeOfDay === key ? 'bg-white text-[#FC8395] shadow-xs' : 'text-gray-500 hover:text-gray-750'
              }`}
            >
              {key === 'sunrise' ? "晨曦" : key === 'sunset' ? "暮色" : "夜幕"}
            </button>
          ))}
        </div>
      </div>

      {/* Main poster frame */}
      <div className="flex-1 flex items-center justify-center relative">
        <motion.div
          layout
          className={`w-40 h-[240px] rounded-lg shadow-lg border border-gray-150 p-3 flex flex-col justify-between text-left relative overflow-hidden bg-gradient-to-b ${times[timeOfDay].gradient} transition-all duration-700`}
        >
          {/* Aesthetic wavy clouds */}
          <div className="absolute top-10 left-0 w-full opacity-20">
            <div className={`h-8 w-24 rounded-full filter blur-md ${times[timeOfDay].stripeColor}`} />
            <div className={`h-12 w-28 rounded-full filter blur-md ml-auto -mt-4 ${times[timeOfDay].stripeColor}`} />
          </div>

          <div className="relative z-10 flex flex-col items-center pt-2">
            {/* Sparkles stars */}
            <polygon points="10,0 12,5 18,6 12,7 10,13 8,7 2,6 8,5" className={`w-3.5 h-3.5 ${times[timeOfDay].starColor} absolute -top-1 -right-1`} />
            
            <span className={`text-[8px] font-mono tracking-widest ${times[timeOfDay].textColor} uppercase text-center mt-3 font-semibold`}>
              SPRING ACCENT MUSIC
            </span>
            <h1 className={`text-xl font-display font-black leading-none text-center tracking-tighter ${times[timeOfDay].textColor} mt-1`}>
              Sunset <br />
              Serenade
            </h1>
          </div>

          {/* Simple graphics representing the landscape */}
          <div className="relative z-10 flex flex-col items-center">
            {/* Round sun circle silhouette */}
            <div className="w-16 h-16 rounded-full border border-white/50 backdrop-blur-xs flex items-center justify-center">
              <div className="w-10 h-10 rounded-full border border-dashed border-white/60 animate-spin" />
            </div>
            
            <span className={`text-[7px] font-mono ${times[timeOfDay].textColor} tracking-widest opacity-80 mt-2 text-center`}>
              05.23 SUNSET / GRASSLAND
            </span>
          </div>
        </motion.div>
      </div>

      <div className="text-[10px] text-gray-400 font-sans text-center mt-1">
        演示配色方案：<span className="font-semibold text-gray-500">{times[timeOfDay].name}</span>
      </div>
    </div>
  );
}

/* ==========================================
   4. Greenery Diary Calendar Mini Book
   ========================================== */
function PlantCalendarMockup() {
  const [monthPage, setMonthPage] = useState<3 | 4 | 5>(3);

  const pages = {
    3: {
      month: "03 MARCH",
      plant: "春日雛菊 Daisy Accent",
      bg: "bg-[#FFF0F2]",
      borderColor: "border-[#FFE0E4]",
      accent: "#FC8395",
      emoji: "🌸",
      drawing: (
        <svg viewBox="0 0 100 100" fill="none" className="w-24 h-24">
          <circle cx="50" cy="50" r="15" fill="#FFF2CC" stroke="#FFD8A8" strokeWidth="2" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <g key={angle} transform={`rotate(${angle} 50 50)`}>
              <ellipse cx="50" cy="23" rx="6" ry="12" fill="#FFFFFF" stroke="#FFE0E4" strokeWidth="1.5" />
            </g>
          ))}
        </svg>
      )
    },
    4: {
      month: "04 APRIL",
      plant: "初夏常綠常春藤 Ivy",
      bg: "bg-[#EDF4EC]",
      borderColor: "border-[#D6E8D4]",
      accent: "#4E7356",
      emoji: "🌿",
      drawing: (
        <svg viewBox="0 0 100 100" fill="none" className="w-24 h-24">
          <path d="M50 85 Q40 50 50 15" stroke="#7E9F83" strokeWidth="3" strokeLinecap="round" />
          <path d="M50 35 Q30 30 25 20 Q35 15 50 35Z" fill="#EDF4EC" stroke="#7E9F83" strokeWidth="1.5" />
          <path d="M50 55 Q70 50 75 40 Q65 35 50 55Z" fill="#EDF4EC" stroke="#7E9F83" strokeWidth="1.5" />
          <path d="M50 70 Q32 72 28 65 Q35 58 50 70Z" fill="#EDF4EC" stroke="#7E9F83" strokeWidth="1.5" />
        </svg>
      )
    },
    5: {
      month: "05 MAY",
      plant: "黃金乳酪蒲公英 Dandelion",
      bg: "bg-[#FFF9E6]",
      borderColor: "border-[#FFD8A8]",
      accent: "#ED8936",
      emoji: "🌼",
      drawing: (
        <svg viewBox="0 0 100 100" fill="none" className="w-24 h-24">
          <path d="M50 90 L50 45" stroke="#E28743" strokeWidth="2.5" />
          <circle cx="50" cy="40" r="10" fill="#FFF9E6" stroke="#E28743" strokeWidth="2" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => (
            <line key={angle} x1="50" y1="40" x2={50 + 20 * Math.cos((angle * Math.PI) / 180)} y2={40 + 20 * Math.sin((angle * Math.PI) / 180)} stroke="#ED8936" strokeWidth="1.5" strokeLinecap="round" />
          ))}
        </svg>
      )
    }
  };

  return (
    <div className="relative w-full aspect-[4/3] bg-[#FCF6ED] border border-[#EFE4DC] rounded-2xl p-4 flex items-center justify-center overflow-hidden">
      {/* Spine metal rings decoration */}
      <div className="absolute top-10 flex gap-4 z-40">
        <div className="w-3 h-5 bg-gray-400/30 rounded-lg flex flex-col justify-between border-t border-white shadow-xs">
          <div className="w-2 h-1.5 bg-gray-600 rounded-full mx-auto" />
          <div className="w-2 h-1.5 bg-gray-600 rounded-full mx-auto" />
        </div>
        <div className="w-3 h-5 bg-gray-400/30 rounded-lg flex flex-col justify-between border-t border-white shadow-xs">
          <div className="w-2 h-1.5 bg-gray-600 rounded-full mx-auto" />
          <div className="w-2 h-1.5 bg-gray-600 rounded-full mx-auto" />
        </div>
        <div className="w-3 h-5 bg-gray-400/30 rounded-lg flex flex-col justify-between border-t border-white shadow-xs">
          <div className="w-2 h-1.5 bg-gray-600 rounded-full mx-auto" />
          <div className="w-2 h-1.5 bg-gray-600 rounded-full mx-auto" />
        </div>
      </div>

      {/* Pages Switchers Left / Right buttons */}
      <div className="absolute inset-x-8 flex justify-between z-40">
        <button
          onClick={() => setMonthPage(monthPage === 3 ? 5 : (monthPage - 1) as any)}
          className="w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-gray-50 text-[#FC8395] font-bold cursor-pointer transition-transform"
        >
          ‹
        </button>
        <button
          onClick={() => setMonthPage(monthPage === 5 ? 3 : (monthPage + 1) as any)}
          className="w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-gray-50 text-[#FC8395] font-bold cursor-pointer transition-transform"
        >
          ›
        </button>
      </div>

      {/* Main Table Stand Calendar */}
      <AnimatePresence mode="wait">
        <motion.div
          key={monthPage}
          initial={{ opacity: 0, scale: 0.96, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          className={`w-64 h-56 bg-white p-4 pb-3 rounded-2xl shadow-lg border ${pages[monthPage].borderColor} flex flex-col justify-between text-left`}
        >
          <div className="flex justify-between items-start border-b border-gray-150 pb-2">
            <h4 className="font-display font-medium text-xs text-gray-550">{pages[monthPage].month}</h4>
            <span className="text-xs">{pages[monthPage].emoji}</span>
          </div>

          <div className="flex-1 flex items-center">
            {/* The illustration block */}
            <div className={`w-24 h-24 rounded-2xl ${pages[monthPage].bg} border ${pages[monthPage].borderColor} flex items-center justify-center overflow-hidden`}>
              {pages[monthPage].drawing}
            </div>

            {/* Calendar Description */}
            <div className="ml-4 flex-1">
              <h5 className="font-display font-bold text-[#5C5651] text-xs leading-tight">{pages[monthPage].plant}</h5>
              <p className="text-[10px] text-gray-400 font-sans pt-1 leading-relaxed">蠟筆手感、描摹葉綠。春季特別裝訂版本。</p>
            </div>
          </div>

          <div className="flex justify-between items-center pt-2 border-t border-gray-100 text-[8px] font-mono text-gray-350">
            <span>PRINTING INDEX: PAP-230g</span>
            <span>★ GREENERY SERIES</span>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ==========================================
   5. Mimi Social Post 九宮格 / Interactive Grid
   ========================================== */
function SweetSocialMockup() {
  const [selectedPost, setSelectedPost] = useState<number>(0);

  const posts = [
    {
      title: "覆盆子心之馬卡龍",
      tag: "馬卡龍特集 • 玫瑰糖霜",
      emoji: "🍓",
      themeBg: "bg-[#FFF0F4]",
      quote: "一口吃下的微酸浪漫。頂級伊思尼奶油，結合手工敲碎的覆盆子果肉，宛如初戀的粉紅泡沫。"
    },
    {
      title: "小山園厚抹茶塔",
      tag: "經典抹香 • 職人極致",
      emoji: "🍵",
      themeBg: "bg-[#E9F5F0]",
      quote: "保留小山園抹茶的深幽茶香。微苦、回甘，搭配酥脆的烘烤塔皮，是午後沉思的完美搭配。"
    },
    {
      title: "法式檸檬塔香草糖",
      tag: "清新檸香 • 酸甜交融",
      emoji: "🍋",
      themeBg: "bg-[#FFF9E6]",
      quote: "採用有機黃檸檬，慢火熬製柔滑檸檬奶油餡。微酸的輕盈口感瞬間喚醒味蕾。"
    }
  ];

  return (
    <div className="relative w-full aspect-[4/3] bg-white border border-[#EFE4DC] rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-center justify-center overflow-hidden">
      
      {/* Mimic Instagram Layout Left Pillar */}
      <div className="w-36 shrink-0 grid grid-cols-3 gap-1 grid-rows-3 bg-gray-50 p-1.5 rounded-2xl border">
        {Array.from({ length: 9 }).map((_, idx) => {
          const postIdx = idx % 3;
          const isCurrent = selectedPost === postIdx;
          return (
            <button
              key={idx}
              onClick={() => setSelectedPost(postIdx)}
              className={`aspect-[1/1] rounded-lg cursor-pointer transition-all flex items-center justify-center relative ${
                posts[postIdx].themeBg
              } ${isCurrent ? 'ring-2 ring-[#FC8395] scale-102 z-10 shadow-xs' : 'opacity-80 hover:opacity-100'}`}
            >
              <span className="text-xl filter drop-shadow-sm">{posts[postIdx].emoji}</span>
              {isCurrent && (
                <span className="absolute bottom-1 right-1 w-1.5 h-1.5 bg-[#FC8395] rounded-full" />
              )}
            </button>
          );
        })}
      </div>

      {/* Mimic Instagram Detail Display Right Pillar */}
      <div className="flex-1 text-left flex flex-col justify-between h-40">
        <div>
          <span className="text-[9px] font-mono text-gray-400 uppercase tracking-widest font-bold">SOCIAL FEED POST DETAIL</span>
          <div className="flex items-center gap-2 mt-2">
            <div className={`w-7 h-7 rounded-full ${posts[selectedPost].themeBg} border flex items-center justify-center text-sm`}>
              {posts[selectedPost].emoji}
            </div>
            <div>
              <h5 className="font-display font-bold text-[#5C5651] text-xs">{posts[selectedPost].title}</h5>
              <p className="text-[10px] text-gray-400 font-display font-medium leading-none">{posts[selectedPost].tag}</p>
            </div>
          </div>
        </div>

        {/* Dynamic description box */}
        <p className="text-[11px] text-gray-500 leading-relaxed py-2 italic">
          「{posts[selectedPost].quote}」
        </p>

        <div className="flex justify-between items-center border-t pt-2 text-[9px] text-gray-450 font-mono">
          <span>❤️ 1,248 likes</span>
          <span>#MimiPatisserie #Cake</span>
        </div>
      </div>

    </div>
  );
}

/* ==========================================
   6. Ceramic Pottery Glaze Selector Mockup
   ========================================== */
function CeramicBrandMockup() {
  const [selectedGlaze, setSelectedGlaze] = useState<'clay' | 'sage' | 'sand'>('clay');

  const glazes = {
    clay: {
      name: "焦糖陶土 (Warm Terracotta)",
      color: "#DCA780",
      bgClass: "bg-[#DCA780]",
      details: "呈現質樸、溫暖、剛出窯火烤的赤陶質感。適合日系餐茶、手工麵包盤。"
    },
    sage: {
      name: "茶青釉綠 (Aesthetic Sage)",
      color: "#8CA296",
      bgClass: "bg-[#8CA296]",
      details: "半啞光釉料。散發出如清晨竹林微霧覆蓋的鼠尾草綠，呈現靜謐侘寂美感。"
    },
    sand: {
      name: "素白米沙 (Sand White)",
      color: "#EFE4DC",
      bgClass: "bg-[#EFE4DC]",
      details: "原色陶砂不完美斑駁觸感。極具北歐與侘寂感的乾淨底蘊調色。"
    }
  };

  return (
    <div className="relative w-full aspect-[4/3] bg-[#FCF6ED] border border-[#EFE4DC] rounded-2xl p-4 flex flex-col justify-between overflow-hidden">
      
      {/* Decorative Brand Text */}
      <div className="flex justify-between items-start">
        <span className="text-[9px] font-mono text-gray-400 tracking-widest font-bold">MUD & SOUL CERAMIC PACKAGING</span>
        <span className="text-[10px] text-[#7A685B] font-serif font-semibold italic">Est. 2024</span>
      </div>

      {/* Main Drawing Stage Area */}
      <div className="flex-1 flex items-center justify-around">
        {/* Draw abstract vector pottery plate / vase */}
        <div className="relative w-32 h-32 flex items-center justify-center">
          
          {/* Vase Body Illustration using nested CSS */}
          <motion.div
            layout
            className="w-24 h-28 flex flex-col items-center justify-end relative"
          >
            {/* The Lip top of vase */}
            <div className={`w-12 h-4 rounded-full border border-black/10 transition-colors duration-500`} style={{ backgroundColor: glazes[selectedGlaze].color }} />
            {/* The neck */}
            <div className={`w-8 h-6 border-x border-black/5 -mt-0.5 transition-colors duration-500`} style={{ backgroundColor: glazes[selectedGlaze].color }} />
            {/* Full body bulb of vase */}
            <div className={`w-24 h-20 rounded-[32px] border border-black/15 -mt-0.5 relative flex items-center justify-center transition-colors duration-500 overflow-hidden shadow-md`} style={{ backgroundColor: glazes[selectedGlaze].color }}>
              
              {/* Highlight vector shine */}
              <div className="absolute top-2 left-3 w-4 h-12 bg-white/20 rounded-full filter blur-xs" />

              {/* Embossed brand stamp seal (Gold badge overlay on pottery) */}
              <div className="w-10 h-10 rounded-full border border-double border-white/50 flex flex-col items-center justify-center text-[7px] font-serif font-bold text-white/80 scale-110">
                <span>MUD</span>
                <span>SOUL</span>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Glaze Selector details on right */}
        <div className="w-40 text-left space-y-2">
          <span className="text-[9px] text-amber-600 bg-amber-50 border px-2 py-0.5 rounded-full inline-block font-bold">釉色指定</span>
          <h5 className="font-display font-bold text-[#5C5651] text-xs">{glazes[selectedGlaze].name}</h5>
          
          <div className="flex gap-2">
            {(Object.keys(glazes) as Array<keyof typeof glazes>).map((key) => (
              <button
                key={key}
                onClick={() => setSelectedGlaze(key)}
                className={`w-6 h-6 rounded-full ${glazes[key].bgClass} border border-black/10 cursor-pointer transition-transform relative`}
                title={glazes[key].name}
              >
                {selectedGlaze === key && (
                  <span className="absolute inset-0 border-2 border-white rounded-full flex items-center justify-center text-white font-bold text-[10px]">✕</span>
                )}
              </button>
            ))}
          </div>

          <p className="text-[10px] text-gray-500 leading-normal font-sans pt-1">
            {glazes[selectedGlaze].details}
          </p>
        </div>
      </div>

    </div>
  );
}
