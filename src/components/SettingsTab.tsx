import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Settings, Save, Sparkles, Youtube, Key } from 'lucide-react';

export default function SettingsTab() {
  const { profile, addCredits } = useApp();
  const [userName, setUserName] = useState(profile.name);
  const [userEmail, setUserEmail] = useState(profile.email);
  const [apiKey, setApiKey] = useState('••••••••••••••••••••••••••••');
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaved(true);
    setTimeout(() => {
      setIsSaved(false);
      alert('Workspace preferences saved successfully! Display metrics updated.');
    }, 1000);
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto py-4 animate-fade-in text-slate-800 dark:text-slate-100">
      <form onSubmit={handleSave} className="bg-white dark:bg-[#131316] p-6 rounded-2xl border border-slate-200/60 dark:border-slate-800/85 space-y-4">
        <div className="flex items-center gap-2 mb-2">
          <Settings className="h-5 w-5 text-[#e50914]" />
          <h2 className="font-bold text-lg text-slate-900 dark:text-white">
            Workspace Configuration
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Creator Name</label>
            <input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="w-full p-2.5 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-slate-100 focus:outline-[#e50914]"
              required
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Email Address</label>
            <input
              type="email"
              value={userEmail}
              onChange={(e) => setUserEmail(e.target.value)}
              className="w-full p-2.5 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-slate-100 focus:outline-[#e50914]"
              required
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase flex items-center gap-1">
            <Key className="h-3.5 w-3.5" />
            <span>YouTube Data API Key (Simulated or custom connection)</span>
          </label>
          <input
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            className="w-full p-2.5 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-slate-100 focus:outline-[#e50914]"
          />
        </div>

        <div className="p-4 bg-red-50 dark:bg-red-950/15 border border-red-200/50 dark:border-red-900/30 rounded-xl flex items-center justify-between">
          <div className="space-y-0.5">
            <p className="text-xs font-bold text-slate-900 dark:text-white">Claim Daily Free Boost!</p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Get +50 complimentary credits daily to power automated script models.</p>
          </div>
          <button
            type="button"
            onClick={() => {
              addCredits(50);
              alert('Complimentary free token boost claimed! Added +50 credits.');
            }}
            className="px-3.5 py-1.5 text-xs bg-[#e50914] text-white font-bold rounded-lg hover:scale-105 transition-transform"
          >
            Claim +50 Cr
          </button>
        </div>

        <button
          type="submit"
          className="w-full py-2.5 bg-[#e50914] hover:bg-[#c40811] text-white font-bold rounded-xl text-xs transition flex items-center justify-center gap-1.5"
        >
          <Save className="h-3.5 w-3.5" />
          <span>{isSaved ? 'Saving...' : 'Save Workspace Settings'}</span>
        </button>
      </form>
    </div>
  );
}
