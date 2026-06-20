import React, { useState } from 'react';
import { 
  TrendingUp, BookOpen, MessageSquare, Zap, Globe, Sparkles, 
  Plus, Search, Trash2, ClipboardList, Check, Copy, ChevronRight, 
  Info, Lightbulb, Bookmark, ArrowRight, Share2, Play
} from 'lucide-react';
import { useApp } from '../context/AppContext';

interface VideoIdea {
  id: string;
  title: string;
  hook: string;
  description: string;
  subtitles: string[];
  style: string;
  niche: string;
  audience: string;
  ctrJustification: string;
  estimatedCpc: string;
  saved: boolean;
}

export default function IdeationTab() {
  const { addActivityLog, consumeCredit, stats } = useApp();
  const [activeSubTab, setActiveSubTab] = useState<'create' | 'library'>('create');
  
  // Form values
  const [niche, setNiche] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('Educational');
  const [webResearch, setWebResearch] = useState(false);

  // Lists
  const [generatedIdeas, setGeneratedIdeas] = useState<VideoIdea[]>([]);
  const [savedIdeas, setSavedIdeas] = useState<VideoIdea[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Styles cards config
  const stylesList = [
    { name: 'Trending & Timely', desc: 'Current trends and hot topics', icon: TrendingUp },
    { name: 'Evergreen Content', desc: 'Timeless, always-relevant ideas', icon: BookOpen },
    { name: 'Controversial Takes', desc: 'Debate-worthy, contrarian angles', icon: MessageSquare },
    { name: 'Educational', desc: 'How-to and explainer content', icon: Zap },
  ];

  // Credit calculation
  const baseCost = 0.03;
  const webResearchCost = 0.08;
  const totalCost = Number((baseCost + (webResearch ? webResearchCost : 0)).toFixed(2));

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!niche.trim()) {
      alert('Please enter your niche or topic area first.');
      return;
    }

    setIsGenerating(true);
    setGeneratedIdeas([]);

    // Consume credits (or bypass in demo mode if credits is 0)
    const success = consumeCredit(totalCost);
    
    setTimeout(() => {
      // Create high quality ideas tailored to input niche
      const query = niche.toLowerCase();
      let nicheCategory = 'General';
      if (query.includes('finance') || query.includes('money') || query.includes('crypto') || query.includes('investing')) {
        nicheCategory = 'Finance';
      } else if (query.includes('game') || query.includes('gaming') || query.includes('minecraft') || query.includes('play')) {
        nicheCategory = 'Gaming';
      } else if (query.includes('fit') || query.includes('fitness') || query.includes('gym') || query.includes('weight') || query.includes('health')) {
        nicheCategory = 'Fitness';
      } else if (query.includes('tech') || query.includes('coding') || query.includes('software') || query.includes('ai') || query.includes('gadgets')) {
        nicheCategory = 'Tech';
      } else if (query.includes('cook') || query.includes('recipe') || query.includes('food') || query.includes('kitchen')) {
        nicheCategory = 'Cooking';
      }

      const templates: Record<string, Array<{title: string, hook: string, description: string, subtitles: string[], ctrJustification: string, estimatedCpc: string}>> = {
        Finance: [
          {
            title: "Why 99% of Investors Fail in the First 12 Months (And How to Be the 1%)",
            hook: "A close-up of a glass breaking with text 'The 1% Secret'. We start by proving why traditional index funds are currently leaking money.",
            description: "A comprehensive breakdown of risk psychology, market traps, and structural macro-economics tailored to beginner investors who lose money under volatile cycles.",
            subtitles: ["The 1% Mindset Shift", "The Silent Inflation Trap", "The 3-Step Scaling Rule"],
            ctrJustification: "Leverages high curiosity-gap negation ('Fail in First 12 Months') paired with actionable superiority ('Be the 1%').",
            estimatedCpc: "$8.40 High CPM"
          },
          {
            title: "I Lived on $5 a Day in the Most Expensive City (Here's the spreadsheet)",
            hook: "Looking directly at the camera while holding an empty coffee cup outside of an expensive luxury coffee house. Splitting the screen with actual Excel logs.",
            description: "An interactive, highly engaging personal challenge that acts as both extreme budgeting education and entertaining lifestyle analysis.",
            subtitles: ["The $5 Challenge Parameters", "Hacking Travel & Meal Preps", "What I Learned About Modern Wealth"],
            ctrJustification: "Combines personal-challenge framing (highly viral on YouTube) with proof-based assets ('Here's the spreadsheet').",
            estimatedCpc: "$7.20 Medium CPM"
          },
          {
            title: "How to Build a $10,000/Month Passive Stream (With Zero Capital)",
            hook: "A visual diagram drawing out how sweat equity transfers to digital intellectual property assets. High contrast background.",
            description: "An educational guide focused on creating system-based side hustles such as micro-SaaS, newsletters, and programmatic content engines.",
            subtitles: ["Understanding Sweat-Equity", "Choosing Your Infinite Leverage", "Automation Routine Walkthrough"],
            ctrJustification: "Targeted to high CPM keywords while giving actionable zero-risk answers that reduce barrier-to-entry.",
            estimatedCpc: "$12.50 Premium CPM"
          }
        ],
        Gaming: [
          {
            title: "Can You Beat This Game with Only Starter Gear?",
            hook: "A loud timer counting down on screen, with a split screenshot showing a level 1 wooden sword going head-to-head against a legendary final-stage boss.",
            description: "An extreme gaming challenge showing detailed pacing, level navigation strategies, and expert gear-bypass techniques that keep the viewer hooked to the end.",
            subtitles: ["The Wooden Sword Protocol", "Boss Encounter #1 Hacking", "The Impossible Finale Trial"],
            ctrJustification: "Classic challenge format which creates intense suspense. Extremely high relative retention rate.",
            estimatedCpc: "$1.80 Low-to-Medium CPM"
          },
          {
            title: "The Genius Design Secret Behind YouTube's Most Popular Game",
            hook: "Overlay showing pixelated artwork with high contrast lines drawing viewer's focus to the subconscious gameplay loops that induce dopamine.",
            description: "A video essay breaking down standard retention loops, addictive level layouts, and game-development psychological hacks used to keep gamers online.",
            subtitles: ["The Dopamine Loop Hook", "Silent UX Guide Patterns", "Why This Game Never Dies"],
            ctrJustification: "Video essay framing that caters to both game developers and passionate gamer sub-niche fans.",
            estimatedCpc: "$3.50 Medium CPM"
          }
        ],
        Fitness: [
          {
            title: "I Tried a Navy SEAL's Routine for 30 Days (Real Physical Changes)",
            hook: "A high-contrast side-by-side photo comparison of Day 1 vs Day 30 weight changes, styled with a timer stamp.",
            description: "A dynamic, visual, highly authentic logging challenge where we test discipline rules, morning mental routines, and standard Navy SEAL fitness standards.",
            subtitles: ["The 4:30 AM Awakening Daily", "The Core Workout Suite Breakdown", "30-Day Physiological Metric Comparison"],
            ctrJustification: "High-authority validation ('Navy SEAL') paired with high-curiosity lifestyle challenge output ('Physical Changes').",
            estimatedCpc: "$4.10 Medium CPM"
          },
          {
            title: "The 3 Dumbbell Mistakes Ruining Your Progress",
            hook: "A red 'X' over a bad posture alignment angle, juxtaposed with a green checkmark over the perfect form.",
            description: "A fast-paced, highly corrective guide showing form errors that limit joint efficiency, slow muscle adaptation, and result in injuries.",
            subtitles: ["The Hyper-Extension Trap", "The Momentum Lie", "Perfect Symmetrical Loading Rule"],
            ctrJustification: "Correctional and educational. Uses strong negative framing ('Ruining Your Progress') to hook people instantly.",
            estimatedCpc: "$5.80 High CPM"
          }
        ],
        Tech: [
          {
            title: "How I Built a Faceless YouTube Tool in 24 Hours Using AI",
            hook: "A visual timeline dragging a repository directly into a live production domain with a fast-coded preview screenshot.",
            description: "A high-fidelity developer/creator guide showing step-by-step API integration, layout formatting, and prompt engineering tactics.",
            subtitles: ["Setting Up the Server Architecture", "Wiring Up the Gemini API Wrapper", "Launching Live in Under 24 Hours"],
            ctrJustification: "Combines fast-build challenge with hot AI tooling keywords ('AI', 'Gemini API', 'built in 24 hours').",
            estimatedCpc: "$9.65 Premium CPM"
          },
          {
            title: "The Silent Tech Crash of 2026: What Nobody is Telling You",
            hook: "A graph showing major service lay-offs with a glowing caution symbol overlaying modern workspace monitors.",
            description: "A calculated tech-industry editorial predicting changes in global software salaries, developer saturation, AI agents deployment, and how to stay relevant.",
            subtitles: ["The AI Ingress Metric", "Which Jobs Are Truly Safe?", "The 'Product Engineer' Pivot Guide"],
            ctrJustification: "Contrarian angle that taps into systemic industry fears and offers a concrete roadmap ahead.",
            estimatedCpc: "$8.50 High CPM"
          },
          {
            title: "Why Modern Software is Bloated (And How to Fix It)",
            hook: "Comparing memory footprint of a 1995 client program vs a modern electron app that consumes 2GB of RAM to chat.",
            description: "A highly analytical, educational video essay detailing low-level compilation, modern framework overheads, and true lightweight system patterns.",
            subtitles: ["The Rise of the Electron Blanket", "Compiling for Absolute Performance", "The Clean Coding Manifesto"],
            ctrJustification: "Taps into developer tech-frustrations. Highly shareable in tech circles, Reddit, and Hacker News.",
            estimatedCpc: "$6.20 Medium-to-High CPM"
          }
        ],
        Cooking: [
          {
            title: "Hacking the Fast Food Secret Menu (At Home & 10x Better)",
            hook: "Holding a pristine homemade crispy sandwich next to a soggy retail box. Extreme close up showing crispiness.",
            description: "Cooking experiment that reverse-engineers major fast-food seasoning recipes safely and presents a healthier, cheaper gourmet blueprint.",
            subtitles: ["Hacking the Seasoning Blend", "The Perfect Crust Formula", "Cost & Nutrition Analysis Battle"],
            ctrJustification: "Leverages a highly recognized commodity brand against an elite homemade custom alternative.",
            estimatedCpc: "$3.80 Medium CPM"
          },
          {
            title: "Are You Ruining Your Stainless Steel Pans? (Watch this first!)",
            hook: "Water drop bouncing around on a hot pan indicating correct Leydenfrost effect vs oil smoking instantly on incorrect heat.",
            description: "Educational science kitchen guide about thermal dynamics, pan selection, clean up tricks, and the physics of food sticking.",
            subtitles: ["The Leydenfrost Thermal Handoff", "Seasoning vs Cleaning stainless steel", "How to Never Stick Meat Again"],
            ctrJustification: "Addresses a very common household cooking nightmare with physical science proof right in the beginning.",
            estimatedCpc: "$4.95 High Cooking CPM"
          }
        ],
        General: [
          {
            title: `The 5-Step Formula to Master ${niche} in 2026`,
            hook: `A progress chart with an arrow surging upward labeled with '${niche} Masterplan'. High-contrast typography.`,
            description: `A masterclass format breaking down the modern roadmap for ${niche}. Ideal for people who lack a unified structure and desire high performance.`,
            subtitles: ["Phase 1: Clear the Decks", "The Progression Multiplier", "Daily Habits of Elite Practitioners"],
            ctrJustification: "Calculated layout designed for modern recommendations feed click-through rates.",
            estimatedCpc: "$4.50 Medium CPM"
          },
          {
            title: `Why Most People Fail with ${niche} (And the Hidden Fix)`,
            hook: `Splitting screen between a frustrated researcher and a structured automated dashboard focused on ${niche}.`,
            description: `Contrarian analysis revealing why conventional books and courses about ${niche} are outdated, providing a robust, modern alternative system.`,
            subtitles: ["The Outdated Tutorial Trap", "Hacking the Feed Loop", "Building an Infinite Action Plan"],
            ctrJustification: "Negation curiosity-gap paired with proprietary solutions. Fast retention scaling.",
            estimatedCpc: "$5.10 Medium-to-High CPM"
          }
        ]
      };

      const customCategoryTemplates = templates[nicheCategory];
      const result: VideoIdea[] = customCategoryTemplates.map((t, idx) => ({
        id: `idea-${Date.now()}-${idx}`,
        title: t.title,
        hook: t.hook,
        description: t.description,
        subtitles: t.subtitles,
        style: selectedStyle,
        niche: niche,
        audience: 'Passionate enthusiasts seeking high value',
        ctrJustification: t.ctrJustification,
        estimatedCpc: t.estimatedCpc,
        saved: false
      }));

      setGeneratedIdeas(result);
      setIsGenerating(false);
      addActivityLog('ideation' as any, `Discovered Video Concepts`, `Niche: ${niche} • Style: ${selectedStyle}`);
    }, 1200);
  };

  const saveIdea = (idea: VideoIdea) => {
    // Prevent duplicate saves
    if (savedIdeas.some(i => i.title === idea.title)) {
      alert('This idea is already saved to your library!');
      return;
    }

    const updatedIdea = { ...idea, saved: true };
    setSavedIdeas(prev => [updatedIdea, ...prev]);
    
    // Update generated ideas saved check state
    setGeneratedIdeas(prev => prev.map(item => item.id === idea.id ? { ...item, saved: true } : item));
    
    addActivityLog('ideation' as any, `Saved Video Idea`, idea.title);
    alert('Video idea saved to your Library!');
  };

  const unsaveIdea = (id: string, title: string) => {
    setSavedIdeas(prev => prev.filter(item => item.id !== id));
    setGeneratedIdeas(prev => prev.map(item => item.id === id ? { ...item, saved: false } : item));
    addActivityLog('ideation' as any, `Removed Idea`, title);
  };

  const filteredLibrary = savedIdeas.filter(item => {
    const query = searchQuery.toLowerCase();
    return item.title.toLowerCase().includes(query) || 
           item.niche.toLowerCase().includes(query) || 
           item.style.toLowerCase().includes(query) ||
           item.description.toLowerCase().includes(query);
  });

  return (
    <div className="space-y-6 py-2 animate-fade-in max-w-7xl mx-auto text-slate-800 dark:text-slate-100">
      
      {/* Sub tabs line */}
      <div className="flex flex-wrap items-center gap-2 bg-[#121214] border border-[#1f1f23] p-1.5 rounded-xl">
        <button
          onClick={() => setActiveSubTab('create')}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition ${
            activeSubTab === 'create'
              ? 'bg-[#1e1e22] text-white border border-[#2f2f35]'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Sparkles className="h-4 w-4 text-[#e50914]" />
          <span>Create</span>
        </button>

        <button
          onClick={() => setActiveSubTab('library')}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition ${
            activeSubTab === 'library'
              ? 'bg-[#1e1e22] text-white border border-[#2f2f35]'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <ClipboardList className="h-4 w-4" />
          <span>Library ({savedIdeas.length})</span>
        </button>
      </div>

      {activeSubTab === 'create' ? (
        <div className="space-y-6">
          
          {/* Main generator block */}
          <form onSubmit={handleGenerate} className="bg-[#121214] border border-[#1f1f23] p-6 rounded-xl space-y-5">
            
            {/* Input Niche */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">What's your niche or topic area?</label>
              <input
                type="text"
                required
                value={niche}
                onChange={e => setNiche(e.target.value)}
                placeholder="e.g., Personal finance, Gaming, Fitness, Tech reviews, Cooking..."
                className="w-full p-3 bg-[#09090b] border border-[#1f1f23] rounded-xl text-xs text-white placeholder-slate-600 focus:outline-none focus:border-[#e50914]"
              />
            </div>

            {/* Content Style Selector */}
            <div className="space-y-2">
              <span className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider">Content Style</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {stylesList.map((item) => {
                  const Icon = item.icon;
                  const isSelected = selectedStyle === item.name;
                  return (
                    <div
                      key={item.name}
                      onClick={() => setSelectedStyle(item.name)}
                      className={`p-4 rounded-xl border transition cursor-pointer flex items-start gap-3.5 ${
                        isSelected 
                          ? 'bg-[#e50914]/5 border-[#e50914]' 
                          : 'bg-[#09090b] border-[#1f1f23] hover:border-[#2f2f35]'
                      }`}
                    >
                      <div className={`p-2 rounded-lg ${isSelected ? 'bg-[#e50914] text-white' : 'bg-[#121214] text-slate-400'}`}>
                        <Icon className="h-4.5 w-4.5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-xs text-white">{item.name}</h4>
                        <p className="text-[10px] text-slate-500 mt-0.5 leading-snug">{item.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Web Research Row */}
            <div className="flex items-center justify-between p-4 bg-[#09090b] border border-[#1f1f23] rounded-xl">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-[#121214] text-slate-400 rounded-lg">
                  <Globe className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-white">
                    Web Research <span className="text-[10px] text-[#e50914] font-medium ml-1 bg-[#e50914]/10 px-1.5 py-0.5 rounded">(+0.08 credits)</span>
                  </h4>
                  <p className="text-[10px] text-slate-500 mt-0.5">Search the web for current trends and events</p>
                </div>
              </div>

              {/* IOS Styled Switch */}
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={webResearch}
                  onChange={e => setWebResearch(e.target.checked)}
                  className="sr-only peer" 
                />
                <div className="w-10 h-5.5 bg-[#1e1e22] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[3px] after:left-[3px] after:bg-slate-400 after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#e50914] peer-checked:after:bg-white peer-checked:after:border-transparent"></div>
              </label>
            </div>

            {/* Red Submit Button formatted with dyn Credits */}
            <button
              type="submit"
              disabled={isGenerating}
              className="w-full py-3 bg-[#e50914] hover:bg-[#c40811] disabled:opacity-50 text-white font-extrabold rounded-xl text-xs flex items-center justify-center gap-2 shadow-md transition"
            >
              <Sparkles className={`h-4 w-4 ${isGenerating ? 'animate-spin' : ''}`} />
              <span>{isGenerating ? 'Analyzing niche algorithms...' : `Generate Video Ideas (${totalCost.toFixed(2)} credits)`}</span>
            </button>

          </form>

          {/* Results Block */}
          {generatedIdeas.length > 0 ? (
            <div className="space-y-4 animate-fade-in">
              <div className="flex items-center gap-2 text-slate-400 px-1">
                <Sparkles className="h-4 w-4 text-[#e50914]" />
                <h3 className="font-extrabold text-white text-sm">Discovered Concepts tailored to "{niche}"</h3>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {generatedIdeas.map((idea) => (
                  <div key={idea.id} className="bg-[#121214] border border-[#1f1f23] rounded-xl p-5 hover:border-[#2f2f35] transition relative flex flex-col justify-between space-y-4">
                    <div className="space-y-3.5">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 text-[9px] font-bold bg-[#e50914]/10 text-[#e50914] border border-[#e50914]/20 rounded uppercase tracking-wider">
                            {idea.style}
                          </span>
                          <span className="text-[10px] text-slate-500 font-medium">Niche: {idea.niche}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] px-2 py-0.5 font-bold bg-[#1f1f23] text-emerald-400 rounded-md">
                            {idea.estimatedCpc}
                          </span>
                          <button
                            onClick={() => idea.saved ? unsaveIdea(idea.id, idea.title) : saveIdea(idea)}
                            className={`p-1.5 rounded-lg border transition ${
                              idea.saved 
                                ? 'bg-emerald-950/20 border-emerald-950 text-emerald-400' 
                                : 'bg-[#121214] border-[#1f1f23] text-slate-400 hover:text-white'
                            }`}
                            title={idea.saved ? "Saved" : "Save in Library"}
                          >
                            <Bookmark className="h-4 w-4" />
                          </button>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-black text-white text-sm md:text-base leading-snug tracking-tight">
                          {idea.title}
                        </h4>
                        <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                          {idea.description}
                        </p>
                      </div>

                      {/* Hook section */}
                      <div className="bg-[#09090b] p-3 rounded-xl border border-[#1f1f23]/60">
                        <div className="flex items-center gap-1.5 text-[#e50914]">
                          <Play className="h-3.5 w-3.5 fill-current" />
                          <span className="text-[10px] font-bold uppercase tracking-wider">High Retention Hook Angle</span>
                        </div>
                        <p className="text-xs text-slate-300 mt-1.5 italic font-medium">"{idea.hook}"</p>
                      </div>

                      {/* Sub-chapters outlining */}
                      <div className="space-y-2">
                        <span className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">Chapters Outlining</span>
                        <div className="flex flex-col sm:flex-row gap-2">
                          {idea.subtitles.map((sub, sIdx) => (
                            <div key={sIdx} className="flex-1 p-2 bg-[#1c1c20]/40 border border-[#2f2f35]/20 rounded-lg text-center flex items-center justify-center">
                              <span className="text-[11px] text-white font-semibold font-mono">{sIdx + 1}. {sub}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* CTR focus */}
                      <div className="text-[11px] text-slate-500 bg-[#1e1e22]/20 p-2.5 rounded-lg border border-[#2f2f35]/20 flex items-start gap-2">
                        <Info className="h-3.5 w-3.5 text-sky-400 shrink-0 mt-0.5" />
                        <p className="leading-snug"><span className="font-bold text-slate-400 uppercase tracking-wider text-[9px] mr-1.5">SEO Verdict:</span>{idea.ctrJustification}</p>
                      </div>

                    </div>

                    <div className="flex justify-end pt-2 border-t border-[#1f1f23] gap-2">
                      <button
                        onClick={() => handleCopy(idea.title, idea.id)}
                        className="px-3 py-1.5 bg-[#121214] hover:bg-[#1f1f23] text-slate-400 hover:text-white text-[11px] font-semibold border border-[#1f1f23] rounded-lg transition"
                      >
                        {copiedId === idea.id ? 'Copied Title!' : 'Copy Title'}
                      </button>
                      <button
                        onClick={() => idea.saved ? unsaveIdea(idea.id, idea.title) : saveIdea(idea)}
                        className={`px-3 py-1.5 text-[11px] font-extrabold rounded-lg transition flex items-center gap-1 ${
                          idea.saved
                            ? 'bg-emerald-600 text-white'
                            : 'bg-[#e50914] hover:bg-[#c40811] text-white'
                        }`}
                      >
                        {idea.saved ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span>Saved to Library</span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5" />
                            <span>Save to Library</span>
                          </>
                        )}
                      </button>
                    </div>

                  </div>
                ))}
              </div>
            </div>
          ) : (
            /* Pristine layout matching image exactly */
            !isGenerating && (
              <div className="py-20 flex flex-col items-center justify-center text-center">
                <div className="h-14 w-14 rounded-full bg-[#121214] flex items-center justify-center border border-[#1f1f23] text-slate-700 mb-4 animate-pulse">
                  <Lightbulb className="h-6 w-6 stroke-[1.5]" />
                </div>
                <h4 className="font-black text-white text-base">
                  Find your next viral hit
                </h4>
                <p className="text-slate-400 text-xs mt-1.5 max-w-sm leading-relaxed">
                  Enter your niche above and let AI discover trending, high-potential video ideas that can help grow your channel.
                </p>
              </div>
            )
          )}

        </div>
      ) : (
        /* Library sub-tab */
        <div className="space-y-4">
          
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search your saved ideation portfolio..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-[#121214] border border-[#1f1f23] rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#e50914]"
            />
          </div>

          {filteredLibrary.length === 0 ? (
            <div className="bg-[#121214] border border-[#1f1f23] rounded-xl py-20 px-6 flex flex-col items-center justify-center text-center">
              <Bookmark className="h-12 w-12 text-slate-700 mb-3 stroke-[1.5]" />
              <h4 className="font-bold text-white text-base">
                No saved ideas yet
              </h4>
              <p className="text-slate-400 text-xs mt-1 max-w-sm leading-relaxed">
                Save ideas from the Create tab. Your curated video blueprints and hooks will appear here as reference scripts.
              </p>
              <button
                onClick={() => setActiveSubTab('create')}
                className="mt-6 px-5 py-2.5 bg-[#e50914] hover:bg-[#c40811] text-white text-xs font-bold rounded-xl transition inline-block text-center"
              >
                Go Brainstorm
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {filteredLibrary.map(idea => (
                <div
                  key={idea.id}
                  className="bg-[#121214] border border-[#1f1f23] rounded-xl p-5 hover:border-[#2f2f35] transition relative flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="px-2 py-0.5 text-[9px] font-bold bg-[#1e1e22] text-[#e50914] rounded border border-red-950/40 uppercase tracking-wider">
                          {idea.style}
                        </span>
                        <h4 className="font-extrabold text-white text-base mt-2">
                          {idea.title}
                        </h4>
                        <p className="text-slate-400 text-xs mt-1">Niche area: {idea.niche}</p>
                      </div>
                      <button
                        onClick={() => unsaveIdea(idea.id, idea.title)}
                        className="text-slate-500 hover:text-red-500 transition p-1 rounded-lg"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed font-medium">
                      {idea.description}
                    </p>

                    <div className="bg-[#09090b] p-3 rounded-lg border border-[#1f1f23] space-y-1">
                      <span className="text-[10px] font-bold text-[#e50914] uppercase tracking-wider">Hook Strategy:</span>
                      <p className="text-xs text-slate-400 italic">"{idea.hook}"</p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {idea.subtitles.map((sub, sIdx) => (
                        <span key={sIdx} className="bg-[#09090b] text-slate-400 text-[10px] font-mono px-2 py-0.5 rounded border border-[#1f1f23]">
                          {sIdx + 1}. {sub}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#1f1f23] flex items-center justify-between text-[11px] text-slate-500">
                    <span>Target: {idea.audience}</span>
                    <button
                      onClick={() => handleCopy(idea.title, `copylib-${idea.id}`)}
                      className="text-[#e50914] hover:underline font-bold transition flex items-center gap-1.5"
                    >
                      <span>{copiedId === `copylib-${idea.id}` ? 'Copied!' : 'Copy Script Title'}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

    </div>
  );
}
