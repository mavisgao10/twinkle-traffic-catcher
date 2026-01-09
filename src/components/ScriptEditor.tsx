
import React, { useState } from 'react';
import { TrendAnalysis, Product, ScriptOutput } from '../types';
import { generateProductScript } from '../services/geminiService';
import { 
  Wand2, 
  Download, 
  Copy, 
  Share2, 
  Tag, 
  Film, 
  Mic, 
  Music, 
  Type as FontIcon, 
  Check, 
  ChevronDown, 
  Sparkles, 
  Zap,
  Clock,
  ArrowRight
} from 'lucide-react';

interface ScriptEditorProps {
  analysis: TrendAnalysis | null;
  products: Product[];
  initialScript?: ScriptOutput | null;
}

const ScriptEditor: React.FC<ScriptEditorProps> = ({ analysis, products, initialScript }) => {
  const [selectedProductId, setSelectedProductId] = useState('');
  const [platform, setPlatform] = useState<'Douyin' | 'XHS'>('Douyin');
  const [loading, setLoading] = useState(false);
  const [script, setScript] = useState<ScriptOutput | null>(initialScript || null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!analysis || !selectedProductId) return;
    
    const product = products.find(p => p.id === selectedProductId);
    if (!product) return;

    setLoading(true);
    try {
      const result = await generateProductScript(analysis, product, platform);
      setScript(result);
    } catch (error) {
      console.error(error);
      alert('生成脚本失败，请重试');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (!script) return;
    const text = `【${script.title}】\n\n${script.hook}\n\n${script.body.map((s, i) => {
        const startTime = script.body.slice(0, i).reduce((acc, curr) => acc + curr.duration, 0);
        const endTime = startTime + s.duration;
        return `[${startTime.toFixed(1)}s - ${endTime.toFixed(1)}s] \n镜头: ${s.visual}\n音频: ${s.audio}\n花字: ${s.overlay}`;
    }).join('\n\n')}\n\n文案：${script.caption}\n标签：${script.tags.join(' ')}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const totalDuration = script?.body.reduce((acc, curr) => acc + curr.duration, 0) || 0;

  if (!analysis && !script) {
    return (
      <div className="flex flex-col items-center justify-center h-[50vh] liquid-glass rounded-[2.5rem] md:rounded-[3rem] border-2 border-dashed border-white/50 m-2">
        <div className="w-12 h-12 md:w-16 md:h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
          <Film className="text-slate-400" size={28} />
        </div>
        <p className="text-slate-500 text-sm font-bold tracking-tight text-center px-6">点击首页爆款原片<br/>开启对标创作</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-20">
      {!script && (
        <div className="liquid-glass p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] relative overflow-hidden m-2">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 blur-[50px] -z-10"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-2">1. 匹配产品型号</label>
              <div className="relative">
                <select 
                  className="w-full p-4 bg-white/40 border border-white/60 rounded-2xl focus:ring-4 focus:ring-blue-100 outline-none appearance-none font-bold text-slate-700 backdrop-blur-sm text-sm"
                  value={selectedProductId}
                  onChange={(e) => setSelectedProductId(e.target.value)}
                >
                  <option value="">点击选择精准型号...</option>
                  {products.map(p => (
                    <option key={p.id} value={p.id}>{p.brand} {p.series} - {p.model}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={18} />
              </div>
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-2">2. 目标平台</label>
              <div className="flex bg-white/40 p-1 rounded-2xl border border-white/60 backdrop-blur-sm">
                <button 
                  onClick={() => setPlatform('Douyin')}
                  className={`flex-1 py-3 rounded-xl text-xs font-black transition-all ${platform === 'Douyin' ? 'bg-slate-900 text-white shadow-xl' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  抖音短视频
                </button>
                <button 
                  onClick={() => setPlatform('XHS')}
                  className={`flex-1 py-3 rounded-xl text-xs font-black transition-all ${platform === 'XHS' ? 'bg-rose-600 text-white shadow-xl' : 'text-slate-400 hover:text-rose-600'}`}
                >
                  小红书图文
                </button>
              </div>
            </div>
          </div>
          
          <button 
            onClick={handleGenerate}
            disabled={loading || !selectedProductId}
            className={`w-full mt-8 py-5 rounded-[1.5rem] font-black flex items-center justify-center gap-3 transition-all transform active:scale-[0.98] ${
              loading || !selectedProductId
              ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
              : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:shadow-2xl'
            }`}
          >
            {loading ? (
              <div className="w-5 h-5 border-3 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              <>
                <Sparkles size={18} className="fill-white" />
                生成秒级拆解脚本
              </>
            )}
          </button>
        </div>
      )}

      {script && (
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 animate-in slide-in-from-bottom-12 duration-1000 m-2">
          <div className="xl:col-span-3 space-y-6">
            <div className="liquid-glass rounded-[2rem] md:rounded-[3rem] overflow-hidden border border-white/50">
              <div className="p-5 md:p-8 border-b border-white/30 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white/30 backdrop-blur-xl">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-blue-600 text-white rounded-2xl shadow-lg">
                    <Film size={20} />
                  </div>
                  <div>
                    <h3 className="font-black text-slate-800 text-lg">{script.title}</h3>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-[9px] text-slate-400 uppercase tracking-widest font-black">AI 秒级拆解脚本</span>
                      <div className="h-2 w-[1px] bg-slate-200"></div>
                      <span className="flex items-center gap-1 text-[9px] font-black text-blue-600">
                        <Clock size={10} /> {totalDuration.toFixed(1)}s
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 w-full md:w-auto">
                  <button onClick={copyToClipboard} className="flex-1 md:flex-none p-3 bg-white border border-slate-100 rounded-xl hover:bg-slate-50 transition-all flex items-center justify-center gap-2 text-xs font-black text-slate-700 shadow-sm">
                    {copied ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
                    复制全案
                  </button>
                  <button onClick={() => setScript(null)} className="p-3 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-all text-[10px] font-black">
                    重新生成
                  </button>
                </div>
              </div>

              <div className="p-5 md:p-8 space-y-8">
                {/* Mobile Aggregated Hook Card */}
                <div className="p-5 bg-slate-900 rounded-2xl text-white relative overflow-hidden">
                  <Zap className="absolute right-[-15px] bottom-[-15px] text-white/5 w-24 h-24" />
                  <span className="text-[9px] font-black text-blue-400 uppercase tracking-widest block mb-2">黄金钩子 (Hook)</span>
                  <p className="text-white font-bold text-lg leading-relaxed italic">"{script.hook}"</p>
                </div>

                <div className="space-y-4">
                  {script.body.map((step, idx) => {
                    const startTime = script.body.slice(0, idx).reduce((acc, curr) => acc + curr.duration, 0);
                    
                    return (
                      <div key={idx} className="relative flex gap-3 md:gap-6 group">
                        {/* Compact Mobile Timeline */}
                        <div className="flex flex-col items-center">
                          <div className="w-12 py-1 bg-slate-100 rounded-lg text-[8px] font-black text-slate-400 text-center border border-slate-200 group-hover:bg-blue-600 group-hover:text-white transition-all">
                            {startTime.toFixed(1)}s
                          </div>
                          <div className="w-0.5 flex-1 bg-slate-100 my-1 group-hover:bg-blue-100 transition-colors"></div>
                        </div>

                        {/* Aggregated Content Card for Mobile */}
                        <div className="flex-1 bg-white/50 p-4 md:p-6 rounded-[1.5rem] md:rounded-3xl border border-white hover:border-blue-200 transition-all shadow-sm">
                          <div className="flex justify-between items-center mb-3">
                             <span className="text-[8px] font-black text-slate-300 uppercase tracking-[0.2em]">SCENE {idx + 1}</span>
                             <span className="text-[8px] font-black text-blue-500/50 bg-blue-50 px-2 py-0.5 rounded-full">{step.duration}s</span>
                          </div>
                          
                          <div className="space-y-4">
                            <div className="space-y-1.5">
                              <div className="flex items-center gap-1.5 text-slate-400">
                                <Film size={12} />
                                <span className="text-[8px] font-black uppercase tracking-widest">画面镜头</span>
                              </div>
                              <p className="text-xs md:text-sm text-slate-800 font-bold leading-relaxed">{step.visual}</p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                               <div className="space-y-1.5">
                                 <div className="flex items-center gap-1.5 text-slate-400">
                                   <Mic size={12} />
                                   <span className="text-[8px] font-black uppercase tracking-widest">旁白内容</span>
                                 </div>
                                 <p className="text-[11px] text-slate-600 italic leading-relaxed bg-slate-50 p-2.5 rounded-xl border border-slate-100">"{step.audio}"</p>
                               </div>

                               <div className="space-y-1.5">
                                 <div className="flex items-center gap-1.5 text-slate-400">
                                   <FontIcon size={12} />
                                   <span className="text-[8px] font-black uppercase tracking-widest">包装花字</span>
                                 </div>
                                 <div className="p-2.5 bg-blue-50 text-blue-600 font-black rounded-xl text-[10px] flex items-center gap-2">
                                   <Sparkles size={12} fill="currentColor" />
                                   {step.overlay}
                                 </div>
                               </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="liquid-glass p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] border border-white bg-white/40 backdrop-blur-lg">
              <h4 className="font-black text-slate-800 mb-6 flex items-center gap-2 text-sm">
                <Tag size={18} className="text-blue-500" />
                发布配套 (XHS/DY)
              </h4>
              <div className="space-y-6">
                <div className="space-y-2">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest px-1">投放正文</p>
                  <div className="text-[11px] md:text-xs text-slate-700 bg-white/60 p-4 rounded-2xl border border-white leading-relaxed font-bold shadow-inner">
                    {script.caption}
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest px-1">话题标签</p>
                  <div className="flex flex-wrap gap-1.5">
                    {script.tags.map((tag, i) => (
                      <span key={i} className="text-[8px] font-black px-2.5 py-1.5 bg-slate-900 text-white rounded-lg shadow-md">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="pt-4 border-t border-slate-100">
                   <div className="flex items-center gap-3 bg-white/60 p-3 rounded-2xl border border-white">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-500 to-indigo-600 text-white flex items-center justify-center shadow-lg shrink-0">
                        <Music size={16} />
                      </div>
                      <div className="overflow-hidden">
                        <p className="text-[10px] font-black text-slate-800 truncate">{script.recommendedMusic}</p>
                        <p className="text-[8px] text-slate-400 font-bold">已对标原片 BGM 风格</p>
                      </div>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ScriptEditor;
