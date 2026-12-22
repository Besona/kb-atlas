import React, { useEffect, useState } from 'react';
import { ChevronDown, ChevronRight, FolderGit2, Layers, X } from 'lucide-react';
import {
  CARDS_BY_ID,
  EIGHT_WEEK_ROUTE,
  KNOWLEDGE_DOMAINS,
  getTaxonomyCoord,
} from '../data/taxonomy';
import { CardEntry, LessonSection } from '../types';

export type DrawerTab = 'outline' | 'catalog';
export type CatalogViewMode = 'taxonomy' | 'route';

interface CourseDrawerProps {
  open: boolean;
  onClose: () => void;
  sections: LessonSection[];
  currentCardId: string;
  onSelectCard: (cardId: string) => void;
  initialTab?: DrawerTab;
  initialCatalogMode?: CatalogViewMode;
  focusModuleId?: string | null;
}

export const CourseDrawer: React.FC<CourseDrawerProps> = ({
  open,
  onClose,
  sections,
  currentCardId,
  onSelectCard,
  initialTab = 'outline',
  initialCatalogMode = 'taxonomy',
  focusModuleId = null,
}) => {
  const [tab, setTab] = useState<DrawerTab>(initialTab);
  const [catalogMode, setCatalogMode] = useState<CatalogViewMode>(initialCatalogMode);
  const [expandedDomains, setExpandedDomains] = useState<Record<string, boolean>>({ CS: true });
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!open) return;
    setTab(initialTab);
    setCatalogMode(initialCatalogMode);

    const coord = getTaxonomyCoord(currentCardId);
    const activeMod = focusModuleId || coord?.moduleId || 'cs-python';
    setExpandedDomains({ CS: true, AI: false });
    setExpandedModules({ [activeMod]: true });
  }, [open, initialTab, initialCatalogMode, focusModuleId, currentCardId]);

  if (!open) return null;

  const jumpTo = (id: string) => {
    onClose();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const renderCardRow = (card: CardEntry) => {
    const isCurrent = card.id === currentCardId;
    const isReady = !!card.ready;

    return (
      <button
        key={card.id}
        type="button"
        onClick={() => {
          onSelectCard(card.id);
          if (isReady) onClose();
        }}
        className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between gap-2 transition-colors ${
          isCurrent
            ? 'bg-[var(--accent-blue-soft)] text-[var(--accent-blue)] font-semibold border border-[var(--accent-blue-border)] cursor-pointer'
            : isReady
              ? 'text-[var(--text-primary)] hover:bg-[var(--slide-subtle)] font-medium cursor-pointer'
              : 'text-[var(--text-muted)] hover:bg-[var(--slide-subtle)]/60 cursor-pointer'
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-mono text-[10.5px] opacity-80 shrink-0 w-[44px]">
            {card.id}
          </span>
          <span className="truncate">{card.title}</span>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <span
            className={`font-mono text-[9.5px] px-1 py-0.5 rounded ${
              card.tier === 'core'
                ? 'bg-[var(--accent-purple-soft)] text-[var(--accent-purple)]'
                : 'bg-[var(--slide-subtle)] text-[var(--text-muted)]'
            }`}
          >
            {card.tier}
          </span>
          {isCurrent && (
            <span className="text-[10px] text-[var(--accent-blue)]">在看</span>
          )}
        </div>
      </button>
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="fixed inset-0 bg-black/50" onClick={onClose} />

      <aside className="relative z-10 w-[336px] max-w-[90vw] h-full bg-[var(--slide-bg)] border-r border-[var(--border-color)] flex flex-col">
        {/* Top Tabs */}
        <div className="p-3.5 border-b border-[var(--border-color)] space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="inline-flex rounded-lg bg-[var(--slide-subtle)] p-0.5 border border-[var(--border-color)] text-xs">
              <button
                type="button"
                onClick={() => setTab('outline')}
                className={`px-3 py-1 rounded-md font-semibold cursor-pointer ${
                  tab === 'outline'
                    ? 'bg-[var(--slide-bg)] text-[var(--accent-blue)] shadow-xs'
                    : 'text-[var(--text-secondary)]'
                }`}
              >
                本节大纲
              </button>
              <button
                type="button"
                onClick={() => setTab('catalog')}
                className={`px-3 py-1 rounded-md font-semibold cursor-pointer ${
                  tab === 'catalog'
                    ? 'bg-[var(--slide-bg)] text-[var(--accent-blue)] shadow-xs'
                    : 'text-[var(--text-secondary)]'
                }`}
              >
                知识目录
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="关闭目录"
              className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {tab === 'catalog' && (
            <div className="grid grid-cols-2 rounded-lg bg-[var(--slide-subtle)] p-0.5 border border-[var(--border-color)] text-[11px]">
              <button
                type="button"
                onClick={() => setCatalogMode('taxonomy')}
                className={`py-1 rounded-md font-semibold transition-colors cursor-pointer ${
                  catalogMode === 'taxonomy'
                    ? 'bg-[var(--slide-bg)] text-[var(--accent-blue)] shadow-xs'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]'
                }`}
              >
                按体系树
              </button>
              <button
                type="button"
                onClick={() => setCatalogMode('route')}
                className={`py-1 rounded-md font-semibold transition-colors cursor-pointer ${
                  catalogMode === 'route'
                    ? 'bg-[var(--slide-bg)] text-[var(--text-primary)] shadow-xs'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]'
                }`}
              >
                按 8 周路线
              </button>
            </div>
          )}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {tab === 'outline' && (
            <div className="space-y-1">
              {sections.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => jumpTo(s.id)}
                  className="w-full text-left px-3 py-2 rounded-lg text-xs text-[var(--text-secondary)] hover:bg-[var(--slide-subtle)] hover:text-[var(--text-primary)] cursor-pointer flex items-baseline gap-2.5"
                >
                  <span className="font-mono text-[11px] font-bold text-[var(--accent-blue)] shrink-0">
                    {s.num}
                  </span>
                  <span className="truncate">{s.title}</span>
                </button>
              ))}
            </div>
          )}

          {tab === 'catalog' && catalogMode === 'taxonomy' && (
            <div className="space-y-3">
              {KNOWLEDGE_DOMAINS.map((domain) => {
                const isDomainOpen = !!expandedDomains[domain.id];
                return (
                  <div key={domain.id} className="space-y-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedDomains((prev) => ({
                          ...prev,
                          [domain.id]: !prev[domain.id],
                        }))
                      }
                      className="w-full px-2 py-1.5 rounded-lg flex items-center justify-between gap-2 hover:bg-[var(--slide-subtle)] cursor-pointer text-left"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        {domain.reserved ? (
                          <Layers className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0" />
                        ) : (
                          <FolderGit2 className="w-3.5 h-3.5 text-[var(--accent-blue)] shrink-0" />
                        )}
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-[var(--text-primary)] truncate">
                            {domain.title}
                          </div>
                          <div className="text-[10px] text-[var(--text-muted)] truncate">
                            {domain.subtitle}
                          </div>
                        </div>
                      </div>
                      {isDomainOpen ? (
                        <ChevronDown className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0" />
                      ) : (
                        <ChevronRight className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0" />
                      )}
                    </button>

                    {isDomainOpen && (
                      <div className="space-y-1.5 pl-1">
                        {domain.modules.map((mod) => {
                          const isModOpen = !!expandedModules[mod.id];
                          const allIds = mod.groups.flatMap((g) => g.cardIds);
                          const containsCurrent = allIds.includes(currentCardId);
                          const readyCount = allIds.filter((id) => CARDS_BY_ID[id]?.ready).length;

                          if (domain.reserved) {
                            return (
                              <div
                                key={mod.id}
                                className="px-3 py-2 rounded-xl border border-dashed border-[var(--border-color)] bg-[var(--desk-bg)]/50 flex items-center justify-between gap-2"
                              >
                                <div className="min-w-0">
                                  <div className="text-xs font-medium text-[var(--text-secondary)] truncate">
                                    {mod.title}
                                  </div>
                                  <div className="text-[10px] text-[var(--text-muted)] truncate">
                                    {mod.enTitle}
                                  </div>
                                </div>
                                <span className="text-[10px] text-[var(--text-muted)] shrink-0">
                                  {mod.countLabel}
                                </span>
                              </div>
                            );
                          }

                          return (
                            <div
                              key={mod.id}
                              className={`rounded-xl border transition-colors ${
                                containsCurrent
                                  ? 'border-[var(--accent-blue-border)] bg-[var(--slide-subtle)]/35'
                                  : 'border-[var(--border-color)] bg-[var(--slide-bg)]'
                              }`}
                            >
                              <button
                                type="button"
                                onClick={() =>
                                  setExpandedModules((prev) => ({
                                    ...prev,
                                    [mod.id]: !prev[mod.id],
                                  }))
                                }
                                className="w-full text-left px-3 py-2 flex items-center justify-between gap-2 cursor-pointer"
                              >
                                <div className="flex items-center gap-2 min-w-0">
                                  {isModOpen ? (
                                    <ChevronDown className="w-3.5 h-3.5 text-[var(--accent-blue)] shrink-0" />
                                  ) : (
                                    <ChevronRight className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0" />
                                  )}
                                  <div className="min-w-0">
                                    <div
                                      className={`text-xs font-bold truncate ${
                                        containsCurrent
                                          ? 'text-[var(--accent-blue)]'
                                          : 'text-[var(--text-primary)]'
                                      }`}
                                    >
                                      {mod.title}
                                    </div>
                                    <div className="text-[10px] text-[var(--text-muted)] truncate">
                                      {mod.enTitle}
                                    </div>
                                  </div>
                                </div>
                                <span className="font-mono text-[10px] text-[var(--text-muted)] shrink-0">
                                  {readyCount > 0 ? `${readyCount}/${allIds.length}` : mod.countLabel}
                                </span>
                              </button>

                              {isModOpen && (
                                <div className="px-2 pb-2.5 pt-1 space-y-2 border-t border-[var(--border-color)]">
                                  {mod.groups.map((grp) => (
                                    <div key={grp.id} className="space-y-0.5">
                                      <div className="px-2 pt-1 pb-0.5 text-[10px] font-bold tracking-wide text-[var(--text-muted)]">
                                        {grp.title}
                                      </div>
                                      {grp.cardIds.map((cid) => {
                                        const card = CARDS_BY_ID[cid];
                                        return card ? renderCardRow(card) : null;
                                      })}
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {tab === 'catalog' && catalogMode === 'route' && (
            <div className="space-y-3">
              {EIGHT_WEEK_ROUTE.map((stage) => (
                <div
                  key={stage.id}
                  className="rounded-xl border border-[var(--border-color)] bg-[var(--slide-bg)] p-2.5 space-y-1.5"
                >
                  <div className="px-1.5 pb-1 border-b border-[var(--border-color)]">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xs font-bold text-[var(--text-primary)]">
                        {stage.title}
                      </span>
                      <span className="font-mono text-[10px] text-[var(--accent-blue)] shrink-0">
                        {stage.weeks}
                      </span>
                    </div>
                    <p className="text-[10.5px] text-[var(--text-muted)] leading-relaxed mt-0.5 mb-0">
                      {stage.goal}
                    </p>
                  </div>
                  <div className="space-y-0.5">
                    {stage.cardIds.map((cid) => {
                      const card = CARDS_BY_ID[cid];
                      return card ? renderCardRow(card) : null;
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};
