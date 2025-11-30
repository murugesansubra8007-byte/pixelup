
import React from 'react';
import { AppRoute, NavItem } from '../types';
import { IconCode, IconQr, IconMap, IconFileText, IconServer, IconUsers, IconPenTool, IconLayoutGrid, IconBriefcase } from './Icons';

interface LayoutProps {
  children: React.ReactNode;
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
}

const NAV_ITEMS: NavItem[] = [
  { id: AppRoute.DASHBOARD, label: 'Dashboard', iconName: 'grid', description: 'Overview' },
  { id: AppRoute.CODE_BUILDER, label: 'AI Code Builder', iconName: 'code', description: 'Generate code snippets' },
  { id: AppRoute.QR_GENERATOR, label: 'QR Generator', iconName: 'qr', description: 'Text to QR Code' },
  { id: AppRoute.ROUTY_MAPS, label: 'Routy Maps', iconName: 'map', description: 'Location Intelligence' },
  { id: AppRoute.INVOICE_GEN, label: 'Invoice Gen', iconName: 'file', description: 'Smart Invoicing' },
  { id: AppRoute.BACKEND_ANALYZER, label: 'Backend Analyzer', iconName: 'server', description: 'Optimize & Secure' },
  { id: AppRoute.TASK_ASSIGNER, label: 'Task Assigner', iconName: 'pen', description: 'For Designers' },
  { id: AppRoute.HR_TEMPLATES, label: 'HR Templates', iconName: 'briefcase', description: 'Documents & Contracts' },
];

const getIcon = (name: string, className?: string) => {
  switch (name) {
    case 'code': return <IconCode className={className} />;
    case 'qr': return <IconQr className={className} />;
    case 'map': return <IconMap className={className} />;
    case 'file': return <IconFileText className={className} />;
    case 'server': return <IconServer className={className} />;
    case 'pen': return <IconPenTool className={className} />;
    case 'briefcase': return <IconBriefcase className={className} />;
    default: return <IconLayoutGrid className={className} />;
  }
};

export const Layout: React.FC<LayoutProps> = ({ children, currentRoute, onNavigate }) => {
  return (
    <div className="flex h-screen bg-slate-50 text-slate-800 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col fixed h-full z-10 shadow-sm">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-md group overflow-hidden">
                 <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 animate-pulse transition-opacity"></div>
                 <span className="font-bold text-lg relative z-10">P</span>
              </div>
              <div>
                <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-600 leading-tight">
                  PixelUp
                </h1>
                <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Atelier Suite</p>
              </div>
            </div>
            <button 
                onClick={() => onNavigate(AppRoute.HOME)}
                className="text-slate-400 hover:text-indigo-600 transition-colors p-1 hover:bg-slate-50 rounded-md"
                title="Back to Home"
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
            </button>
        </div>
        
        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-1 px-3">
            {NAV_ITEMS.map((item) => {
              const isActive = currentRoute === item.id;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => onNavigate(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${
                      isActive 
                        ? 'bg-indigo-50 text-indigo-700 font-medium shadow-sm ring-1 ring-indigo-100' 
                        : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    {getIcon(item.iconName, `w-5 h-5 ${isActive ? 'text-indigo-600' : 'text-slate-400 group-hover:text-slate-600'}`)}
                    <span className="text-sm">{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
        
        <div className="p-4 border-t border-slate-100 bg-slate-50/50">
          <button onClick={() => onNavigate(AppRoute.HOME)} className="flex items-center gap-2 text-xs text-slate-500 hover:text-indigo-600 mb-3 px-2 w-full">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
            Back to Website
          </button>
          <div className="flex items-center gap-3 px-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-400 to-purple-400 text-white flex items-center justify-center text-xs font-bold shadow-md">
              PA
            </div>
            <div>
              <p className="text-sm font-medium text-slate-700">Guest User</p>
              <p className="text-xs text-slate-400">View Mode</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-8 overflow-y-auto bg-slate-50/50">
        <div className="max-w-6xl mx-auto animate-fade-in">
           {children}
        </div>
      </main>
    </div>
  );
};
