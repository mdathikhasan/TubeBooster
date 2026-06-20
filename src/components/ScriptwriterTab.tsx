import React, { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, FileText, Music, ClipboardList, Plus, 
  Trash2, Copy, Check, Globe, HelpCircle, Laptop,
  ChevronRight, ArrowRight, Lightbulb, Search, Save,
  Play, Volume2, Edit3, X, RefreshCw, AlertTriangle, CheckCircle2
} from 'lucide-react';
import { useApp } from '../context/AppContext';

interface Script {
  id: string;
  title: string;
  niche: string;
  about: string;
  keyPoints: string[];
  products: string;
  tone: string;
  duration: string;
  content: string;
  wordCount: number;
  createdAt: string;
}

interface CustomTone {
  id: string;
  name: string;
  description: string;
  sampleScript?: string;
}

export default function ScriptwriterTab() {
  const { addActivityLog, consumeCredit, stats, setActiveTab, profile } = useApp();
  
  // Navigation tabs
  const [activeSubTab, setActiveSubTab] = useState<'create' | 'library' | 'tones'>('create');
  
  // Create mode toggle: 'generate' (Generate with AI) vs 'write' (Write Your Own)
  const [creationMode, setCreationMode] = useState<'generate' | 'write'>('generate');

  // List of saved scripts
  const [savedScripts, setSavedScripts] = useState<Script[]>(() => {
    const saved = localStorage.getItem('yt-toolkit-scripts');
    return saved ? JSON.parse(saved) : [];
  });

  // Custom tones states
  const [customTones, setCustomTones] = useState<CustomTone[]>(() => {
    const saved = localStorage.getItem('yt-toolkit-tones');
    return saved ? JSON.parse(saved) : [];
  });

  // Form input states (Generate with AI)
  const [title, setTitle] = useState('');
  const [about, setAbout] = useState('');
  const [webResearch, setWebResearch] = useState(false);
  const [keyPointsString, setKeyPointsString] = useState(
    "Morning routine importance\nTime blocking technique\nThe 2-minute rule for small tasks"
  );
  const [products, setProducts] = useState('');
  const [selectedTone, setSelectedTone] = useState('Engaging & Energetic');
  const [selectedDuration, setSelectedDuration] = useState('Medium (2-3 min)');

  // Form input states (Write Your Own)
  const [writeTitle, setWriteTitle] = useState('');
  const [writeContent, setWriteContent] = useState('');

  // States for generated / active sandbox script
  const [activeScript, setActiveScript] = useState<Script | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationSteps, setGenerationSteps] = useState<string[]>([]);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [copiedScriptId, setCopiedScriptId] = useState<string | null>(null);

  // States for search & expandables in Library
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedScriptId, setExpandedScriptId] = useState<string | null>(null);

  // States for Custom Tone Modal
  const [showAddToneModal, setShowAddToneModal] = useState(false);
  const [newToneName, setNewToneName] = useState('');
  const [newToneDesc, setNewToneDesc] = useState('');
  const [newToneSample, setNewToneSample] = useState('');

  // Local indicators
  const [titleSuggestions, setTitleSuggestions] = useState<string[]>([]);
  const [showTitleSugModal, setShowTitleSugModal] = useState(false);
  const [aiDescribing, setAiDescribing] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Persistent storage synchronizations
  useEffect(() => {
    localStorage.setItem('yt-toolkit-scripts', JSON.stringify(savedScripts));
  }, [savedScripts]);

  useEffect(() => {
    localStorage.setItem('yt-toolkit-tones', JSON.stringify(customTones));
  }, [customTones]);

  // Credit pricing metrics
  const baseCost = 0.03;
  const webResearchCost = 0.08;
  const totalCost = Number((baseCost + (webResearch ? webResearchCost : 0)).toFixed(2));

  // Word Count utility
  const getWordCount = (text: string) => {
    if (!text.trim()) return 0;
    return text.trim().split(/\s+/).length;
  };

  // AI Title Suggestor Helper
  const handleSuggestTitles = () => {
    if (!about.trim() && !title.trim()) {
      alert("Please provide some brief description in 'What's your video about?' or initial Title keywords first!");
      return;
    }
    const seed = about || title;
    let suggestions = [
      `How to Triple Your Productivity in 2026 (The 2-Minute Rule Hack)`,
      `Why 99% of Beginners Fail at This Routine (and the simple fix)`,
      `I Tried Time-Blocking for 30 Days (Here's What Happened to My Focus)`
    ];

    if (seed.toLowerCase().includes('finance') || seed.toLowerCase().includes('money')) {
      suggestions = [
        `How I Built a $10K/Mo Passive Income Stream with ZERO Capital`,
        `The Only Financial Roadmap You Need in 2026 (Step-by-Step)`,
        `Why Traditional Savings Accounts Are Literally Leaking Cash`
      ];
    } else if (seed.toLowerCase().includes('game') || seed.toLowerCase().includes('gaming')) {
      suggestions = [
        `Can You Complete This Speedrun with ONLY Starter Gear?`,
        `The Hidden Dopamine Secret Game Developers Don't Want You to Know`,
        `Why This Forgotten Retro Game is Exploding in 2026`
      ];
    } else if (seed.toLowerCase().includes('fitness') || seed.toLowerCase().includes('gym')) {
      suggestions = [
        `I Tried a Navy SEAL's Routine for 30 Days (Physiology Metrics Inside)`,
        `The 3 Dumbbell Mistakes Ruining Your Progress (Avoid These)`,
        `How to Build Longevity Muscle in 45 Minutes a Week`
      ];
    } else if (seed.toLowerCase().includes('cook') || seed.toLowerCase().includes('food')) {
      suggestions = [
        `Hacking the Fast Food Secret Menu (10x Cheaper & Healthier)`,
        `Are You Ruining Your Stainless Steel Pans? (Watch This Physics Demo)`,
        `The 3-Ingredient Dessert That Blew My Mind`
      ];
    }

    setTitleSuggestions(suggestions);
    setShowTitleSugModal(true);
  };

  // AI Description Generator Helper
  const handleWriteDescriptionWithAI = () => {
    if (!title.trim()) {
      alert("Provide a Video Title first, and AI will generate an optimized video blueprint for you!");
      return;
    }
    setAiDescribing(true);
    setTimeout(() => {
      setAbout(
        `In this video, we will do a massive deep dive on "${title}". The core message is targeting ambitious self-teachers and enthusiasts looking to optimize effort, dodge common psychological pitfalls, and deploy a seamless high-return blueprint. We'll outline practical templates, real-world case studies, and clear next steps.`
      );
      setAiDescribing(false);
    }, 900);
  };

  // Main custom tone addition
  const handleAddCustomTone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newToneName.trim() || !newToneDesc.trim()) return;

    const newTone: CustomTone = {
      id: `tone-${Date.now()}`,
      name: newToneName.trim(),
      description: newToneDesc.trim(),
      sampleScript: newToneSample.trim()
    };

    setCustomTones(prev => [...prev, newTone]);
    setSelectedTone(newTone.name); // Select the added tone immediately
    
    // Reset fields & close
    setNewToneName('');
    setNewToneDesc('');
    setNewToneSample('');
    setShowAddToneModal(false);
    
    addActivityLog('script' as any, `Created Custom Tone`, newTone.name);
    alert(`"${newTone.name}" is now saved! You can select it in the Create form dropdown.`);
  };

  const handleDeleteTone = (id: string, name: string) => {
    if (confirm(`Do you want to delete the tone style "${name}"?`)) {
      setCustomTones(prev => prev.filter(t => t.id !== id));
      if (selectedTone === name) {
        setSelectedTone('Engaging & Energetic');
      }
    }
  };

  // Sequence script generator
  const handleGenerateScript = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      alert('Please provide a Video Title.');
      return;
    }

    setIsGenerating(true);
    setCurrentStepIndex(0);
    setGenerationSteps([
      "Initializing AI models & analyzing theme algorithms...",
      "Extracting contextual details from niche criteria...",
      webResearch ? "Running real-time web crawlers on active web directories (+0.08 credits)..." : "Retrieving local YouTube SEO parameters...",
      "Weaving cover points dynamically into conversational paragraphs...",
      "Embedding non-intrusive brand products placement...",
      "Polishing content script length, word density and high CTR hooks...",
      "Rendering final full high-retention video script..."
    ]);

    // Simulating sequence steps
    const stepInterval = setInterval(() => {
      setCurrentStepIndex(prev => {
        if (prev >= 6) {
          clearInterval(stepInterval);
          return prev;
        }
        return prev + 1;
      });
    }, 700);

    setTimeout(() => {
      // Consume credit with demo safety fallback
      consumeCredit(totalCost);

      // Core content generation engine mapping inputs
      const paragraphs = keyPointsString.split('\n').filter(p => p.trim());
      const pointBullets = paragraphs.length > 0 ? paragraphs : ['Introduction & Context', 'Technical Hack Breakdown', 'Practical Live Demo'];
      const productNote = products.trim() ? `[SPONSOR CORNER: Check out ${products} via my bio link for a special offer!]` : `Don't forget to like, subscribe and grab my free templates in the description below!`;

      // Word count parameter
      const countTarget = selectedDuration.includes('Short') ? 160 : selectedDuration.includes('Medium') ? 450 : 920;

      const generatedText = `[VIDEO INTRO & RETENTION HOOK - 0:00]
Wait, did you know that most people completely ruin their progress before even starting? 
It sounds absolute crazy, but it's true. The main reason is that they get lost in planning instead of taking swift, actionable steps. 
Let's talk about how to overcome this, specifically addressing "${title}"!

[CORE STORY & STRATEGY - 0:45]
Here is the core trap. Everyone wants massive success, but they approach it using outdated formulas. The world moves incredibly fast, and if you're not staying ahead of structural cycles, you're falling behind. 
To build true, authentic momentum, you need to understand three core pillars:

${pointBullets.map((p, idx) => `Pillar ${idx + 1}: ${p}
This holds the absolute keys to victory. When you apply this specific concept, you eliminate 80% of unnecessary friction. Instead of overthinking, you create a direct tunnel to rapid output. Here's exactly how it works in practice...`).join('\n\n')}

[OUTBOUNDS CORNER: TOOL REVEAL - 2:00]
Speaking of premium optimization, let's look at the smartest systems to back your workflow. ${productNote}.

[CALL TO ACTION & OUTRO - 2:45]
If you got value out of this step-by-step breakdown on "${title}", bookmark this segment right now. 
Hit that subscribe button for more zero-fluff guides, tell me your thoughts in the comment thread, and we will talk again very soon. Stay focused!`;

      const finalScript: Script = {
        id: `script-${Date.now()}`,
        title: title.trim(),
        niche: profile.name ? `${profile.name}'s Channel` : "General Creator",
        about: about.trim() || 'High impact video script',
        keyPoints: pointBullets,
        products: products.trim(),
        tone: selectedTone,
        duration: selectedDuration,
        content: generatedText,
        wordCount: getWordCount(generatedText),
        createdAt: new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
      };

      setActiveScript(finalScript);
      setIsGenerating(false);
      addActivityLog('script', `Generated Script`, title);
    }, 5200);
  };

  // Save active generated script to library
  const saveScriptToLibrary = (scriptToSave: Script) => {
    if (savedScripts.some(s => s.title === scriptToSave.title)) {
      alert("A script with this title is already saved in your Library!");
      return;
    }
    setSavedScripts(prev => [scriptToSave, ...prev]);
    addActivityLog('script', `Saved Script to Library`, scriptToSave.title);
    alert('"${scriptToSave.title}" has been saved to your script Library!');
  };

  // Write manual scripts
  const handleSaveManualScript = () => {
    if (!writeTitle.trim() || !writeContent.trim()) {
      alert('Must provide a title and script content before saving!');
      return;
    }

    const manualScript: Script = {
      id: `script-${Date.now()}`,
      title: writeTitle.trim(),
      niche: "Self-Written Outline",
      about: "Hand-crafted draft",
      keyPoints: ['Custom Outline'],
      products: 'None',
      tone: 'Personal Voice',
      duration: 'Custom Duration',
      content: writeContent.trim(),
      wordCount: getWordCount(writeContent),
      createdAt: new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
    };

    setSavedScripts(prev => [manualScript, ...prev]);
    addActivityLog('script', `Saved Manual Script`, manualScript.title);
    alert('Your custom script has been saved to the Library!');
    
    // Clear write fields or show in active panel
    setWriteTitle('');
    setWriteContent('');
  };

  const handleDeleteScript = (id: string, title: string) => {
    if (confirm(`Are you sure you want to delete "${title}" from your library?`)) {
      setSavedScripts(prev => prev.filter(s => s.id !== id));
      addActivityLog('script', `Deleted Script`, title);
    }
  };

  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedScriptId(id);
    setTimeout(() => setCopiedScriptId(null), 1500);
  };

  // Pre-load default values for writing sandbox
  const handleLoadTemplate = () => {
    setWriteTitle("3 Simple Steps to Build Ultimate Creative Agency in 2026");
    setWriteContent(
      `[HOOK - 0:00]\nHey everyone! Today, I'm revealing the three simple steps to scale a premium agency from zero to $10k/month without hiring costly teams.\n\n[BODY - 0:45]\nStep 1: Specialized micro-offers. Stop offering generic marketing. Sell one hyper-specific thing.\nStep 2: Automated program pipelines. Build a streamlined outbound sandbox system.\nStep 3: Relentless value-first client acquisition.\n\n[CTA - 2:00]\nHit subscribe and download my agency templates using the links below!`
    );
  };

  const filteredScripts = savedScripts.filter(script => {
    const q = searchQuery.toLowerCase();
    return script.title.toLowerCase().includes(q) || 
           script.content.toLowerCase().includes(q) ||
           script.tone.toLowerCase().includes(q);
  });

  return (
    <div className="space-y-6 py-2 animate-fade-in text-slate-800 dark:text-slate-100 max-w-7xl mx-auto">
      
      {/* Top Navigation - matching mockup tabs */}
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
          <span>Library ({savedScripts.length})</span>
        </button>

        <button
          onClick={() => setActiveSubTab('tones')}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition ${
            activeSubTab === 'tones'
              ? 'bg-[#1e1e22] text-white border border-[#2f2f35]'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Music className="h-4 w-4" />
          <span>Tones ({customTones.length})</span>
        </button>
      </div>

      {activeSubTab === 'create' && (
        <div className="space-y-6">
          
          {/* Create Sub-tabs: Generate with AI & Write Your Own */}
          <div className="flex items-center gap-2 px-1">
            <button
              onClick={() => setCreationMode('generate')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                creationMode === 'generate'
                  ? 'bg-[#e50914] text-white shadow'
                  : 'bg-[#121214] text-slate-400 border border-[#1f1f23] hover:text-white'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Generate with AI</span>
            </button>
            <button
              onClick={() => setCreationMode('write')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                creationMode === 'write'
                  ? 'bg-[#e50914] text-white shadow'
                  : 'bg-[#121214] text-slate-400 border border-[#1f1f23] hover:text-white'
              }`}
            >
              <Edit3 className="h-3.5 w-3.5" />
              <span>Write Your Own</span>
            </button>
          </div>

          {creationMode === 'generate' ? (
            <div className="space-y-6">
              
              {/* Form Card Layout */}
              <form onSubmit={handleGenerateScript} className="bg-[#121214] border border-[#1f1f23] p-6 rounded-xl space-y-5">
                
                {/* Title Line */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-4">
                    <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      Video Title <span className="text-red-500">*</span>
                    </label>
                    <div className="flex items-center gap-3 text-[11px]">
                      <button
                        type="button"
                        onClick={() => {
                          if (savedScripts.length > 0) {
                            setTitle(savedScripts[0].title);
                          } else {
                            alert("No scripts in Library yet. Generate or save one to use 'From Library' recall.");
                          }
                        }}
                        className="text-slate-400 hover:text-white flex items-center gap-1 transition"
                      >
                        <ClipboardList className="h-3.5 w-3.5" />
                        <span>From Library</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleSuggestTitles}
                        className="text-[#e50914] hover:text-red-400 flex items-center gap-1 font-bold transition"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>Create with AI</span>
                      </button>
                    </div>
                  </div>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g., How to Triple Your Productivity in 2026"
                    className="w-full p-3 bg-[#09090b] border border-[#1f1f23] rounded-xl text-xs text-white placeholder-slate-650 focus:outline-none focus:border-[#e50914]"
                  />
                </div>

                {/* What's Your Video About */}
                <div className="space-y-1.5 relative">
                  <div className="flex items-center justify-between gap-4">
                    <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      What's your video about?
                    </label>
                    <button
                      type="button"
                      onClick={handleWriteDescriptionWithAI}
                      className="text-[#e50914] text-[11px] font-bold hover:text-red-400 flex items-center gap-1 transition"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>{aiDescribing ? 'Drafting blueprint...' : 'Describe Video with AI'}</span>
                    </button>
                  </div>
                  <textarea
                    value={about}
                    onChange={(e) => setAbout(e.target.value.slice(0, 10000))}
                    placeholder="Describe your video in detail. What's the main message? Who's the audience? Any specific angle or approach you want to take?"
                    rows={4}
                    className="w-full p-3 bg-[#09090b] border border-[#1f1f23] rounded-xl text-xs text-white placeholder-slate-550 focus:outline-none focus:border-[#e50914] resize-none"
                  />
                  <div className="text-[10px] text-slate-500 absolute bottom-3 right-3 select-none">
                    {about.length}/10,000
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
                      <p className="text-[10px] text-slate-500 mt-0.5">Search the web for current facts and events about your topic</p>
                    </div>
                  </div>

                  <label className="relative inline-flex items-center cursor-pointer select-none">
                    <input 
                      type="checkbox" 
                      checked={webResearch}
                      onChange={(e) => setWebResearch(e.target.checked)}
                      className="sr-only peer" 
                    />
                    <div className="w-10 h-5.5 bg-[#1e1e22] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[3px] after:left-[3px] after:bg-slate-400 after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#e50914] peer-checked:after:bg-white peer-checked:after:border-transparent"></div>
                  </label>
                </div>

                {/* Key Points to Cover Form */}
                <div className="space-y-1.5">
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    Key Points to Cover <span className="text-slate-500 lowercase font-medium">(optional)</span>
                  </label>
                  <p className="text-[10px] text-slate-500 pb-1">One point per line. These will be naturally woven into the script.</p>
                  <textarea
                    value={keyPointsString}
                    onChange={(e) => setKeyPointsString(e.target.value)}
                    rows={3}
                    className="w-full p-3 bg-[#09090b] border border-[#1f1f23] rounded-xl text-xs text-white font-mono placeholder-slate-600 focus:outline-none focus:border-[#e50914]"
                  />
                </div>

                {/* Products/Tools to Mention */}
                <div className="space-y-1.5">
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    Products/Tools to Mention <span className="text-slate-500 lowercase font-medium">(optional)</span>
                  </label>
                  <p className="text-[10px] text-slate-500 pb-1">The AI will mention these naturally without sounding like an ad.</p>
                  <input
                    type="text"
                    value={products}
                    onChange={(e) => setProducts(e.target.value)}
                    placeholder="e.g., Notion, Todoist, my course (link in description)"
                    className="w-full p-3 bg-[#09090b] border border-[#1f1f23] rounded-xl text-xs text-white placeholder-slate-650 focus:outline-none focus:border-[#e50914]"
                  />
                </div>

                {/* Dropdowns Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Tone</label>
                    <select
                      value={selectedTone}
                      onChange={(e) => setSelectedTone(e.target.value)}
                      className="w-full p-3 bg-[#09090b] border border-[#1f1f23] rounded-xl text-xs text-white focus:outline-none focus:border-[#e50914] appearance-none"
                    >
                      <option value="Engaging & Energetic">Engaging & Energetic</option>
                      <option value="Educational & Clear">Educational & Clear</option>
                      <option value="Conversational & Casual">Conversational & Casual</option>
                      <option value="Witty & Sarcastic">Witty & Sarcastic</option>
                      <option value="Professional & Trustworthy">Professional & Trustworthy</option>
                      {customTones.map((tone) => (
                        <option key={tone.id} value={tone.name}>{tone.name} (Custom Tone)</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Duration</label>
                    <select
                      value={selectedDuration}
                      onChange={(e) => setSelectedDuration(e.target.value)}
                      className="w-full p-3 bg-[#09090b] border border-[#1f1f23] rounded-xl text-xs text-white focus:outline-none focus:border-[#e50914]"
                    >
                      <option value="Short (30-60 sec)">Short (30-60 sec)</option>
                      <option value="Medium (2-3 min)">Medium (2-3 min)</option>
                      <option value="Long (5-10 min)">Long (5-10 min)</option>
                    </select>
                  </div>
                </div>

                {/* Channel branding not set warning */}
                <div className="flex items-center justify-between p-4 bg-[#1e1415] border border-red-950/40 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-full bg-red-950/30 flex items-center justify-center text-red-500 shrink-0">
                      <Laptop className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <h5 className="font-bold text-xs text-white">Channel branding not set</h5>
                      <p className="text-[10px] text-slate-400 mt-0.5">Add your channel name in Settings to personalize scripts</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('settings')}
                    className="px-3 py-1.5 bg-[#121214] hover:bg-[#1e1e22] text-white border border-[#2f2f35] text-[10px] font-bold rounded-lg transition"
                  >
                    Set up
                  </button>
                </div>

                {/* Submit button with dynamic cost */}
                <button
                  type="submit"
                  disabled={isGenerating}
                  className="w-full py-3 bg-[#e50914] hover:bg-[#c40811] disabled:opacity-50 text-white font-extrabold rounded-xl text-xs flex items-center justify-center gap-2 shadow-md transition"
                >
                  <Sparkles className={`h-4 w-4 ${isGenerating ? 'animate-spin' : ''}`} />
                  <span>{isGenerating ? 'Structuring video outline...' : `Generate Script (${totalCost.toFixed(2)} credits)`}</span>
                </button>

              </form>

              {/* Progress Panel details */}
              {isGenerating && (
                <div className="bg-[#121214] border border-[#1f1f23] p-5 rounded-xl space-y-4 animate-pulse">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Generating Video Script</span>
                    <span className="text-xs text-[#e50914] font-mono font-bold">{Math.round(((currentStepIndex + 1) / 7) * 100)}%</span>
                  </div>
                  
                  {/* Visual Bar progress indicator */}
                  <div className="w-full h-1.5 bg-[#09090b] rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-[#e50914] rounded-full transition-all duration-300"
                      style={{ width: `${((currentStepIndex + 1) / 7) * 100}%` }}
                    ></div>
                  </div>

                  <p className="text-xs text-slate-300 font-medium italic">
                    "{generationSteps[currentStepIndex]}"
                  </p>
                </div>
              )}

              {/* Generated Result Sandbox Workspace */}
              {activeScript && !isGenerating && (
                <div className="space-y-4 animate-fade-in text-slate-100">
                  <div className="flex items-center gap-2 text-slate-400 px-1">
                    <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500" />
                    <h3 className="font-extrabold text-white text-sm">Active AI Generation Workspace</h3>
                  </div>

                  <div className="bg-[#121214] border border-[#1f1f23] rounded-xl p-5 space-y-4">
                    
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1f1f23] pb-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 text-[9px] font-bold bg-[#e50914]/10 text-[#e50914] border border-[#e50914]/20 rounded uppercase tracking-wider">
                            {activeScript.tone}
                          </span>
                          <span className="text-[10px] text-slate-500 font-medium">Duration: {activeScript.duration}</span>
                        </div>
                        <h4 className="font-black text-white text-base md:text-lg mt-2 leading-tight">
                          {activeScript.title}
                        </h4>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-bold px-2.5 py-1 bg-[#1e1e22] text-slate-400 rounded-md border border-[#2f2f35]">
                          {activeScript.wordCount} words
                        </span>
                        <button
                          onClick={() => saveScriptToLibrary(activeScript)}
                          className="px-3 py-1.5 bg-[#e50914] hover:bg-[#c40811] text-white text-[11px] font-bold rounded-lg transition"
                        >
                          Save to Library
                        </button>
                      </div>
                    </div>

                    {/* Highly customizable editor area for generated draft */}
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-extrabold text-[#e50914] uppercase tracking-wider select-none">Live Screenplay Draft (Edit directly inside the board)</span>
                      <textarea
                        value={activeScript.content}
                        onChange={(e) => {
                          const updated = { ...activeScript, content: e.target.value, wordCount: getWordCount(e.target.value) };
                          setActiveScript(updated);
                        }}
                        rows={16}
                        className="w-full p-4 bg-[#09090b] border border-[#1f1f23] rounded-xl text-xs text-slate-300 font-mono leading-relaxed focus:outline-none focus:border-[#e50914]"
                      />
                    </div>

                    {/* Prompt Actions */}
                    <div className="flex justify-end gap-2 border-t border-[#1f1f23] pt-4">
                      <button
                        onClick={() => handleCopyText(activeScript.content, 'genselect')}
                        className="px-3.5 py-1.5 bg-[#121214] hover:bg-[#1e1e22] border border-[#1f1f23] text-slate-400 hover:text-white text-[11px] font-bold rounded-lg transition"
                      >
                        {copiedScriptId === 'genselect' ? 'Copied Script!' : 'Copy Script'}
                      </button>
                      <button
                        onClick={() => {
                          if (confirm('Clear sandbox session? Make sure to save your changes.')) {
                            setActiveScript(null);
                          }
                        }}
                        className="px-3.5 py-1.5 bg-[#09090b] hover:bg-[#121214] text-slate-500 hover:text-red-500 text-[11px] font-bold rounded-lg transition"
                      >
                        Clear Session
                      </button>
                    </div>

                  </div>
                </div>
              )}

            </div>
          ) : (
            
            /* Write Your Own Option Layout - Matching Screenshot 4 */
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in">
              
              {/* Creator Handwriter Board Card */}
              <div className="bg-[#121214] border border-[#1f1f23] p-5 rounded-xl flex flex-col justify-between space-y-4">
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-[#1f1f23] pb-3">
                    <div className="flex items-center gap-2">
                      <Edit3 className="h-4 w-4 text-[#e50914]" />
                      <h4 className="font-extrabold text-white text-xs uppercase tracking-wider">Your Script</h4>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 bg-[#1e1e22] text-slate-400 rounded border border-[#2f2f35]">
                      {getWordCount(writeContent)} words
                    </span>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold text-slate-500">Script title</label>
                    <input
                      type="text"
                      value={writeTitle}
                      onChange={(e) => setWriteTitle(e.target.value)}
                      placeholder="Script title..."
                      className="w-full p-2.5 bg-[#09090b] border border-[#1f1f23] rounded-lg text-xs text-white placeholder-slate-650 focus:outline-none focus:border-[#e50914]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold text-slate-500">Body screenplay</label>
                    <textarea
                      value={writeContent}
                      onChange={(e) => setWriteContent(e.target.value)}
                      placeholder="Type or paste your script here..."
                      rows={12}
                      className="w-full p-3 bg-[#09090b] border border-[#1f1f23] rounded-lg text-xs text-white placeholder-slate-650 focus:outline-none focus:border-[#e50914] font-mono resize-none leading-relaxed"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[#1f1f23]">
                  <button
                    type="button"
                    onClick={handleLoadTemplate}
                    className="text-slate-500 hover:text-[#e50914] text-[10px] font-bold flex items-center gap-1 transition"
                  >
                    <Lightbulb className="h-3.5 w-3.5" />
                    <span>Load Template</span>
                  </button>
                  <button
                    onClick={handleSaveManualScript}
                    className="px-4 py-2 bg-[#e50914] hover:bg-[#c40811] text-white text-xs font-bold rounded-xl transition shadow flex items-center gap-1"
                  >
                    <Save className="h-3.5 w-3.5" />
                    <span>Save to Library</span>
                  </button>
                </div>
              </div>

              {/* Side Live preview outline - Matching screen 4 container element */}
              <div className="bg-[#121214]/65 border border-[#1f1f23] p-5 rounded-xl flex flex-col justify-between space-y-4">
                <div className="space-y-4 flex-1 flex flex-col">
                  
                  <div className="flex items-center justify-between border-b border-[#1f1f23] pb-3">
                    <div className="flex items-center gap-2">
                       <FileText className="h-4 w-4 text-emerald-400" />
                       <h4 className="font-extrabold text-white text-xs uppercase tracking-wider">Preview HUD</h4>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleCopyText(writeContent || "Nothing to copy yet", 'manualcopy')}
                        className="px-2.5 py-1 bg-[#1e1e22]/50 hover:bg-[#1e1e22] text-slate-400 hover:text-white border border-[#1f1f23] text-[10px] font-bold rounded-lg transition"
                      >
                         {copiedScriptId === 'manualcopy' ? 'Copied!' : 'Copy'}
                      </button>
                      <button
                        onClick={() => {
                          setWriteTitle('');
                          setWriteContent('');
                        }}
                        className="px-2.5 py-1 bg-[#1e1e22]/50 hover:bg-[#1e1e22] text-slate-500 hover:text-red-500 border border-[#1f1f23] text-[10px] font-bold rounded-lg transition"
                      >
                         Clear
                      </button>
                    </div>
                  </div>

                  <div className="flex-1 flex flex-col space-y-2">
                    <div className="p-2 border border-[#2f2f35]/20 bg-[#09090b]/80 rounded text-center">
                     <span className="text-[11px] text-slate-400 font-bold block">{writeTitle.trim() || 'Untitled Outline'}</span>
                    </div>

                    <div className="flex-1 p-3 bg-[#09090b]/45 rounded-lg border border-[#1f1f23] text-xs text-slate-400 font-mono whitespace-pre-wrap overflow-y-auto max-h-[350px]">
                      {writeContent.trim() || (
                        <div className="h-full flex flex-col items-center justify-center text-slate-655 text-center italic py-20">
                          <Play className="h-7 w-7 text-slate-800 mb-2 fill-current" />
                          <span>Your script will appear here as you type...</span>
                        </div>
                      )}
                    </div>
                  </div>

                </div>

                <p className="text-[10px] text-slate-500 leading-snug">
                   * Live Word tracking updates with your custom screenplay characters to evaluate targeted speed metrics.
                </p>
              </div>

            </div>
          )}

        </div>
      )}

      {activeSubTab === 'library' && (
        <div className="space-y-4">
          
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search scripts by title, topic, or content..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-[#121214] border border-[#1f1f23] rounded-xl text-xs text-white placeholder-slate-550 focus:outline-none focus:border-[#e50914]"
            />
          </div>

          {filteredScripts.length === 0 ? (
            <div className="bg-[#121214] border border-[#1f1f23] rounded-xl py-24 px-6 flex flex-col items-center justify-center text-center">
              <div className="max-w-md space-y-4">
                <div className="h-12 w-12 rounded-full bg-[#1e1415] border border-red-950/40 text-red-500 flex items-center justify-center mx-auto scale-110">
                  <FileText className="h-5 w-5" />
                </div>
                <h4 className="font-bold text-white text-base">
                  No saved scripts yet
                </h4>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Generate and save your first script using the Create tab
                </p>
                <button
                  onClick={() => setActiveSubTab('create')}
                  className="px-5 py-2.5 bg-[#e50914] hover:bg-[#c40811] text-white text-xs font-bold rounded-xl transition mt-2 inline-block text-center"
                >
                  Create Your First Script
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {filteredScripts.map((script) => (
                <div 
                  key={script.id}
                  className="bg-[#121214] border border-[#1f1f23] rounded-xl p-5 hover:border-[#2f2f35] transition space-y-3"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 text-[9px] font-bold bg-[#e50914]/10 text-[#e50914] border border-[#e50914]/20 rounded uppercase">
                          {script.tone}
                        </span>
                        <span className="text-[10px] text-slate-500 font-mono">{script.createdAt}</span>
                      </div>
                      <h4 className="font-extrabold text-white text-base mt-1">{script.title}</h4>
                      <p className="text-slate-400 text-xs mt-0.5">Topic: {script.about}</p>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => handleCopyText(script.content, script.id)}
                        className="p-2 bg-[#1e1e22] text-slate-400 hover:text-white border border-[#2f2f35] rounded-lg transition"
                        title="Copy Screenplay"
                      >
                        {copiedScriptId === script.id ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                      </button>
                      <button
                        onClick={() => handleDeleteScript(script.id, script.title)}
                        className="p-2 bg-[#1e1e22] text-slate-400 hover:text-red-500 border border-[#2f2f35] rounded-lg transition"
                        title="Delete Script"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                    <span>Word Metrics: {script.wordCount} words</span>
                    <button
                      onClick={() => setExpandedScriptId(expandedScriptId === script.id ? null : script.id)}
                      className="text-[#e50914] hover:underline font-bold transition flex items-center gap-1"
                    >
                      <span>{expandedScriptId === script.id ? 'Collapse Transcript' : 'Review Full Script'}</span>
                      <ChevronRight className={`h-3.5 w-3.5 transition ${expandedScriptId === script.id ? 'rotate-90' : ''}`} />
                    </button>
                  </div>

                  {expandedScriptId === script.id && (
                    <div className="bg-[#09090b] p-4 rounded-xl border border-[#1f1f23] text-xs text-slate-300 font-mono leading-relaxed whitespace-pre-wrap animate-fade-in mt-3 max-h-[400px] overflow-y-auto">
                      {script.content}
                    </div>
                  )}

                </div>
              ))}
            </div>
          )}

        </div>
      )}

      {activeSubTab === 'tones' && (
        <div className="space-y-4">
          
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-extrabold text-white">Custom Tones</h3>
              <p className="text-xs text-slate-400 mt-1">Save reference scripts to match their style when generating</p>
            </div>
            <button
              onClick={() => setShowAddToneModal(true)}
              className="px-3.5 py-2 bg-[#e50914] hover:bg-[#c40811] text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition shadow"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Custom Tone</span>
            </button>
          </div>

          {customTones.length === 0 ? (
            <div className="bg-[#121214] border border-[#1f1f23] rounded-xl py-24 px-6 flex flex-col items-center justify-center text-center">
              <div className="max-w-md space-y-4">
                <div className="h-12 w-12 rounded-full bg-[#1e1e22]/60 text-slate-500 border border-[#1f1f23] flex items-center justify-center mx-auto">
                  <Music className="h-5 w-5" />
                </div>
                <h4 className="font-bold text-white text-base">
                  No custom tones yet
                </h4>
                <p className="text-slate-400 text-xs">
                  Add reference scripts from your favorite creators to match their writing style
                </p>
                <button
                  onClick={() => setShowAddToneModal(true)}
                  className="px-4.5 py-2.5 bg-[#1e1e22] hover:bg-[#121214] text-white border border-[#2f2f35] text-xs font-extrabold rounded-xl transition mt-2 flex items-center gap-1 mx-auto"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add Your First Tone</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {customTones.map((tone) => (
                <div 
                  key={tone.id}
                  className="bg-[#121214] border border-[#1f1f23] p-5 rounded-xl hover:border-[#2f2f35] transition relative flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-2">
                        <div className="h-7 w-7 rounded-lg bg-[#e50914]/10 text-[#e50914] flex items-center justify-center shrink-0">
                          <Volume2 className="h-4 w-4" />
                        </div>
                        <h4 className="font-extrabold text-white text-sm">{tone.name}</h4>
                      </div>
                      <button
                        onClick={() => handleDeleteTone(tone.id, tone.name)}
                        className="text-slate-500 hover:text-red-500 transition p-1"
                        title="Delete Tone Style"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <p className="text-xs text-slate-400 leading-relaxed font-medium">
                      {tone.description}
                    </p>

                    {tone.sampleScript && (
                      <div className="bg-[#09090b] p-2.5 border border-[#1f1f23] rounded-lg mt-2 font-mono text-[10px] text-slate-500 max-h-[100px] overflow-y-auto">
                        <span className="font-bold text-[9px] text-slate-400 block mb-1 uppercase tracking-wider">Reference Script Snippet:</span>
                        "{tone.sampleScript}"
                      </div>
                    )}
                  </div>

                  <span className="text-[10px] text-slate-500 h-4 block">Active & selectable in draft dropdown</span>
                </div>
              ))}
            </div>
          )}

        </div>
      )}

      {/* Add Custom Tone Modal */}
      {showAddToneModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-[#121214] border border-[#1f1f23] rounded-2xl w-full max-w-lg p-6 space-y-4 max-h-[90vh] overflow-y-auto text-slate-100">
            <div className="flex justify-between items-center border-b border-[#1f1f23] pb-3">
              <div className="flex items-center gap-2">
                <Music className="h-4.5 w-4.5 text-[#e50914]" />
                <h3 className="font-bold text-white text-sm">Add Custom Creator Tone Style</h3>
              </div>
              <button 
                onClick={() => setShowAddToneModal(false)}
                className="text-slate-400 hover:text-white transition"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleAddCustomTone} className="space-y-4 text-xs">
              
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase text-slate-400">Creator or Style Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Ali Abdaal, Witty Tech Enthusiast, MrBeast Hype Writer"
                  value={newToneName}
                  onChange={e => setNewToneName(e.target.value)}
                  className="w-full p-2.5 bg-[#09090b] border border-[#1f1f23] rounded-xl text-white focus:outline-none focus:border-[#e50914]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase text-slate-400">Tone Description / Writing Rules *</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Explain how this style should sound. Is it high-intensity? Friendly but analytical? Does it use short, punchy hooks or highly educational definitions? Be specific."
                  value={newToneDesc}
                  onChange={e => setNewToneDesc(e.target.value)}
                  className="w-full p-2.5 bg-[#09090b] border border-[#1f1f23] rounded-xl text-white focus:outline-none focus:border-[#e50914]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase text-slate-400">Sample Reference Script <span className="text-slate-500 lowercase">(optional)</span></label>
                <textarea
                  rows={3}
                  placeholder="Paste a short monologue script snippet of this style to help prime the generation algorithms."
                  value={newToneSample}
                  onChange={e => setNewToneSample(e.target.value)}
                  className="w-full p-2.5 bg-[#09090b] border border-[#1f1f23] rounded-xl text-white focus:outline-none focus:border-[#e50914] font-mono"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-[#1f1f23]">
                <button
                  type="button"
                  onClick={() => setShowAddToneModal(false)}
                  className="px-4 py-2 bg-[#1e1e22] text-slate-300 rounded-xl hover:text-white transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#e50914] hover:bg-[#c40811] text-white font-bold rounded-xl transition flex items-center gap-1"
                >
                  <Plus className="h-4 w-4" />
                  <span>Save Custom Tone</span>
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* AI Title Suggestions Popup Modal */}
      {showTitleSugModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-[#121214] border border-[#1f1f23] rounded-2xl w-full max-w-md p-6 space-y-4 text-slate-100">
            
            <div className="flex justify-between items-center border-b border-[#1f1f23] pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#e50914]" />
                <h3 className="font-extrabold text-white text-xs uppercase tracking-wider">AI Suggested Titles</h3>
              </div>
              <button onClick={() => setShowTitleSugModal(false)} className="text-slate-400 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="text-[11px] text-slate-400 pb-1">AI calculated high CTR keywords optimized for YouTube search feed and suggestions loop:</p>

            <div className="space-y-2.5 py-1">
              {titleSuggestions.map((sug, idx) => (
                <div
                  key={idx}
                  onClick={() => {
                    setTitle(sug);
                    setShowTitleSugModal(false);
                  }}
                  className="p-3 bg-[#09090b] hover:bg-[#1c1c1f] border border-[#1f1f23] rounded-xl cursor-pointer text-xs transition text-white hover:border-[#e50914] flex items-start gap-2 group"
                >
                  <span className="text-[#e50914] font-bold font-mono group-hover:scale-105 shrink-0">{idx + 1}.</span>
                  <p className="leading-snug font-medium">{sug}</p>
                </div>
              ))}
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setShowTitleSugModal(false)}
                className="px-4 py-1.5 bg-[#1e1e22] text-slate-400 hover:text-white hover:bg-[#2b2b31] transition rounded-lg text-[11px] font-bold"
              >
                Close list
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
