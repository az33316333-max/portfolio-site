import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Palette, PenTool, Framer, Sparkles, Sliders, Check, Settings, Smartphone, Heart, Award } from 'lucide-react';
import { SKILLS_LIST } from '../data';
import { Skill } from '../types';

interface SkillsProps {
  cardRounding: 'lg' | 'xl' | '3xl' | '4xl';
  setCardRounding: (val: 'lg' | 'xl' | '3xl' | '4xl') => void;
  shadowStrength: 'none' | 'sm' | 'md' | 'xl' | '2xl';
  setShadowStrength: (val: 'none' | 'sm' | 'md' | 'xl' | '2xl') => void;
  accentVibe: 'strawberry' | 'sage' | 'lavender' | 'apricot';
  setAccentVibe: (val: 'strawberry' | 'sage' | 'lavender' | 'apricot') => void;
}

export function Skills({
  cardRounding,
  setCardRounding,
  shadowStrength,
  setShadowStrength,
  accentVibe,
  setAccentVibe
}: SkillsProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | 'Design Tools' | 'Core Skills' | 'Creative Focus'>('All');

  const categories = [
    { id: 'All', label: '全部技能' },
    { id: 'Design Tools', label: '設計工具' },
    { id: 'Core Skills', label: '核心學能' },
    { id: 'Creative Focus', label: '創意美感' }
  ];

  const filteredSkills = activeCategory === 'All'
    ? SKILLS_LIST
    : SKILLS_LIST.filter(s => s.category === activeCategory);

  // Helper dictionary to pair icon names to Lucide icons
  const getIcon = (name: string, cls: string) => {
    switch (name) {
      case 'Palette': return <Palette className={cls} />;
      case 'PenTool': return <PenTool className={cls} />;
      case 'Framer': return <Framer className={cls} />;
      case 'Sparkles': return <Sparkles className={cls} />;
      case 'Smartphone': return <Smartphone className={cls} />;
      case 'Heart': return <Heart className={cls} />;
      case 'BookOpen': return <Palette className={cls} />;
      default: return <Award className={cls} />;
    }
  };

  // Helper dictionary for border radius classes
  const roundingMap = {
    lg: 'rounded-xl',
    xl: 'rounded-2xl',
    '3xl': 'rounded-3xl',
    '4xl': 'rounded-[36px]'
  };

  // Helper dictionary for shadow classes
  const shadowMap = {
    none: 'shadow-none border-gray-100',
    sm: 'shadow-sm border-[#FFF2F4]/40',
    md: 'shadow-md shadow-pink-100/30',
    xl: 'shadow-xl shadow-pink-100/40',
    '2xl': 'shadow-2xl shadow-pink-100/50'
  };

  const roundedClass = roundingMap[cardRounding] || 'rounded-3xl';
  const shadowClass = shadowMap[shadowStrength] || 'shadow-md';

  return (
    <section 
      id="skills" 
      className="py-24 px-4 md:px-8 bg-white relative overflow-hidden pattern-dots"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#F3EEFF] text-[#A78BFA] rounded-full text-xs font-semibold font-display">
            <Sliders className="w-3.5 h-3.5" />
            <span>SKILLS & STUDIO</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#5C5651] font-display">
            美學武器庫與實踐工坊
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-[#F3EEFF] to-[#E8F4FD] rounded-full mt-1" />
        </div>

        {/* Layout: Interactive controls on left, Skills grid on right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column (5-cols on desktop): Minami's Interactive Customise Studio */}
          <div className="lg:col-span-5 space-y-8">
            
            <div className={`p-6 bg-white border border-[#FFF2F4] rounded-[32px] shadow-[0_24px_48px_rgba(253,243,244,0.5)] text-left space-y-6 relative overflow-hidden`}>
              
              {/* Backing decorative grid line for aesthetic feel */}
              <div className="absolute top-0 right-0 w-32 h-32 pattern-grid opacity-10 -z-10" />

              {/* Header Box */}
              <div className="space-y-1">
                <span className="text-[10px] text-[#FC8395] font-mono font-bold tracking-widest uppercase flex items-center gap-1">
                  <Settings className="w-3.5 h-3.5 animate-spin [animation-duration:12s]" />
                  interactive mockup module
                </span>
                <h3 className="text-lg font-bold text-[#5C5651] font-display">
                  版型與美學調控台 (Layout Studio)
                </h3>
                <p className="text-xs text-gray-400 font-sans leading-relaxed">
                  我深信 UI 排版能賦予視覺靈魂。利用下方滑塊拉動，即時客製<strong>此作品集全站</strong>的圓角弧度與陰影重度，看看我如何將設計規範（Design System）落實為前端成果！
                </p>
              </div>

              {/* Divider */}
              <div className="h-[1px] bg-gray-100" />

              {/* Slider 1: Corner rounding */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-gray-700 font-display flex items-center gap-1.5">
                    <span>📐</span>
                    卡片圓角半徑 (Rounding Corner)
                  </label>
                  <span className="text-[10px] font-mono text-gray-400 bg-gray-50 border px-2 py-0.5 rounded uppercase font-bold">
                    {cardRounding === 'lg' ? "8px lg" : cardRounding === 'xl' ? "12px xl" : cardRounding === '3xl' ? "24px 3xl" : "36px 4xl"}
                  </span>
                </div>
                <div className="flex bg-gray-50 border p-1 rounded-xl justify-between gap-1">
                  {(['lg', 'xl', '3xl', '4xl'] as const).map((r) => (
                    <button
                      key={r}
                      onClick={() => setCardRounding(r)}
                      className={`flex-1 text-[10px] font-semibold py-1.5 rounded-lg transition-transform cursor-pointer ${
                        cardRounding === r ? 'bg-[#FC8395] text-white shadow-sm scale-102' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {r === 'lg' ? "微小圓" : r === 'xl' ? "溫和圓" : r === '3xl' ? "蓬鬆圓" : "胖嘟圓"}
                    </button>
                  ))}
                </div>
              </div>

              {/* Slider 2: Shadows */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-gray-700 font-display flex items-center gap-1.5">
                    <span>☁️</span>
                    陰影柔和厚度 (Shadow Depth)
                  </label>
                  <span className="text-[10px] font-mono text-gray-400 bg-gray-50 border px-1.5 rounded uppercase font-bold">
                    shadow-{shadowStrength}
                  </span>
                </div>
                <div className="flex bg-gray-50 border p-1 rounded-xl justify-between gap-1">
                  {(['none', 'sm', 'md', 'xl', '2xl'] as const).map((s) => (
                    <button
                      key={s}
                      onClick={() => setShadowStrength(s)}
                      className={`flex-1 text-[10px] font-semibold py-1.5 rounded-lg transition-transform cursor-pointer ${
                        shadowStrength === s ? 'bg-[#FC8395] text-white shadow-sm scale-102' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {s === 'none' ? "扁平" : s === 'sm' ? "極輕" : s === 'md' ? "立體" : s === 'xl' ? "漂浮" : "輕夢幻"}
                    </button>
                  ))}
                </div>
              </div>

              {/* Controller 3: Color vibe */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-gray-700 font-display flex items-center gap-1.5">
                    <span>🎨</span>
                    網頁代表色調性 (Website Accent Vibe)
                  </label>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'strawberry', label: '蜜桃草莓粉', color: 'bg-[#FFF0F2]', border: 'border-[#FFE0E4]', text: 'text-[#FC8395]' },
                    { id: 'sage', label: '清新鼠尾草', color: 'bg-[#EDF4EC]', border: 'border-[#D6E8D4]', text: 'text-[#4E7356]' },
                    { id: 'lavender', label: '溫郁薰衣紫', color: 'bg-[#F3EEFF]', border: 'border-[#E7DDFF]', text: 'text-[#7C3AED]' },
                    { id: 'apricot', label: '香甜馬卡杏', color: 'bg-[#FFF4EA]', border: 'border-[#FFEBC8]', text: 'text-[#ED8936]' }
                  ].map((v) => (
                    <button
                      key={v.id}
                      onClick={() => setAccentVibe(v.id as any)}
                      className={`p-2 rounded-xl text-[10px] font-bold border cursor-pointer transition-all flex items-center justify-center gap-2 ${
                        accentVibe === v.id
                          ? `${v.color} ${v.border} ${v.text} scale-102 ring-1 ring-[#FFE0E4]`
                          : 'bg-white border-gray-100 text-gray-400 hover:bg-gray-50'
                      }`}
                    >
                      <span className={`w-2.5 h-2.5 rounded-full ${v.color} border shadow-inner`} />
                      <span>{v.label}</span>
                    </button>
                  ))}
                </div>
              </div>

            </div>

          </div>

          {/* Right Column (7-cols on desktop): Creative tool lists with responsive design layouts */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            
            {/* Category selection bar */}
            <div className="flex flex-wrap gap-1.5 border-b border-gray-100 pb-4">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id as any)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
                    activeCategory === cat.id
                      ? 'bg-[#FFF0F2] text-[#FC8395] border border-[#FFE0E4]'
                      : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Grid of cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {filteredSkills.map((skill: Skill) => (
                <motion.div
                  key={skill.name}
                  layout
                  className={`p-5 bg-white border border-[#EFE4DC]/50 cursor-default transition-all duration-300 flex flex-col justify-between text-left ${roundedClass} ${shadowClass} hover:translate-y-[-4px] hover:shadow-[0_12px_24px_rgba(253,243,244,0.4)]`}
                >
                  <div className="space-y-3">
                    {/* Header circle icon row */}
                    <div className="flex items-center justify-between">
                      <div className={`w-10 h-10 rounded-full ${skill.color} border ${skill.borderColor} flex items-center justify-center`}>
                        {getIcon(skill.iconName, `w-5.5 h-5.5 ${skill.textColor}`)}
                      </div>
                      
                      {/* Percent badge */}
                      <span className="text-[10px] font-mono text-gray-450 font-bold tracking-wider">
                        MASTERED // {skill.level}%
                      </span>
                    </div>

                    {/* Skill Info */}
                    <div className="space-y-1">
                      <h4 className="font-display font-bold text-[#5C5651] text-sm flex items-center gap-1.5">
                        {skill.name}
                      </h4>
                      <p className="text-[11px] text-gray-400 font-sans leading-relaxed">
                        {skill.description}
                      </p>
                    </div>
                  </div>

                  {/* Bullet description area */}
                  <div className="mt-4 pt-3.5 border-t border-dashed border-gray-100">
                    <span className="text-[8px] font-mono uppercase text-gray-400 font-bold bg-[#FFFDF9] border px-1.5 py-0.5 rounded">
                      實踐場景 (Applied Scenario)
                    </span>
                    <p className="text-[10px] text-gray-500 font-sans leading-relaxed pt-1.5 italic">
                      「{skill.useCase}」
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
