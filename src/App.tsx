import { useEffect, useState } from 'react';
import { Eye, EyeOff, List, Moon, Sun } from 'lucide-react';
import { CourseDrawer, CatalogViewMode, DrawerTab } from './components/CourseDrawer';
import { LessonDocument } from './components/LessonDocument';
import { LESSONS_MAP } from './data/lessons';
import { CARDS_BY_ID, getTaxonomyCoord } from './data/taxonomy';

const PREFS_KEY = 'kb_atlas_prefs_v1';

interface Prefs {
  darkMode: boolean;
}

function loadPrefs(): Prefs {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (raw) return { darkMode: true, ...JSON.parse(raw) };
  } catch {
    // ignore
  }
  return { darkMode: true };
}

function getInitialCardId(): string {
  if (typeof window === 'undefined') return 'Py-01';
  const hash = window.location.hash.replace(/^#/, '');
  if (hash && LESSONS_MAP[hash]) return hash;
  return 'Py-01';
}

export function App() {
  const [currentCardId, setCurrentCardId] = useState<string>(getInitialCardId);
  const [prefs, setPrefs] = useState<Prefs>(loadPrefs);
  const [showAllAnswers, setShowAllAnswers] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [drawerState, setDrawerState] = useState<{
    open: boolean;
    tab: DrawerTab;
    catalogMode: CatalogViewMode;
    focusModuleId: string | null;
  }>({
    open: false,
    tab: 'outline',
    catalogMode: 'taxonomy',
    focusModuleId: null,
  });

  const lesson = LESSONS_MAP[currentCardId] || LESSONS_MAP['Py-01'];
  const taxonomyCoord = getTaxonomyCoord(lesson.id);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', prefs.darkMode);
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    } catch {
      // ignore
    }
  }, [prefs]);

  useEffect(() => {
    document.title = `${lesson.id} ${lesson.title} · KB Atlas`;
    const targetHash = `#${lesson.id}`;
    if (window.location.hash !== targetHash) {
      window.history.replaceState(null, '', targetHash);
    }
  }, [lesson]);

  useEffect(() => {
    if (!notice) return;
    const t = window.setTimeout(() => setNotice(null), 2600);
    return () => window.clearTimeout(t);
  }, [notice]);

  const handleSelectCard = (cardId: string) => {
    if (LESSONS_MAP[cardId]) {
      setCurrentCardId(cardId);
      setShowAllAnswers(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const entry = CARDS_BY_ID[cardId];
    const coord = getTaxonomyCoord(cardId);
    if (entry && coord) {
      setDrawerState({
        open: true,
        tab: 'catalog',
        catalogMode: 'taxonomy',
        focusModuleId: coord.moduleId,
      });
      setNotice(`${entry.id}《${entry.title}》尚未迁移为可视化页面（已在目录中定位）`);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Ultra-minimal Sticky Header: 目录 + 卡名 | 答案 + 浅色/暗黑 */}
      <header className="sticky top-0 z-30 bg-[var(--desk-bg)]/90 backdrop-blur-md border-b border-[var(--border-color)]">
        <div className="max-w-[780px] mx-auto px-5 sm:px-8 h-13 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() =>
                setDrawerState({
                  open: true,
                  tab: 'outline',
                  catalogMode: 'taxonomy',
                  focusModuleId: null,
                })
              }
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[var(--border-color)] bg-[var(--slide-bg)] text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] transition-colors cursor-pointer shrink-0"
            >
              <List className="w-3.5 h-3.5" />
              <span>目录</span>
            </button>
            <span className="text-xs sm:text-sm font-semibold text-[var(--text-secondary)] truncate">
              {lesson.id} · {lesson.title}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowAllAnswers((v) => !v)}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                showAllAnswers
                  ? 'bg-[var(--accent-emerald-soft)] border-[var(--accent-emerald-border)] text-[var(--accent-emerald)]'
                  : 'bg-[var(--slide-bg)] border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {showAllAnswers ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span>答案</span>
            </button>

            <button
              type="button"
              onClick={() => setPrefs((p) => ({ ...p, darkMode: !p.darkMode }))}
              aria-label="切换浅色/暗黑模式"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[var(--border-color)] bg-[var(--slide-bg)] text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] transition-colors cursor-pointer"
            >
              {prefs.darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              <span>{prefs.darkMode ? '浅色' : '暗黑'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Single-Page Notion/PPT Flow */}
      <main className="flex-1">
        <LessonDocument
          lesson={lesson}
          showAllAnswers={showAllAnswers}
          taxonomyCoord={taxonomyCoord}
          onOpenTaxonomy={(moduleId) =>
            setDrawerState({
              open: true,
              tab: 'catalog',
              catalogMode: 'taxonomy',
              focusModuleId: moduleId,
            })
          }
          onSelectCard={handleSelectCard}
        />
      </main>

      {/* Slide-out Outline & Knowledge Taxonomy Drawer */}
      <CourseDrawer
        open={drawerState.open}
        onClose={() => setDrawerState((s) => ({ ...s, open: false }))}
        sections={lesson.sections}
        currentCardId={lesson.id}
        onSelectCard={handleSelectCard}
        initialTab={drawerState.tab}
        initialCatalogMode={drawerState.catalogMode}
        focusModuleId={drawerState.focusModuleId}
      />

      {/* Non-intrusive Toast Notice */}
      {notice && (
        <div
          role="status"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-xl bg-[var(--slide-bg)] border border-[var(--border-strong)] shadow-lg text-xs text-[var(--text-primary)] max-w-[90vw] text-center"
        >
          {notice}
        </div>
      )}
    </div>
  );
}

export default App;
