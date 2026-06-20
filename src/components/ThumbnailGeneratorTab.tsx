import React, { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, Image as ImageIcon, FileText, Eye, Upload, X, History, 
  Star, Flame, ChevronRight, Check, Trash2, Download, Copy, Play, Compass, ArrowUpRight
} from 'lucide-react';
import { useApp } from '../context/AppContext';

interface Script {
  id: string;
  title: string;
  niche: string;
  about: string;
  content: string;
}

interface ThumbnailRecord {
  id: string;
  title: string;
  prompt: string;
  style: string;
  composition: string;
  textStyle: string;
  suggestedText: string;
  yourPhoto: string | null;
  referenceImg: string | null;
  bgUrl: string;
  createdAt: string;
  variants: string[]; // 3 different images if toggle is on
}

export default function ThumbnailGeneratorTab() {
  const { addActivityLog, consumeCredit, activeTab, setActiveTab } = useApp();

  // Mini-tabs (Describe, From Script, Competitor, Reference)
  const [subTab, setSubTab] = useState<'describe' | 'script' | 'competitor' | 'reference'>('describe');

  // Input states
  const [promptInput, setPromptInput] = useState('');
  const [selectedScriptId, setSelectedScriptId] = useState('');
  const [additionalInstructions, setAdditionalInstructions] = useState('');
  
  // Style option States
  const [styleSelection, setStyleSelection] = useState('No style');
  const [compositionSelection, setCompositionSelection] = useState('Auto (AI decides)');
  const [textStyleSelection, setTextStyleSelection] = useState('AI suggests text');
  const [topicHintText, setTopicHintText] = useState('');
  const [generateVariants, setGenerateVariants] = useState(false);
  const [linkLabelScriptId, setLinkLabelScriptId] = useState('');

  // Uploaded media states
  const [uploadedYourPhoto, setUploadedYourPhoto] = useState<string | null>(null);
  const [uploadedRefImg, setUploadedRefImg] = useState<string | null>(null);

  // Lists loader
  const [savedScripts, setSavedScripts] = useState<Script[]>([]);
  const [library, setLibrary] = useState<ThumbnailRecord[]>([]);

  // Simulation loading progress
  const [isGenerating, setIsGenerating] = useState(false);
  const [genProgress, setGenProgress] = useState(0);
  const [progressText, setProgressText] = useState('');
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // Modal view for detail
  const [selectedThumbnail, setSelectedThumbnail] = useState<ThumbnailRecord | null>(null);
  const [activeVariantView, setActiveVariantView] = useState<number>(0);

  // File uploader refs
  const yourPhotoInputRef = useRef<HTMLInputElement>(null);
  const yourPhotoInputRefCompetitor = useRef<HTMLInputElement>(null);
  const refImgInputRef = useRef<HTMLInputElement>(null);

  // Handle Drag States
  const [isYourPhotoDrag, setIsYourPhotoDrag] = useState(false);
  const [isYourPhotoDragCompetitor, setIsYourPhotoDragCompetitor] = useState(false);
  const [isRefDrag, setIsRefDrag] = useState(false);

  // Load scripts & library on mount
  useEffect(() => {
    const scripts = localStorage.getItem('yt-toolkit-scripts');
    if (scripts) {
      setSavedScripts(JSON.parse(scripts));
    }
    const savedLibrary = localStorage.getItem('yt-toolkit-thumbnails');
    if (savedLibrary) {
      setLibrary(JSON.parse(savedLibrary));
    }
  }, []);

  // Save library back
  const updateLibrary = (updated: ThumbnailRecord[]) => {
    setLibrary(updated);
    localStorage.setItem('yt-toolkit-thumbnails', JSON.stringify(updated));
  };

  // Preset favorites prompts
  const handleLoadFavorite = () => {
    const presets = [
      'A coding tutorial thumbnail with neon dark syntax editor, high contrast glowing hand gestures, professional portrait floating layout',
      'Finance growth secrets: glowing gold bar, bold green trending graph with dramatic neon red background and shocked expression',
      'Minimalist sleek desk setup mockup, high-end aluminum laptop centered, deep dark moody lighting with cozy soft orange desk lamp glow'
    ];
    const picked = presets[Math.floor(Math.random() * presets.length)];
    setPromptInput(picked);
  };

  const handleMagicAI = () => {
    setFeedbackMessage('🪄 Magic AI: Automatically refined constraints & enhanced hyper-real descriptors!');
    setStyleSelection('Neon Retro 80s');
    setCompositionSelection('Focal Portrait on Left');
    setTopicHintText('GOING LIVE 🔴');
    setTimeout(() => {
      setFeedbackMessage('');
    }, 3000);
  };

  // Base64 file loaders
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, target: 'yourPhoto' | 'ref') => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file, target);
    }
  };

  const processFile = (file: File, target: 'yourPhoto' | 'ref') => {
    if (file.size > 5 * 1024 * 1024) {
      setErrorMessage('File exceeds maximum size limit of 5MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        if (target === 'yourPhoto') {
          setUploadedYourPhoto(reader.result);
        } else {
          setUploadedRefImg(reader.result);
        }
      }
    };
    reader.readAsDataURL(file);
  };

  // Drag and drop handlers
  const handleDragOver = (e: React.DragEvent, setDragState: (s: boolean) => void) => {
    e.preventDefault();
    setDragState(true);
  };

  const handleDragLeave = (e: React.DragEvent, setDragState: (s: boolean) => void) => {
    e.preventDefault();
    setDragState(false);
  };

  const handleDrop = (e: React.DragEvent, target: 'yourPhoto' | 'ref', setDragState: (s: boolean) => void) => {
    e.preventDefault();
    setDragState(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file, target);
    }
  };

  // Trigger Thumbnail Generation
  const handleGenerate = () => {
    setErrorMessage('');
    const cost = generateVariants ? 25 : 15;

    // Validation
    if (subTab === 'describe' && !promptInput.trim()) {
      setErrorMessage('Please describe the thumbnail concept or select a Preset Favorite first!');
      return;
    }
    if (subTab === 'script' && !selectedScriptId) {
      setErrorMessage('Please select a saved script draft from the dropdown!');
      return;
    }

    setIsGenerating(true);
    setGenProgress(2);
    setProgressText('Scanning textual criteria & contrast cues...');

    const intervalSteps = [
      { t: 700, p: 20, txt: 'Analyzing composition rules and visual eye-tracking fields...' },
      { t: 1400, p: 50, txt: 'Constructing cinematic high-contrast backdrop vectors...' },
      { t: 2100, p: 75, txt: 'Synthesizing layout text typography & stroke outline buffers...' },
      { t: 2800, p: 95, txt: 'Layering custom portraits & applying neon style profiles...' },
      { t: 3400, p: 100, txt: 'Finalizing draft frames coordinates...' }
    ];

    intervalSteps.forEach((step, idx) => {
      setTimeout(() => {
        setGenProgress(step.p);
        setProgressText(step.txt);

        if (step.p === 100) {
          const ok = consumeCredit(cost);
          if (!ok) {
            setErrorMessage('Insufficient creator credits! Please top up.');
            setIsGenerating(false);
            return;
          }
          finalizeGeneration();
        }
      }, step.t);
    });
  };

  const finalizeGeneration = () => {
    setIsGenerating(false);
    
    // Choose backdrop keyword based on details
    let keyword = 'abstract';
    const combinedText = `${promptInput} ${topicHintText} ${additionalInstructions}`.toLowerCase();
    
    if (combinedText.includes('code') || combinedText.includes('coding') || combinedText.includes('developer') || combinedText.includes('laptop')) {
      keyword = 'developer';
    } else if (combinedText.includes('money') || combinedText.includes('finance') || combinedText.includes('rich') || combinedText.includes('gold')) {
      keyword = 'bitcoin';
    } else if (combinedText.includes('desk') || combinedText.includes('setup') || combinedText.includes('workspace')) {
      keyword = 'workspace';
    } else if (combinedText.includes('shocked') || combinedText.includes('reaction') || combinedText.includes('face')) {
      keyword = 'portrait';
    } else if (combinedText.includes('gaming') || combinedText.includes('game') || combinedText.includes('playstation')) {
      keyword = 'gaming';
    } else if (combinedText.includes('productivity') || combinedText.includes('study') || combinedText.includes('focused')) {
      keyword = 'productivity';
    }

    const randomSeed = Math.floor(Math.random() * 1000);
    const textOverlay = topicHintText || 'REVEALED!';

    // Main thumbnail structure
    const record: ThumbnailRecord = {
      id: `thumb-${Date.now()}`,
      title: subTab === 'script' 
        ? (savedScripts.find(s => s.id === selectedScriptId)?.title || 'From Script') 
        : (promptInput.substring(0, 32) || 'Concept Sketch'),
      prompt: subTab === 'script' 
        ? `Generate high CTR guidelines for: "${savedScripts.find(s => s.id === selectedScriptId)?.title}"`
        : promptInput,
      style: styleSelection,
      composition: compositionSelection,
      textStyle: textStyleSelection,
      suggestedText: textOverlay,
      yourPhoto: uploadedYourPhoto,
      referenceImg: uploadedRefImg,
      bgUrl: `https://images.unsplash.com/photo-${getUnsplashID(keyword)}?auto=format&fit=crop&w=720&q=80`,
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      variants: generateVariants ? [
        `https://images.unsplash.com/photo-${getUnsplashID(keyword)}?auto=format&fit=crop&w=720&q=80`,
        `https://images.unsplash.com/photo-${getUnsplashID(keyword, 1)}?auto=format&fit=crop&w=720&q=80`,
        `https://images.unsplash.com/photo-${getUnsplashID(keyword, 2)}?auto=format&fit=crop&w=720&q=80`
      ] : []
    };

    updateLibrary([record, ...library]);
    addActivityLog('ideation' as any, `Generate Thumbnail: ${record.title}`, `Created visual guidelines & template concepts.`);
    setFeedbackMessage('🎉 Thumbnail layout successfully compiled and saved to library!');
    
    // Clear inputs
    setPromptInput('');
    setTopicHintText('');
    setAdditionalInstructions('');
    setUploadedYourPhoto(null);
    setUploadedRefImg(null);

    // Bounce active message
    setTimeout(() => {
      setFeedbackMessage('');
    }, 4000);
  };

  const getUnsplashID = (keyword: string, variantIndex = 0) => {
    const list: Record<string, string[]> = {
      developer: ['1607799279861-4dd421887fb3', '1555066931-4365d14bab8c', '1517694712202-14dd9538aa97'],
      bitcoin: ['1518546305927-5a555bb7020d', '1621416894569-0f39ed31d247', '1611974789855-9c2a0a7236a3'],
      workspace: ['1505740420928-5e560c06d30e', '1499951360447-b19be8fe80f5', '1585776245991-cf89dd7fc73a'],
      portrait: ['1534528741775-53994a69daeb', '1507003211169-0a1dd7228f2d', '1494790108377-be9c29b29330'],
      gaming: ['1542751371-adc38448a05e', '1538481199705-c710c4e965fc', '1612287230202-1bf7185d44ec'],
      productivity: ['1484417894907-623942c8ea29', '1488190211105-8b0e65b80b4e', '1453728013993-6d66e9c9123a'],
      abstract: ['1618005182384-a83a8bd57fbe', '1618005198143-e52834644027', '1541701494587-cb58502866ab']
    };
    const arr = list[keyword] || list['abstract'];
    return arr[variantIndex % arr.length] || arr[0];
  };

  const handleDeleteRecord = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = library.filter(record => record.id !== id);
    updateLibrary(updated);
  };

  const handleCopyPrompt = (prompt: string) => {
    navigator.clipboard.writeText(prompt);
    setFeedbackMessage('📋 Copied full design description prompt to clipboard!');
    setTimeout(() => {
      setFeedbackMessage('');
    }, 2500);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto py-2 pr-1 animate-fade-in text-slate-100">

      {errorMessage && (
        <div className="bg-red-950/40 border border-red-900/65 p-4 rounded-xl text-red-400 text-xs flex items-center gap-2 animate-fade-in">
          <X className="h-4 w-4 text-red-500 shrink-0" />
          <span>{errorMessage}</span>
          <button onClick={() => setErrorMessage('')} className="ml-auto text-slate-400 hover:text-white">
            <X className="h-3 w-3" />
          </button>
        </div>
      )}

      {feedbackMessage && (
        <div className="bg-emerald-950/40 border border-emerald-900/60 p-4 rounded-xl text-emerald-400 text-xs flex items-center gap-2 animate-fade-in">
          <Check className="h-4 w-4 text-emerald-500 shrink-0" />
          <span>{feedbackMessage}</span>
        </div>
      )}

      {/* SECTION 1: CREATE YOUR THUMBNAIL (Dashboard container matching screen captures) */}
      <div className="bg-[#121214] border border-[#1f1f23] rounded-xl p-6 space-y-6">
        
        {/* Title Header line */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#e50914] text-[10px] font-extrabold text-white">1</span>
            <h3 className="font-extrabold text-white text-base">Create Your Thumbnail</h3>
          </div>
        </div>

        {/* Mini-subtabs toolbar matching exactly with layout */}
        <div className="bg-[#1e1e22]/50 p-1 rounded-xl border border-[#1f1f23] grid grid-cols-4 gap-1">
          <button
            onClick={() => setSubTab('describe')}
            className={`py-2 px-3 text-xs font-bold rounded-lg transition-all duration-200. flex items-center justify-center gap-1.5 ${
              subTab === 'describe'
                ? 'bg-[#121214] text-white border border-[#2f2f35]'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Describe</span>
          </button>

          <button
            onClick={() => setSubTab('script')}
            className={`py-2 px-3 text-xs font-bold rounded-lg transition-all duration-200. flex items-center justify-center gap-1.5 ${
              subTab === 'script'
                ? 'bg-[#121214] text-white border border-[#2f2f35]'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <FileText className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">From Script</span>
          </button>

          <button
            onClick={() => setSubTab('competitor')}
            className={`py-2 px-3 text-xs font-bold rounded-lg transition-all duration-200. flex items-center justify-center gap-1.5 ${
              subTab === 'competitor'
                ? 'bg-[#121214] text-white border border-[#2f2f35]'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Competitor</span>
          </button>

          <button
            onClick={() => setSubTab('reference')}
            className={`py-2 px-3 text-xs font-bold rounded-lg transition-all duration-200. flex items-center justify-center gap-1.5 ${
              subTab === 'reference'
                ? 'bg-[#121214] text-white border border-[#2f2f35]'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Upload className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Reference</span>
          </button>
        </div>

        {/* INPUT LAYOUTS BY SUB-TAB */}
        <div className="space-y-4 animate-fade-in">
          
          {/* TAB A: DESCRIBE TAB */}
          {subTab === 'describe' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Describe your thumbnail</label>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleLoadFavorite}
                    type="button"
                    className="flex items-center gap-1 text-[11px] font-bold text-slate-400 hover:text-yellow-400 bg-[#1e1e22] border border-[#2f2f35] px-2.5 py-1 rounded-lg transition"
                  >
                    <Star className="h-3 w-3 fill-amber-500/10" />
                    <span>Favorites</span>
                  </button>
                  <button
                    onClick={handleMagicAI}
                    type="button"
                    className="flex items-center gap-1 text-[11px] font-bold text-[#e50914] bg-red-950/20 border border-red-900/30 px-2.5 py-1 rounded-lg transition"
                  >
                    <Sparkles className="h-3 w-3" />
                    <span>Magic AI</span>
                  </button>
                </div>
              </div>

              <div className="relative">
                <textarea
                  rows={4}
                  maxLength={500}
                  value={promptInput}
                  onChange={(e) => setPromptInput(e.target.value)}
                  placeholder="E.g., A person looking shocked at their laptop screen with money flying around, bright yellow background..."
                  className="w-full bg-[#09090b] text-slate-200 text-xs border border-[#1f1f23] rounded-xl p-4 focus:outline-none focus:border-[#e50914] leading-relaxed resize-none font-sans"
                />
                <div className="absolute bottom-3 right-3 text-[10px] text-slate-500 font-mono">
                  {promptInput.length}/500
                </div>
              </div>
            </div>
          )}

          {/* TAB B: FROM SCRIPT TAB */}
          {subTab === 'script' && (
            <div className="space-y-3">
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Select a saved script</label>
              <select
                value={selectedScriptId}
                onChange={(e) => setSelectedScriptId(e.target.value)}
                className="w-full bg-[#1e1e22] text-slate-100 text-xs border border-[#2f2f35] rounded-xl px-4 py-3 focus:outline-none focus:border-[#e50914]"
              >
                <option value="" disabled>Choose a script...</option>
                {savedScripts.length === 0 ? (
                  <option disabled>No saved scripts found. Generate one in Scriptwriter first!</option>
                ) : (
                  savedScripts.map(s => (
                    <option key={s.id} value={s.id}>{s.title}</option>
                  ))
                )}
              </select>
            </div>
          )}

          {/* TAB C: COMPETITOR TAB */}
          {subTab === 'competitor' && (
            <div className="space-y-5">
              
              {/* Box A: Saved Competitors (Empty state placeholder matching Screenshot) */}
              <div className="bg-[#09090b] border border-dashed border-[#1f1f23] rounded-xl py-12 px-4 text-center flex flex-col items-center justify-center space-y-4">
                <div className="h-10 w-10 text-slate-600 bg-[#1e1e22] border border-[#2e2e34] rounded-full flex items-center justify-center scale-110">
                  <Eye className="h-5 w-5" />
                </div>
                <div className="space-y-1 max-w-sm">
                  <h4 className="text-white text-xs font-bold leading-tight">No competitor thumbnails saved</h4>
                  <p className="text-slate-500 text-[11px]">Save thumbnails from competitor channels to use as design seeds or layout inspiration.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('competitor')}
                  className="bg-[#1e1e22] hover:bg-slate-800 border border-[#2f2f35] font-bold text-xs text-white px-4 py-2 rounded-lg transition"
                >
                  Go to Competitor Research
                </button>
              </div>

              {/* Box B: Your Photo Upload */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  <span>Your Photo <small className="text-slate-500 lowercase">(optional)</small></span>
                  <button 
                    onClick={() => yourPhotoInputRefCompetitor.current?.click()}
                    className="text-[#e50914] flex items-center gap-1 hover:underline font-bold transition text-[10px]"
                  >
                    <ImageIcon className="h-3 w-3" />
                    <span>Library</span>
                  </button>
                </div>

                <div 
                  onDragOver={(e) => handleDragOver(e, setIsYourPhotoDragCompetitor)}
                  onDragLeave={(e) => handleDragLeave(e, setIsYourPhotoDragCompetitor)}
                  onDrop={(e) => handleDrop(e, 'yourPhoto', setIsYourPhotoDragCompetitor)}
                  onClick={() => yourPhotoInputRefCompetitor.current?.click()}
                  className={`bg-[#09090b] border border-dashed rounded-xl py-10 px-4 text-center flex flex-col items-center justify-center cursor-pointer transition ${
                    isYourPhotoDragCompetitor ? 'border-[#e50914] bg-red-950/10' : 'border-[#1f1f23] hover:border-[#2f2f35]'
                  }`}
                >
                  <input
                    type="file"
                    accept="image/*"
                    ref={yourPhotoInputRefCompetitor}
                    onChange={(e) => handleFileChange(e, 'yourPhoto')}
                    className="hidden"
                  />
                  {uploadedYourPhoto ? (
                    <div className="relative group max-w-xs" onClick={(e) => e.stopPropagation()}>
                      <img 
                        src={uploadedYourPhoto} 
                        alt="Your Face" 
                        className="rounded-lg max-h-32 object-contain border border-[#1f1f23]" 
                        referrerPolicy="no-referrer"
                      />
                      <button
                        onClick={() => setUploadedYourPhoto(null)}
                        className="absolute -top-2 -right-2 p-1 bg-red-600 hover:bg-red-700 text-white rounded-full transition shadow-md"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <div className="h-8 w-8 rounded-full bg-[#1c1c1e] text-slate-400 flex items-center justify-center mx-auto">
                        <Upload className="h-4 w-4" />
                      </div>
                      <div className="space-y-0.5">
                        <span className="text-xs font-bold text-white block">Upload your photo</span>
                        <span className="text-[10px] text-slate-500">To include yourself in the thumbnail layout</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Instructions text area */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block">Additional instructions (optional)</label>
                <textarea
                  rows={2}
                  value={additionalInstructions}
                  onChange={(e) => setAdditionalInstructions(e.target.value)}
                  placeholder="E.g., Make it brighter, add 'SHOCKED' text, use different colors..."
                  className="w-full bg-[#09090b] text-slate-200 text-xs border border-[#1f1f23] rounded-xl px-3 py-2.5 focus:outline-none focus:border-[#e50914]"
                />
              </div>

            </div>
          )}

          {/* TAB D: REFERENCE TAB */}
          {subTab === 'reference' && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Upload Column 1 */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    <span>Inspiration</span>
                    <button 
                      onClick={() => refImgInputRef.current?.click()}
                      className="text-[#e50914] flex items-center gap-1 hover:underline font-bold transition text-[10px]"
                    >
                      <ImageIcon className="h-3 w-3" />
                      <span>Library</span>
                    </button>
                  </div>

                  <div 
                    onDragOver={(e) => handleDragOver(e, setIsRefDrag)}
                    onDragLeave={(e) => handleDragLeave(e, setIsRefDrag)}
                    onDrop={(e) => handleDrop(e, 'ref', setIsRefDrag)}
                    onClick={() => refImgInputRef.current?.click()}
                    className={`bg-[#09090b] border border-dashed rounded-xl py-12 px-4 text-center h-[140px] flex flex-col items-center justify-center cursor-pointer transition ${
                      isRefDrag ? 'border-[#e50914] bg-red-950/10' : 'border-[#1f1f23] hover:border-[#2f2f35]'
                    }`}
                  >
                    <input
                      type="file"
                      accept="image/*"
                      ref={refImgInputRef}
                      onChange={(e) => handleFileChange(e, 'ref')}
                      className="hidden"
                    />
                    {uploadedRefImg ? (
                      <div className="relative group max-w-full" onClick={(e) => e.stopPropagation()}>
                        <img 
                          src={uploadedRefImg} 
                          alt="Inspiration" 
                          className="rounded-lg max-h-[110px] object-contain border border-[#1f1f23]" 
                          referrerPolicy="no-referrer"
                        />
                        <button
                          onClick={() => setUploadedRefImg(null)}
                          className="absolute -top-2 -right-2 p-1 bg-red-600 hover:bg-red-700 text-white rounded-full transition shadow-md"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <div className="h-8 w-8 rounded-full bg-[#1c1c1e] text-slate-400 flex items-center justify-center mx-auto">
                          <Upload className="h-4 w-4" />
                        </div>
                        <div className="space-y-0.5">
                          <span className="text-xs font-bold text-white block">Upload reference</span>
                          <span className="text-[10px] text-slate-500">JPG, PNG or WEBP (max 5MB)</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Upload Column 2 */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    <span>Your Photo <small className="text-slate-500 lowercase">(optional)</small></span>
                    <button 
                      onClick={() => yourPhotoInputRef.current?.click()}
                      className="text-[#e50914] flex items-center gap-1 hover:underline font-bold transition text-[10px]"
                    >
                      <ImageIcon className="h-3 w-3" />
                      <span>Library</span>
                    </button>
                  </div>

                  <div 
                    onDragOver={(e) => handleDragOver(e, setIsYourPhotoDrag)}
                    onDragLeave={(e) => handleDragLeave(e, setIsYourPhotoDrag)}
                    onDrop={(e) => handleDrop(e, 'yourPhoto', setIsYourPhotoDrag)}
                    onClick={() => yourPhotoInputRef.current?.click()}
                    className={`bg-[#09090b] border border-dashed rounded-xl py-12 px-4 text-center h-[140px] flex flex-col items-center justify-center cursor-pointer transition ${
                      isYourPhotoDrag ? 'border-[#e50914] bg-red-950/10' : 'border-[#1f1f23] hover:border-[#2f2f35]'
                    }`}
                  >
                    <input
                      type="file"
                      accept="image/*"
                      ref={yourPhotoInputRef}
                      onChange={(e) => handleFileChange(e, 'yourPhoto')}
                      className="hidden"
                    />
                    {uploadedYourPhoto ? (
                      <div className="relative group max-w-full" onClick={(e) => e.stopPropagation()}>
                        <img 
                          src={uploadedYourPhoto} 
                          alt="Your Face" 
                          className="rounded-lg max-h-[110px] object-contain border border-[#1f1f23]" 
                          referrerPolicy="no-referrer"
                        />
                        <button
                          onClick={() => setUploadedYourPhoto(null)}
                          className="absolute -top-2 -right-2 p-1 bg-red-600 hover:bg-red-700 text-white rounded-full transition shadow-md"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <div className="h-8 w-8 rounded-full bg-[#1c1c1e] text-slate-400 flex items-center justify-center mx-auto">
                          <Upload className="h-4 w-4" />
                        </div>
                        <div className="space-y-0.5">
                          <span className="text-xs font-bold text-white block">Upload your photo</span>
                          <span className="text-[10px] text-slate-500">To include yourself in the thumbnail</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

              </div>

              {/* Instructions text area */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block">Additional instructions (optional)</label>
                <textarea
                  rows={2}
                  value={additionalInstructions}
                  onChange={(e) => setAdditionalInstructions(e.target.value)}
                  placeholder="Describe any changes or additions..."
                  className="w-full bg-[#09090b] text-slate-200 text-xs border border-[#1f1f23] rounded-xl px-3 py-2.5 focus:outline-none focus:border-[#e50914]"
                />
              </div>

            </div>
          )}

        </div>

        {/* STYLE OPTIONS (GRID) - Same in all subtabs */}
        <div className="space-y-3.5 border-t border-[#1f1f23]/60 pt-6">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block">Style Options</span>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* option 1: Style template */}
            <div className="space-y-1.5">
              <select
                value={styleSelection}
                onChange={(e) => setStyleSelection(e.target.value)}
                className="w-full bg-[#1e1e22] text-slate-100 text-xs border border-[#2f2f35] rounded-xl px-3.5 py-3 focus:outline-none focus:border-[#e50914]"
              >
                <option value="No style">No Style Draft</option>
                <option value="Sci-Fi / Cyberpunk">🤖 Sci-Fi / Cyberpunk</option>
                <option value="Bold Minimalist">✒️ Bold Minimalist</option>
                <option value="Neon Retro 80s">⚡ Neon Retro 80s</option>
                <option value="Dark Cinematic Matte">🎬 Dark Cinematic Matte</option>
                <option value="Bright High-Contrast Pop-Art">🎨 Bright High-Contrast Pop-Art</option>
              </select>
            </div>

            {/* option 2: Subject placement */}
            <div className="space-y-1.5">
              <select
                value={compositionSelection}
                onChange={(e) => setCompositionSelection(e.target.value)}
                className="w-full bg-[#1e1e22] text-slate-100 text-xs border border-[#2f2f35] rounded-xl px-3.5 py-3 focus:outline-none focus:border-[#e50914]"
              >
                <option value="Auto (AI decides)">Auto (AI decides grid)</option>
                <option value="Focal Portrait on Left">👤 Focal Portrait on Left</option>
                <option value="Centered Split Screen">🌗 Centered Split Screen</option>
                <option value="Extreme Close-up">🔍 Extreme Close-up</option>
                <option value="Rule of Thirds">📐 Rule of Thirds</option>
              </select>
            </div>

            {/* option 3: suggested overlays */}
            <div className="space-y-1.5">
              <select
                value={textStyleSelection}
                onChange={(e) => setTextStyleSelection(e.target.value)}
                className="w-full bg-[#1e1e22] text-slate-100 text-xs border border-[#2f2f35] rounded-xl px-3.5 py-3 focus:outline-none focus:border-[#e50914]"
              >
                <option value="AI suggests text">AI suggests text</option>
                <option value="Custom overlay text">Custom overlay text</option>
                <option value="No text overlays">No text overlays</option>
              </select>
            </div>
          </div>

          {/* Render Hint/Topic overlay input box if not 'No text' */}
          {textStyleSelection !== 'No text overlays' && (
            <div className="space-y-1.5 animate-fade-in">
              <input
                type="text"
                value={topicHintText}
                onChange={(e) => setTopicHintText(e.target.value)}
                placeholder="Topic / hint for AI to base text on"
                className="w-full bg-[#09090b] text-slate-200 text-xs border border-[#1f1f23] rounded-xl px-3.5 py-3 focus:outline-none focus:border-[#e50914]"
              />
            </div>
          )}

        </div>

        {/* BOTTOM CONFIG / SCRIPT LINK & TRIGGER TOGGLE BAR */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center border-t border-[#1f1f23]/60 pt-5">
          
          {/* Left block: generate multiple toggle switch */}
          <div className="flex items-center justify-between sm:justify-start gap-4">
            <label className="relative inline-flex items-center cursor-pointer select-none">
              <input
                type="checkbox"
                checked={generateVariants}
                onChange={(e) => setGenerateVariants(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-[#1e1e22] border border-[#2f2f35] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-400 after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#e50914] peer-checked:after:bg-white" />
              <span className="ml-3 text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <ImageIcon className="h-3.5 w-3.5" />
                Generate 3 variants
              </span>
            </label>
          </div>

          {/* Right block: optional relation link to Scripture scripts */}
          {subTab !== 'script' && (
            <div className="space-y-1 ml-auto w-full md:max-w-xs">
              <div className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                <FileText className="h-3 w-3 text-[#e50914]" />
                <span>Link to Script (optional)</span>
              </div>
              <select
                value={linkLabelScriptId}
                onChange={(e) => setLinkLabelScriptId(e.target.value)}
                className="w-full bg-[#1e1e22] text-slate-100 text-[11px] border border-[#2f2f35] rounded-xl px-3 py-2 focus:outline-none focus:border-[#e50914]"
              >
                <option value="">No script selected</option>
                {savedScripts.map(s => (
                  <option key={s.id} value={s.id}>{s.title}</option>
                ))}
              </select>
              <span className="text-[9px] text-[#e50914]/80 block pt-0.5">
                Thumbnails will be organized in a folder with this script's name
              </span>
            </div>
          )}

        </div>

        {/* RED GENERATE BUTTON MATCHING HIGH-CTR BRAND */}
        <div className="pt-2">
          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="w-full bg-[#e50914] hover:bg-[#c40811] disabled:bg-[#1e1415] disabled:text-red-800 disabled:cursor-not-allowed transition text-white px-6 py-4.5 rounded-xl font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg animate-pulse-slow"
          >
            {isGenerating ? (
              <>
                <History className="h-4 w-4 animate-spin" />
                <span>{genProgress}% Generating Thumbnail Sketch...</span>
              </>
            ) : (
              <>
                <Sparkles className="h-4.5 w-4.5" />
                <span>Generate Thumbnail ({generateVariants ? '25' : '15'} Credits)</span>
              </>
            )}
          </button>
        </div>

        {/* Progressive Loading Stepper bar */}
        {isGenerating && (
          <div className="bg-[#0e0e11] border border-[#1f1f23] rounded-xl p-5 mt-4 space-y-3 animate-fade-in">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#e50914] font-bold flex items-center gap-1.5">
                <History className="h-4 w-4 animate-spin text-[#e50914]" />
                <span>AI Rendering Engine Busy...</span>
              </span>
              <span className="font-mono text-slate-400 font-bold">{genProgress}%</span>
            </div>
            <div className="h-1.5 w-full bg-[#1c1c22] rounded-full overflow-hidden">
              <div 
                className="h-full bg-[#e50914] transition-all duration-300"
                style={{ width: `${genProgress}%` }}
              />
            </div>
            <div className="text-center text-[11px] text-slate-400 font-medium">
              {progressText}
            </div>
          </div>
        )}

      </div>

      {/* SECTION 3: YOUR LIBRARY */}
      <div className="bg-[#121214] border border-[#1f1f23] rounded-xl p-6 space-y-6">
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-800 text-[10px] font-extrabold text-slate-400">3</span>
            <h3 className="font-extrabold text-white text-base">Your Library</h3>
          </div>
          {library.length > 0 && (
            <span className="text-[11px] text-slate-500 font-mono font-bold">Total Layouts: {library.length}</span>
          )}
        </div>

        {library.length === 0 ? (
          /* Empty status matching Screenshot */
          <div className="border border-dashed border-[#1f1f23] rounded-xl py-20 px-6 text-center flex flex-col items-center justify-center space-y-4">
            <div className="h-11 w-11 text-slate-600 bg-[#1e1e22] border border-[#1f1f23] rounded-full flex items-center justify-center scale-110">
              <History className="h-5.5 w-5.5" />
            </div>
            <div className="space-y-1.5 max-w-sm">
              <h4 className="text-white text-xs font-bold">No saved thumbnails yet</h4>
              <p className="text-slate-500 text-[11px]">Generate your first thumbnail layout concept to populate your library catalog.</p>
            </div>
          </div>
        ) : (
          /* Populated responsive grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            {library.map((item) => (
              <div 
                key={item.id} 
                onClick={() => {
                  setSelectedThumbnail(item);
                  setActiveVariantView(0);
                }}
                className="group relative bg-[#09090b] border border-[#1f1f23] hover:border-[#2f2f35] rounded-xl overflow-hidden cursor-pointer transition-all duration-300 shadow hover:shadow-xl hover:-translate-y-0.5"
              >
                {/* Composite Thumbnail View (simulated) */}
                <div className="aspect-video w-full bg-slate-950 relative overflow-hidden">
                  <img 
                    src={item.bgUrl} 
                    alt={item.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Subtle vignette/gradient background shading */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Red/neon border framing based on style */}
                  {item.style === 'Neon Retro 80s' && (
                    <div className="absolute inset-0 border border-fuchsia-500/20 shadow-[inset_0_0_12px_rgba(240,46,170,0.15)]" />
                  )}
                  {item.style === 'Sci-Fi / Cyberpunk' && (
                    <div className="absolute inset-0 border border-cyan-500/20 shadow-[inset_0_0_12px_rgba(6,182,212,0.15)]" />
                  )}

                  {/* Render simulated Portrait Photo overlay if exists on left side or right depending on composition */}
                  {item.yourPhoto && (
                    <div className={`absolute bottom-0 h-[85%] z-20 transition-all ${
                      item.composition.includes('Left') ? 'left-2' : 'right-2'
                    }`}>
                      <img 
                        src={item.yourPhoto} 
                        alt="Your Face Overlay" 
                        className="h-full object-contain filter drop-shadow-[0_0_8px_rgba(229,9,20,0.5)] transform scale-x-[-1]"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  )}

                  {/* Red Badge/Text Overlay (Classic High-CTR element) */}
                  {item.textStyle !== 'No text overlays' && (
                    <div className={`absolute z-30 max-w-[70%] ${
                      item.composition.includes('Left') ? 'right-3 bottom-4' : 'left-3 bottom-4'
                    }`}>
                      <span className="block px-2.5 py-1.5 bg-[#e50914] text-white font-extrabold text-[13px] tracking-tighter uppercase transform -rotate-2 rounded shadow-lg border border-red-500 font-sans leading-none select-none text-outline">
                        {item.suggestedText}
                      </span>
                    </div>
                  )}

                  {/* Variant counter icon on upper-right */}
                  {item.variants.length > 0 && (
                    <div className="absolute top-2.5 right-2.5 px-2 py-0.5 bg-black/60 backdrop-blur border border-white/10 rounded text-[9px] font-bold text-slate-300">
                      3 Variants
                    </div>
                  )}

                  {/* Hover Quick actions overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-200 flex items-center justify-center gap-2">
                    <span className="p-2 bg-black/80 rounded-full text-white border border-white/10 hover:text-[#e50914] transition">
                      <Play className="h-4 w-4" />
                    </span>
                  </div>
                </div>

                {/* Info and delete block */}
                <div className="p-4 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <h5 className="font-extrabold text-white text-xs truncate leading-tight group-hover:text-[#e50914] transition">{item.title}</h5>
                    <button
                      onClick={(e) => handleDeleteRecord(item.id, e)}
                      className="text-slate-500 hover:text-red-500 p-0.5 rounded transition"
                      title="Remove Concept"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  
                  <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1">
                    <span className="px-1.5 py-0.5 bg-[#1e1e22] text-slate-400 font-semibold rounded text-[8px] uppercase tracking-wide truncate max-w-[130px]">{item.style}</span>
                    <span>{item.createdAt}</span>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>

      {/* DETAIL DRAWER / MODAL SIMULATION */}
      {selectedThumbnail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-[#121214] border border-[#1f1f23] rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl relative">
            
            {/* Header toolbar */}
            <div className="bg-[#18181c] border-b border-[#1f1f23] px-6 py-4 flex items-center justify-between">
              <div>
                <h4 className="font-extrabold text-white text-sm">{selectedThumbnail.title}</h4>
                <p className="text-[11px] text-slate-400 mt-0.5">Compiled Layout Specs & High-CTR Frame guidelines</p>
              </div>
              <button 
                onClick={() => setSelectedThumbnail(null)}
                className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Content body split */}
            <div className="p-6 space-y-6">
              
              {/* Main Preview Screen */}
              <div className="aspect-video w-full bg-black rounded-xl border border-[#1f1f23] relative overflow-hidden">
                <img 
                  src={(selectedThumbnail.variants && selectedThumbnail.variants.length > 0) 
                    ? selectedThumbnail.variants[activeVariantView] 
                    : selectedThumbnail.bgUrl
                  } 
                  alt="High Resolution Preview" 
                  className="w-full h-full object-cover" 
                  referrerPolicy="no-referrer"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                {/* Neon filters */}
                {selectedThumbnail.style === 'Neon Retro 80s' && (
                  <div className="absolute inset-0 border border-fuchsia-500/40 shadow-[inset_0_0_20px_rgba(240,46,170,0.25)]" />
                )}
                {selectedThumbnail.style === 'Sci-Fi / Cyberpunk' && (
                  <div className="absolute inset-0 border border-cyan-500/40 shadow-[inset_0_0_20px_rgba(6,182,212,0.25)]" />
                )}

                {/* Face Overlay inside detail view */}
                {selectedThumbnail.yourPhoto && (
                  <div className={`absolute bottom-0 h-[85%] z-20 ${
                    selectedThumbnail.composition.includes('Left') ? 'left-6' : 'right-6'
                  }`}>
                    <img 
                      src={selectedThumbnail.yourPhoto} 
                      alt="Your Face Facecam" 
                      className="h-full object-contain filter drop-shadow-[0_0_15px_rgba(229,9,20,0.5)] transform scale-x-[-1]"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                )}

                {/* Banner overlay text in detail view */}
                {selectedThumbnail.textStyle !== 'No text overlays' && (
                  <div className={`absolute z-30 max-w-[65%] ${
                    selectedThumbnail.composition.includes('Left') ? 'right-6 bottom-6' : 'left-6 bottom-6'
                  }`}>
                    <span className="block px-4 py-2 bg-[#e50914] text-white font-black text-lg sm:text-2xl tracking-tighter uppercase transform -rotate-1.5 rounded-lg shadow-xl border border-red-500 font-sans leading-none text-outline">
                      {selectedThumbnail.suggestedText}
                    </span>
                  </div>
                )}

                {/* Composition guideline overlay line overlays if requested as focal feature */}
                <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 pointer-events-none opacity-20 hover:opacity-100 transition-opacity duration-300">
                  <div className="border-r border-b border-dashed border-white/40" />
                  <div className="border-r border-b border-dashed border-white/40" />
                  <div className="border-b border-dashed border-white/40" />
                  <div className="border-r border-b border-dashed border-white/40" />
                  <div className="border-r border-b border-dashed border-white/40" />
                  <div className="border-b border-dashed border-white/40" />
                  <div className="border-r border-dashed border-white/40" />
                  <div className="border-r border-dashed border-white/40" />
                  <div />
                </div>
              </div>

              {/* Variant Toggles if they exist */}
              {selectedThumbnail.variants && selectedThumbnail.variants.length > 0 && (
                <div className="flex items-center gap-3 justify-center">
                  <span className="text-[10px] uppercase font-bold text-slate-500 mr-1.5">A/B Alternate Frames:</span>
                  {selectedThumbnail.variants.map((variantUrl, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveVariantView(index)}
                      className={`h-9 w-16 rounded-lg overflow-hidden border transition ${
                        activeVariantView === index ? 'border-[#e50914] scale-105' : 'border-[#1f1f23] hover:border-slate-600'
                      }`}
                    >
                      <img src={variantUrl} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </button>
                  ))}
                </div>
              )}

              {/* Blueprint details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1.5">
                <div className="bg-[#09090b] border border-[#1f1f23] rounded-xl p-4 space-y-3">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Generated Layout Specs</span>
                  
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between border-b border-[#1f1f23]/60 pb-1.5">
                      <span className="text-slate-500">Theme Style:</span>
                      <span className="font-semibold text-white">{selectedThumbnail.style}</span>
                    </div>
                    <div className="flex justify-between border-b border-[#1f1f23]/60 pb-1.5">
                      <span className="text-slate-500">Grid Composition:</span>
                      <span className="font-semibold text-white">{selectedThumbnail.composition}</span>
                    </div>
                    <div className="flex justify-between border-b border-[#1f1f23]/60 pb-1.5">
                      <span className="text-slate-500">Text overlay type:</span>
                      <span className="font-semibold text-white">{selectedThumbnail.textStyle}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Suggested wording:</span>
                      <span className="font-mono text-[#e50914] font-bold">{selectedThumbnail.suggestedText}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-[#09090b] border border-[#1f1f23] rounded-xl p-4 flex flex-col justify-between">
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Seed prompt constraints</span>
                    <p className="text-xs text-slate-300 leading-relaxed font-mono max-h-[80px] overflow-y-auto">
                      {selectedThumbnail.prompt || "No raw descriptors submitted."}
                    </p>
                  </div>

                  <div className="flex gap-2.5 pt-3">
                    <button
                      onClick={() => handleCopyPrompt(selectedThumbnail.prompt)}
                      className="flex-1 bg-[#1e1e22]/80 hover:bg-[#1e1e22] text-slate-300 hover:text-white border border-[#2f2f35] py-2 px-3.5 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Prompt</span>
                    </button>
                    
                    <a
                      href={(selectedThumbnail.variants && selectedThumbnail.variants.length > 0) 
                        ? selectedThumbnail.variants[activeVariantView] 
                        : selectedThumbnail.bgUrl
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-[#e50914] hover:bg-[#c40811] text-white py-2 px-3.5 rounded-lg text-xs font-semibold transition flex items-center justify-center gap-1.5 shadow"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Download JPG</span>
                    </a>
                  </div>
                </div>

              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
