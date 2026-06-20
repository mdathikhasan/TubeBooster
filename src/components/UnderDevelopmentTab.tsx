import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles, HelpCircle, ArrowRight, Play, Compass, Key, Settings, TrendingUp, Search } from 'lucide-react';

export default function UnderDevelopmentTab() {
  const { activeTab, addActivityLog, consumeCredit } = useApp();
  const [inputVal, setInputVal] = useState('');
  const [outputVal, setOutputVal] = useState<string | null>(null);

  const getToolData = () => {
    switch (activeTab) {
      case 'niche':
        return {
          title: 'Niche Picker Search Engine',
          placeholder: 'Search keywords, e.g. "Mechanical Keyboard modding"',
          presets: ['Retro tech building', 'Coffee brewing chemistry', 'Sustainable microgreens garden'],
          cost: 10,
          generate: (val: string) => `--- NICHE ANALYSIS REPORT: "${val}" ---\n🎯 Search Volume: 85,000 / mo (High)\n🚧 Competition: 32/100 (Low)\n💲 CPM index: $12.40 (Above average)\n\n🌱 Sub-niche concepts to target:\n1. Custom switches lubrication comparison\n2. Quiet custom keyboard builds for office work\n3. Restoring vintage IBM Model M terminal keyboards`
        };
      case 'competitor':
        return {
          title: 'Competitor Channel Explorer',
          placeholder: 'Enter competitor channel URL or handle, e.g. @TechTipsChannel',
          presets: ['@DesignHacks', '@SoloTravelGuy', '@MathTeacherPro'],
          cost: 15,
          generate: (val: string) => `--- COMPETITOR INSIGHTS ---\nChannel: ${val}\n\n🔥 Highest growing traffic drivers right now:\n1. YouTube Shorts focusing on '10x workflows'\n2. Long-form comparison reviews of free vs paid tools\n\n💡 Opportunity Gap:\nTheir audience frequently remarks about "too fast pacing" - slow down and provide comprehensive checklists in your video layout.`
        };
      case 'title':
        return {
          title: 'A/B SEO Title Optimizer',
          placeholder: 'Enter your raw title idea, e.g. "coding simple app"',
          presets: ['How to learn guitar', 'I built a secret desk setup', 'Cooking healthy Ramen in 5 mins'],
          cost: 5,
          generate: (val: string) => `--- ENGAGEMENT OPTIMIZED TITLES ---\nOriginal concept: ${val}\n\n🏆 Standard high CTR Option:\n"I Built a Web App in 10 Minutes (And It Actually Works!)"\n\n🔥 Curiosity Hook Option:\n"They Said Building Web Apps Was Hard. They Lied."\n\n🧠 Educational Search SEO Option:\n"How to Build a Modern App as a Complete Beginner (Vite + Tailwind Tutorial)"`
        };
      case 'proofreader':
        return {
          title: 'Script Proofreader & Pacing Analyzer',
          placeholder: 'Paste the first paragraph of your draft to scan...',
          presets: ['"Hey guys, today I am going to show you how to code..."'],
          cost: 10,
          generate: (val: string) => `--- PROOFREADER WORKLIST ---\n\n🚨 REDUNDANT INTRO DETECTED:\n"Hey guys, today I am going to show you..."\n👉 Refined: Cut immediately to the point: "Most beginners spend days setting up their workspace. Let's build a ready app in 60 seconds."\n\n📈 Retention prediction score: Increased from 52% to 88%!`
        };
      case 'series':
        return {
          title: 'Automated 5-Part Series Planner',
          placeholder: 'Enter seed topic, e.g. "Learn Docker"',
          presets: ['Smart home automation', 'Copywriting mastery', 'Stock investing 101'],
          cost: 15,
          generate: (val: string) => `--- 5-PART SERIES BluePrint ---\nSeed topic: ${val}\n\nPart 1: The Absolute Minimum You Need to Know (The Hook)\nPart 2: Essential Setups and Secret Pitfalls to Avoid\nPart 3: Building Your First Real Project from Scratch\nPart 4: Expert Tactics They Keep Behind Paywalls\nPart 5: Production Deployment & Scale Automation`
        };
      default:
        return {
          title: 'YouTube Creator Toolkit Premium Module',
          placeholder: 'Provide your prompt...',
          presets: ['General Optimization', 'Engagement Strategy'],
          cost: 5,
          generate: (val: string) => `Successfully configured setup for: ${val}. More layouts coming soon!`
        };
    }
  };

  const tool = getToolData();

  const handleGenerate = (text: string) => {
    if (!text.trim()) return;
    const ok = consumeCredit(tool.cost);
    if (!ok) {
      setOutputVal('Error: Insufficient credits. Please top up in the sidebar!');
      return;
    }
    const res = tool.generate(text);
    setOutputVal(res);
    addActivityLog('ideation' as any, `${activeTab.toUpperCase()}: ${text}`, `Generated outputs using ${tool.cost} credits`);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto py-4 animate-fade-in text-slate-800 dark:text-slate-100">
      <div className="bg-white dark:bg-[#131316] p-6 rounded-2xl border border-slate-200/60 dark:border-slate-800/80 space-y-4">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-[#e50914]" />
          <h2 className="font-bold text-lg text-slate-900 dark:text-white">
            {tool.title}
          </h2>
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400">
          Maximize your workflow strategy instantly. Type your idea or click one of the presets below to generate dynamic reports.
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder={tool.placeholder}
            className="flex-1 p-3 text-sm bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-slate-100 focus:outline-none focus:border-[#e50914]"
          />
          <button
            onClick={() => handleGenerate(inputVal)}
            className="py-3 px-5 text-sm bg-[#e50914] hover:bg-[#c40811] text-white font-bold rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
          >
            <span>Analyze ({tool.cost} Cr)</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-1.5">
          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Example Presets:</span>
          <div className="flex flex-wrap gap-2">
            {tool.presets.map((p) => (
              <button
                key={p}
                onClick={() => {
                  setInputVal(p);
                  handleGenerate(p);
                }}
                className="px-3 py-1 bg-slate-50 dark:bg-slate-950/40 border border-slate-200/50 dark:border-slate-800/60 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-[#e50914] dark:hover:text-red-400 hover:border-[#e50914] dark:hover:border-red-900/30 transition-all"
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {outputVal && (
          <div className="p-4 bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl space-y-2 animate-fade-in font-mono text-xs">
            <span className="text-[10px] font-bold text-[#e50914] dark:text-red-400 tracking-wider uppercase">Results Report:</span>
            <pre className="whitespace-pre-wrap leading-relaxed text-slate-800 dark:text-slate-300 max-h-[300px] overflow-y-auto">
              {outputVal}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
