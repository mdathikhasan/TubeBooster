import React from 'react';
import { useApp } from '../context/AppContext';
import { FileText, Image, Mic, Globe } from 'lucide-react';

interface QuickActionProps {
  title: string;
  description: string;
  icon: React.ComponentType<any>;
  bgClass: string;
  iconClass: string;
  onClick: () => void;
}

const QuickAction: React.FC<QuickActionProps> = ({
  title,
  description,
  icon: Icon,
  bgClass,
  iconClass,
  onClick
}) => {
  return (
    <button
      onClick={onClick}
      className="text-left bg-[#121214] border border-[#1f1f23] hover:border-[#2f2f35] p-5 rounded-xl transition-all duration-300 flex flex-col items-start gap-4 group"
    >
      <div className={`h-11 w-11 flex items-center justify-center rounded-xl ${bgClass} shadow`}>
        <Icon className="h-5 w-5 text-white" />
      </div>

      <div>
        <h3 className="font-bold text-white text-[15px] tracking-tight group-hover:text-[#e50914] transition-colors">
          {title}
        </h3>
        <p className="text-slate-400 text-xs mt-1 leading-snug">
          {description}
        </p>
      </div>
    </button>
  );
};

export default function QuickLaunch({ onSelectAction }: { onSelectAction: (toolId: string) => void }) {
  const actions = [
    {
      id: 'scriptwriter',
      title: 'Write a Script',
      description: 'Generate engaging video scripts',
      icon: FileText,
      bgClass: 'bg-[#f4511e]',
      iconClass: 'text-white',
    },
    {
      id: 'thumbnail',
      title: 'Create Thumbnail',
      description: 'Design eye-catching thumbnails',
      icon: Image,
      bgClass: 'bg-[#b71c1c] dark:bg-[#c2185b] lg:bg-[#d81b60] xl:bg-[#e040fb] bg-fuchsia-600', // vibrant fuchsia
      iconClass: 'text-white',
    },
    {
      id: 'tts',
      title: 'Text to Speech',
      description: 'Convert text to natural voice',
      icon: Mic,
      bgClass: 'bg-[#0288d1]', // sky blue
      iconClass: 'text-white',
    },
    {
      id: 'translator',
      title: 'Translate',
      description: 'Translate scripts to any language',
      icon: Globe,
      bgClass: 'bg-[#2e7d32] dark:bg-[#43a047] lg:bg-[#2ecc71] bg-emerald-600', // green
      iconClass: 'text-white',
    },
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-base font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">
        Quick Launch
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {actions.map((act) => (
          <QuickAction
            key={act.id}
            title={act.title}
            description={act.description}
            icon={act.icon}
            bgClass={act.bgClass}
            iconClass={act.iconClass}
            onClick={() => onSelectAction(act.id)}
          />
        ))}
      </div>
    </div>
  );
}
