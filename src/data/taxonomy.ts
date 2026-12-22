import { CardEntry, RouteStage, TaxonomyCoord, TaxonomyDomain } from '../types';

export const CARDS_CATALOG: CardEntry[] = [
  // CS/Python (9: 7 core + 2 ext)
  { id: 'Py-01', domain: 'CS', moduleId: 'cs-python', num: 1, title: '对象模型与生命周期', tier: 'core', ready: true, status: '半熟' },
  { id: 'Py-02', domain: 'CS', moduleId: 'cs-python', num: 2, title: '数据容器底层与 Pythonic 表达', tier: 'core' },
  { id: 'Py-03', domain: 'CS', moduleId: 'cs-python', num: 3, title: '迭代器、生成器与上下文管理器', tier: 'core' },
  { id: 'Py-04', domain: 'CS', moduleId: 'cs-python', num: 4, title: '闭包与装饰器', tier: 'core' },
  { id: 'Py-05', domain: 'CS', moduleId: 'cs-python', num: 5, title: '面向对象、魔术方法与类型系统', tier: 'core' },
  { id: 'Py-06', domain: 'CS', moduleId: 'cs-python', num: 6, title: '并发前置：GIL、多线程与多进程', tier: 'core' },
  { id: 'Py-07', domain: 'CS', moduleId: 'cs-python', num: 7, title: '异步之王：asyncio 协程与百路并发', tier: 'core' },
  { id: 'Py-08', domain: 'CS', moduleId: 'cs-python', num: 8, title: 'PyTorch 胶水层引用与显存暗坑', tier: 'ext' },
  { id: 'Py-09', domain: 'CS', moduleId: 'cs-python', num: 9, title: '模块导入、配置与 uv 环境管理', tier: 'ext' },

  // CS/OS_Linux (6: 4 core + 2 ext)
  { id: 'OS-01', domain: 'CS', moduleId: 'cs-os', num: 1, title: '进程、线程与 CPU 上下文切换', tier: 'core' },
  { id: 'OS-02', domain: 'CS', moduleId: 'cs-os', num: 2, title: '虚拟内存、写时复制与 OOM 生存指南', tier: 'core' },
  { id: 'OS-03', domain: 'CS', moduleId: 'cs-os', num: 3, title: '一切皆文件：文件描述符、共享内存与零拷贝', tier: 'core' },
  { id: 'OS-04', domain: 'CS', moduleId: 'cs-os', num: 4, title: '高并发基石：阻塞、非阻塞与 epoll IO 多路复用', tier: 'core' },
  { id: 'OS-05', domain: 'CS', moduleId: 'cs-os', num: 5, title: '进程间通信（IPC）、信号机制与优雅退出', tier: 'ext' },
  { id: 'OS-06', domain: 'CS', moduleId: 'cs-os', num: 6, title: 'AI 服务器 Linux 生存、守护与排障工具箱', tier: 'ext' },

  // CS/GPU (6: 4 core + 2 ext)
  { id: 'GPU-01', domain: 'CS', moduleId: 'cs-gpu', num: 1, title: '显卡架构演进与算力底牌：从 Volta 到 Blackwell', tier: 'core' },
  { id: 'GPU-02', domain: 'CS', moduleId: 'cs-gpu', num: 2, title: 'GPU 执行模型与存储金字塔：SM、Warp 与 HBM', tier: 'core' },
  { id: 'GPU-03', domain: 'CS', moduleId: 'cs-gpu', num: 3, title: '性能第一性原理：Roofline 模型、算子融合与 FlashAttention', tier: 'core' },
  { id: 'GPU-04', domain: 'CS', moduleId: 'cs-gpu', num: 4, title: '大模型显存账本：静态占用、激活值、KV Cache 与碎片管理', tier: 'core' },
  { id: 'GPU-05', domain: 'CS', moduleId: 'cs-gpu', num: 5, title: '显卡体检与排障实战：nvidia-smi 与 nvtop 全字段解剖', tier: 'ext' },
  { id: 'GPU-06', domain: 'CS', moduleId: 'cs-gpu', num: 6, title: '多卡互联与分布式并行全景：NVLink、RDMA 与 3D 并行', tier: 'ext' },

  // CS/ComputerNetwork (7: 4 core + 3 ext)
  { id: 'Net-01', domain: 'CS', moduleId: 'cs-net', num: 1, title: '网络寻址本质：IPv4、IPv6、NAT 与端口（Port）到底是什么', tier: 'core' },
  { id: 'Net-02', domain: 'CS', moduleId: 'cs-net', num: 2, title: '传输层双雄：TCP 可靠字节流、UDP 与 QUIC 演进', tier: 'core' },
  { id: 'Net-03', domain: 'CS', moduleId: 'cs-net', num: 3, title: 'Web 基石：DNS 解析、HTTP 演进与 HTTPS 信任链', tier: 'core' },
  { id: 'Net-04', domain: 'CS', moduleId: 'cs-net', num: 4, title: '跨越网络边界（上）：传统 VPN 与 Tailscale 异地组网与内网穿透', tier: 'ext' },
  { id: 'Net-05', domain: 'CS', moduleId: 'cs-net', num: 5, title: '跨越网络边界（下）：零信任安全接入（aTrust与SDP）与三大组网范式终极对比', tier: 'ext' },
  { id: 'Net-06', domain: 'CS', moduleId: 'cs-net', num: 6, title: '远程服务器借道上网实战：SSH 隧道、反向端口转发与 socks5h 代理链路', tier: 'ext' },
  { id: 'Net-07', domain: 'CS', moduleId: 'cs-net', num: 7, title: '大模型与 Agent 通信协议：SSE、WebSocket、gRPC 与 MCP 传输层', tier: 'core' },

  // CS/SoftwareEngineering (7: 4 core + 3 ext)
  { id: 'SE-01', domain: 'CS', moduleId: 'cs-se', num: 1, title: '告别许愿式编程：需求拆解与 Python 整洁架构设计', tier: 'core' },
  { id: 'SE-02', domain: 'CS', moduleId: 'cs-se', num: 2, title: 'Git 本地时空机：三区模型、分支图谱与 AI 代码 Diff 审查', tier: 'core' },
  { id: 'SE-03', domain: 'CS', moduleId: 'cs-se', num: 3, title: 'GitHub 开源协作实战：SSH 密钥、Fork与PR 工作流与自动化门禁', tier: 'ext' },
  { id: 'SE-04', domain: 'CS', moduleId: 'cs-se', num: 4, title: 'Docker 集装箱革命：镜像分层、数据卷挂载与缓存加速', tier: 'ext' },
  { id: 'SE-05', domain: 'CS', moduleId: 'cs-se', num: 5, title: '深度学习容器特化：GPU 透传（--gpus all）、共享内存与 Agent 安全沙盒', tier: 'core' },
  { id: 'SE-06', domain: 'CS', moduleId: 'cs-se', num: 6, title: '驯服概率性大模型：架构解耦、Pydantic 契约与可恢复 Agent 状态机', tier: 'core' },
  { id: 'SE-07', domain: 'CS', moduleId: 'cs-se', num: 7, title: '拒绝玄学改Bug：pytest 测试、Mock 替身与全栈性能剖析（Profiling）', tier: 'ext' },
];

export const CARDS_BY_ID: Record<string, CardEntry> = Object.fromEntries(
  CARDS_CATALOG.map((c) => [c.id, c])
);

export const KNOWLEDGE_DOMAINS: TaxonomyDomain[] = [
  {
    id: 'CS',
    title: 'CS 计算机与工程底座',
    enTitle: 'Systems · Language · Infra · SE',
    subtitle: '5 大模块 · 35 张卡（23 core + 12 ext）',
    modules: [
      {
        id: 'cs-python',
        title: 'Python',
        enTitle: 'AI 总控胶水与异步编排层',
        countLabel: '9 卡',
        accent: 'blue',
        ready: true,
        groups: [
          { id: 'py-m1', title: '模块一：底层地基与数据表达', cardIds: ['Py-01', 'Py-02'] },
          { id: 'py-m2', title: '模块二：控制流与源码黑魔法', cardIds: ['Py-03', 'Py-04', 'Py-05'] },
          { id: 'py-m3', title: '模块三：并发三剑客与 GPU 交棒', cardIds: ['Py-06', 'Py-07', 'Py-08'] },
          { id: 'py-m4', title: '模块四：现代 Python 工程化', cardIds: ['Py-09'] },
        ],
      },
      {
        id: 'cs-os',
        title: 'OS_Linux',
        enTitle: '内核调度、内存围墙与零拷贝',
        countLabel: '6 卡',
        accent: 'emerald',
        groups: [
          { id: 'os-m1', title: '模块一：执行流与内存围墙', cardIds: ['OS-01', 'OS-02'] },
          { id: 'os-m2', title: '模块二：I/O 抽象与高并发引擎', cardIds: ['OS-03', 'OS-04'] },
          { id: 'os-m3', title: '模块三：跨进程协作与远程生存', cardIds: ['OS-05', 'OS-06'] },
        ],
      },
      {
        id: 'cs-gpu',
        title: 'GPU',
        enTitle: '硅片执行模型、算力屋顶与显存账本',
        countLabel: '6 卡',
        accent: 'purple',
        groups: [
          { id: 'gpu-m1', title: '模块一：硅片基因与执行地基', cardIds: ['GPU-01', 'GPU-02'] },
          { id: 'gpu-m2', title: '模块二：性能与显存第一性原理', cardIds: ['GPU-03', 'GPU-04'] },
          { id: 'gpu-m3', title: '模块三：实操体检与多卡集群', cardIds: ['GPU-05', 'GPU-06'] },
        ],
      },
      {
        id: 'cs-net',
        title: 'ComputerNetwork',
        enTitle: '穿墙组网、SSH 代理与 Agent 协议',
        countLabel: '7 卡',
        accent: 'amber',
        groups: [
          { id: 'net-m1', title: '模块一：网络通信三基石', cardIds: ['Net-01', 'Net-02', 'Net-03'] },
          { id: 'net-m2', title: '模块二：跨越边界与借道出海', cardIds: ['Net-04', 'Net-05', 'Net-06'] },
          { id: 'net-m3', title: '模块三：大模型与 Agent 协议', cardIds: ['Net-07'] },
        ],
      },
      {
        id: 'cs-se',
        title: 'SoftwareEngineering',
        enTitle: '整洁架构、版本防线、沙盒与 Agent 外骨骼',
        countLabel: '7 卡',
        accent: 'red',
        groups: [
          { id: 'se-m1', title: '模块一：需求架构前置与版本防线', cardIds: ['SE-01', 'SE-02', 'SE-03'] },
          { id: 'se-m2', title: '模块二：环境集装箱与安全沙盒', cardIds: ['SE-04', 'SE-05'] },
          { id: 'se-m3', title: '模块三：确定性 Agent 架构与度量', cardIds: ['SE-06', 'SE-07'] },
        ],
      },
    ],
  },
  {
    id: 'AI',
    title: 'AI 大模型与智能体',
    enTitle: '预留扩展域 · 对齐 Desktop/3/3/AI',
    subtitle: '5 大子域待接入',
    reserved: true,
    modules: [
      { id: 'ai-llm', title: 'LLM 基座架构', enTitle: 'Transformer / RoPE / MoE / 混合精度', countLabel: '待接入', accent: 'blue', groups: [] },
      { id: 'ai-post', title: 'PostTraining 后训练', enTitle: 'SFT / DPO / PPO / GRPO / RLVR', countLabel: '待接入', accent: 'purple', groups: [] },
      { id: 'ai-agent', title: 'Agent 智能体', enTitle: 'Harness / 记忆压缩 / 工具沙盒 / 评测', countLabel: '待接入', accent: 'emerald', groups: [] },
      { id: 'ai-mm', title: 'Multimodal 多模态', enTitle: 'ViT / CLIP / SigLIP / VLM / Omni', countLabel: '待接入', accent: 'amber', groups: [] },
      { id: 'ai-infra', title: 'Infrastructure 推理与训练', enTitle: 'vLLM / verl / PagedAttention / 并行', countLabel: '待接入', accent: 'red', groups: [] },
    ],
  },
];

export const EIGHT_WEEK_ROUTE: RouteStage[] = [
  {
    id: 'stage-1',
    title: '阶段一：远程生存与代码防线',
    weeks: '第 1–2 周',
    goal: '立起“拆需求立架构 + 审 Diff”双防线，打通异地连机、借道代理与 tmux 保活',
    cardIds: ['SE-01', 'SE-02', 'SE-03', 'OS-06', 'Net-01', 'Net-04', 'Net-05', 'Net-06', 'Py-09'],
  },
  {
    id: 'stage-2',
    title: '阶段二：内存模型与容器沙盒',
    weeks: '第 3–4 周',
    goal: '看懂 Python 对象在 Linux 物理内存的生灭，根治 DataLoader 雪崩与 Bus error',
    cardIds: ['Py-01', 'Py-02', 'Py-03', 'Py-04', 'Py-05', 'OS-01', 'OS-02', 'OS-03', 'SE-04', 'SE-05'],
  },
  {
    id: 'stage-3',
    title: '阶段三：百路并发与 Agent 协议',
    weeks: '第 5–6 周',
    goal: '贯通 epoll 与管道到 asyncio 百路并发、SSE/MCP 与可恢复 Agent 状态机',
    cardIds: ['Net-02', 'Net-03', 'OS-04', 'OS-05', 'Py-06', 'Py-07', 'Net-07', 'SE-06'],
  },
  {
    id: 'stage-4',
    title: '阶段四：GPU 算力压榨与性能剖析',
    weeks: '第 7–8 周',
    goal: '手算 16N 显存与 MFU，用 nvtop / Profiler 识破假满载与 NCCL 瓶颈',
    cardIds: ['GPU-01', 'GPU-02', 'GPU-03', 'GPU-04', 'GPU-05', 'Py-08', 'GPU-06', 'SE-07'],
  },
];

export function getTaxonomyCoord(cardId: string): TaxonomyCoord | null {
  for (const domain of KNOWLEDGE_DOMAINS) {
    for (const mod of domain.modules) {
      for (const grp of mod.groups) {
        if (grp.cardIds.includes(cardId)) {
          return {
            domainId: domain.id,
            domainTitle: domain.id,
            moduleId: mod.id,
            moduleTitle: mod.title,
            groupTitle: grp.title,
          };
        }
      }
    }
  }
  return null;
}
