import React, { useState } from 'react';
import { 
  Palette, Sparkles, User, Image as ImageIcon, Type, FileText, 
  Hash, ClipboardList, RefreshCw, Copy, Check, Info, HelpCircle, 
  Trash2, Globe, CheckCircle2, ChevronRight, Bookmark
} from 'lucide-react';
import { useApp } from '../context/AppContext';

interface ChannelAssetSet {
  id: string;
  niche: string;
  style: string;
  keywords: string;
  audience: string;
  brandIdentity?: {
    colors: string[];
    mood: string;
    fontPairing: string;
  };
  profilePicUrl?: string; // or inline HTML/SVG representation
  bannerUrl?: string;
  names: string[];
  description: string;
  tags: string[];
  defaultVideoDesc: string;
  createdAt: string;
}

export default function ChannelCreationTab() {
  const { addActivityLog } = useApp();
  const [activeSubTab, setActiveSubTab] = useState<'create' | 'library'>('create');
  
  // Settings inputs
  const [niche, setNiche] = useState('');
  const [visualStyle, setVisualStyle] = useState('Modern & Clean');
  const [keywords, setKeywords] = useState('');
  const [audience, setAudience] = useState('');

  // States of generated items
  const [isGeneratingBrand, setIsGeneratingBrand] = useState(false);
  const [brand, setBrand] = useState<{
    colors: string[];
    colorsNames: string[];
    mood: string;
    fontPairing: string;
  } | null>(null);

  const [isGeneratingProfile, setIsGeneratingProfile] = useState(false);
  const [profilePic, setProfilePic] = useState<{
    text: string;
    bgColor: string;
    svgSeed: string;
  } | null>(null);

  const [isGeneratingBanner, setIsGeneratingBanner] = useState(false);
  const [banner, setBanner] = useState<{
    slogan: string;
    bgColor: string;
    textColor: string;
  } | null>(null);

  const [isGeneratingNames, setIsGeneratingNames] = useState(false);
  const [names, setNames] = useState<string[]>([]);

  const [isGeneratingDesc, setIsGeneratingDesc] = useState(false);
  const [description, setDescription] = useState<string>('');

  const [isGeneratingTags, setIsGeneratingTags] = useState(false);
  const [tags, setTags] = useState<string[]>([]);

  const [isGeneratingTemplate, setIsGeneratingTemplate] = useState(false);
  const [defaultTemplate, setDefaultTemplate] = useState<string>('');

  // Built library count
  const [savedChannels, setSavedChannels] = useState<ChannelAssetSet[]>([]);

  // Copies indicators
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const handleGenerateBrand = () => {
    if (!niche) {
      alert('Please fill out the Channel Niche field first.');
      return;
    }
    setIsGeneratingBrand(true);
    setTimeout(() => {
      // Cohesive colors based on style of Choice
      let colors = ['#e50914', '#1f1f23', '#121214', '#ffffff'];
      let colorsNames = ['Netflix Red', 'Dark Slate', 'Pure Charcoal', 'Bright White'];
      let fontPairing = 'Space Grotesk + Inter';
      let mood = 'High-end, striking contrast with elegant details.';

      if (visualStyle === 'Cyberpunk & Tech' || visualStyle?.includes('Cyberpunk')) {
        colors = ['#00f0ff', '#ff003c', '#1a0826', '#05010d'];
        colorsNames = ['Cyan Neon', 'Magenta Edge', 'Cyber Grape', 'Vantablack'];
        fontPairing = 'JetBrains Mono + Fira Code';
        mood = 'Futuristic high-saturation neon contrasts with tech grid structures.';
      } else if (visualStyle === 'Warm & Cozy') {
        colors = ['#d1a153', '#fcf8f2', '#4a3b32', '#8c7a6b'];
        colorsNames = ['Warm Gold', 'Soft Linen', 'Espresso Dark', 'Tuscan Sand'];
        fontPairing = 'Playfair Display + Plus Jakarta Sans';
        mood = 'Earthy tones, comforting luxury, rich typography.';
      } else if (visualStyle === 'Bold & Energetic') {
        colors = ['#ff9100', '#101113', '#ffeb3b', '#ffffff'];
        colorsNames = ['Sonic Orange', 'Deep Abyss', 'High-Volt Yellow', 'Pure White'];
        fontPairing = 'Outfit + Inter';
        mood = 'Ultra dynamic, maximum energy, high readability.';
      }

      setBrand({ colors, colorsNames, fontPairing, mood });
      setIsGeneratingBrand(false);
      addActivityLog('ideation' as any, `Generated Brand Identity`, `Theme matching visual style: ${visualStyle}`);
    }, 1000);
  };

  const handleGenerateProfile = () => {
    if (!niche) {
      alert('Please specify your Niche first!');
      return;
    }
    setIsGeneratingProfile(true);
    setTimeout(() => {
      const acronym = niche.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() || 'YT';
      const bgColor = brand ? brand.colors[0] : '#e50914';
      setProfilePic({
        text: acronym,
        bgColor: bgColor,
        svgSeed: `<svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="48" fill="${bgColor}" fill-opacity="0.15" stroke="${bgColor}" stroke-width="2"/>
          <circle cx="50" cy="50" r="38" fill="${bgColor}" />
          <text x="50%" y="54%" font-family="Outfit, Inter, sans-serif" font-weight="900" font-size="24" fill="#ffffff" dominant-baseline="middle" text-anchor="middle">${acronym}</text>
        </svg>`
      });
      setIsGeneratingProfile(false);
      addActivityLog('ideation' as any, `Created Channel Profile Icon`, `Niche: ${niche}`);
    }, 900);
  };

  const handleGenerateBanner = () => {
    if (!niche) {
      alert('Please specify your Niche first!');
      return;
    }
    setIsGeneratingBanner(true);
    setTimeout(() => {
      const bg = brand ? brand.colors[2] : '#121214';
      const textCol = brand ? brand.colors[3] : '#ffffff';
      const accent = brand ? brand.colors[0] : '#e50914';
      
      let slogan = `High-Yield Insights and Analysis`;
      if (visualStyle.includes('Cyberpunk') || niche.toLowerCase().includes('tech')) {
        slogan = `Decentralized tech, parsed & decoded daily.`;
      } else if (visualStyle.includes('Warm')) {
        slogan = `A comforting corner of stories & deep logs.`;
      } else if (visualStyle.includes('Bold') || niche.toLowerCase().includes('finance')) {
        slogan = `Weekly playbooks for scaling your leverage fast.`;
      }

      setBanner({
        slogan,
        bgColor: bg,
        textColor: textCol
      });
      setIsGeneratingBanner(false);
      addActivityLog('ideation' as any, `Created wide YouTube Banner template`, niche);
    }, 1100);
  };

  const handleGenerateNames = () => {
    if (!niche) {
      alert('Please specify your Niche first!');
      return;
    }
    setIsGeneratingNames(true);
    setTimeout(() => {
      const base = niche.split(',')[0].trim();
      const suggestions = [
        `The ${base} Playbook`,
        `Faceless ${base} Hub`,
        `${base} Decoded`,
        `Infinite ${base}`
      ];
      setNames(suggestions);
      setIsGeneratingNames(false);
      addActivityLog('ideation' as any, `Generated 4 Channel Names`, niche);
    }, 700);
  };

  const handleGenerateDesc = () => {
    if (!niche) {
      alert('Please specify your Niche first!');
      return;
    }
    setIsGeneratingDesc(true);
    setTimeout(() => {
      const base = niche.split(',')[0].trim();
      const aud = audience || 'passionate subscribers';
      const keyStr = keywords || 'strategy, analysis, deep dives';
      const text = `Welcome to the home of high-retention storytelling based on the finest ${base} trends. \n\nWe provide ${aud} with deep, high-fidelity analyses that decode the secrets of ${keyStr}. New videos drop every single week to fuel your curiosity.\n\nSubscribe and turn on notifications to never miss a deep dive!`;
      setDescription(text);
      setIsGeneratingDesc(false);
      addActivityLog('ideation' as any, `Generated Channel Bio / About`, niche);
    }, 1000);
  };

  const handleGenerateTags = () => {
    if (!niche) {
      alert('Please specify your Niche first!');
      return;
    }
    setIsGeneratingTags(true);
    setTimeout(() => {
      const base = niche.toLowerCase().split(',')[0].trim().replace(/\s+/g, '');
      const defaultTags = [base, `${base}tutorial`, `${base}analysis`, 'documentary', 'facelesschannel', 'educational', 'trends'];
      setTags(defaultTags);
      setIsGeneratingTags(false);
      addActivityLog('ideation' as any, `Generated video / channel tags`, niche);
    }, 800);
  };

  const handleGenerateTemplate = () => {
    if (!niche) {
      alert('Please specify your Niche first!');
      return;
    }
    setIsGeneratingTemplate(true);
    setTimeout(() => {
      const base = niche.split(',')[0].trim();
      const text = `🔥 Watch our latest playlists: [Link]\n👇 Subscribe to never miss an update: [Link]\n\nAbout this video:\nIn today's video, we explore a deeply requested segment concerning ${base}. Let us know your thoughts in the comment section below!\n\n📧 Business Inquiries: contact@mychannel.com\n\n#YouTube #${base.replace(/\s+/g, '')} #FacelessCreator`;
      setDefaultTemplate(text);
      setIsGeneratingTemplate(false);
      addActivityLog('ideation' as any, `Generated default description template`, niche);
    }, 900);
  };

  const handleSaveChannelToLibrary = () => {
    if (!niche) {
      alert('Please insert niche config first.');
      return;
    }

    const newChannelSet: ChannelAssetSet = {
      id: Date.now().toString(),
      niche,
      style: visualStyle,
      keywords: keywords || 'Default Keywords',
      audience: audience || 'Engaged Viewers',
      brandIdentity: brand ? {
        colors: brand.colors,
        mood: brand.mood,
        fontPairing: brand.fontPairing
      } : undefined,
      names: names.length > 0 ? names : [`The ${niche} Project`],
      description: description || 'Beautifully crafted faceless channel.',
      tags: tags.length > 0 ? tags : ['content', 'youtube'],
      defaultVideoDesc: defaultTemplate || 'Description template',
      createdAt: new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
    };

    setSavedChannels(prev => [newChannelSet, ...prev]);
    addActivityLog('ideation' as any, `Saved Channel Setup to Library`, niche);
    alert('Success! Saved this channel creation portfolio to your Library.');
    
    // Clear forms and progress
    setNiche('');
    setKeywords('');
    setAudience('');
    setBrand(null);
    setProfilePic(null);
    setBanner(null);
    setNames([]);
    setDescription('');
    setTags([]);
    setDefaultTemplate('');
  };

  const handleDeleteSaved = (id: string) => {
    setSavedChannels(prev => prev.filter(c => c.id !== id));
  };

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
          <span>Library ({savedChannels.length})</span>
        </button>
      </div>

      {activeSubTab === 'create' ? (
        <div className="space-y-6">
          
          {/* Channel Settings Block */}
          <div className="bg-[#121214] border border-[#1f1f23] p-6 rounded-xl space-y-4">
            <div>
              <div className="flex items-center gap-2">
                <Sparkles className="h-4.5 w-4.5 text-[#e50914]" />
                <h3 className="font-bold text-white text-base">Channel Settings</h3>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                These settings will be used for all generations
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-1">
              {/* Niche */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Channel Niche *</label>
                <input
                  type="text"
                  required
                  value={niche}
                  onChange={e => setNiche(e.target.value)}
                  placeholder="e.g., Tech Reviews, Gaming, Cooking"
                  className="w-full p-2.5 bg-[#09090b] border border-[#1f1f23] rounded-lg text-xs text-white placeholder-slate-600 focus:outline-none focus:border-[#e50914]"
                />
              </div>

              {/* Visual Style */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Visual Style</label>
                <select
                  value={visualStyle}
                  onChange={e => setVisualStyle(e.target.value)}
                  className="w-full p-2.5 bg-[#09090b] border border-[#1f1f23] rounded-lg text-xs text-white placeholder-slate-600 focus:outline-none focus:border-[#e50914] cursor-pointer"
                >
                  <option value="Modern & Clean">Modern & Clean</option>
                  <option value="Cyberpunk & Tech">Cyberpunk & Tech</option>
                  <option value="Warm & Cozy">Warm & Cozy</option>
                  <option value="Bold & Energetic">Bold & Energetic</option>
                </select>
              </div>

              {/* Keywords */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Keywords (comma-separated)</label>
                <input
                  type="text"
                  value={keywords}
                  onChange={e => setKeywords(e.target.value)}
                  placeholder="e.g., gadgets, unboxing, reviews"
                  className="w-full p-2.5 bg-[#09090b] border border-[#1f1f23] rounded-lg text-xs text-white placeholder-slate-600 focus:outline-none focus:border-[#e50914]"
                />
              </div>

              {/* Target Audience */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Target Audience</label>
                <input
                  type="text"
                  value={audience}
                  onChange={e => setAudience(e.target.value)}
                  placeholder="e.g., tech enthusiasts, gamers"
                  className="w-full p-2.5 bg-[#09090b] border border-[#1f1f23] rounded-lg text-xs text-white placeholder-slate-600 focus:outline-none focus:border-[#e50914]"
                />
              </div>
            </div>
          </div>

          {/* Brand Identity Board */}
          <div className="bg-[#121214] border border-[#1f1f23] p-6 rounded-xl space-y-4">
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div className="flex items-center gap-2">
                <Palette className="h-5 w-5 text-fuchsia-500" />
                <h3 className="font-bold text-white text-base">Brand Identity</h3>
                <span className="px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-widest bg-fuchsia-950/40 text-fuchsia-400 border border-fuchsia-900/40 rounded-full">
                  Unified Branding
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-400">
              Generate a cohesive color palette and style for matching profile and banner
            </p>

            <button
              onClick={handleGenerateBrand}
              disabled={isGeneratingBrand}
              className="w-full py-2.5 bg-[#e50914] hover:bg-[#c40811] text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow transition"
            >
              <RefreshCw className={`h-4 w-4 ${isGeneratingBrand ? 'animate-spin' : ''}`} />
              <span>{isGeneratingBrand ? 'Generating Mood Board...' : 'Generate Brand Identity'}</span>
            </button>

            {brand ? (
              <div className="p-4 bg-[#09090b] border border-[#1f1f23] rounded-xl space-y-3 animate-fade-in">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <span className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">Color Palette</span>
                    <div className="flex flex-wrap gap-3">
                      {brand.colors.map((color, index) => (
                        <div key={index} className="flex items-center gap-2 bg-[#121214] p-1.5 pr-3 rounded-lg border border-[#1f1f23]">
                          <div 
                            className="h-6 w-6 rounded-md border border-white/10" 
                            style={{ backgroundColor: color }}
                          />
                          <div>
                            <p className="text-[10px] font-bold text-white">{brand.colorsNames[index]}</p>
                            <p className="text-[9px] text-slate-500 font-mono uppercase">{color}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">Typography & Mood</span>
                    <p className="text-xs text-white font-bold">Fonts: <span className="font-mono text-xs text-sky-400 font-normal">{brand.fontPairing}</span></p>
                    <p className="text-xs text-slate-400 leading-relaxed italic mt-1 font-medium">"{brand.mood}"</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="border border-dashed border-[#1f1f23] rounded-xl py-8 px-4 flex flex-col items-center justify-center text-center">
                <Palette className="h-8 w-8 text-slate-700 mb-2 stroke-[1.5]" />
                <p className="text-slate-400 font-semibold text-xs">Generate a brand identity first</p>
                <p className="text-slate-500 text-[11px] mt-0.5">This ensures your profile picture and banner match</p>
              </div>
            )}
          </div>

          {/* Grid Layouts for Profiler and Banner */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Profile Picture Panel */}
            <div className="bg-[#121214] border border-[#1f1f23] p-6 rounded-xl space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <User className="h-4.5 w-4.5 text-sky-400" />
                  <h3 className="font-bold text-white text-sm">Profile Picture</h3>
                </div>
                <span className="px-2 py-0.5 text-[9px] font-bold bg-[#1f1f23] text-slate-400 rounded">
                  98×98 min
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-snug">
                Square image for your channel avatar
              </p>

              <div className="h-40 bg-[#09090b] border border-[#1f1f23] rounded-xl flex items-center justify-center">
                {profilePic ? (
                  <div className="flex flex-col items-center gap-2 animate-fade-in">
                    <div 
                      className="h-20 w-20 rounded-full border border-[#2f2f35] flex items-center justify-center font-bold text-xl text-white shadow"
                      style={{ backgroundColor: profilePic.bgColor }}
                    >
                      {profilePic.text}
                    </div>
                    <span className="text-[10px] text-slate-500 font-mono tracking-wider">Dynamic Vector Asset</span>
                  </div>
                ) : (
                  <div className="text-center">
                    <User className="h-8 w-8 text-slate-700 mx-auto mb-2 stroke-[1.5]" />
                    <p className="text-slate-500 text-xs font-semibold">Generate to preview</p>
                  </div>
                )}
              </div>

              <button
                onClick={handleGenerateProfile}
                disabled={isGeneratingProfile}
                className="w-full py-2 bg-[#e50914] hover:bg-[#c40811] text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${isGeneratingProfile ? 'animate-spin' : ''}`} />
                <span>{isGeneratingProfile ? 'Designing Avatar...' : 'Generate'}</span>
              </button>
            </div>

            {/* Channel Banner Panel */}
            <div className="bg-[#121214] border border-[#1f1f23] p-6 rounded-xl space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <ImageIcon className="h-4.5 w-4.5 text-emerald-400" />
                  <h3 className="font-bold text-white text-sm">Channel Banner</h3>
                </div>
                <span className="px-2 py-0.5 text-[9px] font-bold bg-[#1f1f23] text-slate-400 rounded">
                  2048×1152 min
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-snug">
                Wide banner for your channel page
              </p>

              <div className="h-40 bg-[#09090b] border border-[#1f1f23] rounded-xl flex items-center justify-center overflow-hidden">
                {banner ? (
                  <div 
                    className="w-full h-full p-4 flex flex-col justify-center text-center relative border border-white/5 animate-fade-in"
                    style={{ backgroundColor: banner.bgColor }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-[#e50914]/5 to-[#ff9100]/5 pointer-events-none" />
                    <h4 
                      className="font-black text-sm uppercase tracking-widest"
                      style={{ color: banner.textColor }}
                    >
                      {niche ? niche.split(',')[0].toUpperCase() : 'YOUR CHANNEL'}
                    </h4>
                    <p className="text-[10px] text-slate-400 mt-2 font-mono italic">
                      "{banner.slogan}"
                    </p>
                    <span className="text-[9px] text-slate-600 mt-3 uppercase tracking-wider">Weekly Direct Uploads</span>
                  </div>
                ) : (
                  <div className="text-center">
                    <ImageIcon className="h-8 w-8 text-slate-700 mx-auto mb-2 stroke-[1.5]" />
                    <p className="text-slate-500 text-xs font-semibold">Generate to preview</p>
                  </div>
                )}
              </div>

              <button
                onClick={handleGenerateBanner}
                disabled={isGeneratingBanner}
                className="w-full py-2 bg-[#e50914] hover:bg-[#c40811] text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${isGeneratingBanner ? 'animate-spin' : ''}`} />
                <span>{isGeneratingBanner ? 'Rendering Banner...' : 'Generate'}</span>
              </button>
            </div>
          </div>

          {/* Grid Layouts for Names and Descriptions */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Channel Name Panel */}
            <div className="bg-[#121214] border border-[#1f1f23] p-6 rounded-xl space-y-4">
              <div className="flex items-center gap-2">
                <Type className="h-4.5 w-4.5 text-violet-400" />
                <h3 className="font-bold text-white text-sm">Channel Name</h3>
              </div>
              <p className="text-xs text-slate-400">
                AI-generated name suggestions for your channel
              </p>

              <button
                onClick={handleGenerateNames}
                disabled={isGeneratingNames}
                className="w-full py-2 bg-[#e50914] hover:bg-[#c40811] text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>{isGeneratingNames ? 'Brainstorming Names...' : 'Generate Names'}</span>
              </button>

              {names.length > 0 && (
                <div className="space-y-2 animate-fade-in pt-1">
                  {names.map((name, i) => (
                    <div key={i} className="flex items-center justify-between p-2.5 bg-[#09090b] border border-[#1f1f23] rounded-lg">
                      <span className="text-xs font-bold text-white">{name}</span>
                      <button
                        onClick={() => handleCopy(name, `name-${i}`)}
                        className="text-slate-500 hover:text-white p-1 rounded transition flex items-center gap-1"
                        title="Copy to clipboard"
                      >
                        {copiedId === `name-${i}` ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Channel Description Panel */}
            <div className="bg-[#121214] border border-[#1f1f23] p-6 rounded-xl space-y-4">
              <div className="flex items-center gap-2">
                <FileText className="h-4.5 w-4.5 text-amber-500" />
                <h3 className="font-bold text-white text-sm">Channel Description</h3>
              </div>
              <p className="text-xs text-slate-400">
                Compelling description for your About section
              </p>

              <button
                onClick={handleGenerateDesc}
                disabled={isGeneratingDesc}
                className="w-full py-2 bg-[#e50914] hover:bg-[#c40811] text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>{isGeneratingDesc ? 'Composing Bio...' : 'Generate Description'}</span>
              </button>

              <div className="min-h-[100px] bg-[#09090b] border border-[#1f1f23] rounded-xl p-4 flex flex-col justify-between">
                {description ? (
                  <div className="space-y-3 animate-fade-in">
                    <p className="text-xs text-slate-300 whitespace-pre-wrap leading-relaxed">
                      {description}
                    </p>
                    <div className="flex justify-end pt-2">
                      <button
                        onClick={() => handleCopy(description, 'desc')}
                        className="px-3 py-1.5 bg-[#121214] hover:bg-[#1f1f23] text-slate-300 hover:text-white text-[11px] font-semibold border border-[#1f1f23] rounded-lg transition flex items-center gap-1.5"
                      >
                        {copiedId === 'desc' ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-500" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>Copy Bio</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="m-auto text-center">
                    <FileText className="h-8 w-8 text-slate-700 mx-auto mb-2 stroke-[1.5]" />
                    <p className="text-slate-500 text-xs font-semibold">Generate a description to preview</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Grid Layouts for Tags and Default Descriptions */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Channel Tags Panel */}
            <div className="bg-[#121214] border border-[#1f1f23] p-6 rounded-xl space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <Hash className="h-4.5 w-4.5 text-pink-500" />
                  <h3 className="font-bold text-white text-sm">Channel Tags</h3>
                </div>
                <span className="px-2 py-0.5 text-[9px] font-bold bg-[#1f1f23] text-slate-400 rounded">
                  YouTube Keywords
                </span>
              </div>
              <p className="text-xs text-slate-400">
                SEO keywords for your channel settings (Zoekwoorden)
              </p>

              <button
                onClick={handleGenerateTags}
                disabled={isGeneratingTags}
                className="w-full py-2 bg-[#e50914] hover:bg-[#c40811] text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>{isGeneratingTags ? 'Extracting Keywords...' : 'Generate Tags'}</span>
              </button>

              {tags.length > 0 && (
                <div className="p-4 bg-[#09090b] border border-[#1f1f23] rounded-xl space-y-3.5 animate-fade-in">
                  <span className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">Calculated Keywords</span>
                  <div className="flex flex-wrap gap-1.5">
                    {tags.map((tag, idx) => (
                      <span 
                        key={idx} 
                        className="px-2.5 py-1 text-xs font-medium bg-[#121214] border border-[#1f1f23] text-slate-300 rounded-lg hover:text-white transition cursor-pointer"
                        onClick={() => handleCopy(tag, `tag-${idx}`)}
                        title="Click to copy"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex justify-end pt-1">
                    <button
                      onClick={() => handleCopy(tags.join(', '), 'tags-bulk')}
                      className="text-[10px] font-medium text-slate-500 hover:text-[#e50914] transition"
                    >
                      {copiedId === 'tags-bulk' ? 'Copied all tags!' : 'Copy Tags as Comma-Separated'}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Default Video Description Panel */}
            <div className="bg-[#121214] border border-[#1f1f23] p-6 rounded-xl space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <FileText className="h-4.5 w-4.5 text-[#e50914]" />
                  <h3 className="font-bold text-white text-sm">Default Video Description</h3>
                </div>
                <span className="px-2 py-0.5 text-[9px] font-bold bg-[#1f1f23] text-slate-400 rounded">
                  Upload Default
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Template text appended to every video description
              </p>

              <button
                onClick={handleGenerateTemplate}
                disabled={isGeneratingTemplate}
                className="w-full py-2 bg-[#e50914] hover:bg-[#c40811] text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>{isGeneratingTemplate ? 'Formatting Template...' : 'Generate Template'}</span>
              </button>

              {defaultTemplate && (
                <div className="p-4 bg-[#09090b] border border-[#1f1f23] rounded-xl space-y-3.5 animate-fade-in relative">
                  <pre className="text-[11px] leading-relaxed text-slate-300 break-all font-mono whitespace-pre-wrap max-h-32 overflow-y-auto w-full">
                    {defaultTemplate}
                  </pre>
                  <div className="flex justify-end pt-2">
                    <button
                      onClick={() => handleCopy(defaultTemplate, 'template')}
                      className="px-3 py-1.5 bg-[#121214] hover:bg-[#1f1f23] text-slate-300 hover:text-white text-[11px] font-semibold border border-[#1f1f23] rounded-lg transition flex items-center gap-1.5"
                    >
                      {copiedId === 'template' ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-500" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy Template</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Action to Save Configuration portfolio */}
          <div className="pt-2">
            <button
              onClick={handleSaveChannelToLibrary}
              className="w-full py-3.5 bg-gradient-to-r from-[#e50914] to-red-600 hover:from-red-600 hover:to-red-700 text-white font-extrabold rounded-xl text-xs transition shadow-md flex items-center justify-center gap-2"
            >
              <Bookmark className="h-4.5 w-4.5" />
              <span>Save Completed Channel Suite to Library</span>
            </button>
          </div>

        </div>
      ) : (
        /* Saved channels Library view */
        <div className="space-y-4">
          {savedChannels.length === 0 ? (
            <div className="bg-[#121214] border border-[#1f1f23] rounded-xl py-20 px-6 flex flex-col items-center justify-center text-center">
              <Bookmark className="h-12 w-12 text-slate-700 mb-3 stroke-[1.5]" />
              <h4 className="font-bold text-white text-base">
                Your portfolio is empty
              </h4>
              <p className="text-slate-400 text-xs mt-1 max-w-sm">
                Generated channels portfolios you save will be recorded here as a high-fidelity reference kit.
              </p>
              <button
                onClick={() => setActiveSubTab('create')}
                className="mt-6 px-5 py-2.5 bg-[#e50914] hover:bg-[#c40811] text-white text-xs font-bold rounded-xl transition inline-block text-center"
              >
                Create One Now
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {savedChannels.map(channel => (
                <div
                  key={channel.id}
                  className="bg-[#121214] border border-[#1f1f23] rounded-xl p-5 hover:border-[#2f2f35] transition relative space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="px-2 py-0.5 text-[9px] font-bold bg-[#1e1e22] text-[#e50914] rounded border border-red-950/40">
                          {channel.style}
                        </span>
                        <h4 className="font-extrabold text-white text-base mt-2">
                          {channel.names[0] || 'Saved Portfolio'}
                        </h4>
                        <p className="text-slate-400 text-xs mt-1">Niche: {channel.niche}</p>
                      </div>
                      <button
                        onClick={() => handleDeleteSaved(channel.id)}
                        className="text-slate-500 hover:text-red-500 transition p-1 rounded-lg"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <p className="text-xs text-slate-300 line-clamp-3 italic">
                      "{channel.description}"
                    </p>

                    {channel.brandIdentity && (
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Palette:</span>
                        <div className="flex gap-1">
                          {channel.brandIdentity.colors.map((c, i) => (
                            <div 
                              key={i} 
                              className="h-3.5 w-3.5 rounded-full border border-white/10" 
                              style={{ backgroundColor: c }}
                              title={c}
                            />
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex flex-wrap gap-1 mt-2">
                      {channel.tags.slice(0, 4).map((t, idx) => (
                        <span key={idx} className="bg-[#09090b] text-slate-400 text-[10px] font-mono px-2 py-0.5 rounded border border-[#1f1f23]">
                          #{t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 mt-3 border-t border-[#1f1f23] flex items-center justify-between text-[11px] text-slate-500">
                    <span>{channel.createdAt}</span>
                    <button
                      onClick={() => {
                        // Load setup
                        setNiche(channel.niche);
                        setVisualStyle(channel.style);
                        setKeywords(channel.keywords);
                        setAudience(channel.audience);
                        if (channel.brandIdentity) {
                          setBrand({
                            colors: channel.brandIdentity.colors,
                            colorsNames: ['Primary Accent', 'Dark', 'Base Black', 'White-out'],
                            fontPairing: channel.brandIdentity.fontPairing,
                            mood: channel.brandIdentity.mood
                          });
                        }
                        setNames(channel.names);
                        setDescription(channel.description);
                        setTags(channel.tags);
                        setDefaultTemplate(channel.defaultVideoDesc);
                        
                        setActiveSubTab('create');
                        alert('Loaded configuration to active workspace context!');
                      }}
                      className="text-[#e50914] hover:underline font-bold transition flex items-center gap-1"
                    >
                      <span>Reload Portfolio Workspace</span>
                      <ChevronRight className="h-3.5 w-3.5" />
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
