
import React, { useState } from 'react';
import { analyzeHotContent } from '../services/geminiService';
import { TrendAnalysis } from '../types';
import { Search, Sparkles, Zap, BarChart3, Music, Video, Info, TrendingUp, Hash, ExternalLink } from 'lucide-react';

interface ContentAnalyzerProps {
  onAnalyzeComplete: (analysis: TrendAnalysis) => void;
}

const ContentAnalyzer: React.FC<ContentAnalyzerProps> = ({ onAnalyzeComplete }) => {
  const [loading, setLoading] = useState(false);
  const [description, setDescription] = useState('');
  const [analysis, setAnalysis] = useState<TrendAnalysis | null>(null);

  const handleAnalyze = async () => {
    if (!description.trim()) return;
    setLoading(true);
    try {
      const result = await analyzeHotContent(description);
      setAnalysis(result);
      onAnalyzeComplete(result);
    } catch (error) {
      console.error(error);
      alert('分析失败，请确认API权限和网络连接');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 md:space-y-8 animate-in fade-in duration-500">
      <div className="liquid-glass p-6 md:p-10 rounded-[2.5rem] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-100/30 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 -z-10"></div>
        
        <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-8">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-800 flex items-center gap-2">
              <Sparkles className="text-blue-500 animate-pulse" />
              实时热点解构
            </h2>
            <p className="text-sm text-slate-500 mt-1">集成千川 & 小红书多维数据，捕捉 24h 内全网爆款 DNA</p>
          </div>
          <div className="flex gap-2">
            <span className="px-3 py-1 bg-white/60 border border-white/40 text-[10px] font-bold uppercase tracking-wider text-green-600 rounded-full flex items-center gap-1.5 backdrop-blur-md">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping"></div>
              实时联网
            </span>
            <span className="px-3 py-1 bg-white/60 border border-white/40 text-[10px] font-bold uppercase tracking-wider text-blue-600 rounded-full backdrop-blur-md">
              Gemini 3.0 Pro
            </span>
          </div>
        </div>

        <div className="space-y-6">
          <div className="relative group">
            <textarea 
              placeholder="粘贴视频文案、爆款热词、或直播间场观描述..."
              className="w-full h-48 md:h-56 p-6 rounded-3xl border border-white/50 focus:ring-4 focus:ring-blue-100 focus:outline-none transition-all resize-none bg-white/40 backdrop-blur-sm text-slate-700 placeholder-slate-400 shadow-inner"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
            <div className="absolute right-6 bottom-6 flex items-center gap-2">
              <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">支持长文本分析</span>
              <div className="w-8 h-8 rounded-full bg-slate-900/5 flex items-center justify-center">
                <Search size={14} className="text-slate-400" />
              </div>
            </div>
          </div>
          
          <button 
            onClick={handleAnalyze}
            disabled={loading || !description}
            className={`w-full py-5 rounded-3xl font-bold flex items-center justify-center gap-3 transition-all transform active:scale-[0.98] ${
              loading 
              ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
              : 'bg-slate-900 text-white hover:bg-slate-800 hover:shadow-2xl shadow-slate-200'
            }`}
          >
            {loading ? (
              <>
                <div className="w-6 h-6 border-3 border-slate-300 border-t-slate-800 rounded-full animate-spin"></div>
                正在深度拆解 DNA...
              </>
            ) : (
              <>
                <Zap size={20} className="fill-amber-400 text-amber-400" />
                立即执行分析
              </>
            )}
          </button>
        </div>
      </div>

      {analysis && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="lg:col-span-2 space-y-6">
            <div className="liquid-glass p-6 md:p-8 rounded-[2.5rem] relative">
              <div className="flex items-center justify-between mb-8">
                <h3 className="font-bold text-slate-800 flex items-center gap-2">核心内容维度</h3>
                <BarChart3 size={18} className="text-blue-500" />
              </div>
              
              <div className="grid grid-cols-2 gap-4 md:gap-6 mb-8">
                <div className="p-6 rounded-3xl bg-gradient-to-br from-blue-500/10 to-indigo-500/10 border border-white/40 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest block mb-2">前3秒钩子</span>
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-black text-slate-800">{analysis.first3sHookScore}</span>
                      <span className="text-sm font-bold text-slate-400">/10</span>
                    </div>
                  </div>
                  <div className="mt-4 h-1.5 w-full bg-blue-100 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 rounded-full" style={{width: `${analysis.first3sHookScore * 10}%`}}></div>
                  </div>
                </div>
                
                <div className="p-6 rounded-3xl bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-white/40 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest block mb-2">内容密度</span>
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-black text-slate-800">{analysis.infoDensity}</span>
                      <span className="text-sm font-bold text-slate-400">/10</span>
                    </div>
                  </div>
                  <div className="mt-4 h-1.5 w-full bg-emerald-100 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{width: `${analysis.infoDensity * 10}%`}}></div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mb-3 px-2">脚本逻辑链路</h4>
                  <div className="p-5 bg-white/40 rounded-3xl border border-white/20 text-slate-700 leading-relaxed text-sm md:text-base">
                    {analysis.scriptStructure}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mb-3 px-2">流量转化锚点</h4>
                  <div className="p-5 bg-amber-500/10 rounded-3xl border border-amber-200/30 text-slate-700 italic text-sm md:text-base">
                    "{analysis.conversionStrategy}"
                  </div>
                </div>

                {analysis.sources && analysis.sources.length > 0 && (
                  <div className="pt-4 border-t border-white/20">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mb-3 px-2">参考信源</h4>
                    <div className="flex flex-wrap gap-2">
                      {analysis.sources.map((source, i) => (
                        <a 
                          key={i} 
                          href={source.uri} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 p-3 bg-white/60 hover:bg-white rounded-2xl text-[10px] md:text-xs text-slate-600 transition-all border border-white/40 shadow-sm"
                        >
                          <ExternalLink size={12} className="text-blue-500" />
                          <span className="max-w-[120px] md:max-w-[200px] truncate font-medium">{source.title || source.uri}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="liquid-glass p-6 rounded-[2.5rem]">
              <h3 className="font-bold text-slate-800 mb-5 flex items-center gap-2 text-sm">
                <Video size={16} className="text-blue-500" />
                制作细节建议
              </h3>
              <div className="space-y-6">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase mb-3 tracking-widest">画面关键词</p>
                  <div className="flex flex-wrap gap-2">
                    {analysis.keyVisuals.map((v, i) => (
                      <span key={i} className="text-xs px-3 py-2 bg-blue-500/5 text-blue-700 rounded-2xl border border-blue-500/10 font-medium">
                        {v}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase mb-3 tracking-widest">BGM 风格</p>
                  <div className="p-4 bg-indigo-500/5 rounded-2xl text-xs text-indigo-700 font-bold flex items-center gap-3 border border-indigo-500/10">
                    <div className="w-8 h-8 rounded-xl bg-indigo-500 text-white flex items-center justify-center shadow-lg shadow-indigo-500/20">
                      <Music size={14} />
                    </div>
                    {analysis.musicStyle}
                  </div>
                </div>
              </div>
            </div>

            <div className="liquid-glass-dark p-6 rounded-[2.5rem] text-white">
              <h3 className="font-bold mb-5 flex items-center gap-2 text-sm">
                <Hash size={16} className="text-blue-400" />
                爆款标签矩阵
              </h3>
              <div className="flex flex-wrap gap-2">
                {analysis.hotTags.map((tag, i) => (
                  <span key={i} className="text-[10px] px-3 py-2 bg-white/10 hover:bg-white/20 transition-all rounded-xl border border-white/5 cursor-pointer font-bold">
                    #{tag}
                  </span>
                ))}
              </div>
              <div className="mt-8 p-4 bg-white/5 rounded-2xl border border-white/5 text-[10px] text-slate-400 italic leading-relaxed">
                提示：标签建议采取“2热点 + 1类目 + 1品牌”的组合策略，针对苹果与安卓用户流量进行切分。
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContentAnalyzer;
