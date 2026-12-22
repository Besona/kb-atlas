import React, { useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';
import { CodeBlockSpec } from '../types';

const PY_KW = new Set([
  'import', 'from', 'as', 'def', 'return', 'if', 'elif', 'else', 'for', 'in', 'is',
  'not', 'and', 'or', 'del', 'True', 'False', 'None', 'assert', 'class', 'with',
  'try', 'except', 'finally', 'pass', 'raise', 'yield', 'async', 'await',
]);

const PY_BI = new Set([
  'print', 'id', 'int', 'str', 'list', 'dict', 'set', 'tuple', 'range', 'len', 'float', 'bool',
]);

function highlightPythonLine(line: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  let i = 0;
  let k = 0;

  while (i < line.length) {
    const ch = line[i];

    // Comment
    if (ch === '#') {
      nodes.push(<span key={k++} className="py-tok-com">{line.slice(i)}</span>);
      break;
    }

    // f-string or regular string
    if (
      (ch === 'f' && (line[i + 1] === '"' || line[i + 1] === "'")) ||
      ch === '"' ||
      ch === "'"
    ) {
      const start = i;
      const quote = ch === 'f' ? line[i + 1] : ch;
      i += ch === 'f' ? 2 : 1;
      while (i < line.length) {
        if (line[i] === '\\') {
          i += 2;
          continue;
        }
        if (line[i] === quote) {
          i += 1;
          break;
        }
        i += 1;
      }
      nodes.push(<span key={k++} className="py-tok-str">{line.slice(start, i)}</span>);
      continue;
    }

    // Number
    if (/\d/.test(ch) && (i === 0 || !/[A-Za-z_]/.test(line[i - 1]))) {
      const start = i;
      while (i < line.length && /[\d._]/.test(line[i])) i += 1;
      nodes.push(<span key={k++} className="py-tok-num">{line.slice(start, i)}</span>);
      continue;
    }

    // Identifier / keyword / builtin / fn call
    if (/[A-Za-z_]/.test(ch)) {
      const start = i;
      while (i < line.length && /[A-Za-z0-9_]/.test(line[i])) i += 1;
      const word = line.slice(start, i);
      if (PY_KW.has(word)) {
        nodes.push(<span key={k++} className="py-tok-kw">{word}</span>);
      } else if (PY_BI.has(word)) {
        nodes.push(<span key={k++} className="py-tok-bi">{word}</span>);
      } else if (line[i] === '(') {
        nodes.push(<span key={k++} className="py-tok-fn">{word}</span>);
      } else {
        nodes.push(word);
      }
      continue;
    }

    // Plain chars
    nodes.push(ch);
    i += 1;
  }

  return nodes;
}

export const CodeBlock: React.FC<{ spec: CodeBlockSpec }> = ({ spec }) => {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(spec.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      // ignore clipboard block
    }
  };

  const lines = spec.code.split('\n');

  return (
    <div className="rounded-xl border border-[var(--border-color)] bg-[var(--code-bg)] overflow-hidden">
      <div className="flex items-center justify-between gap-2 px-3 py-1.5 bg-[var(--slide-subtle)] border-b border-[var(--border-color)]">
        <span className="text-[11px] font-medium text-[var(--text-muted)] truncate">
          {spec.caption || 'Python 3'}
        </span>
        <button
          type="button"
          onClick={onCopy}
          className="inline-flex items-center gap-1 text-[11px] text-[var(--text-muted)] hover:text-[var(--accent-blue)] transition-colors cursor-pointer shrink-0"
        >
          {copied ? <Check className="w-3 h-3 text-[var(--accent-emerald)]" /> : <Copy className="w-3 h-3" />}
          <span>{copied ? '已复制' : '复制'}</span>
        </button>
      </div>

      <pre className="m-0 p-3.5 overflow-x-auto text-[12px] sm:text-[12.5px] leading-[1.68] text-[var(--text-primary)]">
        <code>
          {lines.map((line, idx) => (
            <div key={idx} className="whitespace-pre">
              {line ? highlightPythonLine(line) : '\u00a0'}
            </div>
          ))}
        </code>
      </pre>

      {spec.output && (
        <div className="border-t border-[var(--border-color)] bg-[var(--slide-bg)]/60 px-3.5 py-2.5">
          <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-wide text-[var(--accent-emerald)] mb-1">
            <Terminal className="w-3 h-3" />
            <span>终端实跑输出</span>
          </div>
          <pre className="m-0 text-[11.5px] leading-[1.55] font-mono text-[var(--text-secondary)] overflow-x-auto whitespace-pre-wrap">
            {spec.output}
          </pre>
        </div>
      )}
    </div>
  );
};
