import React from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles, FileText, Image, Mic, Globe, TrendingUp } from 'lucide-react';

interface StatItemProps {
  label: string;
  value: number;
  icon: React.ComponentType<any>;
}

const StatItem: React.FC<StatItemProps> = ({ label, value, icon: Icon }) => {
  return (
    <div className="bg-[#121214] border border-[#1f1f23] rounded-xl p-5 flex flex-col items-start gap-4 transition-all duration-300 hover:border-[#2f2f35]">
      <div className="h-8 w-8 rounded-lg bg-red-950/30 border border-red-900/40 text-[#e50914] flex items-center justify-center">
        <Icon className="h-4 w-4 text-[#e50914]" />
      </div>
      <div>
        <div className="text-3xl font-bold text-white tracking-tight leading-none">
          {value}
        </div>
        <div className="text-sm text-slate-400 mt-2 font-medium tracking-wide">
          {label}
        </div>
      </div>
    </div>
  );
};

export default function CompanionStats() {
  const { stats } = useApp();

  const statisticsList = [
    { label: 'Credits', value: stats.credits, icon: Sparkles },
    { label: 'Scripts', value: stats.scripts, icon: FileText },
    { label: 'Thumbnails', value: stats.thumbnails, icon: Image },
    { label: 'Voiceovers', value: stats.voiceovers, icon: Mic },
    { label: 'Translations', value: stats.translations, icon: Globe },
    { label: 'This Month', value: stats.thisMonth, icon: TrendingUp },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 py-2">
      {statisticsList.map((stat) => (
        <StatItem
          key={stat.label}
          label={stat.label}
          value={stat.value}
          icon={stat.icon}
        />
      ))}
    </div>
  );
}
