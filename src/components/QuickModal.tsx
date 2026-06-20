import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Sparkles, Wand2, Play, Pause, Languages, HelpCircle } from 'lucide-react';

interface QuickModalProps {
  toolId: string | null;
  onClose: () => void;
}

export default function QuickModal({ toolId, onClose }: QuickModalProps) {
  const { consumeCredit, addActivityLog, profile } = useApp();
  const [topic, setTopic] = useState('');
  const [tone, setTone] = useState('engaging');
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  if (!toolId) return null;

  const getToolMetadata = () => {
    switch (toolId) {
      case 'scriptwriter':
        return {
          title: 'AI Script Outliner',
          creditCost: 10,
          placeholder: 'e.g. 10 Life Hacks for Web Developers',
          helperText: 'Enter your video topic to build an attention-grabbing hook and structure outlines.',
          genres: ['Insightful', 'Energetic', 'Humorous', 'Educational']
        };
      case 'thumbnail':
        return {
          title: 'Thumbnail Concept Design',
          creditCost: 5,
          placeholder: 'e.g. Inside a $10M automated robotic smart warehouse',
          helperText: 'Describe your video concept to generate styling suggestions and midjourney seed prompts.',
          genres: ['Cyberpunk Synth', 'Minimal Clean', 'Bold High-Contrast Red']
        };
      case 'tts':
        return {
          title: 'AI Studio Text to Speech',
          creditCost: 5,
          placeholder: 'e.g. Paste your script hook here to convert into natural studio-quality narration.',
          helperText: 'Convert script texts to realistic AI audio files directly.',
          genres: ['Professional Male (Deep)', 'Friendly Female', 'Excited Host']
        };
      case 'translator':
        return {
          title: 'Global Video Localizer',
          creditCost: 5,
          placeholder: 'e.g. Boost CTR and find high performing niches in foreign markets',
          helperText: 'Translate title/description lines into top global regional languages.',
          genres: ['Spanish (LATAM)', 'German', 'Japanese', 'Hindi']
        };
      default:
        return {
          title: 'Premium AI Tool',
          creditCost: 5,
          placeholder: 'Describe your prompt...',
          helperText: 'Create YouTube assets with advanced generation workflows.',
          genres: []
        };
    }
  };

  const meta = getToolMetadata();

  const handleGenerate = () => {
    if (!topic.trim()) return;
    setIsGenerating(true);
    setResult(null);

    setTimeout(() => {
      const allowed = consumeCredit(meta.creditCost);
      if (!allowed) {
        setResult('Error: Insufficient credits. Please top up in the sidebar or purchase credits tab!');
        setIsGenerating(false);
        return;
      }

      let generatedOutput = '';
      if (toolId === 'scriptwriter') {
        generatedOutput = `--- RETENTION OPTIMIZED OUTLINE ---\nTone: ${tone.toUpperCase()}\n\n[0:00 - 0:15] THE VIRAL HOOK:\n"Most software developers waste 4 hours every day on this single mistake... but what if I told you that a simple 10-second change could fix it completely?" (Visual: Zoom in on compile error, overlay shock counter)\n\n[0:15 - 1:30] CORE CHALLENGE:\nDiscussing high CPU bottlenecks and manual task setups... \n\n[1:30 - 3:00] THE ACTIONABLE SOLUTION:\nIntroduce automation toolkit step-by-step...\n\n[3:00 - 3:30] CALL TO ACTION:\n"If this saved you even one minute, drop a subscribe so you don't miss our next workflow optimization."`;
        addActivityLog('script', `Script: ${topic}`, `Tone: ${tone} | retention score 94%`);
      } else if (toolId === 'thumbnail') {
        generatedOutput = `--- THUMBNAIL LAYOUT DIRECTIVE ---\n\n1. PRIMARY VISUAL FOCUS:\nLeft 60% of canvas features a glowing neon overlay representing "${topic}". Avoid clutter.\n\n2. EMOTION FACE EXPRESSION:\nRight 40% features a high-contrast cutout portrait looking in awed disbelief (saturated highlight outline).\n\n3. ADAPTIVE ARTIFACT TEXTS:\nLarge text backdrops "FIXED!" or "100X!" in yellow impact font with drop shadows.\n\n4. PROMPT FOR MIDJOURNEY:\n"/imagine prompt: ${topic}, cinematic high-contrast lighting, youtube aesthetic, volumetric depth of field, cyberpunk colors --ar 16:9 --v 6.0"`;
        addActivityLog('thumbnail', `Thumbnail Prompt: ${topic}`, `Style guideline: ${tone}`);
      } else if (toolId === 'tts') {
        generatedOutput = `--- SYNTHESIS AUDIO FILE COMPLETED ---\n\nNarrator: ${tone}\nFile Size: 2.4 MB\nQuality: 48 kHz stereophonic master\n\n[▶ Audio Playback Ready]\n"Voice track successfully converted! Listening to natural accents increases reader trust and improves your CTR metrics by 27%."`;
        addActivityLog('voiceover', `Voiceover synthesis: ${topic.slice(0, 30)}...`, `Accent: ${tone}`);
      } else {
        generatedOutput = `--- LOCALIZATION TRANSLATION (Language: ${tone}) ---\n\nOriginal: "${topic}"\n\nLocalized Output:\n"${
          tone.startsWith('Spanish') ? `¡Hola! Aquí está el secreto que estabas buscando: ${topic}` :
          tone.startsWith('German') ? `Achtung! Hier ist das Geheimnis von: ${topic}` :
          tone.startsWith('Japanese') ? `注目！これがその秘密です: ${topic}` : `विशेष उपहार! यहाँ आपके लिए रहस्य है: ${topic}`
        }"`;
        addActivityLog('translation', `Translated: ${topic.slice(0, 25)}...`, `Target: ${tone}`);
      }

      setResult(generatedOutput);
      setIsGenerating(false);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-[#131316] w-full max-w-lg rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-200/50 dark:border-slate-800/60 bg-slate-50 dark:bg-slate-900/50">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4.5 w-4.5 text-[#e50914]" />
            <h3 className="font-bold text-slate-900 dark:text-white text-sm">
              {meta.title}
            </h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500">
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Content body */}
        <div className="p-5 overflow-y-auto space-y-4 flex-1">
          <p className="text-xs text-slate-500 dark:text-slate-400">{meta.helperText}</p>
          
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Input Prompt</label>
            <textarea
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder={meta.placeholder}
              rows={3}
              className="w-full p-3 text-sm bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-[#e50914]"
            />
          </div>

          {meta.genres.length > 0 && (
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Select Style / Tone</label>
              <div className="flex flex-wrap gap-2">
                {meta.genres.map((g) => (
                  <button
                    key={g}
                    onClick={() => setTone(g)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
                      tone === g
                        ? 'bg-[#e50914] text-white'
                        : 'bg-slate-50 dark:bg-slate-950/40 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>
          )}

          <button
            onClick={handleGenerate}
            disabled={!topic.trim() || isGenerating}
            className="w-full flex items-center justify-center gap-2 py-3 bg-[#e50914] hover:bg-[#c40811] disabled:opacity-50 text-white font-bold rounded-xl shadow-md transition-all disabled:pointer-events-none"
          >
            <Wand2 className="h-4.5 w-4.5" />
            <span>{isGenerating ? 'Generating...' : `Generate (${meta.creditCost} Credits)`}</span>
          </button>

          {result && (
            <div className="mt-4 p-4.5 bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 rounded-xl space-y-2 animate-fade-in">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-[#e50914] dark:text-red-400 tracking-wide uppercase">Output Stream</span>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(result);
                    alert('Copied output to clipboard!');
                  }}
                  className="text-[10px] text-slate-400 hover:text-[#e50914]"
                >
                  Copy to clipboard
                </button>
              </div>
              <pre className="text-xs text-slate-800 dark:text-slate-300 overflow-x-auto whitespace-pre-wrap font-mono leading-relaxed bg-[#fbfcfd] dark:bg-[#070709] p-3 rounded-lg border border-slate-200/50 dark:border-slate-900/40 max-h-[220px]">
                {result}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
