
import React, { useState } from 'react';
import { Product, Brand, Category, UserRole } from '../types';
import { Plus, Edit2, Trash2, Search, Filter, Box, X, ShieldAlert } from 'lucide-react';

interface ProductManagerProps {
  products: Product[];
  role: UserRole;
  onAdd: (product: Product) => void;
  onDelete: (id: string) => void;
}

const ProductManager: React.FC<ProductManagerProps> = ({ products, role, onAdd, onDelete }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Level 1 and Level 2 can manage assets
  const canManage = role === UserRole.SUPER_ADMIN || role === UserRole.MANAGER;

  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    brand: Brand.LITTLE_SWAN,
    category: Category.WASHING_MACHINE,
    features: [],
    painPoints: [],
    targetAudience: [],
  });

  const filteredProducts = products.filter(p => 
    p.model.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.series.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 md:space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-800 tracking-tight">产品资产库</h1>
          <p className="text-slate-500 text-sm mt-1">
            {canManage ? '管理员专属维护区域 · 精准型号对齐' : '查看型号功能、痛点、对应人群 (只读模式)'}
          </p>
        </div>
        {canManage && (
          <button 
            onClick={() => setIsAdding(true)}
            className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white px-6 py-3.5 rounded-2xl flex items-center justify-center gap-2 transition-all shadow-xl shadow-blue-500/20 font-bold active:scale-95"
          >
            <Plus size={20} />
            录入新型号
          </button>
        )}
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="搜索品牌、型号或卖点关键字..." 
            className="w-full pl-12 pr-4 py-4 rounded-2xl border border-white/60 liquid-glass focus:outline-none focus:ring-4 focus:ring-blue-100 transition-all font-medium placeholder-slate-400"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="px-6 py-4 border border-white/60 liquid-glass rounded-2xl text-slate-600 hover:bg-white transition-all flex items-center justify-center gap-2 font-bold shadow-sm">
          <Filter size={18} />
          精细筛选
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((p) => (
          <div key={p.id} className="liquid-glass p-6 rounded-[2.5rem] transition-all hover:scale-[1.02] hover:shadow-2xl hover:shadow-blue-500/5 group">
            <div className="flex justify-between items-start mb-6">
              <div className="space-y-2">
                <div className="flex gap-2">
                   <span className="px-2.5 py-1 rounded-lg text-[9px] font-black bg-slate-900 text-white uppercase tracking-widest">
                    {p.brand}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg text-[9px] font-black bg-blue-500/10 text-blue-600 uppercase tracking-widest border border-blue-500/10">
                    {p.category}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-800 leading-tight">
                  {p.series} · {p.model}
                </h3>
              </div>
              {canManage && (
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-2 text-slate-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-all"><Edit2 size={16} /></button>
                  <button onClick={() => onDelete(p.id)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"><Trash2 size={16} /></button>
                </div>
              )}
            </div>
            
            <div className="space-y-6">
              <div className="p-4 bg-white/40 rounded-2xl border border-white/50">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">核心差异化卖点</p>
                <p className="text-sm text-slate-600 leading-relaxed font-medium italic">"{p.sellingPoints}"</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {p.targetAudience.map((aud, i) => (
                  <span key={i} className="text-[10px] font-bold px-3 py-1.5 bg-slate-100/50 text-slate-500 rounded-xl border border-slate-200/30">
                    {aud}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
        
        {canManage && (
          <button 
            onClick={() => setIsAdding(true)}
            className="p-8 rounded-[2.5rem] border-2 border-dashed border-white/60 hover:border-blue-300 hover:bg-blue-50/20 transition-all flex flex-col items-center justify-center gap-4 text-slate-400 group h-full min-h-[250px]"
          >
            <div className="w-14 h-14 bg-white/40 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <Plus size={28} />
            </div>
            <span className="font-bold tracking-tight">快速添加资产</span>
          </button>
        )}
      </div>

      {isAdding && canManage && (
        <div className="fixed inset-0 z-50 p-4 md:p-8 flex items-center justify-center">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={() => setIsAdding(false)}></div>
          <div className="bg-white/80 backdrop-blur-2xl w-full max-w-2xl rounded-[3rem] p-8 shadow-2xl relative border border-white/40 animate-in zoom-in-95 duration-300 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-8">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-blue-600 text-white rounded-xl">
                  <Box size={20} />
                </div>
                <h2 className="text-2xl font-bold text-slate-800 tracking-tight">录入新产品</h2>
              </div>
              <button onClick={() => setIsAdding(false)} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
                <X size={24} className="text-slate-400" />
              </button>
            </div>
            {/* Form Fields ... same as before */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest px-2">所属品牌</label>
                <select className="w-full p-4 border border-slate-200 rounded-2xl bg-white/50 font-bold text-slate-700" value={newProduct.brand} onChange={(e) => setNewProduct({...newProduct, brand: e.target.value as Brand})}>{Object.values(Brand).map(b => <option key={b} value={b}>{b}</option>)}</select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest px-2">产品类目</label>
                <select className="w-full p-4 border border-slate-200 rounded-2xl bg-white/50 font-bold text-slate-700" value={newProduct.category} onChange={(e) => setNewProduct({...newProduct, category: e.target.value as Category})}>{Object.values(Category).map(c => <option key={c} value={c}>{c}</option>)}</select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest px-2">系列名称</label>
                <input type="text" placeholder="如：水魔方" className="w-full p-4 border border-slate-200 rounded-2xl bg-white/50 font-bold text-slate-700" onChange={(e) => setNewProduct({...newProduct, series: e.target.value})} />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest px-2">精确型号</label>
                <input type="text" placeholder="如：TG100V88..." className="w-full p-4 border border-slate-200 rounded-2xl bg-white/50 font-bold text-slate-700" onChange={(e) => setNewProduct({...newProduct, model: e.target.value})} />
              </div>
              <div className="col-span-1 md:col-span-2 space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest px-2">核心卖点与差异化逻辑</label>
                <textarea placeholder="这些信息将作为 AI 生成脚本的核心竞争力依据..." className="w-full p-4 border border-slate-200 rounded-2xl bg-white/50 h-32 resize-none font-medium" onChange={(e) => setNewProduct({...newProduct, sellingPoints: e.target.value})} />
              </div>
            </div>
            
            <div className="flex gap-4">
              <button onClick={() => setIsAdding(false)} className="flex-1 py-4 text-slate-500 font-bold hover:bg-slate-100 rounded-2xl transition-all">取消</button>
              <button onClick={() => { if (newProduct.brand && newProduct.model) { onAdd({ ...newProduct as Product, id: Math.random().toString(36).substr(2, 9), features: ['AI控制'], painPoints: ['传统洗衣慢'], targetAudience: ['现代家庭'] }); setIsAdding(false); } }} className="flex-[2] py-4 bg-slate-900 text-white font-bold rounded-2xl hover:bg-slate-800 transition-all shadow-xl active:scale-[0.98]">录入资产</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductManager;
