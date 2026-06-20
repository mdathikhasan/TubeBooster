import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Menu, Sun, Moon, Compass, Eye, Video, Lightbulb, FileText, 
  CheckSquare, Image, Type, Layers, Globe, Mic, CreditCard, Settings, Sparkles
} from 'lucide-react';

export default function Header() {
  const { theme, toggleTheme, sidebarOpen, setSidebarOpen, activeTab, profile } = useApp();

  const getHeaderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return {
          title: `Welcome back, ${profile.name.split(' ')[0]}! 👋`,
          subtitle: "Ready to create amazing content? Here's your dashboard overview.",
        };
      case 'niche':
        return {
          title: "Niche Picker",
          subtitle: "Top niches for faceless YouTube channels",
        };
      case 'competitor':
        return {
          title: "Competitor Research",
          subtitle: "Save and analyze YouTube videos, thumbnails, and channels",
        };
      case 'channel':
        return {
          title: "Channel Creation",
          subtitle: "Generate all the assets you need for your new YouTube channel",
        };
      case 'ideation':
        return {
          title: "AI Ideation",
          subtitle: "Discover viral video topics for your niche",
        };
      case 'scriptwriter':
        return {
          title: "AI Scriptwriter",
          subtitle: "Generate engaging, human-like scripts in seconds",
        };
      case 'proofreader':
        return {
          title: "AI Proofreader",
          subtitle: "Critically analyze and improve your scripts",
        };
      case 'title':
        return {
          title: "YouTube SEO Title Generator",
          subtitle: "Generate high CTR titles engineered to rank in Search and Recommendations.",
        };
      case 'series':
        return {
          title: "Series Planner & Generator",
          subtitle: "Connect multiple video concepts into seamless multi-part series playlists.",
        };
      case 'translator':
        return {
          title: "Global Video Translator",
          subtitle: "Localize your title and script descriptions into over 30 languages.",
        };
      case 'tts':
        return {
          title: "AI Text to Speech Voiceover",
          subtitle: "Synthesize written scripts into natural sounding studio-quality voices.",
        };
      case 'thumbnail':
        return {
          title: "Thumbnail Generator",
          subtitle: "Create eye-catching YouTube thumbnails with AI",
        };
      case 'video':
        return {
          title: "AI Video Scene Outline",
          subtitle: "Convert screenplay pages directly into visual timeline shotlists.",
        };
      case 'purchase':
        return {
          title: "Top-Up Creator Credits",
          subtitle: "Replenish your balance to keep generating scripts, thumbnails, and SEO ideas.",
        };
      case 'settings':
        return {
          title: "Settings & Configuration",
          subtitle: "Manage your API connections, account profile, and language preferences.",
        };
      default:
        return {
          title: "Creator Suite",
          subtitle: "Everything you need to grow your YouTube channel with AI efficiency.",
        };
    }
  };

  const { title, subtitle } = getHeaderContent();

  const getTabIcon = () => {
    switch (activeTab) {
      case 'niche': return Compass;
      case 'competitor': return Eye;
      case 'channel': return Video;
      case 'ideation': return Lightbulb;
      case 'scriptwriter': return FileText;
      case 'proofreader': return CheckSquare;
      case 'thumbnail': return Image;
      case 'title': return Type;
      case 'series': return Layers;
      case 'translator': return Globe;
      case 'tts': return Mic;
      case 'video': return Video;
      case 'purchase': return CreditCard;
      case 'settings': return Settings;
      default: return Sparkles;
    }
  };

  const TabIcon = getTabIcon();
  const isNicheTab = activeTab === 'niche';

  return (
    <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-4">
      <div className="flex items-center gap-3">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="lg:hidden p-2 bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1f1f23] rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3.5">
          <div className="h-11 w-11 shrink-0 flex items-center justify-center rounded-xl bg-[#e50914] text-white shadow-md">
            <TabIcon className="h-5.5 w-5.5 stroke-[2]" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white leading-tight">
              {title}
            </h1>
            <p className="text-sm font-normal text-slate-400 mt-1.5">
              {subtitle}
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3 self-end md:self-auto">
        {isNicheTab && (
          <div className="flex items-center gap-2 bg-[#121214] border border-[#1f1f23] text-white px-4 py-1.5 rounded-full text-xs font-semibold select-none shadow">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse inline-block" />
            <span className="text-slate-200 font-sans tracking-wide">Live Trends</span>
          </div>
        )}

        {/* Sliding theme switch is kept very subtle and elegant */}
        <button
          onClick={toggleTheme}
          className="flex items-center justify-between p-1 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-500"
          aria-label="Toggle Theme"
        >
          {theme === 'dark' ? (
            <div className="flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-semibold rounded-lg bg-black text-amber-400">
              <Sun className="h-3 w-3" />
            </div>
          ) : (
            <div className="flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-semibold rounded-lg bg-white text-slate-800">
              <Moon className="h-3 w-3" />
            </div>
          )}
        </button>
      </div>
    </header>
  );
}
