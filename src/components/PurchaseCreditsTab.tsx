import React from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles, Zap, Trophy, CreditCard } from 'lucide-react';

export default function PurchaseCreditsTab() {
  const { addCredits } = useApp();

  const creditOptions = [
    {
      title: 'Starter Pack',
      credits: 200,
      price: '$9',
      features: ['Access to basic Scriptwriter outline tools', '10 global translations', 'Email support', 'Instant refill'],
      icon: Sparkles,
      color: 'border-slate-200 dark:border-slate-800',
    },
    {
      title: 'Growth Viral Booster',
      credits: 1000,
      price: '$29',
      features: ['Full scripts & full script editor access', '100 global translations', '20 voiceover synth downloads', 'Priority queue support'],
      icon: Zap,
      popular: true,
      color: 'border-red-500/50 shadow-md shadow-red-950/10 dark:shadow-red-900/10',
    },
    {
      title: 'Production Master',
      credits: 5000,
      price: '$89',
      features: ['Unlimited translation templates', 'All voiceover formats', '500 high-res thumbnails', 'Dedicated channel consultant'],
      icon: Trophy,
      color: 'border-yellow-500/30',
    },
  ];

  const handlePurchase = (creditsAdded: number, title: string) => {
    addCredits(creditsAdded);
    alert(`Success! You have purchased the "${title}". Added ${creditsAdded} credits to your account.`);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto py-4 animate-fade-in text-slate-800 dark:text-slate-100">
      <div className="text-center max-w-xl mx-auto space-y-2">
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Refuel Your Content Generation
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Unlock state-of-the-art AI script models, high-res layout triggers, and multilingual voice synthesizers instantly.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
        {creditOptions.map((opt) => {
          const Icon = opt.icon;
          return (
            <div
              key={opt.title}
              className={`bg-white dark:bg-[#131316] relative flex flex-col p-6 rounded-2xl border ${opt.color} transition hover:scale-[1.01]`}
            >
              {opt.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#e50914] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full whitespace-nowrap shadow-md">
                  Most Popular choice
                </span>
              )}

              <div className="flex-1 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white">{opt.title}</h3>
                    <p className="text-2xl font-extrabold text-[#e50914] dark:text-red-400 mt-1">
                      +{opt.credits} <span className="text-xs font-normal text-slate-500 dark:text-slate-400">Credits</span>
                    </p>
                  </div>
                  <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-red-50 dark:bg-red-950/20 text-[#e50914]">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>

                <div className="h-px bg-slate-100 dark:bg-slate-800" />

                <ul className="space-y-2.5">
                  {opt.features.map((feat) => (
                    <li key={feat} className="text-xs text-slate-500 dark:text-slate-400 flex items-start gap-2">
                      <span className="text-emerald-500 font-semibold">✔</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => handlePurchase(opt.credits, opt.title)}
                className="w-full mt-6 py-2.5 bg-[#e50914] hover:bg-[#c40811] text-white font-bold rounded-xl text-xs transition shadow-md flex items-center justify-center gap-1.5"
              >
                <CreditCard className="h-3.5 w-3.5" />
                <span>Buy for {opt.price}</span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
