import { Download, Menu, X } from 'lucide-react';
import { useState } from 'react';

export type ActiveTab = 'narrative' | 'century' | 'petitions' | 'blueprints' | 'evidence' | 'export';

interface TopNavProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  onOpenExport: () => void;
  scrollProgress: number;
}

const NAV_ITEMS: Array<{ id: ActiveTab; label: string }> = [
  { id: 'narrative', label: 'Narrative' },
  { id: 'century', label: 'Century Paper' },
  { id: 'petitions', label: 'Petitions' },
  { id: 'blueprints', label: 'Blueprints' },
  { id: 'evidence', label: 'Evidence' },
  { id: 'export', label: 'Export' },
];

export function TopNav({ activeTab, onSelectTab, onOpenExport, scrollProgress }: TopNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id: ActiveTab) => {
    onSelectTab(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 lg:px-8">
        <button
          type="button"
          onClick={() => handleNav('narrative')}
          className="text-left font-display text-xl font-semibold tracking-tight text-ink transition-colors hover:text-lapis whitespace-nowrap shrink-0 sm:text-2xl"
        >
          The Unified Monograph
        </button>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative py-2 font-mono text-[11px] uppercase tracking-[0.12em] whitespace-nowrap transition-colors ${
                  isActive
                    ? 'font-medium text-lapis'
                    : 'text-stone hover:text-ink'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-0 bottom-0 h-[1.5px] bg-lapis" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenExport}
            className="hidden items-center gap-2 border border-lapis bg-lapis px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#172e6e] whitespace-nowrap sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download PDF</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center border border-hairline bg-white text-ink md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <div className="h-[2px] w-full bg-hairline/50" aria-hidden="true">
        <div
          className="h-full bg-lapis transition-all duration-150"
          style={{ width: `${Math.min(100, Math.max(0, scrollProgress))}%` }}
        />
      </div>

      {mobileOpen && (
        <div className="border-t border-hairline bg-paper px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`flex items-center justify-between border-b border-hairline/60 py-3 text-left font-mono text-xs uppercase tracking-[0.12em] ${
                    isActive ? 'font-medium text-lapis' : 'text-stone'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="h-1.5 w-1.5 bg-lapis" aria-hidden="true" />}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenExport();
              }}
              className="mt-3 flex w-full items-center justify-center gap-2 bg-lapis px-4 py-3 font-mono text-xs font-medium uppercase tracking-[0.1em] text-white"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
