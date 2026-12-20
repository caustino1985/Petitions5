import { useEffect, useState } from 'react';
import { BlueprintsView } from './components/BlueprintsView';
import { CenturyPaperView } from './components/CenturyPaperView';
import { EvidenceView } from './components/EvidenceView';
import { ExportPanel } from './components/ExportPanel';
import { NarrativeView } from './components/NarrativeView';
import { PetitionsView } from './components/PetitionsView';
import { TopNav, type ActiveTab } from './components/TopNav';

const VALID_TABS: ActiveTab[] = ['narrative', 'century', 'petitions', 'blueprints', 'evidence', 'export'];

function getInitialTab(): ActiveTab {
  if (typeof window === 'undefined') return 'narrative';
  const hash = window.location.hash.replace('#', '').toLowerCase();
  return VALID_TABS.includes(hash as ActiveTab) ? (hash as ActiveTab) : 'narrative';
}

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>(getInitialTab);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress((window.scrollY / scrollable) * 100);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [activeTab]);

  const handleSelectTab = (tab: ActiveTab) => {
    setActiveTab(tab);
    window.history.replaceState(null, '', `#${tab}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-paper text-ink flex flex-col">
      <TopNav
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onOpenExport={() => handleSelectTab('export')}
        scrollProgress={scrollProgress}
      />

      <main className="flex-1">
        {activeTab === 'narrative' && <NarrativeView onNavigateTab={handleSelectTab} />}
        {activeTab === 'century' && <CenturyPaperView />}
        {activeTab === 'petitions' && <PetitionsView />}
        {activeTab === 'blueprints' && <BlueprintsView />}
        {activeTab === 'evidence' && <EvidenceView />}
        {activeTab === 'export' && <ExportPanel />}
      </main>

      <footer className="border-t border-hairline bg-limestone/45">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <div>
            <p className="font-display text-lg font-semibold text-ink">
              Unified Monograph &amp; Energy Infrastructure Archive
            </p>
            <p className="mt-0.5 font-serif text-xs text-stone">
              Epistemic separation preserved across adopted law, commercial NRC pathways, proposals, simulations, and design targets.
            </p>
          </div>
          <div className="flex flex-wrap gap-5 font-mono text-[10px] uppercase tracking-[0.1em] text-caption">
            <button type="button" onClick={() => handleSelectTab('narrative')} className="hover:text-lapis">
              Narrative
            </button>
            <button type="button" onClick={() => handleSelectTab('century')} className="hover:text-lapis">
              Century Paper
            </button>
            <button type="button" onClick={() => handleSelectTab('petitions')} className="hover:text-lapis">
              Petitions
            </button>
            <button type="button" onClick={() => handleSelectTab('blueprints')} className="hover:text-lapis">
              Blueprints
            </button>
            <button type="button" onClick={() => handleSelectTab('evidence')} className="hover:text-lapis">
              Evidence
            </button>
            <button type="button" onClick={() => handleSelectTab('export')} className="hover:text-lapis">
              Export PDF
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
