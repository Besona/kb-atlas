import { LessonHandout } from '../../types';

export const PY01_LESSON: LessonHandout = {
  id: 'Py-01',
  title: '对象模型与生命周期',
  tier: 'core',
  status: '半熟',
  tags: ['Python', '对象模型', '深浅拷贝', 'GC', 'CoW', 'PyTorch'],
  intro: [
    'Python 是 AI 系统的“总控胶水层”。想要管好数据进内存、多进程并发和向 GPU 交棒，',
    { strong: '第一步必须搞懂数据在 Python 内存里怎么出生、怎么传递、怎么被修改、最后怎么死掉。' },
  ],
  disasters: [
    [
      { strong: '并发沙盒互相串味：' },
      '给两个 Agent 各拷贝了一份初始状态，改了 A 的工具记录，B 的数据却莫名跟着变了。',
    ],
    [
      { strong: 'PyTorch 报错或爆显存/爆内存：' },
      '随手写 ',
      { code: 'h += 1' },
      ' 反向传播崩溃；循环里存 ',
      { code: 'loss' },
      ' 显存涨到 OOM；DataLoader 多进程“只读”大字典却被内核强杀（',
      { code: 'Killed' },
      '）。',
    ],
    [
      { strong: '听不懂后续卡片底牌：' },
      { code: 'Py-08' },
      ' 计算图显存泄漏与跨目录链路 02（',
      { code: 'OS-02' },
      ' CoW 内存雪崩）全都是这一关的直接延伸。',
    ],
  ],
  agenda: [
    '01 立规矩：撕便利贴 vs 改货架（不可变/可变 · 哈希 · == vs is）',
    '02 共享引发的串味：浅拷贝 / 默认参数 / [[]]*3 / PyTorch 视图（附步进动画）',
    '03 运算符分歧与求导暗坑：+ vs += 与 h += 1 炸反向传播',
    '04 数据的终点与计数暗伤：GC / ob_refcnt 击穿 CoW / 不朽对象（附步进动画）',
    '05 本节整理：一表速查 + 三句口诀',
    '06 高频面试小测：6 道大厂原题（含折叠参考答案）',
  ],
  axiom: {
    title: '核心公理（整张卡只死磕这一条）',
    body: [
      'Python 里所有真实数据都存在内存仓库（',
      { term: 'heap' },
      '）里，',
      { strong: '变量名本身不装数据，只是一张贴在数据上的“便利贴”（' },
      { term: 'reference' },
      { strong: '）。' },
    ],
    flowSteps: [
      { step: '2.1', label: '立规矩：换便利贴 vs 改货架' },
      { step: '2.2', label: '共享串味：4 个同源坑' },
      { step: '2.3', label: '+ vs += 与反向传播报错' },
      { step: '2.4', label: 'GC / ob_refcnt / CoW 雪崩' },
    ],
  },
  sections: [
    {
      id: 'sec-1',
      num: '01',
      title: '立规矩：撕便利贴 vs 改货架（可变与不可变、== 与 is）',
      why: '它是后面所有串味、报错和内存泄漏的总开关——先把“换便利贴”和“改货架内部”劈开，后面才能一通百通。',
      block: {
        type: 'items',
        lead: [
          '打破“变量是一个装数字的盒子”直觉。假设一个变量指向 2GB 的模型参数，每次 ',
          { code: 'b = a' },
          ' 或传参都把 2GB 复制一遍，内存瞬间就炸了；贴一张新便利贴（只复制一个地址编号）最快、最省内存。',
        ],
        visual: 'binding_vs_mutation',
        items: [
          {
            label: '基础三名词',
            title: '堆内存（Heap）· 对象（Object）· 引用（Reference）',
            accent: 'blue',
            bullets: [
              [
                { term: 'heap' },
                ' 是存放真实数据的公共大仓库；每个',
                { strong: '对象' },
                '自带三样标签：',
                { code: 'id' },
                '（货架编号/内存地址）、',
                { code: 'type' },
                '（货物种类）、',
                { code: 'value' },
                '（具体数值）。',
              ],
              [
                '变量名只是 ',
                { term: 'reference' },
                '。写 ',
                { code: 'b = a' },
                ' 不会复制列表，只是把两张便利贴贴到同一个货架上。',
              ],
            ],
            code: {
              caption: '两张便利贴指向同一货架',
              code: `a = [10, 20]
b = a  # 不会复制列表，只是多贴一张便利贴 b

print(id(a) == id(b))  # True：两张便利贴指着同一个货架编号
b.append(30)           # 顺着 b 往货架里塞了 30
print(a)               # [10, 20, 30]：从 a 看过去也多出了 30`,
              output: `True\n[10, 20, 30]`,
            },
          },
          {
            label: '两类货架',
            title: '不可变对象（Immutable）vs 可变对象（Mutable）',
            accent: 'emerald',
            bullets: [
              [
                { strong: '不可变（上了锁，不准原地改）：' },
                { code: 'int' }, '、', { code: 'float' }, '、', { code: 'bool' }, '、', { code: 'str' }, '、', { code: 'tuple' },
                '。写 ', { code: 'x = 1' }, ' 再写 ', { code: 'x = 2' }, ' 时，货架上的 ', { code: '1' }, ' 没动，是新造了 ', { code: '2' }, ' 并把 ', { code: 'x' }, ' 撕过去（', { term: 'rebinding' }, '）。',
              ],
              [
                { strong: '可变（敞开货架，可伸手改内部）：' },
                { code: 'list' }, '、', { code: 'dict' }, '、', { code: 'set' }, '、自定义实例、', { code: 'torch.Tensor' },
                '。调用 ', { code: 'a.append(30)' }, ' 时货架编号 ', { code: 'id' }, ' 不变，直接改内部（', { term: 'mutation' }, '）。',
              ],
            ],
          },
          {
            label: '推论与避坑',
            title: '为什么列表不能当 dict 的 Key？== 和 is 差在哪？',
            accent: 'amber',
            bullets: [
              [
                '字典靠计算 ', { term: 'hash' }, '（数字指纹）一步定位桶位。若允许可变的 ', { code: 'list' }, ' 当 Key，存进去后再 ', { code: '.append()' }, ' 指纹就变了，数据永久失联——所以只有不可变对象才能做 Key（用 ', { code: '(1, 2)' }, ' 行，用 ', { code: '[1, 2]' }, ' 报 ', { code: 'TypeError: unhashable type' }, '）。',
              ],
              [
                { code: '==' }, ' 比较', { strong: '货架里的内容长得一不一样' }, '（值）；',
                { code: 'is' }, ' 比较', { strong: '是不是贴在同一个货架上' }, '（内存地址 ', { code: 'id()' }, '）。',
              ],
            ],
            warning: [
              '判空永远写 ', { code: 'x is None' }, '（全局唯一单例）；',
              { strong: '绝不能用 is 比较数值' }, '——Python 只缓存了小整数 ', { code: '[-5, 256]' }, '，超出范围的相等整数地址并不相同。',
            ],
            code: {
              caption: '== 比内容，is 比地址（附小整数缓存陷阱）',
              code: `x, y = [1, 2], [1, 2]
print(x == y)  # True ：两个独立货架，内容相同
print(x is y)  # False：不是同一个货架（id 不同）

a, b = 100, 100
c, d = int("10000"), int("10000")
print(a is b)  # True ：小整数 [-5, 256] 被缓存共用
print(c is d)  # False：大整数各自占新货架，比数字永远用 ==`,
              output: `True\nFalse\nTrue\nFalse`,
            },
          },
        ],
      },
    },
    {
      id: 'sec-2',
      num: '02',
      title: '共享引发的串味：4 个同源大坑一次打包免疫',
      why: '浅拷贝、默认参数 x=[]、[[]]*3 和 PyTorch 切片表面长得不一样，实际全是“多个标签不小心贴到了同一块可变货架上”这同一个病根。',
      block: {
        type: 'items',
        lead: [
          '点击下方', { strong: '步进小动画' }, '的「下一步」，亲眼看看 ', { term: 'shallow_copy' }, ' 为什么只防外层、不防内层，以及 ', { term: 'deep_copy' }, ' 如何做到彻底隔离。',
        ],
        visual: 'copy_stepper',
        items: [
          {
            label: '现场 1',
            title: '浅拷贝 .copy() vs 深拷贝 copy.deepcopy()',
            accent: 'blue',
            bullets: [
              [
                '改顶层键 ', { code: 'env_a["step"] = 1' }, '：这是', { term: 'rebinding' }, '（换便利贴），只改 ', { code: 'env_a' }, ' 外层壳子，不影响 ', { code: 'env_b' }, '。',
              ],
              [
                '改内层列表 ', { code: 'env_a["tools_used"].append("search")' }, '：这是', { term: 'mutation' }, '，顺着旧快捷方式篡改共用的空列表，', { red: 'env_b 当场串味！' },
              ],
            ],
            code: {
              code: `import copy

base_state = {"step": 0, "tools_used": []}
env_a = base_state.copy()             # 浅拷贝：新外层 + 旧内层指针
env_b = base_state.copy()
env_safe = copy.deepcopy(base_state)  # 深拷贝：里外全克隆

env_a["step"] = 1
env_a["tools_used"].append("search")

print("env_b   :", env_b)     # {'step': 0, 'tools_used': ['search']} <- 串味！
print("env_safe:", env_safe)  # {'step': 0, 'tools_used': []}         <- 安全隔离`,
              output: `env_b   : {'step': 0, 'tools_used': ['search']}\nenv_safe: {'step': 0, 'tools_used': []}`,
            },
          },
          {
            label: '现场 2',
            title: '默认参数 def step(action, history=[]): 为何残留上次历史？',
            accent: 'red',
            bullets: [
              [
                'Python 在', { strong: '读到 def 定义函数的那一刻' }, '就会把默认参数 ', { code: '[]' }, ' 提前造好且只造这一次，永久挂在函数身上。',
              ],
              [
                '唯一规范写法：默认值永远写不可变的 ', { code: 'None' }, '，进函数体后现建新列表。',
              ],
            ],
            code: {
              code: `# ❌ 错误写法：[] 在 def 时只创建一次，跨调用串味
def bad_step(action, history=[]):
    history.append(action)
    return history

print(bad_step("search"))  # ['search']
print(bad_step("calc"))    # ['search', 'calc'] <- 上次残留混进来了！

# ✅ 规范写法：用 None 占位，每次调用现建新列表
def good_step(action, history=None):
    if history is None:
        history = []
    history.append(action)
    return history`,
              output: `['search']\n['search', 'calc']`,
            },
          },
          {
            label: '现场 3',
            title: '列表乘法 [[]]*3 为何改一个桶三个全变？',
            accent: 'amber',
            bullets: [
              [
                { code: '* 3' }, ' 不是把空列表克隆 3 份，而是把', { strong: '同一张空列表便利贴复制了 3 份' }, '。改用列表推导式强迫每次循环新建独立列表。',
              ],
            ],
            code: {
              code: `bad_buckets = [[]] * 3
bad_buckets[0].append("A")
print(bad_buckets)   # [['A'], ['A'], ['A']] <- 全变了！

good_buckets = [[] for _ in range(3)]
good_buckets[0].append("A")
print(good_buckets)  # [['A'], [], []]      <- 各自独立`,
              output: `[['A'], ['A'], ['A']]\n[['A'], [], []]`,
            },
          },
          {
            label: '现场 4',
            title: '延伸 PyTorch：切片 x[:2] 与 .view() 为何污染原张量？',
            accent: 'emerald',
            bullets: [
              [
                '大模型张量动辄几百 MB，做切片或改形状时 PyTorch 不拷贝数据，而是创建共享同一块底层显存的 ', { term: 'view_storage' }, '。要物理隔离必须显式调用 ', { code: '.clone()' }, '。',
              ],
            ],
            code: {
              code: `import torch

x = torch.tensor([1.0, 2.0, 3.0])
sub_view = x[:2]           # 视图：共享底层 Storage 显存
sub_clone = x[:2].clone()  # 物理克隆：新开独立显存

sub_view[0] = 99.0
print("原张量 x 被视图连坐:", x)          # tensor([99.,  2.,  3.])
print("独立副本 sub_clone :", sub_clone)  # tensor([1., 2.])`,
            },
          },
        ],
      },
    },
    {
      id: 'sec-3',
      num: '03',
      title: '运算符分歧与求导暗坑：+ vs += 与 h += 1 为何炸反向传播？',
      why: '把“换便利贴 vs 改货架”落到最迷惑人的两个运算符上，彻底打通深度学习训练里最常见的 RuntimeError 报错。',
      block: {
        type: 'contrast',
        lead: [
          '数学里一回事，但在 Python ', { strong: '可变对象' }, '（', { code: 'list' }, ' / ', { code: 'torch.Tensor' }, '）上完全相反：',
        ],
        columns: [
          {
            tag: '__add__',
            title: 'a = a + b · 另起炉灶（安全但耗内存）',
            accent: 'blue',
            subtitle: '新开货架 + 撕下便利贴改贴',
            points: [
              ['先开一个新货架拼出新对象，再把 ', { code: 'a' }, ' 改贴过去。'],
              ['旧货架毫发无损，共享旧货架的其他变量完全不受影响。'],
              ['代价：1000 万元素的列表用 ', { code: '+' }, ' 会整体搬家，极慢。'],
            ],
            code: {
              code: `x = [1]
y = x          # x、y 共用同一货架
x = x + [2]    # 新开货架造出 [1, 2]
print(x, y)    # [1, 2] [1] <- y 不受影响`,
              output: `[1, 2] [1]`,
            },
          },
          {
            tag: '__iadd__',
            title: 'a += b · 原地改造（极快但连坐别人）',
            accent: 'red',
            subtitle: '不开新货架 · 直接改写旧货架',
            points: [
              ['直接原地改造旧货架（列表等价 ', { code: '.extend()' }, '），省搬家开销。'],
              ['共享旧货架的其他变量会被同步篡改连坐！'],
              ['注：只有 ', { code: 'int' }, ' / ', { code: 'str' }, ' / ', { code: 'tuple' }, ' 不可变对象才退化为开新货架。'],
            ],
            code: {
              code: `z = y          # z、y 贴在旧货架 [1]
z += [3]       # 原地改旧货架 -> [1, 3]
print(y, z)    # [1, 3] [1, 3] <- y 被连坐！`,
              output: `[1, 3] [1, 3]`,
            },
          },
        ],
        rule: [
          { strong: '反向传播防错核心：' },
          'PyTorch 的 ', { term: 'autograd' }, ' 给每个张量维护防篡改版本号（', { code: '_version' },
          '）。前向算完中间激活值 ', { code: 'h' }, ' 后若做原地修改（如 ', { code: 'h += 1' }, ' 或 ', { code: 'torch.relu_(h)' },
          '），求导草稿本里的原始 ', { code: 'h' }, ' 就被毁尸灭迹，', { code: 'backward()' }, ' 立刻抛出 ', { red: 'RuntimeError' }, ' 中断训练！',
        ],
        visual: 'autograd_version',
        code: {
          caption: 'PyTorch 原地修改炸掉反向传播（复现代码）',
          code: `import torch

x = torch.tensor([2.0], requires_grad=True)
h = x * 2      # 前向算出中间激活值 h = 4.0（版本号 v0）
y = h * h      # 计算图记下：等会儿算 dy/dh = 2*h 需要用到 v0 的 h

h += 1         # ❌ 原地覆盖 h（版本号涨成 v1，原来的 4.0 没了！）
# y.backward() # 取消注释运行直接炸出：
               # RuntimeError: one of the variables needed for gradient computation
               # has been modified by an inplace operation`,
        },
      },
    },
    {
      id: 'sec-4',
      num: '04',
      title: '数据的终点与计数暗伤：GC、ob_refcnt 击穿 CoW 与不朽对象',
      why: '懂引用计数才能看穿“列表里存 loss 拽死几 GB 显存”和“只读大字典却击穿 Linux CoW 引发 DataLoader 内存雪崩”这两大顶级高频难题。',
      block: {
        type: 'items',
        lead: [
          'Python 自带双班保洁 ', { term: 'gc' }, '。而在 v1.1 补丁中，我们还要揭开一个极反直觉的底层真相：',
          { strong: '逻辑上的“只读”访问普通对象，在硬件内存层其实是一次“实写” ' }, { term: 'ob_refcnt' }, '！',
        ],
        visual: 'gc_cycle',
        items: [
          {
            label: '主力保洁',
            title: '引用计数（Reference Counting）—— 归零当场秒清',
            accent: 'blue',
            bullets: [
              ['仓库里每个对象都有计数器，数着贴了多少张便利贴。多一个引用 ', { code: '+1' }, '，', { code: 'del' }, ' / 改贴 / 函数结束 ', { code: '-1' }, '，归 ', { code: '0' }, ' 立刻销毁收回内存。'],
              [{ strong: '通往 Py-08 的伏笔：' }, '训练循环里写 ', { code: 'losses.append(loss)' }, ' 会死死往带计算图的 ', { code: 'loss' }, ' 贴便利贴（计数 ≥ 1），几 GB 显存全部死不掉直到 OOM！'],
            ],
          },
          {
            label: '兜底保洁',
            title: '循环引用死穴 → 标记-清除 + 分代回收（Generational GC）',
            accent: 'purple',
            bullets: [
              ['两个列表互相塞进对方肚子里，外部全 ', { code: 'del' }, ' 光后两者计数仍卡死在 ', { code: '1' }, '，形成清不掉的“僵尸孤岛”。'],
              ['兜底 GC 定期从外部存活变量出发顺藤摸瓜标记存活容器，强扫不可达孤岛；利用“朝生夕死”规律把对象分 0/1/2 三代，0 代扫得勤、2 代扫得少以防卡顿（也可用 ', { code: 'weakref' }, ' 弱引用避开环）。'],
            ],
            code: {
              caption: '观察引用计数变化 & 兜底 GC 强扫循环孤岛',
              code: `import gc
import sys

data = [1, 2, 3]
print("初始计数(含 getrefcount 临时参数):", sys.getrefcount(data))  # 2
alias = data
print("多贴一张便利贴 alias 后:", sys.getrefcount(data))          # 3
del alias
print("撕掉 alias 后:", sys.getrefcount(data))                   # 2

node_a, node_b = [], []
node_a.append(node_b)
node_b.append(node_a)
del node_a, node_b  # 外部全删光，内部互指计数卡在 1

cleaned = gc.collect()  # 手动触发一次标记-清除
print("兜底 GC 强行清理掉的循环引用对象数:", cleaned)`,
              output: `初始计数(含 getrefcount 临时参数): 2\n多贴一张便利贴 alias 后: 3\n撕掉 alias 后: 2\n兜底 GC 强行清理掉的循环引用对象数: 7`,
            },
          },
          {
            label: 'v1.1 补丁',
            title: 'ob_refcnt 写副作用击穿写时复制（CoW）与 Python 3.12+ 不朽对象',
            accent: 'red',
            bullets: [
              [
                '就算在 ', { code: 'DataLoader' }, ' 子进程里只读 ', { code: 'self.index_dict[idx]' }, '，CPython 也要把头部 ', { term: 'ob_refcnt' }, ' 加 1 再减 1——',
                { red: '硬件层面实打实改写了 4KB 内存页，直接击穿 ' }, { term: 'cow' }, '！',
              ],
              [
                { strong: '工程根治：' }, '跨多进程共享大索引改存底层连续 C 内存的纯数值/定长字节 ', { code: 'numpy.ndarray' }, '（严禁 ', { code: 'dtype=object' }, '）或单个共享 ', { code: 'torch.Tensor' }, '。',
              ],
              [
                { term: 'immortal' }, '：把 ', { code: 'None' }, '、', { code: 'True' }, '、', { code: 'False' }, '、小整数锁成超大魔数跳过计数写入，消除伪共享（但无法自动修复用户自建大 ', { code: 'dict/list' }, ' 的雪崩）。',
              ],
            ],
            code: {
              caption: '实测：只读普通对象会写 ob_refcnt，Python 3.13 的 None 为不朽对象',
              code: `import sys

dataset_index = {0: "sample_path_" + "0" * 20}
before = sys.getrefcount(dataset_index[0])
item = dataset_index[0]   # 逻辑只读，绝未修改字典！
during = sys.getrefcount(dataset_index[0])
del item
after = sys.getrefcount(dataset_index[0])
print(f"只读访问普通对象前后 ob_refcnt 变化: {before} -> {during} -> {after}")
assert during == before + 1 and after == before

none_rc = sys.getrefcount(None)
if sys.version_info >= (3, 12):
    print(f"Python {sys.version_info.major}.{sys.version_info.minor} None 不朽计数: {none_rc}")`,
              output: `只读访问普通对象前后 ob_refcnt 变化: 3 -> 4 -> 3\nPython 3.13 None 不朽计数: 4294967295`,
            },
          },
        ],
        callout: {
          kind: 'info',
          text: [
            '往下滑紧接着体验 ', { strong: '交互动画 #2：ob_refcnt 如何击穿 Linux fork() 写时复制（CoW）' },
            '——一键对比「普通 Python dict」与「Python 3.12+ 不朽对象 / 纯 C np.array」。',
          ],
        },
      },
    },
    {
      id: 'sec-summary',
      num: '05',
      title: '本节整理：全知识点一表速查与三句口诀',
      why: '把整张卡 4 节内容压成一张复习底稿，面试前扫 30 秒即可完整唤起全部因果链。',
      block: {
        type: 'summary',
        tables: [
          {
            heading: '一、核心机制与工程避坑总表',
            headers: ['场景 / 写法', '一句话人话本质', '关键后果与避坑写法'],
            rows: [
              { cells: [{ text: '变量赋值 b = a', code: true, bold: true }, { text: '多贴一张便利贴，不抄数据' }, { text: '改可变对象内部时，两张便利贴看到的都会变' }] },
              { cells: [{ text: '== vs is', code: true, bold: true }, { text: '比“货架内容” vs 比“是不是同一个货架”' }, { text: '判空用 is None，比数值永远用 ==（避开小整数 [-5, 256] 缓存坑）' }] },
              { cells: [{ text: '浅拷贝 .copy()', code: true, bold: true }, { text: '换了新外层文件夹，里面还是旧快捷方式' }, { text: '改顶层键安全；改内层列表互相污染', accent: 'red' }] },
              { cells: [{ text: '深拷贝 deepcopy()', code: true, bold: true }, { text: '连文件夹带里面所有嵌套层全部复印' }, { text: '彻底隔离防并发沙盒串味（PyTorch 张量用 .clone()）', accent: 'emerald' }] },
              { cells: [{ text: 'f(x=[]) / [[]]*3', code: true, bold: true }, { text: '默认列表只建一次 / 引用复制 3 次' }, { text: '改 x=None 与 [[] for _ in range(3)]' }] },
              { cells: [{ text: 'a = a+b vs a += b', code: true, bold: true }, { text: '另开新货架 vs 在老货架原地改造' }, { text: '可变对象 += 省内存但连坐副本，且可能炸 PyTorch 反向传播', accent: 'red' }] },
              { cells: [{ text: 'Python GC', code: true, bold: true }, { text: '引用计数实时清 + 分代标记清除扫循环孤岛' }, { text: '列表拽着 loss 不归零会 OOM；循环互指靠 GC 或 weakref' }] },
              { highlight: true, cells: [{ text: 'ob_refcnt 与不朽对象', bold: true, accent: 'blue' }, { text: '读普通对象也会改头部计数；3.12+ 常量不朽免改写' }, { text: 'fork 下大 dict/list 击穿 CoW 引发 OOM；改纯 C np.array 或共享 Tensor' }] },
            ],
          },
        ],
        rulesHeading: '二、三句口诀',
        keyRules: [
          ['等号 ', { code: '=' }, ' 是换便利贴，', { code: '.append()' }, ' / ', { code: '+=' }, ' 是直接改货架。'],
          ['浅拷贝、默认参数 ', { code: 'x=[]' }, '、', { code: '[[]] * 3' }, ' 和张量切片，踩的全是“多个标签共用同一块可变内存”这同一个坑。'],
          ['内存清理靠计数归零最快、破循环靠分代标记清除，而多进程 ', { code: 'fork' }, ' 最怕只读 Python 大容器悄悄改 ', { code: 'ob_refcnt' }, ' 击穿写时复制。'],
        ],
      },
    },
    {
      id: 'sec-quiz',
      num: '06',
      title: '高频面试小测（6 题）',
      why: '闭卷过一遍蓝图全部原题，可用右上角「答案」按钮一键全展开或逐题点开自检。',
      block: {
        type: 'quiz',
        lead: ['每道题均标注对应岗位倾向，点击题目卡片即可展开/收起完整参考答案。'],
        questions: [
          {
            id: 'q1',
            num: 'Q1',
            role: 'Python 基础 / 全岗位一面必考',
            prompt: ['为什么 Python 允许用元组 ', { code: '(1, 2)' }, ' 当字典的 Key，但用列表 ', { code: '[1, 2]' }, ' 当 Key 会直接报错？判空为什么推荐 ', { code: 'x is None' }, ' 而比数字绝不能用 ', { code: 'is' }, '？'],
            answer: [
              ['字典靠计算 Key 的哈希值（数字指纹）快速定位。元组是', { strong: '不可变对象' }, '，内容锁死、指纹永远不变；列表是', { strong: '可变对象' }, '，存进去后再增删元素指纹会变，字典再也找不到它，因此禁止做 Key。'],
              [{ code: 'None' }, ' 全局唯一，用 ', { code: 'is' }, ' 比地址最快且不被 ', { code: '__eq__' }, ' 干扰；而整数只有 ', { code: '[-5, 256]' }, ' 做了缓存复用，大整数各自占独立内存，比数值必须用 ', { code: '==' }, '。'],
            ],
          },
          {
            id: 'q2',
            num: 'Q2',
            role: 'Agent 工程 / 算法一面',
            prompt: [{ code: 'base = {"step": 0, "tools": []}' }, '，执行 ', { code: 'a = base.copy(); b = base.copy()' }, ' 后，再执行 ', { code: 'a["step"] = 1' }, ' 和 ', { code: 'a["tools"].append("calc")' }, '。此时 ', { code: 'b' }, ' 变成什么？为什么两个字段表现不一样？'],
            answer: [
              [{ code: 'b' }, ' 会变成 ', { code: '{"step": 0, "tools": ["calc"]}' }, '。'],
              ['因为 ', { code: '.copy()' }, ' 是浅拷贝，只新建了外层字典壳子，里面键值仍是指向原数据的指针：', { code: 'a["step"] = 1' }, ' 是换便利贴（重绑定），只改 ', { code: 'a' }, ' 外层指向；而 ', { code: '.append()' }, ' 是顺着共享指针原地修改共用的内层列表。彻底隔离必须用 ', { code: 'copy.deepcopy(base)' }, '。'],
            ],
          },
          {
            id: 'q3',
            num: 'Q3',
            role: '大模型算法 / Agent 工程',
            prompt: ['下面三个坑表面长得不一样，底层为什么其实是同一个原因？分别怎么改？'],
            subItems: [
              'def add_msg(msg, history=[]): history.append(msg)',
              'buckets = [[]] * 3',
              'PyTorch 里的 sub = x[:2]; sub[0] = 99',
            ],
            answer: [
              ['底层全是', { strong: '多个地方不小心共享了同一块可变内存的引用' }, '，一处原地修改连坐全局。'],
              ['修改方案：① 默认参数改 ', { code: 'history=None' }, '，函数体内 ', { code: 'if history is None: history = []' }, '；② 列表乘法改推导式 ', { code: '[[] for _ in range(3)]' }, '；③ PyTorch 张量视图需物理隔离时改调 ', { code: 'sub = x[:2].clone()' }, '。'],
            ],
          },
          {
            id: 'q4',
            num: 'Q4',
            role: '大模型算法 / PyTorch 高频',
            prompt: ['对两个指向同一列表的变量 ', { code: 'a' }, ' 和 ', { code: 'b' }, '（', { code: 'b = a = [1]' }, '），分别执行 ', { code: 'a = a + [2]' }, ' 和 ', { code: 'a += [2]' }, '，对 ', { code: 'b' }, ' 有什么不同影响？为什么 PyTorch 对中间激活张量写 ', { code: 'h += 1' }, ' 会让 ', { code: 'backward()' }, ' 报错？'],
            answer: [
              [{ code: 'a = a + [2]' }, ' 调 ', { code: '__add__' }, ' 新开内存造新列表再把 ', { code: 'a' }, ' 贴过去，', { code: 'b' }, ' 仍是 ', { code: '[1]' }, '；', { code: 'a += [2]' }, ' 调 ', { code: '__iadd__' }, ' 原地改旧列表，', { code: 'b' }, ' 跟着变成 ', { code: '[1, 2]' }, '。'],
              ['PyTorch 反向传播按链式法则求导必须使用前向阶段存在计算图里的原始张量值；若用 ', { code: '+=' }, ' 等原地操作覆盖原值，张量版本号（', { code: '_version' }, '）变化，校验不通过即抛出 ', { code: 'RuntimeError' }, ' 中止训练。'],
            ],
          },
          {
            id: 'q5',
            num: 'Q5',
            role: 'Python 底层 / AI Infra 通用',
            prompt: ['Python 既然已经有“引用计数”可以在对象没人用时立刻释放内存，为什么还要引入“标记-清除 + 分代回收”？这和 PyTorch 训练显存泄漏有什么联系？'],
            answer: [
              ['引用计数解不开', { strong: '循环引用' }, '（如 ', { code: 'a' }, ' 与 ', { code: 'b' }, ' 互指，外部变量全删光后两者计数仍卡在 ', { code: '1' }, ' 永远归不了零）。标记-清除专门从外部存活根节点顺藤摸瓜强扫不可达孤岛；分代回收把新对象扫得勤、老对象扫得少以防卡顿。'],
              ['PyTorch 里若在训练循环把带计算图的 ', { code: 'loss' }, ' 直接 ', { code: 'append' }, ' 进列表，列表就会持续持有引用导致计数永不归零、几 GB 显存无法释放最终 OOM。'],
            ],
          },
          {
            id: 'q6',
            num: 'Q6',
            role: '大模型算法 / RL 高区分度杀手锏题',
            prompt: ['在 Linux 上运行 PyTorch 多进程 DataLoader（', { code: 'fork' }, ' 模式）时，父进程加载了 9GB 只读 Python ', { code: 'dict' }, ' 索引，子进程只读不改，为何调大 ', { code: 'num_workers' }, ' 后物理内存暴涨直至 OOM？Python 3.12+ 不朽对象能自动修复这个问题吗？'],
            answer: [
              [
                { strong: '1. 根因（Copy-on-Read）：' },
                'CPython 每个对象的 ', { code: 'PyObject' }, ' 头部都有 ', { code: 'ob_refcnt' }, '。子进程即使逻辑只读，取出引用仍会触发 ', { code: 'ob_refcnt += 1 / -1' }, '（物理写内存页），击穿 Linux ', { code: 'fork()' }, ' 的写时复制共享机制，触发大量缺页异常复制出多份物理页，最终招来 OOM Killer 强杀（', { code: 'Killed' }, '）。',
              ],
              [
                { strong: '2. 工程根治：' },
                '避开用 Python 内建 ', { code: 'dict/list' }, ' 存大规模只读索引，改用连续 C 内存的纯数值/定长字节 ', { code: 'numpy.ndarray' }, '（禁 ', { code: 'dtype=object' }, '）或序列化进单个共享 ', { code: 'torch.Tensor' }, '（也可结合磁盘 ', { code: 'mmap' }, ' / Arrow）。',
              ],
              [
                { strong: '3. 不朽对象（PEP 683）边界：' },
                '它把 ', { code: 'None/True/False' }, '/小整数等高频全局常量锁为特殊魔数跳过计数写入，消除它们在 fork 与多线程下的伪共享；但它', { red: '无法自动修复' }, '用户业务里动态创建的普通 ', { code: 'dict/list' }, ' 和字符串引发的雪崩，仍须换底层连续数据结构。',
              ],
            ],
          },
        ],
      },
    },
  ],
  portals: [
    { label: 'Py-08 · PyTorch 胶水层引用与显存暗坑', targetId: 'Py-08', note: '继续排查 losses.append(loss) 计算图泄漏' },
    { label: 'OS-02 · 虚拟内存、写时复制与 OOM 生存指南', targetId: 'OS-02', note: '跨目录链路 02：深入缺页异常与 dmesg 验尸' },
  ],
  nextPreview: 'Py-02 数据容器底层与 Pythonic 表达（待接入）',
};
