import React from 'react';
import { useApp } from '../context/AppContext';
import { History } from 'lucide-react';

export default function ActivityPanels() {
  const { activityLogs } = useApp();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
      {/* 7-day activity panel */}
      <div className="bg-[#121214] border border-[#1f1f23] p-6 rounded-xl flex flex-col h-[320px]">
        <div className="flex items-center gap-2 mb-4">
          <h3 className="font-bold text-white text-base">
            7-Day Activity
          </h3>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center text-center px-4">
          <div className="z-10 flex flex-col items-center">
            <p className="text-slate-400 text-sm font-sans">
              No activity in the last 7 days. Start creating!
            </p>
          </div>
        </div>
      </div>

      {/* Recent activity panel */}
      <div className="bg-[#121214] border border-[#1f1f23] p-6 rounded-xl flex flex-col h-[320px]">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-white text-base">
            Recent Activity
          </h3>
          <button className="text-xs font-semibold text-slate-500 hover:text-slate-300 transition">
            View all
          </button>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <div className="flex flex-col items-center">
            {/* Clock/history icon as seen in screenshot */}
            <History className="h-10 w-10 text-slate-700/80 mb-3 stroke-[1.5]" />
            <p className="text-slate-400 font-bold text-sm">
              No activity yet
            </p>
            <p className="text-slate-500 text-xs mt-1">
              Create your first content to get started
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
