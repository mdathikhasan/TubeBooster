import React from 'react';
import { useApp } from '../context/AppContext';
import {
  Compass, Eye, Video, Lightbulb, FileText, CheckSquare, Type, Layers,
  Globe, Mic, Image, HelpCircle, CreditCard, Trash2, Settings, LogOut, X, BarChart3, ChevronLeft, Menu
} from 'lucide-react';

export default function Sidebar() {
  const { sidebarOpen, setSidebarOpen, activeTab, setActiveTab, profile, theme } = useApp();

  const menuSections = [
    {
      title: 'RESEARCH & STRATEGY',
      items: [
        { id: 'niche', label: 'Niche Picker', icon: Compass },
        { id: 'competitor', label: 'Competitor Research', icon: Eye },
        { id: 'channel', label: 'Channel Creation', icon: Video },
      ]
    },
    {
      title: 'CONTENT CREATION',
      items: [
        { id: 'ideation', label: 'Ideation', icon: Lightbulb },
        { id: 'scriptwriter', label: 'Scriptwriter', icon: FileText },
        { id: 'proofreader', label: 'Proofreader', icon: CheckSquare },
        { id: 'title', label: 'Title Generator', icon: Type },
        { id: 'series', label: 'Series Generator', icon: Layers },
      ]
    },
    {
      title: 'PRODUCTION',
      items: [
        { id: 'translator', label: 'Translator', icon: Globe },
        { id: 'tts', label: 'Text to Speech', icon: Mic },
        { id: 'thumbnail', label: 'Thumbnail Generator', icon: Image },
        { id: 'video', label: 'Video Generator', icon: Video },
      ]
    }
  ];

  const moreItems = [
    { id: 'support', label: 'Support', icon: HelpCircle },
    { id: 'purchase', label: 'Purchase Credits', icon: CreditCard },
    { id: 'bin', label: 'Bin', icon: Trash2 },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'signout', label: 'Sign Out', icon: LogOut, isRed: true },
  ];

  const renderItem = (item: any) => {
    const Icon = item.icon;
    const isActive = activeTab === item.id;
    return (
      <button
        key={item.id}
        onClick={() => setActiveTab(item.id)}
        className={`w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg transition-all duration-200 ${
          isActive
            ? 'bg-[#e50914] text-white shadow-md'
            : item.isRed
            ? 'text-red-500 hover:bg-rose-50/10 dark:hover:bg-rose-950/20'
            : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60'
        }`}
      >
        <Icon className={`h-[18px] w-[18px] ${isActive ? 'text-white' : item.isRed ? 'text-red-500' : 'text-slate-500 dark:text-slate-400'}`} />
        <span className="font-medium text-left truncate">{item.label}</span>
      </button>
    );
  };

  return (
    <>
      {/* Mobile background backdrop overlay when sidebar is open */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 lg:hidden backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-full w-64 flex-col bg-white dark:bg-[#0c0c0e] border-r border-slate-200 dark:border-slate-800/80 transition-transform duration-300 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Profile info block */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800/60 flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 shrink-0 flex items-center justify-center rounded-lg bg-[#e50914] text-white font-bold text-sm tracking-wider">
                {profile.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-semibold text-sm max-w-[125px] truncate text-slate-800 dark:text-slate-100 leading-tight">
                  {profile.name}
                </span>
                <div className="flex items-center gap-1.5 mt-1">
                  <span className="inline-block p-0.5 rounded bg-red-950/40 text-[#e50914]">
                    <CreditCard className="h-3 w-3" />
                  </span>
                  <span className="text-slate-500 dark:text-slate-400 text-xs font-semibold">
                    {profile.credits} credits
                  </span>
                </div>
              </div>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"
              title="Collapse"
            >
              <ChevronLeft className="h-4 w-4 text-slate-400" />
            </button>
          </div>
        </div>

        {/* Scrollable Navigation section */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-5 custom-scrollbar">
          {/* Main Dashboard item */}
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg transition-all duration-200 ${
              activeTab === 'dashboard'
                ? 'bg-[#e50914] text-white shadow-md font-semibold'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60'
            }`}
          >
            <BarChart3 className="h-[18px] w-[18px]" />
            <span className="text-left font-medium">Dashboard</span>
          </button>

          {menuSections.map((sect) => (
            <div key={sect.title} className="space-y-1">
              <h4 className="text-[10px] font-bold tracking-wider text-slate-400 dark:text-slate-500 px-3 mb-1">
                {sect.title}
              </h4>
              <div className="space-y-0.5">
                {sect.items.map((item) => renderItem(item))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom items */}
        <div className="p-3 border-t border-slate-200 dark:border-slate-800/80 space-y-0.5">
          {moreItems.map((item) => renderItem(item))}
        </div>
      </aside>
    </>
  );
}
