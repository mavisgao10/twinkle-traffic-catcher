
import React from 'react';
import { 
  LayoutDashboard, 
  Database, 
  Search, 
  Video, 
  TrendingUp,
  Settings,
  HelpCircle,
  ShieldAlert,
  Users,
  Globe
} from 'lucide-react';
import { ViewState, User, UserRole } from '../types';

interface SidebarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
  currentUser: User;
  onRoleSwitch: (role: UserRole) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView, currentUser, onRoleSwitch }) => {
  const navItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: '当日爆款', roles: [UserRole.SUPER_ADMIN, UserRole.MANAGER, UserRole.USER] },
    { id: 'hotlist', icon: Globe, label: '全网热点', roles: [UserRole.SUPER_ADMIN, UserRole.MANAGER, UserRole.USER] },
    { id: 'products', icon: Database, label: '产品资产库', roles: [UserRole.SUPER_ADMIN, UserRole.MANAGER] },
    { id: 'analysis', icon: Search, label: '实时解构', roles: [UserRole.SUPER_ADMIN, UserRole.MANAGER, UserRole.USER] },
    { id: 'generator', icon: Video, label: '高产生成器', roles: [UserRole.SUPER_ADMIN, UserRole.MANAGER, UserRole.USER] },
    { id: 'users', icon: Users, label: '权限设置', roles: [UserRole.SUPER_ADMIN] },
  ];

  const visibleNavItems = navItems.filter(item => item.roles.includes(currentUser.role));

  const roleLabels = {
    [UserRole.SUPER_ADMIN]: '1级管理员',
    [UserRole.MANAGER]: '2级管理员',
    [UserRole.USER]: '普通用户'
  };

  return (
    <div className="w-full h-full liquid-glass-dark text-white flex flex-col p-6 border-r border-white/5">
      <div className="hidden lg:flex items-center gap-3 mb-10 px-2">
        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center font-black text-2xl shadow-xl shadow-blue-500/20 border border-white/20">T</div>
        <div>
          <span className="text-lg font-bold tracking-tight block leading-tight">Twinkle</span>
          <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">爆款策略库</span>
        </div>
      </div>
      
      <nav className="flex-1 space-y-2">
        {visibleNavItems.map((item) => {
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setView(item.id as ViewState)}
              className={`w-full flex items-center gap-3 px-4 py-4 rounded-2xl transition-all duration-300 relative group ${
                isActive 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30 border border-white/20' 
                : 'text-slate-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <item.icon size={20} className={`${isActive ? 'scale-110' : 'group-hover:scale-110'} transition-transform`} />
              <span className="font-semibold text-sm">{item.label}</span>
              {isActive && (
                <div className="absolute left-0 w-1 h-6 bg-white rounded-full translate-x-[-12px]"></div>
              )}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto space-y-4 pt-6 border-t border-white/5">
        {/* Role Switcher for Demo */}
        <div className="p-3 bg-white/5 rounded-2xl border border-white/5 space-y-2">
           <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest px-1 flex items-center gap-2">
             <ShieldAlert size={10} /> 调试: 角色切换
           </p>
           <div className="grid grid-cols-1 gap-1">
              {Object.values(UserRole).map(role => (
                <button 
                  key={role}
                  onClick={() => onRoleSwitch(role)}
                  className={`text-left px-2 py-1.5 rounded-lg text-[10px] font-bold transition-all ${currentUser.role === role ? 'bg-blue-600/20 text-blue-400' : 'text-slate-500 hover:bg-white/5'}`}
                >
                  {roleLabels[role]}
                </button>
              ))}
           </div>
        </div>

        <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
          <div className="flex items-center gap-3">
            <img src={currentUser.avatar} className="w-8 h-8 rounded-full border border-white/10" alt="" />
            <div className="flex-1 overflow-hidden">
              <p className="text-[11px] font-bold truncate">{currentUser.name}</p>
              <p className="text-[9px] text-blue-400 font-bold truncate">{roleLabels[currentUser.role]}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
