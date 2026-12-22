import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { SectionVisualKey } from '../types';

/* -------------------------------------------------------------------------- */
/*  Static SVG 1: Rebinding (撕便利贴) vs In-place Mutation (改货架)          */
/* -------------------------------------------------------------------------- */
const BindingVsMutationSvg: React.FC = () => (
  <div className="rounded-xl border border-[var(--border-color)] bg-[var(--slide-bg)] p-4">
    <div className="flex items-center justify-between mb-2">
      <span className="text-[11px] font-bold text-[var(--text-muted)]">图解 · 两种操作本质对比</span>
      <span className="text-[10px] font-mono text-[var(--text-muted)]">SVG 内存示意</span>
    </div>
    <svg viewBox="0 0 680 185" className="w-full h-auto block" role="img" aria-label="重新绑定 vs 原地修改">
      <defs>
        <marker id="arrBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-blue)" />
        </marker>
        <marker id="arrMuted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
        <marker id="arrRed" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-red)" />
        </marker>
      </defs>

      {/* Left panel: Immutable Rebinding */}
      <rect x="8" y="8" width="322" height="169" rx="10" fill="var(--slide-subtle)" stroke="var(--border-color)" />
      <text x="24" y="30" fill="var(--accent-blue)" fontSize="12" fontWeight="700">不可变：重新绑定（撕便利贴换新货架）</text>
      <text x="24" y="48" fill="var(--text-muted)" fontSize="11" fontFamily="JetBrains Mono, monospace">x = 1  →  x = 2</text>

      {/* Variable sticky note x */}
      <rect x="26" y="78" width="54" height="32" rx="6" fill="var(--accent-blue-soft)" stroke="var(--accent-blue)" strokeWidth="1.5" />
      <text x="53" y="99" textAnchor="middle" fill="var(--accent-blue)" fontSize="13" fontWeight="700" fontFamily="JetBrains Mono, monospace">x</text>

      {/* Old shelf 1 */}
      <rect x="150" y="64" width="152" height="40" rx="8" fill="var(--slide-bg)" stroke="var(--border-strong)" strokeDasharray="4 3" />
      <text x="164" y="82" fill="var(--text-muted)" fontSize="10" fontFamily="JetBrains Mono, monospace">id: 0x101 · int</text>
      <text x="164" y="97" fill="var(--text-muted)" fontSize="12" fontWeight="600" fontFamily="JetBrains Mono, monospace">value: 1 (未动)</text>
      <path d="M 80 88 L 146 84" stroke="var(--text-muted)" strokeWidth="1.4" strokeDasharray="4 3" markerEnd="url(#arrMuted)" />

      {/* New shelf 2 */}
      <rect x="150" y="120" width="152" height="42" rx="8" fill="var(--slide-bg)" stroke="var(--accent-blue)" strokeWidth="1.6" />
      <text x="164" y="138" fill="var(--accent-blue)" fontSize="10" fontFamily="JetBrains Mono, monospace">id: 0x208 · int</text>
      <text x="164" y="154" fill="var(--text-primary)" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">value: 2 (新造)</text>
      <path d="M 80 100 L 146 138" stroke="var(--accent-blue)" strokeWidth="2" markerEnd="url(#arrBlue)" />

      {/* Right panel: Mutable In-place */}
      <rect x="350" y="8" width="322" height="169" rx="10" fill="var(--slide-subtle)" stroke="var(--border-color)" />
      <text x="366" y="30" fill="var(--accent-red)" fontSize="12" fontWeight="700">可变：原地修改（标签不动，直接改货架）</text>
      <text x="366" y="48" fill="var(--text-muted)" fontSize="11" fontFamily="JetBrains Mono, monospace">b = a  →  b.append(30)</text>

      {/* Sticky notes a & b */}
      <rect x="368" y="68" width="54" height="30" rx="6" fill="var(--accent-blue-soft)" stroke="var(--accent-blue)" strokeWidth="1.5" />
      <text x="395" y="88" textAnchor="middle" fill="var(--accent-blue)" fontSize="13" fontWeight="700" fontFamily="JetBrains Mono, monospace">a</text>

      <rect x="368" y="116" width="54" height="30" rx="6" fill="var(--accent-red-soft)" stroke="var(--accent-red)" strokeWidth="1.5" />
      <text x="395" y="136" textAnchor="middle" fill="var(--accent-red)" fontSize="13" fontWeight="700" fontFamily="JetBrains Mono, monospace">b</text>

      {/* Shared shelf */}
      <rect x="490" y="72" width="166" height="72" rx="8" fill="var(--slide-bg)" stroke="var(--accent-red)" strokeWidth="1.6" />
      <text x="504" y="92" fill="var(--accent-red)" fontSize="10" fontFamily="JetBrains Mono, monospace">id: 0x9F0 · list (不变!)</text>
      <text x="504" y="114" fill="var(--text-primary)" fontSize="12.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">[10, 20, 30]</text>
      <text x="504" y="133" fill="var(--text-muted)" fontSize="10.5">从 a 和 b 看到的都会变</text>

      <path d="M 422 83 L 486 98" stroke="var(--accent-blue)" strokeWidth="1.8" markerEnd="url(#arrBlue)" />
      <path d="M 422 131 L 486 118" stroke="var(--accent-red)" strokeWidth="1.8" markerEnd="url(#arrRed)" />
    </svg>
  </div>
);

/* -------------------------------------------------------------------------- */
/*  Interactive Stepper 1: Shallow Copy vs Deep Copy 串味步进动画              */
/* -------------------------------------------------------------------------- */
const COPY_STEPS = [
  {
    code: 'base_state = {"step": 0, "tools_used": []}',
    desc: '初始状态：外层字典 0xA0 存放两个指针——整数 0 和可变空列表 0xL1。',
  },
  {
    code: 'env_a = base_state.copy(); env_b = base_state.copy(); env_safe = copy.deepcopy(base_state)',
    desc: '浅拷贝新建了外层文件夹（0xB0、0xC0），但内层 tools_used 仍指着旧列表 0xL1！只有 deepcopy 克隆出独立列表 0xL2。',
  },
  {
    code: 'env_a["step"] = 1',
    desc: '改顶层键 = 换便利贴（重绑定）：只把 env_a 文件夹里的 step 改指向 1，env_b 与 env_safe 依然稳稳指着 0。',
  },
  {
    code: 'env_a["tools_used"].append("search")',
    desc: '改内层列表 = 原地修改 0xL1！顺着旧指针连坐了 base_state 和 env_b（串味！），唯有 env_safe 的 0xL2 毫发无损。',
  },
];

const CopyStepper: React.FC = () => {
  const [step, setStep] = useState(0);
  const current = COPY_STEPS[step];
  const hasCopies = step >= 1;
  const stepMutated = step >= 2;
  const listMutated = step >= 3;

  return (
    <div className="rounded-xl border border-[var(--accent-blue-border)] bg-[var(--slide-bg)] overflow-hidden">
      <div className="px-4 py-2.5 bg-[var(--accent-blue-soft)] border-b border-[var(--border-color)] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-bold text-[var(--accent-blue)]">交互步进 · 浅拷贝串味 vs 深拷贝隔离</span>
          <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[var(--slide-bg)] text-[var(--text-muted)] border border-[var(--border-color)]">
            {step + 1} / {COPY_STEPS.length}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setStep(0)}
            aria-label="重置"
            className="p-1 rounded-md border border-[var(--border-color)] bg-[var(--slide-bg)] text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
          </button>
          <button
            type="button"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            className="inline-flex items-center gap-0.5 px-2 py-1 rounded-md border border-[var(--border-color)] bg-[var(--slide-bg)] text-[11px] font-medium text-[var(--text-primary)] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-3 h-3" />
            上一步
          </button>
          <button
            type="button"
            disabled={step === COPY_STEPS.length - 1}
            onClick={() => setStep((s) => Math.min(COPY_STEPS.length - 1, s + 1))}
            className="inline-flex items-center gap-0.5 px-2.5 py-1 rounded-md bg-[var(--accent-blue)] text-white text-[11px] font-semibold disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            下一步
            <ChevronRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      <div className="p-4 space-y-3">
        <div className="rounded-lg bg-[var(--code-bg)] border border-[var(--border-color)] px-3 py-2 font-mono text-[11.5px] text-[var(--text-primary)] overflow-x-auto">
          {current.code}
        </div>

        <svg viewBox="0 0 680 232" className="w-full h-auto block" role="img" aria-label="浅拷贝与深拷贝内存关系图">
          <defs>
            <marker id="cpBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-blue)" />
            </marker>
            <marker id="cpRed" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-red)" />
            </marker>
            <marker id="cpGreen" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-emerald)" />
            </marker>
          </defs>

          {/* Column labels */}
          <text x="16" y="18" fill="var(--text-muted)" fontSize="10.5" fontWeight="700">外层 dict 壳子</text>
          <text x="278" y="18" fill="var(--text-muted)" fontSize="10.5" fontWeight="700">step（不可变 int）</text>
          <text x="456" y="18" fill="var(--text-muted)" fontSize="10.5" fontWeight="700">tools_used（可变 list）</text>

          {/* base_state */}
          <g>
            <rect x="14" y="34" width="166" height="38" rx="8" fill="var(--slide-subtle)" stroke="var(--border-strong)" />
            <text x="26" y="51" fill="var(--text-primary)" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">base_state</text>
            <text x="26" y="65" fill="var(--text-muted)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">0xA0 · step=0 · tools→0xL1</text>
          </g>

          {/* env_a */}
          <g opacity={hasCopies ? 1 : 0.18} style={{ transition: 'opacity 0.25s ease' }}>
            <rect
              x="14" y="82" width="166" height="38" rx="8"
              fill={stepMutated ? 'var(--accent-blue-soft)' : 'var(--slide-subtle)'}
              stroke={stepMutated ? 'var(--accent-blue)' : 'var(--border-strong)'}
              strokeWidth={stepMutated ? 1.6 : 1}
            />
            <text x="26" y="99" fill="var(--accent-blue)" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">env_a (.copy)</text>
            <text x="26" y="113" fill="var(--text-muted)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
              0xB0 · step={stepMutated ? '1' : '0'} · tools→0xL1
            </text>
          </g>

          {/* env_b */}
          <g opacity={hasCopies ? 1 : 0.18} style={{ transition: 'opacity 0.25s ease' }}>
            <rect
              x="14" y="130" width="166" height="38" rx="8"
              fill={listMutated ? 'var(--accent-red-soft)' : 'var(--slide-subtle)'}
              stroke={listMutated ? 'var(--accent-red)' : 'var(--border-strong)'}
              strokeWidth={listMutated ? 1.6 : 1}
            />
            <text x="26" y="147" fill={listMutated ? 'var(--accent-red)' : 'var(--text-primary)'} fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              env_b (.copy){listMutated ? ' ⚠串味' : ''}
            </text>
            <text x="26" y="161" fill="var(--text-muted)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">0xC0 · step=0 · tools→0xL1</text>
          </g>

          {/* env_safe */}
          <g opacity={hasCopies ? 1 : 0.18} style={{ transition: 'opacity 0.25s ease' }}>
            <rect
              x="14" y="178" width="166" height="38" rx="8"
              fill={listMutated ? 'var(--accent-emerald-soft)' : 'var(--slide-subtle)'}
              stroke="var(--accent-emerald)"
              strokeWidth={listMutated ? 1.6 : 1.1}
            />
            <text x="26" y="195" fill="var(--accent-emerald)" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              env_safe (deepcopy)
            </text>
            <text x="26" y="209" fill="var(--text-muted)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">0xD0 · step=0 · tools→0xL2</text>
          </g>

          {/* Cleanly routed background arrows BEFORE node boxes so arrows never cover text */}
          {/* Arrows for step */}
          <path d="M 180 48 L 274 62" fill="none" stroke="var(--text-muted)" strokeWidth="1.2" opacity="0.6" />
          {hasCopies && (
            <>
              <path d="M 180 100 L 274 114" fill="none" stroke={stepMutated ? 'var(--accent-blue)' : 'transparent'} strokeWidth="2" markerEnd="url(#cpBlue)" />
              {!stepMutated && <path d="M 180 96 L 274 66" fill="none" stroke="var(--accent-blue)" strokeWidth="1.2" opacity="0.55" />}
              <path d="M 180 143 L 274 72" fill="none" stroke="var(--text-muted)" strokeWidth="1.15" opacity="0.45" />
              <path d="M 180 190 L 274 78" fill="none" stroke="var(--accent-emerald)" strokeWidth="1.15" opacity="0.4" />
            </>
          )}

          {/* Arrows for tools_used routed cleanly above (y=26) or below (y=152) the int boxes */}
          <path d="M 180 42 C 250 18, 390 18, 452 64" fill="none" stroke={listMutated ? 'var(--accent-red)' : 'var(--text-muted)'} strokeWidth={listMutated ? 1.8 : 1.3} markerEnd={listMutated ? 'url(#cpRed)' : undefined} />
          {hasCopies && (
            <>
              <path d="M 180 112 C 228 148, 388 150, 452 88" fill="none" stroke={listMutated ? 'var(--accent-red)' : 'var(--accent-blue)'} strokeWidth={listMutated ? 2 : 1.4} markerEnd={listMutated ? 'url(#cpRed)' : 'url(#cpBlue)'} />
              <path d="M 180 156 C 250 172, 392 158, 452 106" fill="none" stroke={listMutated ? 'var(--accent-red)' : 'var(--text-muted)'} strokeWidth={listMutated ? 2 : 1.3} markerEnd={listMutated ? 'url(#cpRed)' : undefined} />
              <path d="M 180 202 L 452 188" fill="none" stroke="var(--accent-emerald)" strokeWidth="1.9" markerEnd="url(#cpGreen)" />
            </>
          )}

          {/* step int nodes (drawn on top, tucked cleanly between y=46 and y=132) */}
          <rect x="278" y="48" width="88" height="34" rx="8" fill="var(--slide-bg)" stroke="var(--border-strong)" />
          <text x="322" y="70" textAnchor="middle" fill="var(--text-primary)" fontSize="13" fontWeight="700" fontFamily="JetBrains Mono, monospace">int: 0</text>

          <g opacity={stepMutated ? 1 : 0.15} style={{ transition: 'opacity 0.25s ease' }}>
            <rect x="278" y="96" width="88" height="34" rx="8" fill="var(--accent-blue-soft)" stroke="var(--accent-blue)" strokeWidth="1.6" />
            <text x="322" y="118" textAnchor="middle" fill="var(--accent-blue)" fontSize="13" fontWeight="700" fontFamily="JetBrains Mono, monospace">int: 1</text>
          </g>

          {/* Shared list 0xL1 */}
          <rect
            x="456" y="54" width="212" height="70" rx="10"
            fill={listMutated ? 'var(--accent-red-soft)' : 'var(--slide-bg)'}
            stroke={listMutated ? 'var(--accent-red)' : 'var(--border-strong)'}
            strokeWidth={listMutated ? 2 : 1.2}
          />
          <text x="470" y="75" fill={listMutated ? 'var(--accent-red)' : 'var(--text-muted)'} fontSize="10.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            0xL1 · 共享 list
          </text>
          <text x="470" y="98" fill={listMutated ? 'var(--accent-red)' : 'var(--text-primary)'} fontSize="13.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            {listMutated ? '["search"]' : '[]'}
          </text>
          <text x="470" y="114" fill="var(--text-muted)" fontSize="10">
            {listMutated ? 'base / env_a / env_b 全连坐！' : '被 base / env_a / env_b 共用'}
          </text>

          {/* Isolated list 0xL2 */}
          <g opacity={hasCopies ? 1 : 0.18} style={{ transition: 'opacity 0.25s ease' }}>
            <rect
              x="456" y="156" width="212" height="60" rx="10"
              fill={listMutated ? 'var(--accent-emerald-soft)' : 'var(--slide-bg)'}
              stroke="var(--accent-emerald)"
              strokeWidth="1.6"
            />
            <text x="470" y="176" fill="var(--accent-emerald)" fontSize="10.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              0xL2 · 独立克隆 list
            </text>
            <text x="470" y="197" fill="var(--accent-emerald)" fontSize="13.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              [] (安全隔离)
            </text>
          </g>
        </svg>

        <div
          className={`text-xs leading-relaxed rounded-lg px-3 py-2 border ${
            listMutated
              ? 'bg-[var(--accent-red-soft)] border-[var(--accent-red-border)] text-[var(--accent-red)]'
              : 'bg-[var(--slide-subtle)] border-[var(--border-color)] text-[var(--text-secondary)]'
          }`}
        >
          <strong className="mr-1.5">Step {step + 1}:</strong>
          {current.desc}
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  Static SVG 2: PyTorch Autograd _version mismatch                           */
/* -------------------------------------------------------------------------- */
const AutogradVersionSvg: React.FC = () => (
  <div className="rounded-xl border border-[var(--border-color)] bg-[var(--slide-bg)] p-4">
    <div className="flex items-center justify-between mb-2">
      <span className="text-[11px] font-bold text-[var(--text-muted)]">图解 · 计算图版本号防篡改校验</span>
      <span className="text-[10px] font-mono text-[var(--accent-red)]">RuntimeError 根因</span>
    </div>
    <svg viewBox="0 0 680 116" className="w-full h-auto block" role="img" aria-label="PyTorch 计算图 _version 被原地操作修改导致 backward 报错">
      <defs>
        <marker id="agBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-blue)" />
        </marker>
        <marker id="agRed" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-red)" />
        </marker>
      </defs>

      <rect x="12" y="28" width="98" height="54" rx="8" fill="var(--slide-subtle)" stroke="var(--border-strong)" />
      <text x="61" y="51" textAnchor="middle" fill="var(--text-primary)" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">x = 2.0</text>
      <text x="61" y="68" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">requires_grad</text>

      <path d="M 110 55 L 154 55" stroke="var(--accent-blue)" strokeWidth="1.8" markerEnd="url(#agBlue)" />
      <text x="132" y="47" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">* 2</text>

      <rect x="158" y="22" width="136" height="66" rx="8" fill="var(--accent-blue-soft)" stroke="var(--accent-blue)" strokeWidth="1.6" />
      <text x="226" y="43" textAnchor="middle" fill="var(--accent-blue)" fontSize="12.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">h = 4.0</text>
      <text x="226" y="61" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5" fontFamily="JetBrains Mono, monospace">_version = v0</text>
      <text x="226" y="77" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">被 h += 1 改成 v1!</text>

      <path d="M 294 55 L 340 55" stroke="var(--accent-blue)" strokeWidth="1.8" markerEnd="url(#agBlue)" />
      <text x="317" y="47" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">h*h</text>

      <rect x="344" y="22" width="150" height="66" rx="8" fill="var(--slide-subtle)" stroke="var(--border-strong)" />
      <text x="419" y="44" textAnchor="middle" fill="var(--text-primary)" fontSize="12.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">y = h²</text>
      <text x="419" y="62" textAnchor="middle" fill="var(--text-secondary)" fontSize="10" fontFamily="JetBrains Mono, monospace">求导需读取 h (v0)</text>
      <text x="419" y="78" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">dy/dh = 2 * h</text>

      <path d="M 494 55 L 538 55" stroke="var(--accent-red)" strokeWidth="1.8" markerEnd="url(#agRed)" />

      <rect x="542" y="20" width="126" height="70" rx="8" fill="var(--accent-red-soft)" stroke="var(--accent-red)" strokeWidth="1.6" />
      <text x="605" y="45" textAnchor="middle" fill="var(--accent-red)" fontSize="11.5" fontWeight="700">y.backward()</text>
      <text x="605" y="63" textAnchor="middle" fill="var(--accent-red)" fontSize="10" fontFamily="JetBrains Mono, monospace">v1 ≠ v0 拦截!</text>
      <text x="605" y="79" textAnchor="middle" fill="var(--text-secondary)" fontSize="9.5">防算出假梯度</text>
    </svg>
  </div>
);

/* -------------------------------------------------------------------------- */
/*  Static SVG 3: Reference Cycle Island vs Mark-and-Sweep GC                  */
/* -------------------------------------------------------------------------- */
const GcCycleSvg: React.FC = () => (
  <div className="rounded-xl border border-[var(--border-color)] bg-[var(--slide-bg)] p-4">
    <div className="flex items-center justify-between mb-2">
      <span className="text-[11px] font-bold text-[var(--text-muted)]">图解 · 循环引用孤岛为何必须靠分代标记-清除</span>
      <span className="text-[10px] font-mono text-[var(--accent-purple)]">Generational GC</span>
    </div>
    <svg viewBox="0 0 680 140" className="w-full h-auto block" role="img" aria-label="循环引用孤岛示意图">
      <defs>
        <marker id="gcPurp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-purple)" />
        </marker>
        <marker id="gcBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-blue)" />
        </marker>
      </defs>

      {/* Reachable side */}
      <rect x="12" y="16" width="290" height="108" rx="10" fill="var(--slide-subtle)" stroke="var(--accent-blue-border)" />
      <text x="26" y="36" fill="var(--accent-blue)" fontSize="11.5" fontWeight="700">外部可达（存活）</text>
      <rect x="28" y="54" width="84" height="36" rx="6" fill="var(--accent-blue-soft)" stroke="var(--accent-blue)" />
      <text x="70" y="76" textAnchor="middle" fill="var(--accent-blue)" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">存活根</text>
      <path d="M 112 72 L 154 72" stroke="var(--accent-blue)" strokeWidth="1.8" markerEnd="url(#gcBlue)" />
      <rect x="158" y="52" width="126" height="40" rx="6" fill="var(--slide-bg)" stroke="var(--accent-blue)" />
      <text x="221" y="70" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">losses = [loss]</text>
      <text x="221" y="84" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">rc ≥ 1 → 显存死不掉</text>

      {/* Unreachable island */}
      <rect x="330" y="16" width="338" height="108" rx="10" fill="var(--accent-purple-soft)" stroke="var(--accent-purple-border)" strokeDasharray="5 4" />
      <text x="346" y="36" fill="var(--accent-purple)" fontSize="11.5" fontWeight="700">循环引用孤岛（外部已 del 光，引用计数失效）</text>

      <rect x="358" y="54" width="108" height="44" rx="8" fill="var(--slide-bg)" stroke="var(--accent-purple)" strokeWidth="1.5" />
      <text x="412" y="73" textAnchor="middle" fill="var(--text-primary)" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">node_a</text>
      <text x="412" y="89" textAnchor="middle" fill="var(--accent-purple)" fontSize="10" fontFamily="JetBrains Mono, monospace">rc = 1 (卡死)</text>

      <rect x="528" y="54" width="108" height="44" rx="8" fill="var(--slide-bg)" stroke="var(--accent-purple)" strokeWidth="1.5" />
      <text x="582" y="73" textAnchor="middle" fill="var(--text-primary)" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">node_b</text>
      <text x="582" y="89" textAnchor="middle" fill="var(--accent-purple)" fontSize="10" fontFamily="JetBrains Mono, monospace">rc = 1 (卡死)</text>

      <path d="M 466 67 Q 497 52 524 67" fill="none" stroke="var(--accent-purple)" strokeWidth="1.8" markerEnd="url(#gcPurp)" />
      <path d="M 528 85 Q 497 100 470 85" fill="none" stroke="var(--accent-purple)" strokeWidth="1.8" markerEnd="url(#gcPurp)" />
      <text x="497" y="114" textAnchor="middle" fill="var(--text-muted)" fontSize="10">靠标记-清除强行扫除（分 0/1/2 三代降卡顿）</text>
    </svg>
  </div>
);

/* -------------------------------------------------------------------------- */
/*  Interactive Stepper 2: ob_refcnt 击穿 Linux CoW vs 不朽对象 / C 数组        */
/* -------------------------------------------------------------------------- */
const COW_STEPS_DICT = [
  '父进程加载了 9GB 的普通 Python dict（self.index_dict），里面每个元素都是带 ob_refcnt 头的 PyObject。',
  'DataLoader 执行 fork() 拉起 Worker 子进程。此时 Linux 页表将所有物理页标记为只读共享，物理内存仍只有 9GB！',
  'Worker 执行“逻辑只读”操作 sample = self.index_dict[idx] —— CPython 悄悄给头部 ob_refcnt +1！',
  'CPU 触发写保护缺页异常（CoW 击穿）！内核被迫为每个 Worker 复制 4KB 物理页，内存雪崩飙满 → OOM Killer 强杀（Killed）！',
];

const COW_STEPS_SAFE = [
  '父进程将 9GB 数据索引存为纯数值/定长字节 numpy.ndarray（或共享 torch.Tensor）；全局常量则为 Python 3.12+ 不朽对象。',
  'DataLoader 执行 fork() 拉起 Worker 子进程。所有物理页标记为只读共享，物理内存同样只有 9GB。',
  'Worker 读取元素：连续 C 数组没有逐元素 ob_refcnt（不朽对象亦跳过写入），内存页产生 0 次写入！',
  'CoW 只读共享稳稳守住！16 个 Worker 全程共用同一份物理内存，曲线平坦无雪崩。',
];

const CowStepper: React.FC = () => {
  const [mode, setMode] = useState<'dict' | 'safe'>('dict');
  const [step, setStep] = useState(0);

  const isDict = mode === 'dict';
  const desc = (isDict ? COW_STEPS_DICT : COW_STEPS_SAFE)[step];
  const broken = isDict && step >= 3;
  const writing = step >= 2;
  const forked = step >= 1;

  return (
    <div className={`rounded-xl border overflow-hidden bg-[var(--slide-bg)] ${
      broken ? 'border-[var(--accent-red-border)]' : 'border-[var(--accent-blue-border)]'
    }`}>
      <div className="px-4 py-2.5 bg-[var(--slide-subtle)] border-b border-[var(--border-color)] flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-bold text-[var(--text-primary)]">交互步进 · ob_refcnt 击穿 CoW</span>
          <div className="inline-flex rounded-md p-0.5 bg-[var(--desk-bg)] border border-[var(--border-color)] text-[10.5px]">
            <button
              type="button"
              onClick={() => { setMode('dict'); setStep(0); }}
              className={`px-2 py-0.5 rounded font-semibold cursor-pointer ${
                isDict ? 'bg-[var(--accent-red-soft)] text-[var(--accent-red)]' : 'text-[var(--text-muted)]'
              }`}
            >
              普通 Python dict
            </button>
            <button
              type="button"
              onClick={() => { setMode('safe'); setStep(0); }}
              className={`px-2 py-0.5 rounded font-semibold cursor-pointer ${
                !isDict ? 'bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald)]' : 'text-[var(--text-muted)]'
              }`}
            >
              纯 C np.array / 不朽对象
            </button>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setStep(0)}
            aria-label="重置"
            className="p-1 rounded-md border border-[var(--border-color)] bg-[var(--slide-bg)] text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
          </button>
          <button
            type="button"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            className="inline-flex items-center gap-0.5 px-2 py-1 rounded-md border border-[var(--border-color)] bg-[var(--slide-bg)] text-[11px] font-medium text-[var(--text-primary)] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-3 h-3" />
            上一步
          </button>
          <button
            type="button"
            disabled={step === 3}
            onClick={() => setStep((s) => Math.min(3, s + 1))}
            className="inline-flex items-center gap-0.5 px-2.5 py-1 rounded-md bg-[var(--accent-blue)] text-white text-[11px] font-semibold disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            下一步
            <ChevronRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      <div className="p-4 space-y-3">
        <svg viewBox="0 0 680 156" className="w-full h-auto block" role="img" aria-label="ob_refcnt 与写时复制关系图">
          {/* Parent process */}
          <rect x="14" y="20" width="144" height="44" rx="8" fill="var(--slide-subtle)" stroke="var(--accent-blue)" strokeWidth="1.4" />
          <text x="86" y="39" textAnchor="middle" fill="var(--accent-blue)" fontSize="11.5" fontWeight="700">父进程 (Main)</text>
          <text x="86" y="54" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">PID 1001</text>

          {/* Worker processes */}
          <g opacity={forked ? 1 : 0.16} style={{ transition: 'opacity 0.25s ease' }}>
            <rect x="14" y="88" width="144" height="50" rx="8" fill={broken ? 'var(--accent-red-soft)' : 'var(--slide-subtle)'} stroke={broken ? 'var(--accent-red)' : 'var(--accent-emerald)'} strokeWidth="1.4" />
            <text x="86" y="108" textAnchor="middle" fill={broken ? 'var(--accent-red)' : 'var(--accent-emerald)'} fontSize="11.5" fontWeight="700">Worker 子进程 (fork)</text>
            <text x="86" y="125" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
              {writing ? (isDict ? '只读 → ob_refcnt +1!' : '读取 → 零计数写入') : '只读共享页表'}
            </text>
          </g>

          {/* Physical page 1 (original 9GB) */}
          <rect x="234" y="16" width="210" height="62" rx="10" fill="var(--slide-bg)" stroke="var(--accent-blue)" strokeWidth="1.6" />
          <text x="248" y="36" fill="var(--accent-blue)" fontSize="10.5" fontWeight="700">物理内存页 · 原始 9GB</text>
          <text x="248" y="55" fill="var(--text-primary)" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            {isDict ? 'ob_refcnt: 3 | data' : '纯 C 字节 / 不朽魔数'}
          </text>
          <text x="248" y="70" fill="var(--text-muted)" fontSize="9.5">
            {forked ? (broken ? '父进程仍占这页' : '父子共享 · 只读保护中') : '仅父进程持有'}
          </text>

          {/* Copied physical pages (only on dict step 3) */}
          <g opacity={broken ? 1 : 0.08} style={{ transition: 'opacity 0.3s ease' }}>
            <rect x="234" y="92" width="210" height="52" rx="10" fill="var(--accent-red-soft)" stroke="var(--accent-red)" strokeWidth="2" />
            <text x="248" y="112" fill="var(--accent-red)" fontSize="10.5" fontWeight="700">CoW 触发！复制的新物理页</text>
            <text x="248" y="131" fill="var(--accent-red)" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">ob_refcnt: 4 | +副本页</text>
          </g>

          {/* Right status gauge */}
          <rect
            x="484" y="20" width="182" height="122" rx="10"
            fill={broken ? 'var(--accent-red-soft)' : !isDict && step >= 2 ? 'var(--accent-emerald-soft)' : 'var(--slide-subtle)'}
            stroke={broken ? 'var(--accent-red)' : !isDict && step >= 2 ? 'var(--accent-emerald)' : 'var(--border-color)'}
            strokeWidth="1.5"
          />
          <text x="575" y="46" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5" fontWeight="700">估算物理内存占用</text>
          <text x="575" y="84" textAnchor="middle" fill={broken ? 'var(--accent-red)' : 'var(--accent-emerald)'} fontSize="24" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            {broken ? '9GB × N' : '9 GB'}
          </text>
          <text x="575" y="108" textAnchor="middle" fill={broken ? 'var(--accent-red)' : 'var(--text-secondary)'} fontSize="11" fontWeight="600">
            {broken ? 'OOM Killer -> Killed!' : forked ? 'CoW 共享完好' : '等待 fork()'}
          </text>
          <text x="575" y="126" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">
            {broken ? '用 dmesg -T 验尸确认' : isDict ? '读元素有写副作用' : '无多余物理页拷贝'}
          </text>

          {/* Connections */}
          <line x1="158" y1="42" x2="234" y2="42" stroke="var(--accent-blue)" strokeWidth="1.8" />
          {forked && !broken && (
            <line x1="158" y1="112" x2="234" y2="56" stroke={isDict && writing ? 'var(--accent-amber)' : 'var(--accent-emerald)'} strokeWidth="1.8" strokeDasharray={writing && isDict ? '4 3' : undefined} />
          )}
          {broken && (
            <line x1="158" y1="116" x2="234" y2="118" stroke="var(--accent-red)" strokeWidth="2.2" />
          )}
        </svg>

        <div
          className={`text-xs leading-relaxed rounded-lg px-3 py-2 border ${
            broken
              ? 'bg-[var(--accent-red-soft)] border-[var(--accent-red-border)] text-[var(--accent-red)]'
              : !isDict && step >= 2
                ? 'bg-[var(--accent-emerald-soft)] border-[var(--accent-emerald-border)] text-[var(--accent-emerald)]'
                : 'bg-[var(--slide-subtle)] border-[var(--border-color)] text-[var(--text-secondary)]'
          }`}
        >
          <strong className="mr-1.5">Step {step + 1}/4:</strong>
          {desc}
        </div>
      </div>
    </div>
  );
};

export const SectionVisual: React.FC<{ visualKey?: SectionVisualKey }> = ({ visualKey }) => {
  if (!visualKey) return null;
  if (visualKey === 'binding_vs_mutation') return <BindingVsMutationSvg />;
  if (visualKey === 'copy_stepper') return <CopyStepper />;
  if (visualKey === 'autograd_version') return <AutogradVersionSvg />;
  if (visualKey === 'gc_cycle') return <GcCycleSvg />;
  if (visualKey === 'cow_stepper') return <CowStepper />;
  return null;
};
