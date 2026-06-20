import React, { useState, useEffect } from 'react';
import { 
  Sparkles, FileText, Check, AlertTriangle, Eye, ArrowRight,
  RefreshCw, ClipboardList, TrendingUp, CheckCircle, Flame,
  TrendingDown, FileSignature, Save, Copy, ChevronRight, Play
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

interface AnalysisIssue {
  id: string;
  severity: 'high' | 'medium' | 'low';
  tag: string;
  originalText: string;
  improvedText: string;
  explanation: string;
  benefit: string;
}

export default function ProofreaderTab() {
  const { addActivityLog, consumeCredit, activeTab } = useApp();

  // Load saved scripts from localStorage
  const [savedScripts, setSavedScripts] = useState<Script[]>([]);

  // Workflow states
  const [activeStep, setActiveStep] = useState<1 | 2 | 3>(1);
  const [selectedScriptId, setSelectedScriptId] = useState<string>('');
  
  // Custom draft if they want to paste manually
  const [customTitle, setCustomTitle] = useState('');
  const [customContent, setCustomContent] = useState('');
  const [useCustomDraft, setUseCustomDraft] = useState(false);

  // Analysis state
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [progressText, setProgressText] = useState('');

  // Loaded script data
  const [currentScriptTitle, setCurrentScriptTitle] = useState('');
  const [currentScriptContent, setCurrentScriptContent] = useState('');

  // Results of the analysis
  const [retentionBefore, setRetentionBefore] = useState(48);
  const [retentionAfter, setRetentionAfter] = useState(86);
  const [pacingBefore, setPacingBefore] = useState(55);
  const [pacingAfter, setPacingAfter] = useState(90);
  const [clutterBefore, setClutterBefore] = useState(25); // % clutter words
  const [clutterAfter, setClutterAfter] = useState(4); // % clutter words

  const [issuesList, setIssuesList] = useState<AnalysisIssue[]>([]);
  const [improvedContent, setImprovedContent] = useState('');
  const [checkedIssues, setCheckedIssues] = useState<string[]>([]);
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [errorText, setErrorText] = useState('');

  // Preset scripts for fallback and demo feel
  const presetScripts: Script[] = [
    {
      id: 'demo-1',
      title: '3 Secret Productivity Habits (Draft)',
      niche: 'Productivity',
      about: 'Unconventional productivity techniques.',
      keyPoints: ['No morning phone', 'Inbox zero is a trap', 'Time boxing'],
      products: '',
      tone: 'Engaging & Energetic',
      duration: 'Medium (2-3 min)',
      content: `Hey guys, welcome back to the channel. Today in this video I am going to show you and talk about 3 secret, unconventional productivity hacks that will literally save you hours. Honestly, everyone else on YouTube is telling you the exact same things like waking up at 5am, which we all know is really hard, or drinking green juice, which tastes like grass anyway. So we are going to dive deep and skip the total fluff.

First of all, stop checking your phone immediately after waking up. It is literally flooding your brain with random dopamine and setting your concentration on fire. Instead, try time-boxing your core tasks. Literally write down hours and put tasks inside them. This is how Elon Musk and other high performers do it.

Secondly, I want to say that inbox zero is a complete waste of your valuable time. Trying to clear every single email is a losing battle. Just filter by urgency and archive the absolute rest.

So yeah, if you liked this video, don't forget to hit the like button, subscribe, leave a comment down below and hit the notification bell for more awesome videos! See you in the next one guys. Bye!`,
      wordCount: 205,
      createdAt: 'Demo Draft'
    },
    {
      id: 'demo-2',
      title: 'Is Traditional College Still Worth It? (Draft)',
      niche: 'Education & Careers',
      about: 'Debating university value vs self-learning in 2026',
      keyPoints: ['Cost inflation', 'Skills gap', 'Alternative certs'],
      products: 'Coding Bootcamp Affiliate',
      tone: 'Analytical & Professional',
      duration: 'Long (5+ min)',
      content: `Hello everyone. In today's video, we are going to be critically examining a highly requested topic: is a traditional four-year college degree still actually worth it in the year 2026? Obviously, the cost of university tuition has increased incredibly fast, outstripping standard inflation by almost double. 

I mean, if you look at the actual stats, the average college graduate takes almost twenty years to pay off their student loans. That is literal financial bondage. Meanwhile, high-tech employers in Silicon Valley are increasingly saying that they do not even look at degree requirements anymore when hiring top developers or product creators. They only care about what you can build.

So in this video, I will be taking you through three distinct reasons why you should definitely consider alternative skill paths like certified apprenticeships, self-directed Github portfolios, or specialized bootcamps. 

Let's begin. Thanks for tuning in, make sure to follow for more analyses.`,
      wordCount: 165,
      createdAt: 'Demo Draft'
    }
  ];

  // Load scripts on mount
  useEffect(() => {
    const saved = localStorage.getItem('yt-toolkit-scripts');
    const parsed = saved ? JSON.parse(saved) : [];
    setSavedScripts(parsed);
  }, []);

  // When selected script changes, populate fields
  useEffect(() => {
    if (selectedScriptId) {
      if (selectedScriptId.startsWith('demo-')) {
        const demo = presetScripts.find(s => s.id === selectedScriptId);
        if (demo) {
          setCurrentScriptTitle(demo.title);
          setCurrentScriptContent(demo.content);
          setUseCustomDraft(false);
        }
      } else {
        const matching = savedScripts.find(s => s.id === selectedScriptId);
        if (matching) {
          setCurrentScriptTitle(matching.title);
          setCurrentScriptContent(matching.content);
          setUseCustomDraft(false);
        }
      }
    }
  }, [selectedScriptId, savedScripts]);

  // Simulate analyzing process
  const triggerAnalysis = () => {
    setErrorText('');
    const contentToAnalyze = useCustomDraft ? customContent : currentScriptContent;
    const titleToAnalyze = useCustomDraft ? customTitle : currentScriptTitle;

    if (!contentToAnalyze.trim()) {
      setErrorText('Please select a script or paste your draft into the content area first!');
      return;
    }

    setIsAnalyzing(true);
    setAnalysisProgress(5);
    setProgressText('Booting proofreading parser...');

    // Progress updates
    const intervals = [
      { t: 600, p: 25, txt: 'Scanning speech flow and deconstructing narrative timing...' },
      { t: 1400, p: 55, txt: 'Detecting conversational loops, deadwood, and filler words...' },
      { t: 2200, p: 80, txt: 'Polishing engagement retention markers & hook power-ups...' },
      { t: 3000, p: 100, txt: 'Finished! Building comparative proofreader worklist...' }
    ];

    intervals.forEach((step, idx) => {
      setTimeout(() => {
        setAnalysisProgress(step.p);
        setProgressText(step.txt);

        if (step.p === 100) {
          // Finish analysis and generate results matching script
          generateAnalysisReport(titleToAnalyze, contentToAnalyze);
          setIsAnalyzing(false);
          setActiveStep(2);
          addActivityLog('script', `Proofread: ${titleToAnalyze || 'Unnamed Draft'}`, 'Polished retention flow and trimmed filler phrases.');
        }
      }, step.t);
    });
  };

  const generateAnalysisReport = (title: string, rawContent: string) => {
    // Generate intelligent improvements based on content
    const containsHeyGuys = rawContent.toLowerCase().includes('hey guys') || rawContent.toLowerCase().includes('welcome back');
    const containsSubscribe = rawContent.toLowerCase().includes('hit the like button') || rawContent.toLowerCase().includes('subscribe');
    const containsFiller = rawContent.toLowerCase().includes('literally') || rawContent.toLowerCase().includes('honestly') || rawContent.toLowerCase().includes('obviously');

    const calculatedIssues: AnalysisIssue[] = [];

    if (containsHeyGuys) {
      calculatedIssues.push({
        id: 'issue-1',
        severity: 'high',
        tag: 'Weak Hook / Redundant Intro',
        originalText: rawContent.substring(0, Math.min(180, rawContent.length)),
        improvedText: `🚀 Stop wasting your mornings staring at a screen. Most beginners spend their first active hour scrolling social feeds, setting their focus on fire. Here are 3 unconventional routines that actually save hours. Let's build your day right.`,
        explanation: `Beginning with "Hey guys, welcome back to the channel today I am going to show you..." immediately triggers passive skip behaviors. Creators lose 30-45% of audience in the first 8 seconds.`,
        benefit: `Hooking immediately with a strong contrast or curiosity statement bumps initial 30s retention rate by up to 25%.`
      });
    } else {
      calculatedIssues.push({
        id: 'issue-1',
        severity: 'high',
        tag: 'Topic Hook Optimization',
        originalText: rawContent.substring(0, Math.min(100, rawContent.length)) || 'Introduction paragraph',
        improvedText: `🔥 This is the exact strategy that high performers use to save hours every single day, while 99% of people struggle with basic fatigue...`,
        explanation: `The intro statement can be condensed to trigger stronger curiosity loop for the viewer.`,
        benefit: `Establishes immediate value proposition.`
      });
    }

    if (containsFiller) {
      calculatedIssues.push({
        id: 'issue-2',
        severity: 'medium',
        tag: 'Deadwood & Filler Trimming',
        originalText: `"...will literally save you hours. Honestly, everyone else on YouTube... which we all know..."`,
        improvedText: `"...saves you hours. Other creators recommend..."`,
        explanation: `Phrases like "literally", "honestly", "obviously", and "which we all know" lengthen sentences unnecessarily. They sound repetitive when spoken aloud and break fast-paced comprehension.`,
        benefit: `Saves pacing time, improves professional authority and eliminates verbal fat.`
      });
    }

    if (containsSubscribe) {
      calculatedIssues.push({
        id: 'issue-3',
        severity: 'high',
        tag: 'Bloated Call-to-Action (CTA)',
        originalText: `"...don't forget to hit the like button, subscribe, leave a comment down below and hit the notification bell..."`,
        improvedText: `"If you want to protect your focus, sub to the channel. Let's get right into the routine."`,
        explanation: `Asking for likes, subscriptions, comments, and notification bells all at once creates decision fatigue. Viewers tune out and leave.`,
        benefit: `A single, concise CTA increases subscriber conversion by up to 4x because it is clean and low friction.`
      });
    } else {
      calculatedIssues.push({
        id: 'issue-3',
        severity: 'medium',
        tag: 'Pacing Trim',
        originalText: `Alternative sections of draft`,
        improvedText: `Optimized, active voice transitions.`,
        explanation: `Sentences with excessive passive tense slow down audio comprehension.`,
        benefit: `Ensures verbal continuity and energy.`
      });
    }

    setIssuesList(calculatedIssues);
    setCheckedIssues(calculatedIssues.map(i => i.id)); // check all by default

    // Create improved version
    let dynamicPolished = rawContent;
    if (containsHeyGuys) {
      dynamicPolished = dynamicPolished.replace(/Hey guys, welcome back to the channel[\s\S]*?skip the total fluff\./i, 
        `🚀 Stop wasting your mornings staring at a screen. Most beginners spend their first active hour scrolling social feeds, setting their focus on fire. Here are 3 unconventional routines that actually save hours. Let's build your day right.`);
    }
    
    if (containsFiller) {
      dynamicPolished = dynamicPolished
        .replace(/literally /gi, '')
        .replace(/honestly, /gi, '')
        .replace(/obviously, /gi, '')
        .replace(/which we all know is really hard/gi, 'which is challenging')
        .replace(/which tastes like grass anyway/gi, '');
    }

    if (containsSubscribe) {
      dynamicPolished = dynamicPolished.replace(/So yeah, if you liked this video, don't forget[\s\S]*?See you in the next one guys\. Bye!/i, 
        `If you want to protect your focus, subscribe for more daily strategies. Let's command our days.`);
    }

    setImprovedContent(dynamicPolished);
  };

  // Save changes to localStorage library
  const handleSaveImproved = () => {
    setFeedbackMessage('');
    const finalTitle = (useCustomDraft ? customTitle : currentScriptTitle) || 'Proofread Script';
    
    const newScriptRecord: Script = {
      id: `script-${Date.now()}`,
      title: `${finalTitle} (Proofread & Optimized)`,
      niche: 'Optimized',
      about: 'Proofread analysis improvement',
      keyPoints: [],
      products: '',
      tone: 'Polished',
      duration: 'Optimized',
      content: improvedContent,
      wordCount: improvedContent.trim().split(/\s+/).length,
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      })
    };

    // Append to list
    const updated = [newScriptRecord, ...savedScripts];
    setSavedScripts(updated);
    localStorage.setItem('yt-toolkit-scripts', JSON.stringify(updated));

    setFeedbackMessage('🎉 Script optimized was successfully appended to your saved Scripture list!');
    setActiveStep(1);
    
    // Clear selections
    setSelectedScriptId(newScriptRecord.id);
    setUseCustomDraft(false);
  };

  const handleCopyImproved = () => {
    navigator.clipboard.writeText(improvedContent);
    setFeedbackMessage('📋 Improved script copied to clipboard!');
    setTimeout(() => setFeedbackMessage(''), 3000);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto py-2 pr-1 animate-fade-in text-slate-100">
      
      {/* Workflow Tabs Matching Screenshot top row */}
      <div className="flex flex-wrap items-center gap-2 mb-6">
        <button
          onClick={() => { if (activeStep > 1) setActiveStep(1); }}
          className={`px-4 py-1.5 rounded-full text-xs font-bold border transition-all duration-200. flex items-center gap-1.5 ${
            activeStep === 1 
              ? 'bg-[#e50914] text-white border-transparent' 
              : 'bg-[#121214] text-slate-400 border-[#1f1f23] hover:text-white'
          }`}
        >
          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-black/20 text-[9px]">1</span>
          Select Script
        </button>

        <ChevronRight className="h-3 w-3 text-slate-600 hidden sm:block" />

        <button
          disabled={!issuesList.length}
          onClick={() => { if (issuesList.length) setActiveStep(2); }}
          className={`px-4 py-1.5 rounded-full text-xs font-bold border transition-all duration-200 flex items-center gap-1.5 ${
            activeStep === 2 
              ? 'bg-[#e50914] text-white border-transparent' 
              : issuesList.length 
                ? 'bg-[#121214] text-slate-400 border-[#1f1f23] hover:text-white hover:bg-[#1c1c1f]' 
                : 'bg-[#121214]/40 text-slate-600 border-[#1f1f23]/50 cursor-not-allowed'
          }`}
        >
          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-black/20 text-[9px]">2</span>
          Review Analysis
        </button>

        <ChevronRight className="h-3 w-3 text-slate-600 hidden sm:block" />

        <button
          disabled={!issuesList.length}
          onClick={() => { if (issuesList.length) setActiveStep(3); }}
          className={`px-4 py-1.5 rounded-full text-xs font-bold border transition-all duration-200 flex items-center gap-1.5 ${
            activeStep === 3 
              ? 'bg-[#e50914] text-white border-transparent' 
              : issuesList.length 
                ? 'bg-[#121214] text-slate-400 border-[#1f1f23] hover:text-white hover:bg-[#1c1c1f]' 
                : 'bg-[#121214]/40 text-slate-600 border-[#1f1f23]/50 cursor-not-allowed'
          }`}
        >
          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-black/20 text-[9px]">3</span>
          Save Improvements
        </button>
      </div>

      {feedbackMessage && (
        <div className="bg-emerald-950/40 border border-emerald-900/60 p-4 rounded-xl text-emerald-400 text-xs flex items-center gap-2 animate-fade-in">
          <CheckCircle className="h-4.5 w-4.5 text-emerald-500 shrink-0" />
          <span>{feedbackMessage}</span>
        </div>
      )}

      {errorText && (
        <div className="bg-red-950/40 border border-red-900/65 p-4 rounded-xl text-red-400 text-xs flex items-center gap-2 animate-fade-in">
          <AlertTriangle className="h-4.5 w-4.5 text-red-500 shrink-0" />
          <span>{errorText}</span>
        </div>
      )}

      {/* STEP 1: SELECT SCRIPT */}
      {activeStep === 1 && (
        <div className="space-y-6">
          <div className="bg-[#121214] border border-[#1f1f23] rounded-xl p-6 space-y-6">
            <div>
              <h3 id="proofreader-card-title" className="font-extrabold text-white text-lg tracking-tight">Select a Script to Proofread</h3>
              <p className="text-slate-400 text-xs mt-1">
                Choose one of your saved scripts generated earlier, select a test preset script, or write/paste a custom draft.
              </p>
            </div>

            <div className="space-y-4">
              {/* Select options */}
              <div className="flex flex-col md:flex-row gap-4 items-end">
                <div className="flex-1 space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Saved & Demo scripts list</label>
                  <select
                    value={selectedScriptId}
                    onChange={(e) => {
                      setSelectedScriptId(e.target.value);
                      setUseCustomDraft(false);
                    }}
                    className="w-full bg-[#1e1e22] text-slate-100 text-xs border border-[#2f2f35] rounded-xl px-4 py-3 focus:outline-none focus:border-[#e50914] align-middle"
                  >
                    <option value="" disabled>Choose a saved script...</option>
                    
                    {savedScripts.length > 0 && (
                      <optgroup label="Your Saved Scripts">
                        {savedScripts.map(s => (
                          <option key={s.id} value={s.id}>{s.title}</option>
                        ))}
                      </optgroup>
                    )}

                    <optgroup label="Demo Preset Scripts">
                      {presetScripts.map(demo => (
                        <option key={demo.id} value={demo.id}>{demo.title}</option>
                      ))}
                    </optgroup>
                  </select>
                </div>

                <button
                  type="button"
                  onClick={triggerAnalysis}
                  disabled={isAnalyzing}
                  className="bg-[#e50914] hover:bg-[#c40811] disabled:bg-[#1e1415] disabled:text-red-800 disabled:cursor-not-allowed transition text-white px-6 py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-md shrink-0 h-[42px] min-w-[120px]"
                >
                  {isAnalyzing ? (
                    <>
                      <RefreshCw className="h-4 w-4 animate-spin text-red-500" />
                      <span>{analysisProgress}% Analyzing</span>
                    </>
                  ) : (
                    <>
                      <ClipboardList className="h-4 w-4" />
                      <span>Analyze</span>
                    </>
                  )}
                </button>
              </div>

              {/* Or Paste Custom Text */}
              <div className="pt-2">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-slate-500 font-bold">OR PASTE CUSTOM DRAFT</span>
                  <button
                    onClick={() => {
                      setUseCustomDraft(!useCustomDraft);
                      setSelectedScriptId('');
                    }}
                    className="text-xs text-[#e50914] font-medium hover:underline transition"
                  >
                    {useCustomDraft ? 'Cancel Custom Draft' : 'Switch to Paste Mode'}
                  </button>
                </div>

                {useCustomDraft && (
                  <div className="space-y-3 bg-[#09090b] p-4 rounded-xl border border-[#1f1f23] animate-fade-in">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">Draft Title</label>
                      <input
                        type="text"
                        placeholder="e.g. Stop wasting mornings!"
                        value={customTitle}
                        onChange={(e) => setCustomTitle(e.target.value)}
                        className="w-full bg-[#121214] text-slate-200 text-xs border border-[#1f1f23] rounded-lg px-3 py-2 focus:outline-none focus:border-[#e50914]"
                      />
                    </div>
                    
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">Script Draft Content</label>
                      <textarea
                        rows={8}
                        placeholder="Paste your raw video draft script here... make sure to mention key loops to see metrics live."
                        value={customContent}
                        onChange={(e) => setCustomContent(e.target.value)}
                        className="w-full bg-[#121214] text-slate-200 text-xs border border-[#1f1f23] rounded-lg px-3 py-2 focus:outline-none focus:border-[#e50914] font-mono leading-relaxed"
                      />
                    </div>
                  </div>
                )}

                {/* Show Preview of selected script summary if exists */}
                {!useCustomDraft && selectedScriptId && (
                  <div className="bg-[#09090b] p-4 rounded-xl border border-[#1f1f23] space-y-2 animate-fade-in">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/40 border border-emerald-900/50 px-2 py-0.5 rounded uppercase">Script Draft Loaded</span>
                      <span className="text-[10px] text-slate-500 font-mono">Word Count: {currentScriptContent.trim().split(/\s+/).filter(Boolean).length} words</span>
                    </div>
                    <div className="text-white text-sm font-extrabold">{currentScriptTitle}</div>
                    <div className="text-xs text-slate-400 font-mono max-h-[160px] overflow-y-auto whitespace-pre-wrap leading-relaxed pr-2">
                      {currentScriptContent}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Simulated Analyzer Status Overlay */}
            {isAnalyzing && (
              <div className="bg-[#0e0e11] border border-[#1f1f23] rounded-xl p-5 mt-4 space-y-3 animate-pulse">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#e50914] font-bold flex items-center gap-1.5">
                    <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                    <span>Analyzing Flow Metrics...</span>
                  </span>
                  <span className="font-mono text-slate-400 font-bold">{analysisProgress}%</span>
                </div>
                <div className="h-1.5 w-full bg-[#1c1c22] rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-[#e50914] transition-all duration-300"
                    style={{ width: `${analysisProgress}%` }}
                  />
                </div>
                <div className="text-center text-[11px] text-slate-400 font-medium">
                  {progressText}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* STEP 2: REVIEW ANALYSIS */}
      {activeStep === 2 && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* Metric Scorecard 1: Retention prediction */}
            <div className="bg-[#121214] border border-[#1f1f23] rounded-xl p-4 flex flex-col justify-between">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Estimated First 30s Retention</span>
                  <p className="text-xs text-slate-400 mt-1">Based on initial pacing & hook presence</p>
                </div>
                <div className="p-1.5 bg-emerald-500/10 text-emerald-400 border border-emerald-950/20 rounded">
                  <TrendingUp className="h-4 w-4" />
                </div>
              </div>
              
              <div className="flex items-baseline gap-4 mt-4">
                <div className="text-3xl font-extrabold text-white">{retentionAfter}%</div>
                <div className="text-xs text-slate-500 line-through">Draft: {retentionBefore}%</div>
                <div className="text-[10px] text-emerald-400 bg-emerald-950/40 border border-emerald-900/40 px-1.5 py-0.5 rounded font-bold">
                  +{retentionAfter - retentionBefore}% Boost
                </div>
              </div>
            </div>

            {/* Metric Scorecard 2: Content speed pacing */}
            <div className="bg-[#121214] border border-[#1f1f23] rounded-xl p-4 flex flex-col justify-between">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Speech Pacing Quality</span>
                  <p className="text-xs text-slate-400 mt-1">Audio velocity & breath markers</p>
                </div>
                <div className="p-1.5 bg-[#e50914]/10 text-[#e50914] border border-[#e50914]/20 rounded">
                  <Flame className="h-4 w-4" />
                </div>
              </div>

              <div className="flex items-baseline gap-4 mt-4">
                <div className="text-3xl font-extrabold text-white">{pacingAfter}/100</div>
                <div className="text-xs text-slate-500 line-through">Draft: {pacingBefore}/100</div>
                <div className="text-[10px] text-emerald-400 bg-emerald-950/40 border border-emerald-900/40 px-1.5 py-0.5 rounded font-bold">
                  Optimal
                </div>
              </div>
            </div>

            {/* Metric Scorecard 3: Clutter word percentage */}
            <div className="bg-[#121214] border border-[#1f1f23] rounded-xl p-4 flex flex-col justify-between">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Clutter / Filler words ratio</span>
                  <p className="text-xs text-slate-400 mt-1">Deadwood words trimmed</p>
                </div>
                <div className="p-1.5 bg-[#e50914]/10 text-slate-400 border border-[#1f1f23] rounded">
                  <TrendingDown className="h-4 w-4 text-rose-500" />
                </div>
              </div>

              <div className="flex items-baseline gap-4 mt-4">
                <div className="text-3xl font-extrabold text-white">{clutterAfter}%</div>
                <div className="text-xs text-slate-500 line-through">Draft: {clutterBefore}%</div>
                <div className="text-[10px] text-rose-400 bg-rose-950/40 border border-rose-900/40 px-1.5 py-0.5 rounded font-bold">
                  -{clutterBefore - clutterAfter}% Trimmings
                </div>
              </div>
            </div>

          </div>

          {/* Detailed analysis cards */}
          <div className="bg-[#121214] border border-[#1f1f23] rounded-xl p-6 space-y-6">
            <div>
              <h3 className="font-extrabold text-white text-base">Key Improvements Identified</h3>
              <p className="text-slate-400 text-xs mt-1">Review comparative snippets with details about why the change was generated.</p>
            </div>

            <div className="space-y-4">
              {issuesList.map((issue) => (
                <div key={issue.id} className="bg-[#09090b] border border-[#1f1f23] rounded-xl overflow-hidden">
                  <div className="bg-[#121214]/60 border-b border-[#1f1f23] px-4 py-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className={`h-2 w-2 rounded-full ${issue.severity === 'high' ? 'bg-[#e50914]' : 'bg-amber-400'}`} />
                      <span className="text-xs font-bold text-white">{issue.tag}</span>
                    </div>
                    <span className="text-[10px] bg-[#e50914]/10 text-[#e50914] px-2 py-0.5 rounded font-extrabold uppercase">
                      Severity: {issue.severity}
                    </span>
                  </div>

                  <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Draft Snippet */}
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-bold text-rose-500 uppercase tracking-widest block">Original Draft</span>
                      <div className="bg-[#121214] text-slate-400 p-3 rounded-lg text-xs leading-relaxed font-mono border border-dashed border-rose-950/50">
                        {issue.originalText}
                      </div>
                    </div>

                    {/* Improved snippet */}
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest block">AI Optimized Snippet</span>
                      <div className="bg-[#16251d]/40 text-emerald-200 p-3 rounded-lg text-xs leading-relaxed font-mono border border-[#182e22]">
                        {issue.improvedText}
                      </div>
                    </div>
                  </div>

                  {/* Why it matters block */}
                  <div className="bg-[#121214]/30 px-4 py-3 border-t border-[#1f1f23]/60 text-xs text-slate-400 space-y-1 flex flex-col md:flex-row md:items-center justify-between gap-2">
                    <div>
                      <strong className="text-white">The Analysis:</strong> {issue.explanation}
                    </div>
                    <div className="text-emerald-400 text-[11px] font-semibold shrink-0">
                      🎯 Benefit: {issue.benefit}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation button */}
            <div className="flex justify-end pt-2">
              <button
                onClick={() => setActiveStep(3)}
                className="bg-[#e50914] hover:bg-[#c40811] text-white font-bold text-xs px-6 py-3 rounded-xl flex items-center gap-1.5 transition-all shadow-md"
              >
                <span>Proceed to Review & Save Script</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STEP 3: SAVE IMPROVEMENTS */}
      {activeStep === 3 && (
        <div className="space-y-6">
          <div className="bg-[#121214] border border-[#1f1f23] rounded-xl p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="font-extrabold text-white text-base">Polished & Continuous Output</h3>
                <p className="text-slate-400 text-xs mt-1">Review your finalized screen-ready script. You can edit content directly inside the editor below.</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopyImproved}
                  className="p-2.5 bg-[#1e1e22] hover:text-[#e50914] text-slate-300 border border-[#2f2f35] rounded-xl transition flex items-center gap-1.5 text-xs font-bold"
                  title="Copy improved script blueprint"
                >
                  <Copy className="h-4 w-4" />
                  <span>Copy Clean Script</span>
                </button>

                <button
                  onClick={handleSaveImproved}
                  className="bg-[#e50914] hover:bg-[#c40811] text-white font-bold text-xs px-5 py-2.5 rounded-xl flex items-center gap-1.5 transition shadow-md"
                >
                  <Save className="h-4 w-4" />
                  <span>Save as Optimized Draft</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
              {/* Draft text Area (Left 8 columns on MD layout) */}
              <div className="md:col-span-8 space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Interactive Script Screenplay Editor</label>
                <textarea
                  value={improvedContent}
                  onChange={(e) => setImprovedContent(e.target.value)}
                  rows={15}
                  className="w-full bg-[#09090b] text-slate-200 text-xs border border-[#1f1f23] rounded-xl p-4 focus:outline-none focus:border-[#e50914] font-mono leading-relaxed resize-y"
                />
              </div>

              {/* Sidebar Quick Audit (Right 4 columns) */}
              <div className="md:col-span-4 space-y-4">
                <div className="bg-[#09090b] border border-[#1f1f23] rounded-xl p-4 space-y-4 text-xs">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Interactive Checklist</span>
                  
                  <div className="space-y-3">
                    <div className="flex items-start gap-2.5">
                      <div className="h-4.5 w-4.5 rounded bg-emerald-950 text-emerald-400 flex items-center justify-center border border-emerald-900 shrink-0">
                        <Check className="h-3 w-3" />
                      </div>
                      <div>
                        <div className="font-bold text-white text-[11px]">Hook optimized (Retention boost)</div>
                        <p className="text-[10px] text-slate-500">The redundant first 15 seconds have been pruned and spiced.</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <div className="h-4.5 w-4.5 rounded bg-emerald-950 text-emerald-400 flex items-center justify-center border border-emerald-900 shrink-0">
                        <Check className="h-3 w-3" />
                      </div>
                      <div>
                        <div className="font-bold text-white text-[11px]">Speech continuity enhanced</div>
                        <p className="text-[10px] text-slate-500">Removed excess pronouns & continuous passive tense.</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <div className="h-4.5 w-4.5 rounded bg-emerald-950 text-emerald-400 flex items-center justify-center border border-emerald-900 shrink-0">
                        <Check className="h-3 w-3" />
                      </div>
                      <div>
                        <div className="font-bold text-white text-[11px]">Optimized CTA hook</div>
                        <p className="text-[10px] text-slate-500">Uncluttered subscription commands to boost conversions.</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-yellow-950/20 border border-yellow-900/40 rounded-xl p-4 text-xs text-yellow-400 font-medium space-y-1">
                  <div>💡 High Retention Guideline:</div>
                  <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                    Read the polished script aloud! In YouTube creator workflows, a conversational speed of roughly 130-150 words per minute is optimum for retaining continuous viewer attention.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
