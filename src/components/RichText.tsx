import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { HelpCircle, X } from 'lucide-react';
import { CS_GLOSSARY } from '../data/glossary';
import { RichTextPart } from '../types';

const TermChip: React.FC<{ termKey: string }> = ({ termKey }) => {
  const def = CS_GLOSSARY[termKey];
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [coords, setCoords] = useState<{ top: number; left: number; ready: boolean }>({
    top: 0,
    left: 0,
    ready: false,
  });

  const triggerRef = useRef<HTMLButtonElement>(null);
  const popRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const updatePosition = () => {
    if (!triggerRef.current || !popRef.current) return;
    const tRect = triggerRef.current.getBoundingClientRect();
    const pRect = popRef.current.getBoundingClientRect();
    const margin = 12;

    let top = tRect.top - pRect.height - 10;
    if (top < 62) top = tRect.bottom + 10;
    if (top + pRect.height > window.innerHeight - margin) {
      top = Math.max(margin, window.innerHeight - pRect.height - margin);
    }

    let left = tRect.left + tRect.width / 2 - pRect.width / 2;
    if (left < margin) left = margin;
    if (left + pRect.width > window.innerWidth - margin) {
      left = Math.max(margin, window.innerWidth - pRect.width - margin);
    }

    setCoords({ top, left, ready: true });
  };

  useLayoutEffect(() => {
    if (!open) {
      setCoords((c) => (c.ready ? { ...c, ready: false } : c));
      return;
    }
    updatePosition();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        triggerRef.current &&
        !triggerRef.current.contains(target) &&
        popRef.current &&
        !popRef.current.contains(target)
      ) {
        setOpen(false);
        setPinned(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        setPinned(false);
      }
    };
    const onViewportChange = () => updatePosition();

    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    window.addEventListener('scroll', onViewportChange, true);
    window.addEventListener('resize', onViewportChange);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('scroll', onViewportChange, true);
      window.removeEventListener('resize', onViewportChange);
    };
  }, [open]);

  if (!def) return <span>{termKey}</span>;

  const cancelClose = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleClose = () => {
    if (pinned) return;
    cancelClose();
    closeTimerRef.current = window.setTimeout(() => setOpen(false), 150);
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onMouseEnter={() => {
          cancelClose();
          setOpen(true);
        }}
        onMouseLeave={scheduleClose}
        onClick={(e) => {
          e.stopPropagation();
          if (pinned) {
            setPinned(false);
            setOpen(false);
          } else {
            setPinned(true);
            setOpen(true);
          }
        }}
        className="inline-flex items-center font-medium text-[var(--accent-blue)] border-b border-dashed border-[var(--accent-blue)] hover:bg-[var(--accent-blue-soft)] px-0.5 rounded-t-xs transition-colors cursor-pointer leading-snug"
      >
        {def.term}
      </button>

      {open &&
        createPortal(
          <div
            ref={popRef}
            role="dialog"
            aria-label={`术语解释：${def.term}`}
            onMouseEnter={cancelClose}
            onMouseLeave={scheduleClose}
            style={{
              position: 'fixed',
              top: coords.top,
              left: coords.left,
              zIndex: 9999,
              opacity: coords.ready ? 1 : 0,
            }}
            className="term-popover w-[310px] sm:w-[340px] max-w-[90vw] rounded-xl p-4 text-left whitespace-normal font-normal transition-opacity duration-100"
          >
            <div className="flex items-start justify-between gap-2 pb-2 mb-2 border-b border-[var(--border-color)]">
              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                <span className="inline-flex items-center gap-1 text-sm font-bold text-[var(--accent-blue)]">
                  <HelpCircle className="w-3.5 h-3.5 shrink-0" />
                  {def.term}
                </span>
                <span className="text-[11px] font-mono text-[var(--text-muted)]">{def.en}</span>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setPinned(false);
                  setOpen(false);
                }}
                aria-label="关闭"
                className="text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer p-0.5"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-2 text-xs leading-relaxed">
              <div className="text-[var(--text-primary)] font-medium">{def.oneLiner}</div>
              <div className="text-[var(--text-secondary)] bg-[var(--slide-subtle)] rounded-lg px-2.5 py-2">
                {def.metaphor}
              </div>
              <div className="flex flex-wrap gap-1.5 pt-0.5">
                {def.examples.map((ex, idx) => (
                  <span
                    key={idx}
                    className="font-mono text-[11px] px-2 py-0.5 rounded bg-[var(--accent-blue-soft)] text-[var(--accent-blue)]"
                  >
                    {ex}
                  </span>
                ))}
              </div>
              <div className="text-[10px] text-[var(--text-muted)] pt-1 border-t border-[var(--border-color)]">
                关联卡片：{def.courseRef}
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
};

export const RichText: React.FC<{ parts: RichTextPart[] }> = ({ parts }) => (
  <>
    {parts.map((part, i) => {
      if (typeof part === 'string') return <React.Fragment key={i}>{part}</React.Fragment>;
      if ('term' in part) return <TermChip key={i} termKey={part.term} />;
      if ('code' in part)
        return (
          <code
            key={i}
            className="font-mono text-[0.88em] px-1.5 py-0.5 rounded bg-[var(--slide-subtle)] border border-[var(--border-color)] text-[var(--text-primary)]"
          >
            {part.code}
          </code>
        );
      if ('strong' in part)
        return (
          <strong key={i} className="font-semibold text-[var(--text-primary)]">
            {part.strong}
          </strong>
        );
      if ('blue' in part)
        return (
          <span key={i} className="font-semibold text-[var(--accent-blue)]">
            {part.blue}
          </span>
        );
      if ('red' in part)
        return (
          <span key={i} className="font-semibold text-[var(--accent-red)]">
            {part.red}
          </span>
        );
      if ('emerald' in part)
        return (
          <span key={i} className="font-semibold text-[var(--accent-emerald)]">
            {part.emerald}
          </span>
        );
      return null;
    })}
  </>
);
