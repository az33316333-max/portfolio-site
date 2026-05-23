import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Instagram, Compass, ArrowRight, Send, FileText, Printer, CheckCircle } from 'lucide-react';
import { DESIGNER_INFO } from '../data';

export function Contact() {
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [senderMessage, setSenderMessage] = useState("");
  const [waxSeal, setWaxSeal] = useState<'tulip' | 'star' | 'heart'>('tulip');
  
  // Letter sent success screen state
  const [isSent, setIsSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);

  // Resume Modal overlay state
  const [showResume, setShowResume] = useState(false);

  const handleSendLetter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName || !senderEmail || !senderMessage) return;

    setSendError(null);
    setIsLoading(true);

    // NOTE: 作品集為前端站（無後端）時，若要「按一下就真的寄到你的 Gmail」，
    // 需要使用第三方表單寄信服務。此處提供 Formspree 的可設定版本：
    // 在 .env.local 設定 VITE_FORMSPREE_ENDPOINT 後即可生效。
    const formspreeEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined;

    if (!formspreeEndpoint) {
      setIsLoading(false);
      setSendError("尚未設定寄信服務（請在 .env.local 設定 VITE_FORMSPREE_ENDPOINT）。");
      return;
    }

    try {
      const payload = {
        to: DESIGNER_INFO.email,
        name: senderName,
        email: senderEmail,
        message: senderMessage,
        waxSeal
      };

      const res = await fetch(formspreeEndpoint, {
        method: "POST",
        headers: {
          "Accept": "application/json",
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        let hint = "";
        try {
          const data = await res.json();
          hint = data?.error || "";
        } catch {}
        throw new Error(hint || `HTTP ${res.status}`);
      }

      setIsLoading(false);
      setIsSent(true);

      // reset states
      setTimeout(() => {
        setIsSent(false);
        setSenderName("");
        setSenderEmail("");
        setSenderMessage("");
      }, 5000);
    } catch (err: any) {
      setIsLoading(false);
      setSendError(`寄送失敗：${err?.message || "未知錯誤"}`);
    }
  };

  const activeSealEmoji = waxSeal === 'tulip' ? '🌷' : waxSeal === 'star' ? '✨' : '💖';

  return (
    <section 
      id="contact" 
      className="py-24 px-4 md:px-8 bg-gradient-to-b from-[#FFFDF9] to-[#FFF0F2]/40 relative overflow-hidden text-left"
    >
      {/* Visual glowing bubbles representing perfume diffuses */}
      <div className="absolute top-1/2 left-10 w-64 h-64 bg-[#FFF0F2]/50 filter blur-2xl rounded-full" />
      <div className="absolute bottom-12 right-20 w-80 h-80 bg-[#FFFCE6]/40 filter blur-3xl rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Block */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#FFF0F2] text-[#FC8395] rounded-full text-xs font-semibold font-display">
            <Mail className="w-3.5 h-3.5" />
            <span>CONTACT & RESUME</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#5C5651] font-display">
            來信與我聊聊，一起創作美好
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-[#FFBAC5] to-[#FFEBC8] rounded-full mt-1" />
        </div>

        {/* Layout Grid: Letter Form on Left, Dangling Links & Quick CV on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-6">
          
          {/* Left Column: Hand-styled Letter Template form (7-cols on desktop) */}
          <div className="lg:col-span-7">
            
            <div className="bg-white border border-[#FFF2F4] rounded-[36px] shadow-[0_24px_56px_rgba(253,243,244,0.5)] p-6 md:p-8 relative overflow-hidden">
              {/* Envelope liner pattern background */}
              <div className="absolute top-0 inset-x-0 h-4 bg-gradient-to-r from-[#FFF0F2] via-[#F3EEFF] to-[#FFF4EA]" />

              {/* Sent Status Overlay */}
              <AnimatePresence>
                {isSent && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-white/95 backdrop-blur-xs flex flex-col items-center justify-center text-center p-6 z-30"
                  >
                    <motion.div
                      initial={{ scale: 0.8 }}
                      animate={{ scale: 1 }}
                      className="w-20 h-20 rounded-full bg-[#EDF4EC] border-2 border-[#9ED09C] flex items-center justify-center text-[#4E7356] text-3xl shadow-sm mb-4"
                    >
                      🕊️
                    </motion.div>
                    <h3 className="text-xl font-bold text-gray-800 font-display">信件封釉寄出成功！</h3>
                    <p className="text-xs text-gray-400 font-sans max-w-sm pt-1 leading-relaxed">
                      謝謝【{senderName}】遞來的暖心問候。信件已封存好，{DESIGNER_INFO.name} 收到通知後，將盡快回覆到 {senderEmail || "您的信箱"}。
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Form Layout */}
              <form onSubmit={handleSendLetter} className="space-y-6">
                
                {/* Intro subtitle */}
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-pink-400 font-bold uppercase tracking-wider">COTTON LETTER INQUIRY</span>
                  <span className="text-xs text-gray-400 font-sans">遞溫暖信札 💌</span>
                </div>

                {/* Simulated Lined Paper Template */}
                <div className="space-y-4 pt-2">
                  
                  {/* Name field */}
                  <div className="flex flex-col sm:flex-row sm:items-center border-b border-[#F7EFE9] pb-2 gap-2 text-left">
                    <label className="text-xs font-bold text-[#5C5651] font-display shrink-0 w-24">親愛的 {DESIGNER_INFO.name}：</label>
                    <input
                      type="text"
                      required
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      className="text-xs text-gray-600 focus:outline-none flex-1 font-sans bg-transparent"
                      placeholder="我是... (您的名字/品牌)"
                    />
                  </div>

                  {/* Contact Email */}
                  <div className="flex flex-col sm:flex-row sm:items-center border-b border-[#F7EFE9] pb-2 gap-2 text-left">
                    <label className="text-xs font-bold text-[#5C5651] font-display shrink-0 w-24">我的聯絡信箱：</label>
                    <input
                      type="email"
                      required
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      className="text-xs text-gray-600 focus:outline-none flex-1 font-sans bg-transparent"
                      placeholder="name@example.com"
                    />
                  </div>

                  {/* Collaboration context (Letter lines) */}
                  <div className="space-y-2 text-left">
                    <label className="text-xs font-bold text-[#5C5651] font-display block">我想對你說的話與合作期待：</label>
                    <textarea
                      required
                      rows={5}
                      value={senderMessage}
                      onChange={(e) => setSenderMessage(e.target.value)}
                      className="w-full text-xs text-gray-600 focus:outline-none font-sans bg-transparent resize-none leading-relaxed line px-2 py-1 bg-[linear-gradient(to_bottom,transparent_95%,#F7EFE9_95%)] bg-[size:100%_2rem]"
                      placeholder="想委託 品牌CIS / 社群日常排版 / 手繪插畫週邊開發... 或是聊聊想法也可以物色喔！"
                    />
                  </div>

                </div>

                {/* Wax Seal Choose Control (可愛互動：客製信封扣件) */}
                <div className="space-y-2 text-left bg-gray-50/60 p-3.5 rounded-2xl border border-[#FFF2F4]/40">
                  <span className="text-[10px] font-bold text-gray-400 font-display block">選擇專屬信封蠟印 (Wax Seal)</span>
                  <div className="flex items-center gap-3 mt-1.5">
                    {[
                      { id: 'tulip', label: '鬱金小香', emoji: '🌷', color: 'bg-rose-50' },
                      { id: 'star', label: '熠熠晨星', emoji: '✨', color: 'bg-amber-50' },
                      { id: 'heart', label: '戀戀怦心', emoji: '💖', color: 'bg-[#FFF0F2]' }
                    ].map((seal) => (
                      <button
                        key={seal.id}
                        type="button"
                        onClick={() => setWaxSeal(seal.id as any)}
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer border transition-all flex items-center gap-1.5 ${
                          waxSeal === seal.id
                            ? 'bg-[#373330] text-white border-transparent scale-102 font-display'
                            : 'bg-white text-gray-500 hover:bg-gray-100'
                        }`}
                      >
                        <span>{seal.emoji}</span>
                        <span className="text-[10px]">{seal.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Submit action button (漂浮感按鈕) */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full group px-6 py-4 bg-[#FC8395] hover:bg-[#FD7085] text-white font-display font-bold rounded-2xl shadow-[0_8px_24px_rgba(252,131,149,0.3)] hover:shadow-[0_12px_28px_rgba(252,131,149,0.5)] transform hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer text-xs uppercase tracking-wider disabled:opacity-75"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isLoading ? "蠟油熱封熔解中..." : `蓋上 ${activeSealEmoji} 蠟章，封蠟遞送信件`}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </button>

                {sendError ? (
                  <p className="text-[11px] text-rose-500 bg-rose-50 border border-rose-100 px-3 py-2 rounded-xl">
                    {sendError}
                  </p>
                ) : null}

              </form>
            </div>

          </div>

          {/* Right Column: Key Links and Full Printable View CV (5-cols on desktop) */}
          <div className="lg:col-span-5 space-y-8 flex flex-col">
            
            {/* Dandling keys links of social icons */}
            <div className="bg-[#FFFDF9] border border-[#EFE4DC] rounded-3xl p-6 shadow-sm relative overflow-hidden text-left space-y-4">
              <span className="text-[10px] text-gray-400 font-mono font-bold tracking-widest uppercase block">Designer credentials</span>
              <h3 className="text-base font-bold text-[#5C5651] font-display">
                社群與設計集散地
              </h3>
              
              <div className="flex flex-col space-y-3 pt-1">
                {/* Email line */}
                <div className="flex items-center justify-between bg-white border border-[#F7EFE9] p-3 rounded-2xl">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-[#FFF0F2] border border-[#FFE0E4] flex items-center justify-center">
                      <Mail className="w-4.5 h-4.5 text-[#FC8395]" />
                    </div>
                    <div className="text-left leading-none">
                      <span className="text-[10px] text-gray-400 font-mono block">E-MAIL ADDRESS</span>
                      <span className="text-xs font-semibold text-gray-700">{DESIGNER_INFO.email}</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => {
                      navigator.clipboard.writeText(DESIGNER_INFO.email);
                      alert("已複製信箱：" + DESIGNER_INFO.email);
                    }}
                    className="px-2.5 py-1 bg-[#FFF0F2] hover:bg-[#FFE0E4] rounded-lg text-[10px] font-bold text-[#FC8395] transition-colors cursor-pointer"
                  >
                    複製
                  </button>
                </div>

                {/* Instagram line */}
                <a 
                  href={"https://instagram.com/" + DESIGNER_INFO.instagram.replace('@', '')}
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center justify-between bg-white border border-[#F7EFE9] p-3 rounded-2xl hover:border-[#FFAEC1] transition-all group"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-[#F3EEFF] border border-[#E7DDFF] flex items-center justify-center">
                      <Instagram className="w-4.5 h-4.5 text-[#A78BFA]" />
                    </div>
                    <div className="text-left leading-none">
                      <span className="text-[10px] text-gray-400 font-mono block">INSTAGRAM DIARY</span>
                      <span className="text-xs font-semibold text-gray-700">{DESIGNER_INFO.instagram}</span>
                    </div>
                  </div>
                  <span className="text-gray-300 group-hover:text-[#FC8395] transition-colors">→</span>
                </a>

                {/* Behance line */}
                {DESIGNER_INFO.behance ? (
                  <a 
                    href={DESIGNER_INFO.behance.startsWith('http') ? DESIGNER_INFO.behance : `https://${DESIGNER_INFO.behance}`} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex items-center justify-between bg-white border border-[#F7EFE9] p-3 rounded-2xl hover:border-[#A2D4FF] transition-all group"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-[#E8F4FD] border border-[#D0E9FD] flex items-center justify-center">
                        <Compass className="w-4.5 h-4.5 text-[#60A5FA]" />
                      </div>
                      <div className="text-left leading-none">
                        <span className="text-[10px] text-gray-400 font-mono block">PORTFOLIO LINK</span>
                        <span className="text-xs font-semibold text-gray-700">{DESIGNER_INFO.behance}</span>
                      </div>
                    </div>
                    <span className="text-gray-300 group-hover:text-[#60A5FA] transition-colors">→</span>
                  </a>
                ) : null}

              </div>
            </div>

            {/* Resume Call card wrapper (圓角卡片 & 漂浮按鈕) */}
            <div className="bg-[#EDF4EC] border border-[#D6E8D4] rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between text-left h-44">
              <div className="space-y-1">
                <span className="text-[9px] text-[#5EA451] font-bold bg-white px-2.5 py-0.5 rounded-full inline-block font-mono tracking-wider">CREATIVE RESUME</span>
                <h4 className="font-display font-bold text-gray-800 text-sm pt-2">即時履歷表下載與預覽</h4>
                <p className="text-xs text-gray-500 font-sans leading-relaxed">
                  我已為 HR 與獵頭整理好一份高質感、可排版列印的 A4 設計師履歷表，點擊按鈕即可一鍵點閱。
                </p>
              </div>

              {/* Toggle modal button */}
              <button
                onClick={() => setShowResume(true)}
                className="w-full bg-[#4E7356] hover:bg-[#3D5B44] text-white py-2.5 rounded-xl text-xs font-bold font-display flex items-center justify-center gap-2 cursor-pointer shadow-sm transition-colors mt-4"
              >
                <FileText className="w-4 h-4" />
                <span>預覽 / 下載 A4 個人履歷</span>
              </button>
            </div>

          </div>

        </div>

      </div>

      {/* A4 High-Fidelity Print-Ready Designer Resume Modal */}
      <AnimatePresence>
        {showResume && (
          <div className="fixed inset-0 z-50 overflow-y-auto font-sans">
            {/* dark backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowResume(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            />

            {/* Resume Sheet container */}
            <div className="min-h-screen p-4 flex items-center justify-center">
              <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 30 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 30 }}
                className="bg-white rounded-[32px] border shadow-2xl max-w-3xl w-full p-8 md:p-10 relative text-left"
              >
                {/* Print Control Toolbar */}
                <div className="absolute top-6 right-6 flex items-center gap-2">
                  <button
                    onClick={() => {
                      window.print();
                    }}
                    className="p-1.5 bg-gray-50 border border-gray-150 hover:bg-gray-100 text-gray-600 rounded-lg text-xs font-bold cursor-pointer flex items-center gap-1 shadow-sm"
                    title="列印文件"
                  >
                    <Printer className="w-4 h-4" />
                    <span>列印</span>
                  </button>
                  <button
                    onClick={() => setShowResume(false)}
                    className="p-1.5 bg-gray-50 border border-gray-150 hover:bg-[#FFE0E4] text-gray-600 hover:text-[#FC8395] rounded-lg text-xs font-bold cursor-pointer flex items-center justify-center shadow-sm"
                    title="關閉"
                  >
                    ✕
                  </button>
                </div>

                {/* Printable Formatted Section */}
                <div id="printable-resume-body" className="space-y-6 pt-4">
                  {/* Header info */}
                  <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono text-pink-500 font-bold bg-pink-50 border px-2 py-0.5 rounded">
                        VISUAL DESIGNER // UI/UX
                      </span>
                      <h3 className="text-2xl font-bold text-gray-800 font-display">{DESIGNER_INFO.name} ({DESIGNER_INFO.englishName})</h3>
                      <p className="text-xs text-gray-400 font-sans tracking-wide">
                        聯絡信箱：{DESIGNER_INFO.email} | IG：{DESIGNER_INFO.instagram} | {DESIGNER_INFO.location}
                      </p>
                    </div>
                  </div>

                  {/* Horizontal line divider */}
                  <div className="h-[1px] bg-gray-100 w-full" />

                  {/* Core Bio Description */}
                  <div className="space-y-1.5">
                    <h4 className="text-xs font-bold font-display text-gray-800 flex items-center gap-1.5 uppercase tracking-wider">
                      <CheckCircle className="w-3.5 h-3.5 text-[#FC8395]" />
                      個人自述與核心理念
                    </h4>
                    <p className="text-xs text-gray-500 leading-relaxed pl-5">
                      我是賴姵琦（PEI CHI LAI），2001 年生的高雄人。畢業於台南應用科技大學漫畫系（插畫組），五專就讀美術系。專長為 Photoshop／Illustrator 視覺設計、UI/UX 介面設計與品牌視覺規劃；熟悉 Photoshop、Illustrator、XD、Figma、Canva、Notion，並具備 Photoshop／Illustrator 相關證照。希望能以穩定的執行力與對細節的要求，協助團隊產出一致且具辨識度的視覺成果。
                    </p>
                  </div>

                  {/* Grid Layout of Experience vs Skills */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
                    
                    {/* Left: Milestones */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold font-display text-gray-800 flex items-center gap-1.5 uppercase tracking-wider border-b pb-1">
                        🏆 學歷與工作經驗 (Experience)
                      </h4>
                      <div className="relative border-l border-gray-100 pl-4 space-y-4 ml-1">
                        {DESIGNER_INFO.milestones.map((item, idx) => (
                          <div key={idx} className="relative">
                            <span className="absolute -left-[21px] top-1 w-2.5 h-2.5 bg-white border border-[#FC8395] rounded-full" />
                            <span className="text-[10px] font-mono text-gray-400 font-bold">{item.year}</span>
                            <h5 className="font-display font-bold text-gray-700 text-xs">{item.title}</h5>
                            <p className="text-[11px] text-gray-400 leading-relaxed font-sans">{item.desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Right: Technical Mastery */}
                    <div className="space-y-4">
                      {/* Sub-block 1: Design tools */}
                      <div className="space-y-2">
                        <h4 className="text-xs font-bold font-display text-gray-800 flex items-center gap-1.5 uppercase tracking-wider border-b pb-1">
                          📐 專業技能與工具 (Technical Skills)
                        </h4>
                        <div className="flex flex-wrap gap-1.5 pl-1 pt-1">
                          {["Photoshop", "Illustrator", "Adobe XD", "Figma", "Canva", "Notion", "視覺設計", "UI/UX 介面設計", "品牌視覺規劃"].map((skill) => (
                            <span key={skill} className="text-[10px] font-semibold px-2 py-1 bg-gray-50 border border-gray-150 rounded text-gray-600">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Sub-block 2: Certifications */}
                      <div className="space-y-2">
                        <h4 className="text-xs font-bold font-display text-gray-800 flex items-center gap-1.5 uppercase tracking-wider border-b pb-1">
                          🏅 證照 (Certifications)
                        </h4>
                        <div className="grid grid-cols-3 gap-2 pl-1 pt-1">
                          {[
                            { src: "/certificates/certificate-photoshop.png", label: "Photoshop" },
                            { src: "/certificates/certificate-illustrator.png", label: "Illustrator" },
                            { src: "/certificates/certificate-visual-design.png", label: "Visual Design" }
                          ].map((cert) => (
                            <div key={cert.src} className="bg-white border border-gray-100 rounded-xl overflow-hidden">
                              <div className="bg-gray-50">
                                <img
                                  src={cert.src}
                                  alt={`${cert.label} 證照`}
                                  className="w-full h-16 object-cover"
                                />
                              </div>
                              <div className="px-2 py-1">
                                <p className="text-[9px] font-semibold text-gray-600 font-sans truncate">{cert.label}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>

                  </div>

                  {/* Horizontal line divider */}
                  <div className="h-[1px] bg-gray-100 w-full" />

                  {/* Footer message */}
                  <div className="flex justify-between items-center text-[9px] font-mono text-gray-450 pt-2">
                    <span>★ VISUAL PORTFOLIO GENERATED IN 2026</span>
                    <span>THANK YOU FOR SPENDING TIME HERE !</span>
                  </div>
                </div>

              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
