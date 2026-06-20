import React from 'react';
import { Landmark, TrendingUp, Flame, BarChart3, Eye, Sparkles } from 'lucide-react';

interface NicheItem {
  rank: number;
  badgeBg: string;
  title: string;
  icon: React.ComponentType<any>;
  description: string;
  cpm: string;
  scalability: string;
  competition: string;
  ideas: string[];
}

export default function NichePickerTab() {
  const niches: NicheItem[] = [
    {
      rank: 1,
      badgeBg: 'bg-[#f4511e]', // bright orange
      title: 'Financial History / Economic Collapses',
      icon: Landmark,
      description: 'Historic market crashes, economic collapses, rise and fall of currencies. Combines storytelling with finance — high CPM and binge-worthy watch time.',
      cpm: '$12 – $30',
      scalability: 'Very High',
      competition: 'Medium',
      ideas: [
        '"How the 2008 crash actually happened"',
        '"The country that printed too much money"',
        '"Why the Dutch went bankrupt over tulips"'
      ]
    },
    {
      rank: 2,
      badgeBg: 'bg-[#0288d1]', // sky blue
      title: 'Personal Finance / Investing',
      icon: BarChart3,
      description: 'Stock market, crypto cycles, budgeting tips, economic breakdowns. Premium audience with high buying intent.',
      cpm: '$20 – $50',
      scalability: 'High',
      competition: 'High',
      ideas: [
        '"How I\'d invest $10K in 2026"',
        '"Bitcoin halving: what happens next"',
        '"The 50/30/20 rule is dead — do this instead"'
      ]
    },
    {
      rank: 3,
      badgeBg: 'bg-[#7c4dff]', // solid purple
      title: 'Story-Based Documentaries',
      icon: Eye,
      description: 'Business failures, dark history, true crime, geopolitics. Massive view potential — algorithm loves high-retention storytelling.',
      cpm: '$5 – $15',
      scalability: 'Very High',
      competition: 'Medium',
      ideas: [
        '"Why Argentina went from rich to poor"',
        '"The $65 billion fraud nobody talks about"',
        '"How one mistake destroyed this empire"'
      ]
    },
    {
      rank: 4,
      badgeBg: 'bg-[#ff3d00]', // rich coral red
      title: 'Health & Self-Improvement (Male-focused)',
      icon: Flame,
      description: 'Testosterone, sleep optimization, dopamine detox, discipline content. Huge demand with strong supplement and product affiliates.',
      cpm: '$10 – $25',
      scalability: 'High',
      competition: 'Medium',
      ideas: [
        '"How dopamine detox actually rewires your brain"',
        '"The 3 sleep hacks that cured my chronic fatigue"',
        '"Why modern comfort is slowly destroying you"'
      ]
    }
  ];

  return (
    <div className="space-y-5 py-2 animate-fade-in max-w-7xl mx-auto">
      {niches.map((niche) => {
        const Icon = niche.icon;
        return (
          <div
            key={niche.rank}
            className="bg-[#121214] border border-[#1f1f23] rounded-xl p-6 flex flex-col md:flex-row items-start gap-5 transition-all duration-300 hover:border-[#2f2f35]"
          >
            {/* Rank badge */}
            <div className={`h-11 w-11 shrink-0 flex items-center justify-center rounded-xl text-white font-extrabold text-base tracking-tight ${niche.badgeBg} shadow-md`}>
              #{niche.rank}
            </div>

            {/* Content main */}
            <div className="flex-1 space-y-3.5 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-lg font-bold text-white tracking-tight leading-tight">
                  {niche.title}
                </h3>
                <Icon className="h-4.5 w-4.5 text-slate-500/80 stroke-[1.5] self-center shrink-0" />
              </div>

              <p className="text-slate-400 text-sm leading-relaxed max-w-5xl">
                {niche.description}
              </p>

              {/* Status Metrics row */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 font-sans text-xs">
                {/* CPM */}
                <div className="flex items-center gap-1.5">
                  <span className="text-[#2ecc71] font-bold text-sm select-none">$</span>
                  <span className="text-slate-400 font-medium uppercase tracking-wider text-[11px]">CPM:</span>
                  <span className="text-white font-bold ml-0.5">{niche.cpm}</span>
                </div>

                {/* Scalability */}
                <div className="flex items-center gap-1.5">
                  <TrendingUp className="h-3.5 w-3.5 text-sky-400 stroke-[2]" />
                  <span className="text-slate-400 font-medium uppercase tracking-wider text-[11px]">Scalability:</span>
                  <span className="text-white font-bold ml-0.5">{niche.scalability}</span>
                </div>

                {/* Competition */}
                <div className="flex items-center gap-1.5">
                  <Flame className="h-3.5 w-3.5 text-orange-400 stroke-[2]" />
                  <span className="text-slate-400 font-medium uppercase tracking-wider text-[11px]">Competition:</span>
                  <span className="text-white font-bold ml-0.5">{niche.competition}</span>
                </div>
              </div>

              {/* Example Video Ideas section */}
              <div className="space-y-2 pt-1.5">
                <span className="block text-[10px] font-bold text-slate-500 dark:text-slate-500 tracking-wider uppercase">
                  Example Video Ideas
                </span>
                <div className="flex flex-wrap gap-2">
                  {niche.ideas.map((idea, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        // Copy item text cleanly on click for rich interactivity!
                        navigator.clipboard.writeText(idea.replace(/^"|"$/g, ''));
                        alert(`Copied idea concept: ${idea}`);
                      }}
                      className="px-3.5 py-1.5 text-xs text-slate-300 font-medium tracking-wide bg-[#1e1e22]/50 hover:bg-[#1a1a1f] border border-[#2f2f35]/50 hover:border-[#e50914] rounded-full transition-all text-left max-w-full truncate"
                      title="Click to copy concept"
                    >
                      {idea}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
