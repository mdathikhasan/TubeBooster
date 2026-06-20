import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import CompanionStats from './components/StatsCard';
import QuickLaunch from './components/QuickLaunch';
import ActivityPanels from './components/ActivityPanels';
import QuickModal from './components/QuickModal';
import UnderDevelopmentTab from './components/UnderDevelopmentTab';
import PurchaseCreditsTab from './components/PurchaseCreditsTab';
import SettingsTab from './components/SettingsTab';
import NichePickerTab from './components/NichePickerTab';
import CompetitorResearchTab from './components/CompetitorResearchTab';
import ChannelCreationTab from './components/ChannelCreationTab';
import IdeationTab from './components/IdeationTab';
import ScriptwriterTab from './components/ScriptwriterTab';
import ProofreaderTab from './components/ProofreaderTab';
import ThumbnailGeneratorTab from './components/ThumbnailGeneratorTab';

function AppContent() {
  const { activeTab, sidebarOpen, setSidebarOpen } = useApp();
  const [selectedQuickTool, setSelectedQuickTool] = useState<string | null>(null);

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-6 animate-fade-in">
            <CompanionStats />
            <QuickLaunch onSelectAction={(id) => setSelectedQuickTool(id)} />
            <ActivityPanels />
          </div>
        );
      case 'niche':
        return <NichePickerTab />;
      case 'competitor':
        return <CompetitorResearchTab />;
      case 'channel':
        return <ChannelCreationTab />;
      case 'ideation':
        return <IdeationTab />;
      case 'scriptwriter':
        return <ScriptwriterTab />;
      case 'proofreader':
        return <ProofreaderTab />;
      case 'thumbnail':
        return <ThumbnailGeneratorTab />;
      case 'purchase':
        return <PurchaseCreditsTab />;
      case 'settings':
        return <SettingsTab />;
      default:
        // Any other workspace tab displays its corresponding diagnostic generator
        return <UnderDevelopmentTab />;
    }
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#f7f9fc] dark:bg-[#0b0c10] text-slate-800 dark:text-slate-200">
      <Sidebar />

      {/* Main viewport */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Main scrollable body panel */}
        <main className="flex-1 overflow-y-auto px-4 py-6 sm:px-6 md:px-8 space-y-6">
          <Header />
          
          <div className="pb-10 max-w-7xl mx-auto w-full">
            {renderActiveTab()}
          </div>
        </main>
      </div>

      {/* Embedded slide-over simulation modals for direct generations */}
      {selectedQuickTool && (
        <QuickModal
          toolId={selectedQuickTool}
          onClose={() => setSelectedQuickTool(null)}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
