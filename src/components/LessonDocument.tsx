import React, { useEffect, useState } from 'react';
import { AlertCircle, ArrowRight, ChevronDown, ChevronRight, Info } from 'lucide-react';
import { Accent, LessonHandout, SummaryTable, TaxonomyCoord } from '../types';
import { CodeBlock } from './CodeBlock';
import { SectionVisual } from './MemoryVisuals';
import { RichText } from './RichText';

interface LessonDocumentProps {
  lesson: LessonHandout;
  showAllAnswers: boolean;
  taxonomyCoord: TaxonomyCoord | null;
  onOpenTaxonomy: (moduleId: string) => void;
  onSelectCard: (cardId: string) => void;
}

const ACCENT_BADGE: Record<Accent, string> = {
  blue: 'bg-[var(--accent-blue-soft)] text-[var(--accent-blue)] border-[var(--accent-blue-border)]',
  red: 'bg-[var(--accent-red-soft)] text-[var(--accent-red)] border-[var(--accent-red-border)]',
  emerald: 'bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald)] border-[var(--accent-emerald-border)]',
  purple: 'bg-[var(--accent-purple-soft)] text-[var(--accent-purple)] border-[var(--accent-purple-border)]',
  amber: 'bg-[var(--accent-amber-soft)] text-[var(--accent-amber)] border-[var(--accent-amber-border)]',
  muted: 'bg-[var(--slide-subtle)] text-[var(--text-secondary)] border-[var(--border-color)]',
};

const DataTable: React.FC<{ table: SummaryTable }> = ({ table }) => (
  <div className="space-y-1.5">
    <div className="text-xs font-bold text-[var(--text-muted)]">{table.heading}</div>
    <div className="overflow-x-auto rounded-xl border border-[var(--border-color)] bg-[var(--slide-bg)]">
      <table className="w-full text-left border-collapse text-xs">
        <thead>
          <tr className="bg-[var(--slide-subtle)] border-b border-[var(--border-color)]">
            {table.headers.map((h, i) => (
              <th key={i} className="px-3 py-2.5 font-bold whitespace-nowrap text-[var(--text-primary)]">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--border-color)]">
          {table.rows.map((row, rIdx) => (
            <tr key={rIdx} className={row.highlight ? 'bg-[var(--accent-blue-soft)]/50' : ''}>
              {row.cells.map((cell, cIdx) => {
                const colorCls =
                  cell.accent === 'blue'
                    ? 'text-[var(--accent-blue)]'
                    : cell.accent === 'red'
                      ? 'text-[var(--accent-red)]'
                      : cell.accent === 'emerald'
                        ? 'text-[var(--accent-emerald)]'
                        : cell.accent === 'purple'
                          ? 'text-[var(--accent-purple)]'
                          : 'text-[var(--text-secondary)]';
                return (
                  <td
                    key={cIdx}
                    className={`px-3 py-2.5 leading-relaxed ${cell.code ? 'font-mono text-[11.5px]' : ''} ${
                      cell.bold ? 'font-semibold text-[var(--text-primary)]' : ''
                    } ${colorCls}`}
                  >
                    {cell.rich ? <RichText parts={cell.rich} /> : cell.text}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export const LessonDocument: React.FC<LessonDocumentProps> = ({
  lesson,
  showAllAnswers,
  taxonomyCoord,
  onOpenTaxonomy,
  onSelectCard,
}) => {
  const [openQuizIds, setOpenQuizIds] = useState<Record<string, boolean>>({});

  // Sync with header "展开答案 / 收起答案" button
  useEffect(() => {
    const next: Record<string, boolean> = {};
    for (const sec of lesson.sections) {
      if (sec.block.type === 'quiz') {
        for (const q of sec.block.questions) {
          next[q.id] = showAllAnswers;
        }
      }
    }
    setOpenQuizIds(next);
  }, [showAllAnswers, lesson]);

  const toggleQuiz = (qid: string) => {
    setOpenQuizIds((prev) => ({ ...prev, [qid]: !prev[qid] }));
  };

  return (
    <article className="max-w-[780px] mx-auto px-5 sm:px-8 py-8 sm:py-12 space-y-11">
      {/* Header & Opening Handout Block */}
      <header className="space-y-4 pb-7 border-b border-[var(--border-color)]">
        {taxonomyCoord && (
          <button
            type="button"
            onClick={() => onOpenTaxonomy(taxonomyCoord.moduleId)}
            title="在知识体系树中查看位置"
            className="inline-flex flex-wrap items-center gap-1.5 text-xs text-[var(--text-muted)] hover:text-[var(--accent-blue)] transition-colors cursor-pointer"
          >
            <span>{taxonomyCoord.domainTitle}</span>
            <span className="opacity-50">›</span>
            <span>{taxonomyCoord.moduleTitle}</span>
            <span className="opacity-50">›</span>
            <span>{taxonomyCoord.groupTitle}</span>
          </button>
        )}

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="font-mono text-sm font-bold text-[var(--accent-blue)]">
            {lesson.id}
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)] m-0">
            {lesson.title}
          </h1>
          <span className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded-md border bg-[var(--accent-purple-soft)] text-[var(--accent-purple)] border-[var(--accent-purple-border)]">
            tier: {lesson.tier}
          </span>
          <span className="text-[11px] font-medium px-2 py-0.5 rounded-md border bg-[var(--accent-amber-soft)] text-[var(--accent-amber)] border-[var(--accent-amber-border)]">
            {lesson.status}
          </span>
        </div>

        <p className="text-sm text-[var(--text-secondary)] leading-relaxed m-0">
          <RichText parts={lesson.intro} />
        </p>

        {/* Disasters + Agenda */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
          <div className="rounded-xl bg-[var(--accent-red-soft)]/50 border border-[var(--accent-red-border)] px-4 py-3.5 space-y-1.5">
            <div className="text-xs font-bold text-[var(--accent-red)] tracking-wide">
              不打牢这一关会撞上的坑
            </div>
            <ul className="space-y-1.5 text-xs text-[var(--text-secondary)] leading-relaxed m-0 pl-0 list-none">
              {lesson.disasters.map((d, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="font-mono text-[10.5px] font-bold text-[var(--accent-red)] mt-0.5 shrink-0">
                    {i + 1}.
                  </span>
                  <span><RichText parts={d} /></span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl bg-[var(--slide-subtle)] border border-[var(--border-color)] px-4 py-3.5 space-y-1.5">
            <div className="text-xs font-bold text-[var(--text-muted)] tracking-wide">
              本节内容一览
            </div>
            <ul className="space-y-1 text-xs text-[var(--text-primary)] leading-relaxed m-0 pl-0 list-none">
              {lesson.agenda.map((line, i) => (
                <li key={i} className="leading-snug">
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Core Axiom Card */}
        <div className="rounded-xl border border-[var(--accent-purple-border)] bg-[var(--accent-purple-soft)] p-4 space-y-3">
          <div className="space-y-1">
            <div className="text-[11px] font-bold tracking-wide text-[var(--accent-purple)]">
              {lesson.axiom.title}
            </div>
            <div className="text-sm sm:text-[15px] text-[var(--text-primary)] leading-relaxed">
              <RichText parts={lesson.axiom.body} />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            {lesson.axiom.flowSteps.map((s, idx) => (
              <React.Fragment key={s.step}>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[var(--slide-bg)]/90 border border-[var(--border-color)] text-[11px]">
                  <span className="font-mono font-bold text-[var(--accent-purple)]">{s.step}</span>
                  <span className="text-[var(--text-secondary)]">{s.label}</span>
                </div>
                {idx < lesson.axiom.flowSteps.length - 1 && (
                  <ArrowRight className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </header>

      {/* Flowing Handout Sections */}
      {lesson.sections.map((sec) => {
        const { block } = sec;

        return (
          <section key={sec.id} id={sec.id} className="scroll-mt-20 space-y-4">
            <div className="space-y-1">
              <h2 className="flex items-baseline gap-2.5 text-lg sm:text-xl font-bold text-[var(--text-primary)] m-0">
                <span className="font-mono text-xs font-bold text-[var(--accent-blue)]">
                  {sec.num}
                </span>
                <span>{sec.title}</span>
              </h2>
              <p className="text-xs italic text-[var(--text-muted)] m-0 pl-6 sm:pl-7">
                为什么要学这一节：{sec.why}
              </p>
            </div>

            {block.type === 'items' && (
              <div className="space-y-4">
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed m-0">
                  <RichText parts={block.lead} />
                </p>

                {block.visual && <SectionVisual visualKey={block.visual} />}

                <div className="divide-y divide-[var(--border-color)] rounded-xl border border-[var(--border-color)] bg-[var(--slide-bg)] overflow-hidden">
                  {block.items.map((item, idx) => (
                    <div key={idx} className="p-4 space-y-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`text-[11px] font-bold px-2 py-0.5 rounded border ${
                            ACCENT_BADGE[item.accent || 'muted']
                          }`}
                        >
                          {item.label}
                        </span>
                        <h3 className="text-sm sm:text-[15px] font-bold text-[var(--text-primary)] m-0">
                          {item.title}
                        </h3>
                      </div>

                      <ul className="space-y-1.5 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed pl-4 m-0 list-disc">
                        {item.bullets.map((b, bIdx) => (
                          <li key={bIdx}>
                            <RichText parts={b} />
                          </li>
                        ))}
                      </ul>

                      {item.warning && (
                        <div className="flex items-start gap-2 text-xs sm:text-sm text-[var(--accent-red)] bg-[var(--accent-red-soft)] border border-[var(--accent-red-border)] rounded-lg px-3 py-2">
                          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                          <span>
                            <RichText parts={item.warning} />
                          </span>
                        </div>
                      )}

                      {item.code && <CodeBlock spec={item.code} />}
                    </div>
                  ))}
                </div>

                {block.callout && (
                  <div
                    className={`rounded-lg px-3.5 py-2.5 text-xs sm:text-sm border flex items-start gap-2 ${
                      block.callout.kind === 'warning'
                        ? 'bg-[var(--accent-red-soft)] border-[var(--accent-red-border)] text-[var(--accent-red)]'
                        : 'bg-[var(--accent-blue-soft)] border-[var(--accent-blue-border)] text-[var(--accent-blue)]'
                    }`}
                  >
                    <Info className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>
                      <RichText parts={block.callout.text} />
                    </span>
                  </div>
                )}

                {/* Render CowStepper right after the v1.1 patch in Section 04 */}
                {sec.id === 'sec-4' && <SectionVisual visualKey="cow_stepper" />}
              </div>
            )}

            {block.type === 'contrast' && (
              <div className="space-y-4">
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed m-0">
                  <RichText parts={block.lead} />
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {block.columns.map((col, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-[var(--border-color)] bg-[var(--slide-bg)] p-4 space-y-2.5 flex flex-col"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-mono text-[11px] font-bold px-2 py-0.5 rounded border ${
                            ACCENT_BADGE[col.accent]
                          }`}
                        >
                          {col.tag}
                        </span>
                        <span className="text-[11px] text-[var(--text-muted)]">{col.subtitle}</span>
                      </div>

                      <div className="text-sm font-bold text-[var(--text-primary)]">{col.title}</div>

                      <ul className="space-y-1 text-xs text-[var(--text-secondary)] leading-relaxed pl-4 m-0 list-disc flex-1">
                        {col.points.map((pt, pIdx) => (
                          <li key={pIdx}>
                            <RichText parts={pt} />
                          </li>
                        ))}
                      </ul>

                      {col.code && <CodeBlock spec={col.code} />}
                    </div>
                  ))}
                </div>

                <div className="text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed bg-[var(--slide-subtle)] border border-[var(--border-color)] rounded-xl px-4 py-3">
                  <RichText parts={block.rule} />
                </div>

                {block.visual && <SectionVisual visualKey={block.visual} />}
                {block.code && <CodeBlock spec={block.code} />}
              </div>
            )}

            {block.type === 'summary' && (
              <div className="space-y-5">
                {block.tables.map((tbl, idx) => (
                  <DataTable key={idx} table={tbl} />
                ))}

                {/* Outside heading matching tables identically */}
                <div className="space-y-1.5">
                  <div className="text-xs font-bold text-[var(--text-muted)]">
                    {block.rulesHeading}
                  </div>
                  <div className="rounded-xl border border-[var(--border-color)] bg-[var(--slide-bg)] p-4">
                    <ul className="space-y-2 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed m-0 pl-0 list-none">
                      {block.keyRules.map((rule, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="font-mono text-[11px] font-bold text-[var(--accent-blue)] mt-0.5 shrink-0">
                            {i + 1}.
                          </span>
                          <span>
                            <RichText parts={rule} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {block.type === 'quiz' && (
              <div className="space-y-3">
                <p className="text-xs text-[var(--text-muted)] m-0">
                  <RichText parts={block.lead} />
                </p>

                <div className="space-y-2.5">
                  {block.questions.map((q) => {
                    const isOpen = !!openQuizIds[q.id];
                    return (
                      <div
                        key={q.id}
                        className="rounded-xl border border-[var(--border-color)] bg-[var(--slide-bg)] overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() => toggleQuiz(q.id)}
                          className="w-full text-left p-4 flex items-start gap-3 hover:bg-[var(--slide-subtle)]/50 transition-colors cursor-pointer"
                        >
                          <span className="font-mono text-xs font-bold text-[var(--accent-blue)] mt-0.5 shrink-0">
                            {q.num}
                          </span>
                          <div className="flex-1 min-w-0 space-y-1.5">
                            <div className="text-xs sm:text-sm font-medium text-[var(--text-primary)] leading-relaxed">
                              <RichText parts={q.prompt} />
                            </div>
                            {q.subItems && (
                              <ol className="text-xs font-mono text-[var(--text-secondary)] pl-4 m-0 space-y-0.5 list-decimal">
                                {q.subItems.map((si, idx) => (
                                  <li key={idx}>{si}</li>
                                ))}
                              </ol>
                            )}
                            <span className="inline-block text-[10.5px] px-2 py-0.5 rounded bg-[var(--slide-subtle)] text-[var(--text-muted)] border border-[var(--border-color)]">
                              {q.role}
                            </span>
                          </div>
                          {isOpen ? (
                            <ChevronDown className="w-4 h-4 text-[var(--accent-blue)] shrink-0 mt-0.5" />
                          ) : (
                            <ChevronRight className="w-4 h-4 text-[var(--text-muted)] shrink-0 mt-0.5" />
                          )}
                        </button>

                        {isOpen && (
                          <div className="px-4 pb-4 pt-3 border-t border-[var(--border-color)] bg-[var(--accent-emerald-soft)]/45 space-y-2">
                            <div className="text-[10.5px] font-bold text-[var(--accent-emerald)] tracking-wide">
                              参考答案
                            </div>
                            {q.answer.map((para, pIdx) => (
                              <p
                                key={pIdx}
                                className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed m-0"
                              >
                                <RichText parts={para} />
                              </p>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </section>
        );
      })}

      {/* Cross-Module Portal Footer */}
      <footer className="pt-8 border-t border-[var(--border-color)] space-y-4">
        <div className="space-y-2">
          <div className="text-xs font-bold text-[var(--text-muted)]">跨关与跨目录排障传送门</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {lesson.portals.map((p) => (
              <button
                key={p.targetId}
                type="button"
                onClick={() => onSelectCard(p.targetId)}
                className="text-left rounded-xl border border-[var(--border-color)] bg-[var(--slide-bg)] hover:border-[var(--accent-blue-border)] p-3.5 transition-colors cursor-pointer space-y-1"
              >
                <div className="text-xs font-bold text-[var(--accent-blue)] flex items-center justify-between gap-2">
                  <span className="truncate">{p.label}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </div>
                <div className="text-[11px] text-[var(--text-muted)]">{p.note}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)] pt-2">
          <span>KB Atlas · 个人 CS &amp; AI 知识体系可视化</span>
          <span>下一关预告：{lesson.nextPreview}</span>
        </div>
      </footer>
    </article>
  );
};
