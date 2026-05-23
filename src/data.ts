import { PortfolioItem, Skill } from './types';

export const DESIGNER_INFO = {
  name: "賴姵琦",
  englishName: "PEI CHI LAI",
  title: "視覺設計 / UI/UX 介面設計 / 品牌視覺規劃",
  nickname: "姵琦",
  tagline: "擅長用清晰的版面與色彩，將品牌故事轉譯成好看、好用的視覺體驗。",
  shortBio: "我是賴姵琦（PEI CHI LAI），2001 年生的高雄人。畢業於台南應用科技大學漫畫系（插畫組），五專就讀美術系。專長為 Photoshop／Illustrator 視覺設計、UI/UX 介面設計與品牌視覺規劃。熟悉 Photoshop、Illustrator、XD、Figma、Canva、Notion，並具備 Photoshop／Illustrator 相關證照。",
  birthdate: "2001",
  location: "高雄",
  mbti: "",
  email: "az33316333@gmail.com",
  instagram: "@yuyunnn__0416",
  behance: "",
  avatarMoods: {
    happy: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=600",
    focused: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600",
    creative: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=600"
  },
  favorites: [],
  philosophies: [
    { title: "視覺溝通", desc: "以清楚的訊息層級與一致性風格，讓設計能被快速理解。" },
    { title: "介面與體驗", desc: "在美感與可用性之間取得平衡，讓每個互動更順暢。" },
    { title: "品牌一致性", desc: "從標誌到社群素材維持規範，建立可信賴的品牌印象。" }
  ],
  milestones: [
    { year: "學歷", title: "台南應用科技大學｜漫畫系（插畫組）", desc: "畢業；五專就讀美術系，具插畫與美術基礎。" },
    { year: "2024.09–2024.11", title: "新田牙醫診所｜牙醫助理", desc: "協助櫃檯與診間作業，注重溝通與細節。" },
    { year: "2024.12–2025.02", title: "FOUR U COFFEE｜內場正職", desc: "內場備料與出餐協作，熟悉節奏控管與團隊合作。" },
    { year: "2025.04–2026.01", title: "日食糖商號｜內場正職", desc: "內場作業與品質維持。" },
    { year: "短期", title: "電話客服工讀", desc: "短期 3 個月。" },
    { year: "短期", title: "畫室助教", desc: "協助教學、帶領小朋友畫畫（半年）。" }
  ]
};

export const SKILLS_LIST: Skill[] = [
  // Design Tools
  {
    name: "Photoshop",
    category: "Design Tools",
    description: "影像合成、修圖與版面輸出",
    useCase: "海報／社群素材製作、影像後製與視覺編排",
    level: 85,
    iconName: "Palette",
    color: "bg-[#FFF0F2]",
    textColor: "text-[#FC8395]",
    borderColor: "border-[#FFE0E4]"
  },
  {
    name: "Illustrator",
    category: "Design Tools",
    description: "向量圖形、Logo 與品牌視覺延伸",
    useCase: "標誌／圖形繪製、視覺元素建立與輸出",
    level: 85,
    iconName: "PenTool",
    color: "bg-[#F3EEFF]",
    textColor: "text-[#A78BFA]",
    borderColor: "border-[#E7DDFF]"
  },
  {
    name: "Adobe XD",
    category: "Design Tools",
    description: "UI 介面排版與互動原型",
    useCase: "製作 Wireframe、Prototype 與介面流程示意",
    level: 75,
    iconName: "Framer",
    color: "bg-[#E8F4FD]",
    textColor: "text-[#60A5FA]",
    borderColor: "border-[#D0E9FD]"
  },
  {
    name: "Figma",
    category: "Design Tools",
    description: "介面設計、元件化與協作",
    useCase: "UI/UX 介面設計、Prototype、設計規範整理",
    level: 80,
    iconName: "Framer",
    color: "bg-[#E8F4FD]",
    textColor: "text-[#60A5FA]",
    borderColor: "border-[#D0E9FD]"
  },
  {
    name: "Canva",
    category: "Design Tools",
    description: "社群模板與簡報快速製作",
    useCase: "快速產出社群貼文、簡報與視覺版型",
    level: 75,
    iconName: "Sparkles",
    color: "bg-[#EDF4EC]",
    textColor: "text-[#5EA451]",
    borderColor: "border-[#D6E8D4]"
  },
  {
    name: "Notion",
    category: "Design Tools",
    description: "資料整理、專案記錄與協作",
    useCase: "整理設計需求、流程與交付清單",
    level: 75,
    iconName: "BookOpen",
    color: "bg-[#FFF4EA]",
    textColor: "text-[#ED8936]",
    borderColor: "border-[#FEEBC8]"
  },
  // Core Skills
  {
    name: "視覺設計",
    category: "Core Skills",
    description: "平面與視覺編排、訊息層級與版面整合",
    useCase: "海報、社群素材、主視覺與版面規劃",
    level: 85,
    iconName: "Feather",
    color: "bg-[#FFF4EA]",
    textColor: "text-[#ED8936]",
    borderColor: "border-[#FEEBC8]"
  },
  {
    name: "UI/UX 介面設計",
    category: "Core Skills",
    description: "介面視覺、互動流程與使用者體驗",
    useCase: "網站／App 的版面規劃、元件整理與 Prototype",
    level: 80,
    iconName: "BookOpen",
    color: "bg-[#FFF0F2]",
    textColor: "text-[#F17387]",
    borderColor: "border-[#FFE0E4]"
  },
  {
    name: "品牌視覺規劃",
    category: "Core Skills",
    description: "品牌調性設定與視覺一致性規範",
    useCase: "色彩、字體、版型與視覺元素的一致化整理",
    level: 80,
    iconName: "Smartphone",
    color: "bg-[#E8F4FD]",
    textColor: "text-[#3182CE]",
    borderColor: "border-[#D0E9FD]"
  },
  {
    name: "插畫 / 美術基礎",
    category: "Creative Focus",
    description: "插畫與美術訓練背景，能應用於視覺創作",
    useCase: "輔助圖形、插畫元素與風格整合",
    level: 75,
    iconName: "Heart",
    color: "bg-[#F3EEFF]",
    textColor: "text-[#9F7AEA]",
    borderColor: "border-[#E7DDFF]"
  }
];

export const PORTFOLIO_LIST: PortfolioItem[] = [
  {
    id: "proj_01",
    title: "Stardust Sweets 星塵甜語｜品牌識別 CIS",
    category: "CIS",
    categoryLabel: "品牌 / CIS 規劃",
    description: "以「宇宙浪漫 × 甜點藝術」為核心，建立夢幻、溫柔且具辨識度的甜點品牌識別與視覺系統。",
    conceptColor: "#F3EEFF", // Lavender
    secondaryColor: "#7C3AED",
    colors: [
      { name: "星塵奶霜", hex: "#FDFBF7" },
      { name: "夢幻薰衣紫", hex: "#EBE3FC" },
      { name: "莓果粉霧", hex: "#FFF0F2" },
      { name: "午夜星海藍", hex: "#2E3B5E" },
      { name: "香草金光", hex: "#FFD8A8" }
    ],
    fontsUsed: ["Playfair Display (Serif)", "Quicksand (Sans)"],
    designConcept: "星塵甜語以「將宇宙的浪漫，化作日常中可品嚐的甜點藝術」為品牌核心，視覺以星光、流星、柔霧光暈等意象，結合甜點的溫暖質地，建立兼具夢幻與親和的品牌語氣；並透過完整的識別與延伸規範，讓包裝、門市與社群呈現一致且可持續擴充的視覺體驗。",
    useCases: [
      "品牌命名與視覺調性設定",
      "Logo / 標準字 / 輔助圖形系統",
      "品牌配色與字體搭配建議",
      "包裝與貼紙、外帶／外盒延伸應用",
      "社群視覺版型與宣傳物延伸"
    ],
    gridPoints: [
      "以星光圓弧與柔霧光暈做幾何延伸，維持識別一致性",
      "文字與圖形保留安全邊界，確保不同尺寸皆清晰可讀",
      "應用延伸以「夢幻／乾淨／可親」為視覺原則"
    ],
    mockupType: "stardustSweetsCis"
  },
  {
    id: "proj_01b",
    title: "Stardust Sweets 星塵甜語｜LOGO 設計",
    category: "CIS",
    categoryLabel: "品牌 / CIS 規劃",
    description: "LOGO 概念、色彩規劃與應用示意（可切換投影片檢視）。",
    conceptColor: "#F3EEFF",
    secondaryColor: "#7C3AED",
    colors: [
      { name: "星塵奶霜", hex: "#FDFBF7" },
      { name: "夢幻薰衣紫", hex: "#EBE3FC" },
      { name: "莓果粉霧", hex: "#FFF0F2" },
      { name: "午夜星海藍", hex: "#2E3B5E" }
    ],
    fontsUsed: ["Rounded Display", "Sans Serif"],
    designConcept: "以品牌調性為核心，發展 LOGO 與延伸版本，並同步建立色彩規劃與概念版面，讓識別能在名片與包裝等不同媒介上保持一致。",
    useCases: [
      "LOGO 概念與版本整理",
      "色彩規劃與應用示意",
      "名片與包裝延伸前置規劃"
    ],
    mockupType: "stardustLogoSlides"
  },
  {
    id: "proj_02",
    title: "婚禮網站 UI/UX 設計",
    category: "UI Mockup",
    categoryLabel: "UI Mockup 介面設計",
    description: "婚禮主題網站的 UI/UX 設計，含手機版與 PC 版原型連結。",
    conceptColor: "#FFF4EA", // Apricot
    secondaryColor: "#E28743",
    externalUrls: [
      { label: "開啟手機版原型", url: "https://xd.adobe.com/view/ee03f33c-eb17-474e-a58f-4085cacad12b-bb50/" },
      { label: "開啟 PC 版原型", url: "https://xd.adobe.com/view/0d838796-b642-4f30-b7c7-5785f8f46574-58d0/" }
    ],
    colors: [
      { name: "焦糖奶茶", hex: "#FFF4EA" },
      { name: "烤楓糖橘", hex: "#E28743" },
      { name: "鮮鮮奶油", hex: "#FFFDF9" },
      { name: "晨光淺藍", hex: "#E8F4FD" }
    ],
    fontsUsed: ["Quicksand (Round Display)", "Inter (Body)"],
    designConcept: "以婚禮氛圍為主題，透過乾淨留白、柔和配色與視覺層級，打造溫柔浪漫且好操作的網站體驗。重點放在資訊清晰、行動裝置易讀，以及整體一致的視覺風格。",
    useCases: [
      "婚禮網站 UI/UX 規劃與版面設計",
      "手機版介面排版與互動流程",
      "PC 版響應式視覺延伸",
      "高保真 Prototype 製作（Adobe XD）"
    ],
    mockupType: "weddingUiux"
  },
  {
    id: "proj_03",
    title: "單曲封面設計",
    category: "Poster",
    categoryLabel: "海報 / 主視覺設計",
    description: "單曲封面視覺設計（含兩版封面呈現）。",
    conceptColor: "#E8F4FD", // Pastel Blue
    secondaryColor: "#2E3B5E",
    colors: [
      { name: "深海藍", hex: "#1B2A44" },
      { name: "霧藍", hex: "#5D86B3" },
      { name: "酒紅", hex: "#7A1F2B" },
      { name: "金屬亮點", hex: "#D9C46A" }
    ],
    fontsUsed: ["Custom Typography", "Noto Serif / Sans (Display)"],
    designConcept: "以強烈的視覺節奏與層疊材質打造單曲封面氛圍，透過斜向構圖、顆粒肌理與高對比字體，呈現音樂作品的個性與記憶點。",
    useCases: [
      "單曲封面主視覺",
      "兩版封面延伸（文字 / 排版差異）",
      "社群宣傳貼文封面延伸"
    ],
    mockupType: "jiajiaSingleCover"
  },
  {
    id: "proj_07",
    title: "甜歌｜專輯封面設計",
    category: "Poster",
    categoryLabel: "海報 / 主視覺設計",
    description: "專輯封面視覺設計（多款視覺版本）。",
    conceptColor: "#FFF9E6",
    secondaryColor: "#FC8395",
    colors: [
      { name: "奶油黃", hex: "#FFF9C4" },
      { name: "草莓粉", hex: "#FFB0B3" },
      { name: "薰衣草紫", hex: "#EADEF7" },
      { name: "天空藍", hex: "#A2D4FF" }
    ],
    fontsUsed: ["Custom Typography", "Rounded Display"],
    designConcept: "以手繪筆觸與可愛元素呈現甜美、浪漫氛圍，搭配重複圖形與邊框裝飾，建立一致且可延伸的專輯視覺語言。",
    useCases: [
      "專輯封面主視覺",
      "多版本背景／排版延伸",
      "社群宣傳素材延伸"
    ],
    mockupType: "sweetAlbumCover"
  },
  {
    id: "proj_08",
    title: "2025 生日海報",
    category: "Poster",
    categoryLabel: "海報 / 主視覺設計",
    description: "以太空與星球意象結合立體字，設計生日主視覺海報。",
    conceptColor: "#0B1220",
    secondaryColor: "#60A5FA",
    colors: [
      { name: "深夜黑", hex: "#0B1220" },
      { name: "星海藍", hex: "#1D6FB8" },
      { name: "粉紫字體", hex: "#E9C7D8" },
      { name: "星光白", hex: "#FFFFFF" }
    ],
    fontsUsed: ["Bold Display", "Custom 3D Type"],
    designConcept: "以宇宙星空與星球作為背景，搭配環繞式立體字排版與光效，營造節慶感與視覺張力。",
    useCases: [
      "生日主視覺海報",
      "社群分享用視覺素材"
    ],
    mockupType: "jiajiaBirthdayPoster"
  },
  {
    id: "proj_04",
    title: "生日應援活動｜插畫 / 週邊設計",
    category: "Illustration",
    categoryLabel: "插畫 / 週邊設計",
    description: "偶像生日應援活動的插畫與周邊設計，包含貼紙、明信片等延伸物。",
    conceptColor: "#FFF0F2",
    secondaryColor: "#FC8395",
    colors: [
      { name: "粉霧底色", hex: "#F8D5DB" },
      { name: "莓果粉", hex: "#FC8395" },
      { name: "熊熊棕", hex: "#8B5A4E" },
      { name: "霧藍", hex: "#A2D4FF" }
    ],
    fontsUsed: ["Rounded Display", "Sans Serif"],
    designConcept: "以可愛角色與溫柔配色建立一致的應援視覺，並將主插畫延伸成可實際製作的周邊（貼紙、卡片），讓應援活動在社群與實體場景中都具辨識度與收藏感。",
    useCases: [
      "應援活動主視覺插畫",
      "貼紙角色與表情延伸",
      "明信片 / 小卡排版設計",
      "實拍展示與版面整理"
    ],
    mockupType: "birthdaySupportGoods"
  },
  {
    id: "proj_05",
    title: "Stardust Sweets 星塵甜語｜名片與包裝設計",
    category: "Social Post",
    categoryLabel: "品牌包裝設計",
    description: "名片、包裝與 LOGO 上機示意整理（投影片可切換／可放大）。",
    conceptColor: "#FFF0F2",
    secondaryColor: "#FC8395",
    colors: [
      { name: "星塵奶霜", hex: "#FDFBF7" },
      { name: "莓果粉霧", hex: "#FFF0F2" },
      { name: "夢幻薰衣紫", hex: "#EBE3FC" },
      { name: "午夜星海藍", hex: "#2E3B5E" }
    ],
    fontsUsed: ["Rounded Display", "Sans Serif"],
    designConcept: "將品牌識別延伸到名片與產品包裝上，透過版面留白、資訊層級與一致的色彩語言，讓品牌在實體媒介上同樣維持可讀性與辨識度。",
    useCases: [
      "名片版面設計與展示",
      "包裝 LOGO 上機示意",
      "產品包裝延伸版型整理"
    ],
    mockupType: "stardustPackagingSlides"
  }
];
