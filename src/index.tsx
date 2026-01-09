
import React, { useState, useMemo, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import Sidebar from './components/Sidebar';
import ProductManager from './components/ProductManager';
import ContentAnalyzer from './components/ContentAnalyzer';
import ScriptEditor from './components/ScriptEditor';
import { Product, TrendAnalysis, ViewState, ViralTopic, Brand, Category, ScriptOutput, DNAStep, User, UserRole, HotListItem, CreatorType } from './types';
import { INITIAL_PRODUCTS, DOUYIN_8_AUDIENCES } from './constants';
import { generateProductScript } from './services/geminiService';
import { 
  LayoutDashboard, 
  Database, 
  Search, 
  Video, 
  Zap, 
  TrendingUp, 
  ChevronRight, 
  Menu, 
  X, 
  Flame, 
  BarChart3, 
  Star,
  Play,
  Layers,
  Heart,
  Eye,
  Activity,
  ArrowDownRight,
  Music, 
  ArrowRight,
  ChevronDown,
  Sparkles, 
  CheckCircle2,
  Users,
  Target,
  Clock,
  Layout,
  Volume2,
  Camera,
  Type as FontIcon, 
  AlertCircle,
  Smartphone,
  ChevronLeft,
  ArrowRightCircle,
  PenTool,
  Trophy,
  Image as ImageIcon,
  TrendingDown,
  ShieldCheck,
  UserCircle,
  Link2,
  Globe,
  Radio,
  Share2,
  MessageSquare,
  Info,
  ShieldAlert,
  AlertTriangle,
  Newspaper,
  UserCheck,
  Building2,
  Ghost,
  CloudSun,
  Wind,
  Home,
  Check,
  Filter
} from 'lucide-react';

// Mock User Data
const MOCK_USER: User = {
  id: 'u1',
  name: '王浩',
  role: UserRole.SUPER_ADMIN,
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'
};

const generateMockDNA = (type: 'video' | 'graphic'): DNAStep[] => {
  if (type === 'video') {
    return [
      { 
        timestamp: '00-03s', 
        duration: 3, 
        visualLanguage: '极端脏污特写 + 快速推焦', 
        infoDensity: 'High',
        impactReason: '通过极端反差建立“视觉冲击位”，利用社会焦虑开口迅速召回海量流量。',
        audioContent: '重音BGM + 疑问人声',
        overlayText: '“这也能吸干净？！”',
        overlayRole: '首屏钩子'
      },
      { 
        timestamp: '03-08s', 
        duration: 5, 
        visualLanguage: '一推即净长镜头，无剪辑转场', 
        infoDensity: 'High',
        impactReason: '深度展示核心功能，建立信任，针对性匹配对清洁效率有极高要求的精准人群。',
        audioContent: '机器真实吸力音 + 节奏鼓点',
        overlayText: '“10秒清空泥潭”',
        overlayRole: '精准转化锚点'
      }
    ];
  }
  return [];
};

const VIRAL_VIDEO_TOP_10: ViralTopic[] = Array.from({ length: 10 }).map((_, i) => ({
  id: `v-top-${i + 1}`,
  rank: i + 1,
  type: 'video',
  categoryLabel: i % 2 === 0 ? '清洁类目' : '洗护类目',
  title: i === 0 ? '洗地机“暴力泥潭测试”：10秒吸干粘稠酱料' : `热门视频案例 ${i + 1}: 高效转化模型实操`,
  previewUrl: `https://images.unsplash.com/photo-${1581622558663 + i}-b2e33377dfb2?w=800&q=80`,
  metrics: { likes: `${(20 - i * 1.5).toFixed(1)}w`, exposure: `${(400 - i * 30)}w`, engagementRate: `${(10 - i * 0.5).toFixed(1)}%`, bounceRate: `${(25 + i * 2)}%` },
  analysis: {
    scriptStructure: '流量召回(Hook) -> 深度转化(Deep Dive) -> 互动促单',
    visualKey: '特写、高帧率、高反差',
    hookDescription: '极端脏污开场',
    conversionLogic: '实测利益点前置',
    bgmSuggestion: '快节奏鼓点',
    recommendedContext: {
      season: '秋季 (过敏多发)',
      weather: '干燥大风',
      scenario: '家庭深度除尘',
      reasoning: '基于视频中的污垢反差，秋季干燥环境更易产生静电吸附灰尘，需强调吸力稳定性。'
    },
    dnaSteps: generateMockDNA('video')
  },
  tags: ['爆款', '电商', '高转化']
}));

const VIRAL_GRAPHIC_TOP_10: ViralTopic[] = Array.from({ length: 10 }).map((_, i) => ({
  id: `g-top-${i + 1}`,
  rank: i + 1,
  type: 'graphic',
  categoryLabel: i % 2 === 0 ? '生活方式' : '家居美学',
  title: i === 0 ? '小红书万赞图文：把阳台变成洗护艺术间' : `热门图文案例 ${i + 1}`,
  previewUrl: `https://images.unsplash.com/photo-${1520004434532 + i * 10}-668416a08753?w=800&q=80`,
  metrics: { likes: `${(5 - i * 0.4).toFixed(1)}w`, exposure: `${(80 - i * 5)}w`, engagementRate: `${(12 - i * 0.8).toFixed(1)}%`, bounceRate: `${(15 + i * 1.5)}%` },
  analysis: {
    scriptStructure: '美学感知(Atmosphere) -> 细节渗透(Trust) -> 互动',
    visualKey: '杂志感排版',
    hookDescription: '首图氛围感',
    conversionLogic: '生活方式种草',
    bgmSuggestion: '治愈系',
    recommendedContext: {
      season: '春季 (装修季)',
      weather: '和煦晴天',
      scenario: '阳台改造/家居焕新',
      reasoning: '高颜值图文更符合春季家居改造的审美心理，建议结合晾晒阳光感进行植入。'
    },
    dnaSteps: []
  },
  tags: ['种草', '小红书']
}));

const PLATFORMS: HotListItem['platform'][] = ['Douyin', 'XHS', 'Weibo', 'VideoAccount', 'Kuaishou', 'Bilibili'];
const PLATFORM_LABELS: Record<HotListItem['platform'], string> = {
  Douyin: '抖音',
  XHS: '小红书',
  Weibo: '微博',
  VideoAccount: '视频号',
  Kuaishou: '快手',
  Bilibili: 'B站'
};

const MOCK_HOTLIST: HotListItem[] = PLATFORMS.flatMap(p => 
  Array.from({ length: 30 }).map((_, i) => {
    let cType = CreatorType.ORDINARY_USER;
    if (i === 0 || i % 7 === 0) cType = CreatorType.NEWS_MEDIA;
    else if (i % 3 === 0) cType = CreatorType.INFLUENCER;
    else if (i % 5 === 0) cType = CreatorType.BRAND_OFFICIAL;

    return {
      id: `${p}-${i + 1}`,
      rank: i + 1,
      platform: p,
      title: i === 0 ? `${PLATFORM_LABELS[p]}今日最热：#春季过敏季# 防护指南` : i === 1 ? '开学季宿舍好物大公开' : `${PLATFORM_LABELS[p]}爆点话题 #${i + 1}`,
      hotScore: `${(1000 - i * 20 - Math.random() * 10).toFixed(0)}w`,
      description: `该话题目前在${PLATFORM_LABELS[p]}引起大量用户讨论，主要情绪集中在“焦虑”与“寻找解决方案”之间。`,
      creatorType: cType,
      jackingStrategy: {
        wide: `【流量切入】利用#春季过敏#话题，首帧展示漫天杨絮或过敏皮肤特写，通过社会化共鸣拉高流量池推荐。`,
        deep: `【精准转化】COLMO 植入：引入“超微净泡”深度洗技术，强调洗除99%过敏原。小天鹅植入：针对“水魔方”冷水洗，护色护形。`,
        riskMitigation: `【风险规避】禁止使用“彻底根除”、“医疗级”等违禁词。针对过敏话题，文案需标注“非医疗建议，仅供参考”。`,
        situationalContext: `已自动耦合：春季 / 回南天 / 换季收纳场景。建议在镜头中加入抽湿机水箱特写以强化清洁急迫感。`
      }
    };
  })
);

const CreatorBadge = ({ type }: { type: CreatorType }) => {
  const styles = {
    [CreatorType.NEWS_MEDIA]: { icon: Newspaper, color: 'text-blue-600 bg-blue-50 border-blue-100' },
    [CreatorType.INFLUENCER]: { icon: UserCheck, color: 'text-purple-600 bg-purple-50 border-purple-100' },
    [CreatorType.ORDINARY_USER]: { icon: Ghost, color: 'text-slate-600 bg-slate-50 border-slate-100' },
    [CreatorType.BRAND_OFFICIAL]: { icon: Building2, color: 'text-emerald-600 bg-emerald-50 border-emerald-100' },
  };
  const { icon: Icon, color } = styles[type];
  
  return (
    <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full border text-[10px] font-black ${color}`}>
      <Icon size={12} />
      {type}
    </div>
  );
};

const App = () => {
  const [currentUser, setCurrentUser] = useState<User>(MOCK_USER);
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [selectedTopic, setSelectedTopic] = useState<ViralTopic | null>(null);
  const [selectedHotItem, setSelectedHotItem] = useState<HotListItem | null>(null);
  const [generatedScript, setGeneratedScript] = useState<ScriptOutput | null>(null);
  const [dashboardTab, setDashboardTab] = useState<'video' | 'graphic'>('video');
  const [hotListPlatform, setHotListPlatform] = useState<HotListItem['platform']>('Douyin');

  // One-Click Creation Form State
  const [formState, setFormState] = useState({
    brand: '' as Brand | '',
    series: '',
    productId: '',
    nickname: '',
    selectedFeatures: [] as string[],
    selectedAudience: [] as string[],
  });

  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    if (selectedTopic || selectedHotItem) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [selectedTopic, selectedHotItem]);

  // Derived selections
  const availableSeries = useMemo(() => {
    if (!formState.brand) return [];
    return Array.from(new Set(products.filter(p => p.brand === formState.brand).map(p => p.series)));
  }, [formState.brand, products]);

  const availableModels = useMemo(() => {
    if (!formState.series) return [];
    return products.filter(p => p.brand === formState.brand && p.series === formState.series);
  }, [formState.series, formState.brand, products]);

  const selectedProduct = useMemo(() => {
    return products.find(p => p.id === formState.productId);
  }, [formState.productId, products]);

  // Sync nicknames and default selections when product changes
  useEffect(() => {
    if (selectedProduct) {
      setFormState(prev => ({
        ...prev,
        nickname: selectedProduct.nicknames[0] || '', // Default to first nickname
        selectedFeatures: selectedProduct.features.slice(0, 2), // Default pick first 2
        selectedAudience: selectedProduct.targetAudience.slice(0, 2) // Default pick first 2
      }));
    }
  }, [selectedProduct]);

  const handleGenerate = async () => {
    const topicToUse = selectedTopic || (selectedHotItem ? {
      analysis: { 
        scriptStructure: selectedHotItem.jackingStrategy.wide, 
        visualKey: '生活化实拍', 
        bgmSuggestion: '轻快节奏', 
        conversionLogic: selectedHotItem.jackingStrategy.deep,
        recommendedContext: { 
          reasoning: selectedHotItem.jackingStrategy.situationalContext || 'AI自动分析匹配' 
        }
      },
      tags: [selectedHotItem.title],
      type: 'video'
    } : null);

    if (!topicToUse || !formState.productId || !selectedProduct) return;
    setIsGenerating(true);
    try {
      const transientProduct: Product = {
        ...selectedProduct,
        nickname: formState.nickname,
        nicknames: [formState.nickname],
        features: formState.selectedFeatures,
        targetAudience: formState.selectedAudience
      };
      
      const analysis: TrendAnalysis = {
        scriptStructure: (topicToUse as any).analysis.scriptStructure,
        infoDensity: 8.5,
        first3sHookScore: 9.2,
        keyVisuals: [(topicToUse as any).analysis.visualKey],
        musicStyle: (topicToUse as any).analysis.bgmSuggestion,
        conversionStrategy: (topicToUse as any).analysis.conversionLogic,
        hotTags: (topicToUse as any).tags,
        recommendedContext: (topicToUse as any).analysis.recommendedContext
      };

      const result = await generateProductScript(
        analysis, 
        transientProduct, 
        (topicToUse as any).type === 'video' ? 'Douyin' : 'XHS'
      );
      setGeneratedScript(result);
      setCurrentView('generator');
      setSelectedTopic(null);
      setSelectedHotItem(null);
    } catch (e) {
      alert('生成失败，请检查网络');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRoleChange = (role: UserRole) => {
    setCurrentUser(prev => ({ ...prev, role }));
    if (role === UserRole.USER && currentView === 'products') {
      setCurrentView('dashboard');
    }
  };

  const filteredHotList = useMemo(() => MOCK_HOTLIST.filter(item => item.platform === hotListPlatform), [hotListPlatform]);

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return (
          <div className="space-y-8 pb-24 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 px-2">
              <div>
                <h1 className="text-2xl md:text-4xl font-black text-slate-800 tracking-tight flex items-center gap-3">
                  今日爆款中心 <Trophy className="text-amber-400" />
                </h1>
                <p className="text-slate-500 text-xs md:text-lg mt-1 font-medium italic">多维拆解 24h 流量巅峰 · 解析转化底层逻辑</p>
              </div>
              <div className="flex gap-2 bg-white/50 p-1 rounded-2xl border border-white/60 backdrop-blur-md">
                <button 
                  onClick={() => setDashboardTab('video')}
                  className={`px-4 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-2 ${dashboardTab === 'video' ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  <Video size={14} /> 爆款视频
                </button>
                <button 
                  onClick={() => setDashboardTab('graphic')}
                  className={`px-4 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-2 ${dashboardTab === 'graphic' ? 'bg-rose-600 text-white shadow-lg' : 'text-slate-400 hover:text-rose-600'}`}
                >
                  <ImageIcon size={14} /> 爆款图文
                </button>
              </div>
            </div>

            <section className="space-y-6">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4 px-2">
                {(dashboardTab === 'video' ? VIRAL_VIDEO_TOP_10 : VIRAL_GRAPHIC_TOP_10).map((topic, index) => (
                  <ViralCard key={topic.id} topic={topic} onClick={setSelectedTopic} isElite={index < 3} />
                ))}
              </div>
            </section>
          </div>
        );
      case 'hotlist':
        return (
          <div className="space-y-8 pb-24 animate-in fade-in duration-700">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 px-2">
               <div>
                  <h1 className="text-2xl md:text-4xl font-black text-slate-800 tracking-tight flex items-center gap-3">
                    全网趋势发现 <Globe className="text-blue-500" />
                  </h1>
                  <p className="text-slate-500 text-xs md:text-lg mt-1 font-medium italic">实时监测热点动态，匹配品牌深度植入策略</p>
               </div>
               <div className="flex gap-1 bg-white/50 p-1.5 rounded-2xl border border-white/60 backdrop-blur-md overflow-x-auto no-scrollbar w-full md:w-auto">
                  {PLATFORMS.map(p => (
                    <button 
                      key={p} 
                      onClick={() => setHotListPlatform(p)}
                      className={`px-3 py-2 rounded-xl text-[10px] md:text-xs font-black transition-all whitespace-nowrap shrink-0 ${hotListPlatform === p ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                      {PLATFORM_LABELS[p]}
                    </button>
                  ))}
               </div>
            </div>

            <div className="flex flex-col gap-3 px-2">
               {filteredHotList.map((item) => (
                 <div key={item.id} className="liquid-glass p-3 md:p-4 rounded-2xl md:rounded-[1.8rem] border border-white/60 hover:bg-white/70 transition-all group flex items-center gap-4">
                    <div className={`shrink-0 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center font-black text-lg rounded-xl shadow-sm ${
                      item.rank <= 3 ? 'bg-orange-500 text-white ring-2 ring-orange-500/20' : 'bg-slate-100 text-slate-400'
                    }`}>
                      {item.rank}
                    </div>
                    <div className="flex-1 min-w-0">
                       <div className="flex items-center gap-2 mb-1.5">
                          <CreatorBadge type={item.creatorType} />
                          <span className="text-[10px] font-black text-orange-600 flex items-center gap-1 bg-orange-50 px-2 py-0.5 rounded-full">
                             <Flame size={12} fill="currentColor" /> {item.hotScore}
                          </span>
                       </div>
                       <h3 className="text-sm md:text-base font-black text-slate-800 truncate group-hover:text-blue-600 transition-colors">{item.title}</h3>
                    </div>
                    <button 
                      onClick={() => setSelectedHotItem(item)}
                      className="shrink-0 p-3 md:px-5 md:py-3 bg-slate-900 text-white rounded-xl md:rounded-2xl flex items-center gap-2 hover:bg-blue-600 transition-all shadow-lg active:scale-95 group/btn"
                    >
                      <Zap size={16} className="fill-amber-400 text-amber-400" />
                      <span className="hidden md:block text-xs font-black">AI 植入策略</span>
                    </button>
                 </div>
               ))}
            </div>
          </div>
        );
      case 'products':
        return <ProductManager products={products} role={currentUser.role} onAdd={(p) => setProducts([...products, p])} onDelete={(id) => setProducts(products.filter(p => p.id !== id))} />;
      case 'analysis':
        return <ContentAnalyzer onAnalyzeComplete={() => setCurrentView('generator')} />;
      case 'generator':
        return <ScriptEditor analysis={null} products={products} initialScript={generatedScript} />;
      case 'users':
        return (
          <div className="p-8 liquid-glass rounded-[2.5rem] border border-white/60">
             <div className="flex items-center gap-3 mb-8">
               <ShieldCheck className="text-blue-600" size={28} />
               <h2 className="text-2xl font-black text-slate-800 tracking-tight">权限与团队管理</h2>
             </div>
             <p className="text-slate-500 mb-6">仅 1 级管理员可见。此处可设置团队成员权限级别。</p>
             <div className="space-y-4">
                {[
                  { name: '王浩', role: '1级管理员', email: 'wanghao@twinkle.com' },
                  { name: '李梅', role: '2级管理员', email: 'limei@twinkle.com' },
                  { name: '张强', role: '普通用户', email: 'zhangqiang@twinkle.com' },
                ].map((u, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-white/40 border border-white rounded-2xl">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center"><UserCircle className="text-slate-400" /></div>
                      <div>
                        <p className="text-sm font-bold text-slate-800">{u.name}</p>
                        <p className="text-[10px] text-slate-400">{u.email}</p>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${u.role === '1级管理员' ? 'bg-blue-600 text-white' : u.role === '2级管理员' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-500'}`}>
                      {u.role}
                    </span>
                  </div>
                ))}
             </div>
          </div>
        );
      default:
        return <div>View Error</div>;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50/50">
      <div className="hidden lg:block w-72 h-screen fixed left-0 top-0">
        <Sidebar 
          currentView={currentView} 
          setView={setCurrentView} 
          currentUser={currentUser}
          onRoleSwitch={handleRoleChange}
        />
      </div>

      <main className="flex-1 lg:ml-72 p-4 md:p-8 lg:p-12 mt-16 lg:mt-0 mobile-padding max-w-7xl mx-auto overflow-x-hidden">
        {renderView()}
      </main>

      {/* MODAL: VIRAL DETAIL - Combined Analysis & Creation */}
      {selectedTopic && (
        <div className="fixed inset-0 z-[100] flex flex-col animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-slate-900/90 backdrop-blur-xl" onClick={() => setSelectedTopic(null)}></div>
          <div className="relative mt-auto md:m-auto bg-white/95 backdrop-blur-3xl w-full max-w-[95rem] rounded-t-[2.5rem] md:rounded-[3rem] shadow-2xl border border-white/40 overflow-hidden flex flex-col md:flex-row h-[92vh] md:h-[96vh] animate-in slide-in-from-bottom-12 duration-500">
            <div className="md:hidden sticky top-0 z-20 bg-white/80 backdrop-blur-lg border-b border-slate-100 p-4 flex items-center justify-between">
              <button onClick={() => setSelectedTopic(null)} className="p-2 bg-slate-100 rounded-full">
                <ChevronLeft size={20} className="text-slate-600" />
              </button>
              <div className="flex flex-col items-center">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">爆款全案拆解</span>
                <span className="text-[11px] font-bold text-slate-800 truncate max-w-[150px]">{selectedTopic.title}</span>
              </div>
              <div className="w-10"></div>
            </div>

            <div className="hidden md:flex w-full md:w-3/12 bg-black relative flex-col items-center justify-center p-10 shrink-0">
              <img src={selectedTopic.previewUrl} className="w-full h-full object-cover opacity-40 blur-2xl absolute inset-0" />
              <div className="relative z-10 w-full aspect-[9/16] bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-white/10 group flex items-center justify-center">
                <img src={selectedTopic.previewUrl} className="w-full h-full object-contain" />
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                   <div className="w-20 h-20 bg-white/20 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/30 text-white shadow-2xl">
                      <Play size={40} fill="currentColor" />
                   </div>
                </div>
              </div>
              <button onClick={() => setSelectedTopic(null)} className="absolute top-8 left-8 p-3 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-white/20 transition-all"><ChevronLeft size={24} /></button>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col bg-slate-50/30">
              <div className="hidden md:flex p-10 justify-between items-start bg-white/60 backdrop-blur-md border-b border-slate-100 sticky top-0 z-10">
                 <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="px-3 py-1 bg-slate-900 text-white text-[10px] font-black rounded-lg uppercase tracking-widest shadow-lg">#{selectedTopic.rank} 爆款模型深度解构</span>
                      <span className="px-3 py-1 bg-blue-100 text-blue-600 text-[10px] font-black rounded-lg uppercase tracking-widest">{selectedTopic.categoryLabel}</span>
                    </div>
                    <h2 className="text-3xl font-black text-slate-800 leading-tight">{selectedTopic.title}</h2>
                 </div>
                 <div className="grid grid-cols-4 gap-2">
                    <MetricBox label="点赞" val={selectedTopic.metrics.likes} icon={Heart} color="text-rose-500" />
                    <MetricBox label="曝光" val={selectedTopic.metrics.exposure} icon={Eye} color="text-blue-500" />
                    <MetricBox label="互动率" val={selectedTopic.metrics.engagementRate} icon={Activity} color="text-emerald-500" />
                    <MetricBox label="跳出率" val={selectedTopic.metrics.bounceRate} icon={ArrowDownRight} color="text-orange-500" />
                 </div>
              </div>

              <div className="p-4 md:p-10 space-y-12 pb-32">
                <div className="space-y-6">
                    <div className="flex items-center gap-2 px-2"><Zap size={18} className="text-blue-500 fill-blue-500/10" /><h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">爆点拆解及视听模型</h3></div>
                    {selectedTopic.analysis.dnaSteps && selectedTopic.analysis.dnaSteps.length > 0 ? (
                      <div className="space-y-4">{selectedTopic.analysis.dnaSteps.map((step, idx) => (<DNARow key={idx} step={step} idx={idx} />))}</div>
                    ) : (<div className="p-12 text-center bg-white rounded-[2rem] border border-slate-100 italic text-slate-400 text-sm">暂无视听细节数据</div>)}
                </div>

                {/* AI Predicted Context Display */}
                {selectedTopic.analysis.recommendedContext && (
                  <div className="p-8 bg-blue-50 border border-blue-100 rounded-[2.5rem] space-y-4 shadow-sm">
                    <div className="flex items-center gap-2">
                       <CloudSun className="text-blue-500" size={20} />
                       <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">AI 自动匹配：当前季节与场景变量</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="bg-white/60 p-4 rounded-2xl border border-white"><span className="text-[9px] font-black text-slate-400 uppercase block mb-1">拟合季节</span><p className="text-xs font-bold text-slate-700">{selectedTopic.analysis.recommendedContext.season}</p></div>
                      <div className="bg-white/60 p-4 rounded-2xl border border-white"><span className="text-[9px] font-black text-slate-400 uppercase block mb-1">拟合天气</span><p className="text-xs font-bold text-slate-700">{selectedTopic.analysis.recommendedContext.weather}</p></div>
                      <div className="bg-white/60 p-4 rounded-2xl border border-white"><span className="text-[9px] font-black text-slate-400 uppercase block mb-1">拟合生活场景</span><p className="text-xs font-bold text-slate-700">{selectedTopic.analysis.recommendedContext.scenario}</p></div>
                    </div>
                  </div>
                )}

                {/* CREATION FORM SECTION */}
                <div className="space-y-6">
                  <div className="p-6 md:p-10 bg-gradient-to-br from-slate-900 to-indigo-950 rounded-[2.5rem] md:rounded-[3rem] shadow-2xl relative overflow-hidden text-white space-y-8">
                    <div className="absolute right-[-30px] top-[-30px] w-48 h-48 bg-blue-500/10 blur-[80px]"></div>
                    <div className="flex items-center gap-3"><div className="p-3 bg-blue-500 rounded-2xl"><Sparkles size={20} className="text-white" /></div><div><h3 className="text-lg md:text-xl font-black">AI 场景化对标创作</h3><p className="text-[10px] text-slate-400 mt-0.5 italic">基于资产库型号、精选功能点、抖音8大人群及季节变量生成</p></div></div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {/* Left: Product Choice */}
                      <div className="space-y-6">
                        <div className="space-y-2">
                           <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest px-2">1. 品牌选择</label>
                           <select className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl font-bold text-sm text-white focus:bg-white/10 outline-none transition-all" value={formState.brand} onChange={(e) => setFormState({ ...formState, brand: e.target.value as Brand, series: '', productId: '' })}>
                             <option value="" className="text-slate-800">请选择品牌...</option>
                             {Object.values(Brand).map(b => <option key={b} value={b} className="text-slate-800">{b}</option>)}
                           </select>
                        </div>
                        
                        <div className="space-y-2">
                           <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest px-2">2. 系列选择</label>
                           <select className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl font-bold text-sm text-white focus:bg-white/10 outline-none transition-all" value={formState.series} disabled={!formState.brand} onChange={(e) => setFormState({ ...formState, series: e.target.value, productId: '' })}>
                             <option value="" className="text-slate-800">请选择系列...</option>
                             {availableSeries.map(s => <option key={s} value={s} className="text-slate-800">{s}</option>)}
                           </select>
                        </div>

                        <div className="space-y-2">
                           <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest px-2">3. 产品型号</label>
                           <select className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl font-bold text-sm text-white focus:bg-white/10 outline-none transition-all" value={formState.productId} disabled={!formState.series} onChange={(e) => setFormState({ ...formState, productId: e.target.value })}>
                             <option value="" className="text-slate-800">请选择型号...</option>
                             {availableModels.map(m => <option key={m.id} value={m.id} className="text-slate-800">{m.model}</option>)}
                           </select>
                        </div>

                        <div className="space-y-2">
                           <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest px-2">4. 匹配昵称 (流量召回点)</label>
                           <select className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl font-bold text-sm text-white focus:bg-white/10 outline-none transition-all" value={formState.nickname} disabled={!formState.productId} onChange={(e) => setFormState({ ...formState, nickname: e.target.value })}>
                             <option value="" className="text-slate-800">请选择对应昵称...</option>
                             {selectedProduct?.nicknames.map(n => <option key={n} value={n} className="text-slate-800">{n}</option>)}
                           </select>
                        </div>
                      </div>

                      {/* Right: Feature & Audience Selection */}
                      <div className="space-y-6">
                        <div className="space-y-2">
                           <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest px-2 flex items-center justify-between">
                             5. 核心功能点 (精准转化锚点)
                             <span className="text-[8px] text-blue-400 opacity-60">点击选择多项</span>
                           </label>
                           <div className="relative">
                              <div className="flex flex-wrap gap-2 p-3 bg-white/5 border border-white/10 rounded-2xl min-h-[100px]">
                                {selectedProduct?.features.map(f => (
                                  <button key={f} onClick={() => {
                                    const next = formState.selectedFeatures.includes(f) ? formState.selectedFeatures.filter(sf => sf !== f) : [...formState.selectedFeatures, f];
                                    setFormState({...formState, selectedFeatures: next});
                                  }} className={`px-3 py-2 rounded-xl text-[10px] font-bold border transition-all flex items-center gap-1.5 ${formState.selectedFeatures.includes(f) ? 'bg-blue-600 border-blue-500 text-white shadow-lg' : 'bg-white/5 border-white/10 text-slate-400'}`}>
                                    {f} {formState.selectedFeatures.includes(f) && <Check size={10} />}
                                  </button>
                                ))}
                                {(!selectedProduct) && <p className="text-[10px] text-slate-600 italic m-auto">请先选择型号...</p>}
                              </div>
                           </div>
                        </div>

                        <div className="space-y-2">
                           <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest px-2 flex items-center justify-between">
                             6. 对应人群 (抖音8大人群多选)
                             <span className="text-[8px] text-indigo-400 opacity-60">流量对齐标签</span>
                           </label>
                           <div className="grid grid-cols-2 gap-2 p-3 bg-white/5 border border-white/10 rounded-2xl">
                             {DOUYIN_8_AUDIENCES.map(aud => (
                               <button 
                                key={aud} 
                                onClick={() => {
                                  const next = formState.selectedAudience.includes(aud) ? formState.selectedAudience.filter(sa => sa !== aud) : [...formState.selectedAudience, aud];
                                  setFormState({...formState, selectedAudience: next});
                                }} 
                                className={`px-2 py-2.5 rounded-xl text-[9px] font-black border transition-all flex items-center justify-center gap-2 ${formState.selectedAudience.includes(aud) ? 'bg-indigo-600 border-indigo-500 text-white' : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10'}`}
                               >
                                 {aud}
                                 {formState.selectedAudience.includes(aud) && <CheckCircle2 size={10} />}
                               </button>
                             ))}
                           </div>
                        </div>
                        
                        <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                           <div className="flex items-center gap-2 mb-2">
                             <TrendingUp size={14} className="text-amber-400" />
                             <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">环境与季节变量同步中</span>
                           </div>
                           <p className="text-[10px] text-slate-400 leading-relaxed font-bold italic">将结合：{selectedTopic.analysis.recommendedContext?.season} · {selectedTopic.analysis.recommendedContext?.weather}</p>
                        </div>
                      </div>
                    </div>

                    <button onClick={handleGenerate} disabled={isGenerating || !formState.productId || !formState.nickname || formState.selectedFeatures.length === 0 || formState.selectedAudience.length === 0} className={`w-full py-5 rounded-[1.8rem] font-black flex items-center justify-center gap-3 shadow-2xl transition-all ${isGenerating || !formState.productId || !formState.nickname || formState.selectedFeatures.length === 0 || formState.selectedAudience.length === 0 ? 'bg-white/5 text-white/30' : 'bg-blue-600 text-white hover:bg-blue-500'}`}>{isGenerating ? '正在生成高引流对标脚本...' : <><Zap size={20} className="fill-white" /> 立即生成高转化创作方案</>}</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: HOTLIST STRATEGY */}
      {selectedHotItem && (
        <div className="fixed inset-0 z-[100] flex flex-col animate-in fade-in duration-300">
           <div className="absolute inset-0 bg-slate-900/90 backdrop-blur-xl" onClick={() => setSelectedHotItem(null)}></div>
           <div className="relative m-auto bg-white/95 backdrop-blur-3xl w-full max-w-4xl rounded-[3rem] shadow-2xl border border-white/40 overflow-hidden flex flex-col h-[85vh] animate-in slide-in-from-bottom-12 duration-500">
              <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-white/50">
                 <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-slate-900 text-white rounded-2xl flex items-center justify-center font-black">
                      {selectedHotItem.rank}
                    </div>
                    <div>
                       <div className="flex items-center gap-2 mb-1">
                          <CreatorBadge type={selectedHotItem.creatorType} />
                          <p className="text-[10px] font-black text-orange-600 uppercase tracking-[0.2em] flex items-center gap-1">
                             <Flame size={12} className="fill-orange-500" /> 实时热度：{selectedHotItem.hotScore}
                          </p>
                       </div>
                       <h2 className="text-xl font-black text-slate-800 line-clamp-1">{selectedHotItem.title}</h2>
                    </div>
                 </div>
                 <button onClick={() => setSelectedHotItem(null)} className="p-2 hover:bg-slate-100 rounded-full transition-colors"><X size={24} className="text-slate-400" /></button>
              </div>

              <div className="flex-1 overflow-y-auto p-8 space-y-10 custom-scrollbar pb-32">
                 <div className="p-8 bg-gradient-to-br from-slate-50 to-blue-50/30 border border-blue-100 rounded-[2.5rem] space-y-4 shadow-sm">
                    <div className="flex items-center gap-2">
                       <CloudSun className="text-blue-500" size={18} />
                       <h3 className="text-xs font-black text-slate-800 uppercase tracking-widest">AI 话题变量耦合 (行业核心背景)</h3>
                    </div>
                    <div className="p-4 bg-white/80 rounded-2xl border border-slate-200/50">
                       <p className="text-xs font-bold text-blue-800 italic leading-relaxed">
                         {selectedHotItem.jackingStrategy.situationalContext || '正在通过算法模型动态拟合最匹配的环境场景...'}
                       </p>
                    </div>
                 </div>

                 <div className="space-y-4">
                    <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
                       <Info size={18} className="text-blue-500" /> 话题背景与创作者分析
                    </h3>
                    <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100 text-slate-600 text-sm leading-relaxed">
                       {selectedHotItem.description}
                    </div>
                 </div>

                 <div className="space-y-6">
                    <div className="flex items-center justify-between">
                       <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
                          <Zap size={18} className="text-amber-500" /> 品牌“蹭点”策略建议
                       </h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                       <div className="p-8 bg-blue-50 rounded-[2.5rem] border border-blue-100">
                          <div className="px-3 py-1 bg-blue-600 text-white text-[9px] font-black rounded-lg uppercase tracking-widest mb-4 inline-block">流量切入位</div>
                          <p className="text-[11px] md:text-xs text-blue-800/80 leading-relaxed font-bold">{selectedHotItem.jackingStrategy.wide}</p>
                       </div>
                       <div className="p-8 bg-emerald-50 rounded-[2.5rem] border border-emerald-100">
                          <div className="px-3 py-1 bg-emerald-600 text-white text-[9px] font-black rounded-lg uppercase tracking-widest mb-4 inline-block">精准转化点</div>
                          <p className="text-[11px] md:text-xs text-emerald-800/80 leading-relaxed font-bold">{selectedHotItem.jackingStrategy.deep}</p>
                       </div>
                    </div>
                 </div>

                 <div className="p-8 bg-slate-900 rounded-[2.5rem] text-white space-y-6">
                    <div className="flex items-center justify-between">
                       <div className="flex items-center gap-3">
                          <Sparkles size={20} className="text-blue-400" />
                          <h3 className="text-sm font-black uppercase tracking-widest">品牌资产库精准匹配</h3>
                       </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                       <div className="space-y-2">
                          <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest px-2">资产型号选择</label>
                          <select className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl text-xs font-bold text-white outline-none transition-all focus:bg-white/10" value={formState.productId} onChange={(e) => setFormState({...formState, productId: e.target.value})}>
                            <option value="" className="text-slate-800">关联型号资产...</option>
                            {products.map(p => (
                              <option key={p.id} value={p.id} className="text-slate-800">{p.brand} {p.series} - {p.model}</option>
                            ))}
                          </select>
                       </div>
                       <div className="space-y-2">
                          <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest px-2">匹配昵称选择</label>
                          <select className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl text-xs font-bold text-white outline-none transition-all focus:bg-white/10" value={formState.nickname} disabled={!formState.productId} onChange={(e) => setFormState({...formState, nickname: e.target.value})}>
                            <option value="" className="text-slate-800">选择对应昵称...</option>
                            {selectedProduct?.nicknames.map(n => <option key={n} value={n} className="text-slate-800">{n}</option>)}
                          </select>
                       </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                       <button onClick={handleGenerate} disabled={isGenerating || !formState.productId || !formState.nickname} className="p-4 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-between group hover:bg-white/10 transition-all disabled:opacity-30">
                          <div className="flex items-center gap-3">
                             <div className="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center shadow-lg"><PenTool size={16} /></div>
                             <span className="text-xs font-bold">生成小红书对标脚本</span>
                          </div>
                          <ArrowRight size={16} className="text-slate-500 group-hover:translate-x-1 transition-transform" />
                       </button>
                       <button onClick={handleGenerate} disabled={isGenerating || !formState.productId || !formState.nickname} className="p-4 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-between group hover:bg-white/10 transition-all disabled:opacity-30">
                          <div className="flex items-center gap-3">
                             <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center shadow-lg"><Video size={16} /></div>
                             <span className="text-xs font-bold">生成抖音对标脚本</span>
                          </div>
                          <ArrowRight size={16} className="text-slate-500 group-hover:translate-x-1 transition-transform" />
                       </button>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      )}

      {/* MOBILE BOTTOM NAV */}
      <div className="fixed bottom-4 left-4 right-4 h-16 liquid-glass z-50 border border-white/80 rounded-[2rem] px-8 flex items-center justify-between shadow-2xl backdrop-blur-3xl lg:hidden">
        {[
          { id: 'dashboard', icon: LayoutDashboard, label: '当日爆款', color: 'text-blue-600' },
          { id: 'hotlist', icon: Globe, label: '全网热点', color: 'text-orange-600' },
          { id: 'products', icon: Database, label: '资产库', color: 'text-emerald-600' },
          { id: 'analysis', icon: Search, label: '爆款分析', color: 'text-indigo-600' },
          { id: 'generator', icon: Video, label: '创作记录', color: 'text-rose-600' },
        ].filter(item => !(item.id === 'products' && currentUser.role === UserRole.USER)).map((item) => (
          <button key={item.id} onClick={() => setCurrentView(item.id as ViewState)} className={`flex flex-col items-center gap-1 transition-all ${currentView === item.id ? item.color + ' scale-110' : 'text-slate-400'}`}>
            <item.icon size={20} />
            <span className="text-[8px] font-black uppercase tracking-widest">{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

const DNARow = ({ step, idx }: { step: DNAStep, idx: number }) => (
  <div className="flex gap-3 md:gap-4 group">
    <div className="flex flex-col items-center shrink-0"><div className={`w-14 md:w-16 py-1.5 rounded-xl text-[10px] font-black text-center shadow-lg transition-all ${step.infoDensity === 'High' ? 'bg-rose-600 text-white' : 'bg-slate-900 text-white'}`}>{step.timestamp}</div><div className="w-0.5 flex-1 bg-slate-200 mt-2 group-last:hidden"></div></div>
    <div className={`flex-1 p-5 md:p-6 rounded-[2rem] border transition-all relative overflow-hidden bg-white border-slate-100 shadow-sm`}><div className="grid grid-cols-1 md:grid-cols-3 gap-6"><div className="space-y-2"><p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">镜头手法</p><p className="text-[11px] md:text-xs font-bold text-slate-800">{step.visualLanguage}</p></div><div className="space-y-2"><p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">音频节奏</p><p className="text-[11px] md:text-xs text-indigo-700 italic font-medium">"{step.audioContent}"</p></div><div className="space-y-2"><p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">包装花字</p><div className="p-2.5 bg-rose-50 rounded-xl border border-rose-100/30 font-black text-rose-600 text-[10px]">【{step.overlayText}】</div></div></div>{step.impactReason && (<div className="mt-4 p-3 bg-slate-900/5 rounded-xl flex items-start gap-2 border border-slate-900/10"><AlertCircle size={14} className="text-blue-500 mt-0.5 shrink-0" /><p className="text-[10px] text-slate-600 font-bold leading-relaxed">{step.impactReason}</p></div>)}</div>
  </div>
);

const ViralCard = ({ topic, onClick, isElite }: { topic: ViralTopic, onClick: (t: ViralTopic) => void, isElite?: boolean }) => (
  <div className={`liquid-glass rounded-[1.5rem] md:rounded-[2rem] overflow-hidden group hover:scale-[1.03] active:scale-95 transition-all duration-500 border cursor-pointer shadow-sm relative ${isElite ? 'ring-2 ring-amber-400/30' : 'border-white/80'}`} onClick={() => onClick(topic)}>
    <div className="relative overflow-hidden aspect-[3/4]">
      <img src={topic.previewUrl} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
      <div className={`absolute inset-0 bg-gradient-to-t ${topic.type === 'video' ? 'from-black/95 via-black/40' : 'from-rose-950/95 via-rose-950/40'} to-transparent opacity-90`}></div>
      
      <div className="absolute inset-0 flex items-center justify-center">
         <div className="w-12 h-12 md:w-16 md:h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 text-white opacity-0 group-hover:opacity-100 transition-all scale-75 group-hover:scale-100">
            {topic.type === 'video' ? <Play size={24} fill="currentColor" /> : <ImageIcon size={24} />}
         </div>
      </div>

      <div className={`absolute top-2 left-2 px-2 py-1 rounded-lg text-[10px] font-black text-white border border-white/20 shadow-lg ${topic.rank === 1 ? 'bg-amber-500' : topic.rank === 2 ? 'bg-slate-400' : topic.rank === 3 ? 'bg-amber-800' : 'bg-black/40 backdrop-blur-md'}`}>TOP {topic.rank}</div>
      <div className="absolute bottom-2 left-2 right-2 flex flex-col gap-2">
         <h3 className="text-[10px] md:text-[11px] font-black text-white leading-tight line-clamp-2 px-1 group-hover:text-amber-300 transition-colors">{topic.title}</h3>
         <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl p-2 grid grid-cols-2 gap-x-2 gap-y-1">
            <MetricTag icon={Heart} val={topic.metrics.likes} color="text-rose-400" />
            <MetricTag icon={Activity} val={topic.metrics.engagementRate} color="text-emerald-400" />
            <MetricTag icon={Eye} val={topic.metrics.exposure} color="text-blue-400" />
            <MetricTag icon={TrendingDown} val={topic.metrics.bounceRate} color="text-orange-400" />
         </div>
      </div>
    </div>
  </div>
);

const MetricBox = ({ label, val, icon: Icon, color, compact }: any) => (
  <div className={`bg-white rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center text-center shrink-0 ${compact ? 'p-2 min-w-[70px]' : 'p-3 min-w-[85px]'}`}><Icon size={compact ? 12 : 14} className={`${color} mb-1`} /><p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-0.5">{label}</p><p className={`font-black text-slate-800 ${compact ? 'text-[10px]' : 'text-xs'}`}>{val}</p></div>
);

const MetricTag = ({ icon: Icon, val, color }: any) => (
  <div className="flex items-center gap-1.5"><Icon size={10} className={`${color} shrink-0`} /><span className="text-[9px] font-black text-white/90 tracking-tighter truncate">{val}</span></div>
);

const rootElement = document.getElementById('root');
if (rootElement) {
  createRoot(rootElement).render(<App />);
}
