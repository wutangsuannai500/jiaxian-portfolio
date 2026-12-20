import { useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, Plus, X } from 'lucide-react'
import type { Project } from '../data/projects'
import { measures } from './pgStudy'
import './ProductionGraph.css'
import { Coverage, ProductMap, QuestionBank } from './pgGuide'

const roles = [
  {
    name: '导演', image: 'cam8', caption: '剧本与版本 · 任务包和原文联动', detail: 'cam8', crop: [250, 510, 498, 215],
    focus: 'PU008 · 从下摇至铁盒的镜头定位到原文证据',
    title: '这句改动，会让谁重做？',
    steps: [
      ['定位原文', '导入剧本，让 AI 按场次拆出任务包。选中旧货市场的下摇镜头，右侧同步标出对应段落。'],
      ['修改草稿', '改原文后，关联任务包进入待复核。制作人员仍按已发布版本工作。'],
      ['确认制作版', '先看改动影响哪些镜头、交期会推迟多久。导演确认制作版，调期另行确认。'],
    ]
  },
  {
    name: '制片', image: 'producer', caption: '制片工作台 · 分岗位查看交付窗口', detail: 'gantt', crop: [525, 253, 765, 315],
    focus: '制作计划 · 依赖线连接前置资产与下游镜头',
    title: '哪些人有空，哪一镜还得等？',
    steps: [
      ['设定周期', '选择项目起止日，也可以按幕、集或章节预排。先看各岗位的工作跨度。'],
      ['分配任务', '按人员岗位与容量匹配任务，展开岗位检查负责人和日期，找出超出交稿窗口的任务。'],
      ['处理延期', '沿时间线追到阻塞的上游，预览改期影响后再保存，避免整组跟着顺延。'],
    ]
  },
  {
    name: '美术', image: 'location_art-list', caption: '场景美术 · 我的任务按交期排列', detail: 'prop_art-detail', crop: [1092, 499, 322, 182],
    focus: '美术交付口 · 原件先暂存，提交后登记版本',
    title: '这一版需要交哪些图？',
    steps: [
      ['按岗位接单', '角色、场景、道具分别建任务。执行者在个人列表里按日期找到要画的对象。'],
      ['核对要求', '打开任务包，查制作版、原文、参考资产与交付类型，填写预计交稿日并确认接收。'],
      ['提交原件', '按交付要求上传图片，核对后提交审核。新稿与已批准的版本分开记录。'],
    ]
  },
  {
    name: '分镜', image: 'video-detail', caption: '分镜图 · PU004 的固定制作版与原文要求', detail: 'video-handoff', crop: [247, 542, 820, 315],
    focus: '提示词对话 · 按当前任务调整景别、构图和光线',
    title: '画这一镜，要对照哪一稿？',
    steps: [
      ['读镜头', '从可制作列表打开分镜图任务。例子里视频执行兼做分镜，任务仍单独标注为分镜图。'],
      ['定画面', '对照绑定的制作版，读动作与画面要求。需要 AI 辅助时，在任务内选择平台、补充构图要求。'],
      ['交分镜', '上传图片原件，提交导演审核。下游可从依赖项检查分镜是否已获批。'],
    ]
  },
  {
    name: '视频', image: 'videos', caption: '视频执行 · 336 项中，38 项可制作，298 项等待上游', detail: 'input', crop: [245, 248, 835, 185],
    focus: 'PU001 · 头盔与分镜图均未批准，视频暂不能开工',
    title: '今天哪些镜头能开工？',
    steps: [
      ['分清状态', '先看可以制作的任务。切到等待上游，就能看见还缺哪一项输入。'],
      ['检查素材', '进入任务详情查看参考资产和批准版，核对当前镜头依赖的分镜与美术原件。'],
      ['交视频', '制作完成后上传视频原件。导演批准或退回，执行者从需要修改的队列继续处理。'],
    ]
  },
]

function Shot({ file, label, crop, eager }: { file: string, label: string, crop?: number[], eager?: boolean }) {
  const modal = useRef<HTMLDialogElement>(null)
  const [large, zoom] = useState(false)
  const src = './images/pg17/' + file + '.jpg'
  const [x,y,w,h] = crop ?? [0,0,1440,932]
  return <figure>
    <button type="button" className="pg-shot" aria-label={'放大查看' + label} style={{ aspectRatio: w + '/' + h }}
      onClick={() => {zoom(false); modal.current?.showModal()}}>
      <img alt={label} src={src} loading={eager ? 'eager' : 'lazy'} style={{ width: 144000 / w + '%', left: -100*x/w + '%', top: -100*y/h + '%' }}/>
      <span><Plus size={17}/></span>
    </button>
    <figcaption>{label}</figcaption>
    <dialog ref={modal} aria-label={label} onClick={e => {if (e.target === modal.current) modal.current.close()}}>
      <header><span>{label}</span><button onClick={()=>zoom(!large)}>{large ? '适应窗口' : '查看细节'}</button>
        <button aria-label="关闭大图" onClick={()=>modal.current?.close()}><X size={22}/></button>
      </header>
      <div className="pg-zoom"><img className={large ? 'full' : ''} src={src} loading="lazy" alt={label} onClick={()=>zoom(!large)}/></div>
    </dialog>
  </figure>
}

function Walkthrough() {
  const [index, setIndex] = useState(0)
  const role = roles[index]
  return <>
    <div className="pg-options" role="group" aria-label="切换岗位">
      {roles.map((item,i)=><button key={item.name} aria-pressed={i===index} onClick={()=>setIndex(i)}><small>0{i+1}</small>{item.name}</button>)}
    </div>
    <div className="pg-tour" key={role.name}>
      <div><Shot file={role.image} label={role.caption}/></div>
      <div><h3>{role.title}</h3>
        {role.steps.map(([title,body],i)=><p key={title}><b>0{i+1} · {title}</b>{body}</p>)}
        <Shot file={role.detail} label={role.focus} crop={role.crop}/>
      </div>
    </div>
  </>
}

function Results() {
  const [run, setRun] = useState(1)
  const total = measures.reduce((sum,m)=>sum+m.scores[run],0)
  return <>
    <div className="pg-run">
      <p>基线 A 75 / 131 → <b>方案 D {total} / 131</b></p>
      <div role="group" aria-label="切换复测轮次">{[1,2,3].map(n=><button key={n} onClick={()=>setRun(n)} aria-pressed={run===n}>第 {n} 轮</button>)}</div>
    </div>
    <div className="pg-key"><span>能力 / 展开看例题</span><span>原版 A</span><span>改版 D</span></div>
    {measures.map(m=><details key={m.title} className="pg-measure">
      <summary><span>{m.title}</span><span className="pg-bars">{[0,run].map(n=><i key={n} style={{width:m.scores[n]/m.total*100+'%'}}/>)}</span>
        <span>{m.scores[0]}/{m.total}</span><strong>{m.scores[run]}/{m.total}</strong><Plus size={17}/></summary>
      <div className="pg-answer">
        <div><small>{m.example} / 例题</small><h3>{m.question}</h3><p>{m.rule}</p></div>
        <div><b>参考答案与依据</b><p>{m.answer}</p><b>逐题复核</b><p>{m.result}</p></div>
      </div>
    </details>)}
  </>
}

function Title({no, name, title}:{no:string,name:string,title:string}) {
  return <header className="pg-title"><small>{no} / {name}</small><h2>{title}</h2></header>
}
export default function ProductionGraph({project}: {project:Project}) {
  function jump(id:string) {
    document.getElementById(id)?.scrollIntoView({block:'start'})
  }
  return <div className="pg-case" lang="zh-CN">
    <header className="pg-hero">
      <div>
        <div className="pg-id"><em>{project.no}</em><small>{project.titleEn}</small></div>
        <h1>{project.title}</h1>
        <p>{project.category} / {project.status}</p>
        <h2>剧本改了一句，<br/>谁要重画，哪一镜要等？</h2>
        <p>我把分镜实习里反复核对的<mark>剧本、镜头与素材</mark>连进同一个任务包。改稿时，导演能看见影响范围，制片能预估交期，执行者知道手上该用哪一版。</p>
        {project.experience && <div className="pg-try">
          <a href={project.experience} target="_blank" rel="noopener noreferrer">在线体验 ProductionGraph ↗</a>
          <span>任选一个岗位，看看导演如何改稿、制片如何排期，或美术如何交付。<br/>示例取自《下一班》前三场。改动只存本浏览器，体验版不调用云端 AI。</span>
        </div>}
        <button className="pg-eval-link" onClick={()=>jump('pg4')}>六剧本离线评测 · 131 题通过率 <b>57.3% → 94.7%</b><ArrowDown size={14}/></button>
      </div>
      <Shot file="board" label="制作计划 / 按岗位查看 467 项任务" eager/>
    </header>
    <nav className="pg-index" aria-label="项目章节">
      {[
        ['pg0','产品概览'],['pg-map','功能架构'],['pg1','岗位体验'],['pg2','评测设计'],
        ['pg-bank','评测题库'],['pg3','失败案例'],['pg4','对比实验'],['pg5','结果与边界']
      ].map(([id,name],i)=>
        <button key={id} onClick={()=>jump(id)}><small>0{i+1}</small>{name}<ArrowDown size={14}/></button>)}
    </nav>
    <section id="pg0">
      <Title no="01" name="产品概览" title="让每份交付都能追溯到剧本原文"/>
      <div className="pg-two pg-intro">
        <div><small>Background / 产品背景</small><h3>导演改完稿，我还要再核对三份东西。</h3>
          <p>2026 年暑期，我在第七大道·辉夜工作室做分镜实习生。参与一部多分支互动影游时，我用 Storyboard Pro 按场次和分支维护镜号，按导演批注修改分镜 PDF，再向制作人同步进度。</p>
          <p>跟制片审核外包美术和 AI 动画时，我得把剧本、分镜和交付素材放在一起，逐镜查缺项。只看最新文件，很难判断一张图是还没做、没找到，还是已经被退回。</p>
        </div>
        <div><dl>{[['项目时间',project.date],['我的角色',project.role],['负责内容','用户访谈、流程设计、交互原型、AI 评测'],['交付','V1.7 单机角色工作台 · 离线实验档案']].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        <div className="pg-tools">{project.tools.map(t=><small key={t}>{t}</small>)}</div></div>
      </div>
      <div className="pg-two pg-lines">
        <div><small>Research / 用户痛点</small><h3>“没做”和“找不到”，处理方式不同</h3>
          <p>我把五组访谈材料按制作环节整理。创作者反复找旧内容，制片需要确认哪版通过，传统剧组的临时改稿还会牵动采购与走位。大家缺的是从一次变更追到受影响工作的路径。</p></div>
        <div><small>Goals / 产品目标</small><h3>让每次交接都有明确的下一步</h3>
          <ul className="pg-goals">
            <li><b>少漏派</b>让导演从每个镜头查回原文，确认角色和道具是否齐全。</li>
            <li><b>少用错版</b>分开保存最新提交与批准版，执行者能直接找到可用素材。</li>
            <li><b>提前发现延期</b>让制片在改稿发布前，看清受影响的任务和交稿日。</li>
          </ul></div>
      </div>
    </section>
    <section id="pg-map">
      <Title no="02" name="产品功能与架构" title="从剧本到审核，四个环节如何衔接？"/>
      <ProductMap/>
    </section>
    <section id="pg1">
      <Title no="03" name="岗位体验" title="一份剧本，五个岗位怎么接手？"/>
      <Walkthrough/>
      <div className="pg-example">
        <div><small>Change preview / 改稿试算</small><h3>多做一天，为什么晚交三天？</h3>
          <p>我在项目副本里改了一段光线描述，按每项直接改动多花 1 天试算。系统找出 3 项直接影响，沿依赖关系算出 31 项预计顺延，末次交稿从 11 月 30 日推到 12 月 3 日。</p>
          <p>制片可以逐项查交期、上游等待和中间空档，再决定是否重排。这个预览没有写入正式计划。</p></div>
        <Shot file="impact" label="制作影响 / 发布制作版和调整日期分开确认" crop={[410,288,850,465]}/>
      </div>
    </section>
    <section id="pg2">
      <Title no="04" name="评测设计" title="AI 拆出的任务，团队能直接接手吗？"/>
      <Coverage/>
      <div className="pg-two">
        <div><small>Field feedback / 导演实评</small><h3>两份派单，导演都要求调整</h3>
          <p>我先请一名导演对两个片段说明交付要求，再看同稿的两份历史输出摘要。跨场转白只要近景和市场两帧驱动一段视频，系统却分别拆出 6 段和 5 段，两次都没有让同一视频引用两帧。</p>
          <p>第二段里，导演要看两种动作视角和人物站位全景，系统却为同一台相机建了两项美术任务。两份输出都需要调整。我据此把“能否派单”拆成六项可核对的能力。</p></div>
        <div><small>Sampling / 正式评测集</small><h3>六部短片，173 道题</h3>
          <p>五份 DOCX 加项目内一份 24 场标准剧本，部分含 AI 创作文本。我针对易错情节选出 46 个片段，用 131 道题诊断剧本拆解。另留 6 个片段做 18 道单段提取题，排期另设 24 道规则题。</p>
          <p>同一段可以出多道题。复跑不增加题量，早期 48 条 AI 生成练习和两段导演实评都单列。三类实验分别计分。</p></div>
      </div>
      <div className="pg-three">
        <div><small>Evidence / 找依据</small><h3>先分清谁说的</h3><p>剧本写明的动作和机位按段号取证。导演新增的宇航服要求，只在提供该指令后检查。E115 按导演确认的切点判，其他拆镜题采用建议拍法。</p></div>
        <div><small>Reference / 做答案</small><h3>给每一题写验收条件</h3><p>AI 根据原文、导演反馈和制作假设编写参考答案，记录段号、目标、允许表达与证据。基线启动后、批量判分前锁定主集答案，新段在请求前锁定。未做第二人盲标。</p></div>
        <div><small>Scoring / 算通过率</small><h3>要求全部满足才得 1 分</h3><p>程序先查证据，再比对身份、镜号、词组、岗位或依赖。每题等权，通过数除以总题数。复核发现两处等价表达被误判，统一放宽匹配后重算所有组，B 从 119 变为 121。</p></div>
      </div>
    </section>
    <section id="pg-bank">
      <Title no="05" name="评测题库" title="六项能力，各自测到哪一步？"/>
      <QuestionBank/>
    </section>
    <section id="pg3">
      <Title no="06" name="Bad cases / 失败案例" title="一台相机拆成两份，两只药瓶却合成一份"/>
      <div className="pg-two pg-contrast">
        <div><small>E110 / 同物异名</small><h3>相机应该合并</h3>
          <div className="pg-trace"><span>P48 老式机械相机</span><span>P55 相机</span></div>
          <p>取出和按快门是连续动作。原版按名字各建一档，美术可能重复制作。改版让两个段落指向一台相机，仍保留各自的动作和外观证据。</p>
          <b>原版未过 → 改版 3 次均通过</b></div>
        <div><small>E090 / 同名异物</small><h3>药瓶应该分开</h3>
          <div className="pg-trace"><span>P42 阿贵的空药瓶</span><span>P130 年轻人的空药瓶</span></div>
          <p>两件道具都叫空药瓶，但持有人不同。原版把它们当成同一件。改版依持有人和出现段落分别建档，同一持有人手里的小药瓶变空仍沿用原档。</p>
          <b>原版未过 → 改版 3 次均通过</b></div>
      </div>
      <div className="pg-two pg-lines">
        <div><small>Reference / 已有做法</small><h3>先看成熟工作流怎么组织素材</h3><p>我对照 <a href="https://github.com/HBAI-Ltd/Toonflow-app/blob/master/packages/skills/v118workflow/SKILL.md" target="_blank" rel="noreferrer">Toonflow 的制作流程 <ArrowUpRight size={14}/></a>，借鉴全剧复用资产和多参考图的思路。把同片节选放在一起提取，让视频执行按镜头选参考，导演指定的首尾帧单独保留。实验只测试自己的实现。</p></div>
        <div><small>My iteration / 自己的改动</small><h3>合并之前，回到原文核对</h3><p>宽松复核曾把账本和音箱误挂到白布。我保留原来的镜头，只补逐场有证据、名称与段落都对得上的道具。身份统一，形态按段落保留。跨段运镜接回落幅，证据不够就留给人判断。</p></div>
      </div>
    </section>
    <section id="pg4">
      <Title no="07" name="对比实验" title="哪一步真的改善了派单？"/>
      <p className="pg-lede">固定六部剧本的 46 个节选，用 DeepSeek Flash 运行拆解模块，按同一份 131 题标准比较。优化时看过主集，所以下面也单列复跑和新片段结果。</p>
      <div className="pg-variants">{[
        ['A','现版模块','逐场提取，同名归并，视频默认等待分镜。','75'],
        ['B','跨场复用','同片一起提取，镜头直接引用资产，视频可直接接手。','121'],
        ['C','宽松复核','让模型复核逐场和全局候选，接受后重新拆镜。','121'],
        ['D','证据复核','保留 B 的镜头，有依据才补项，再校正形态与运镜。','127'],
      ].map(([tag,name,desc,n])=><div key={tag}><small>{tag} / {name}</small><em>{n}<span> / 131</span></em><p>{desc}</p></div>)}</div>
      <p className="pg-note">以上为各组首轮。A、B、C 各跑一次。D 固定输入、提示、模型与温度 0，独立运行三次。</p>
      <Results/>
      <h3 className="pg-sub">拆开改动，再做三组对照</h3>
      <div className="pg-three pg-controls">
        <div><small>L → G / 上下文</small><h3>道具 23 → 34 / 34</h3><p>同一资产提示，从逐场改为同片合看，角色仍为 26/30。道具改善明显，但上下文长度和请求分组一起变了。</p></div>
        <div><small>T → B / 摄影指令</small><h3>摄影 23 → 23 / 23</h3><p>固定基础提示和资产，只加摄影指令。摄影保真已满分，未见额外收益。拆镜从 7/14 升到 10/14。</p></div>
        <div><small>A → H / 派单规则</small><h3>岗位 12 → 18 / 18</h3><p>沿用 A 的依赖关系，只解除强制分镜前置。新增 6 题全部来自流程规则的改变，不能算成模型理解能力提升。</p></div>
      </div>
    </section>
    <section id="pg5">
      <Title no="08" name="结果与边界" title="同一套题，三轮都能答对多少题？"/>
      <div className="pg-final">
        <div><small>主集平均通过率 / 131 题</small><em>57.3% → 94.7%</em><h3>提高 37.4 个百分点</h3></div>
        <div><p>基线通过 75 题。D 三轮分别通过 127、123、122 题，平均每轮多通过 49 题。首轮修正了 54 个错误，也让原本正确的 2 题退步。</p>
        <p>三轮都通过的有 119 题，10 题波动，2 题一直未过。这是定向选取的离线模块题，不能据此推算节省了多少工时。</p></div>
      </div>
      <div className="pg-three">
        <div><small>新片段 / 单段提取</small><h3>8 → 15 / 18</h3><p>从这六部作品另取六段，只测单段提取。仍未认出女儿的姓名，也未通过舱体编号和信标状态两题。未验证跨作品泛化。</p></div>
        <div><small>导演意见 / 配对实验</small><h3>0 → 6 / 6</h3><p>两个片段各跑三对，固定剧本和提示，仅改变是否加入导演意见。加入后六次都满足指定条件。只核对机位、参考帧等要求，未验收成片。</p></div>
        <div><small>模拟排期 / 24 题</small><h3>14 → 24 / 24</h3><p>人员排期 6 → 12，变更联动 8 → 12。按自然日、固定执行人、单人单任务模拟。X11 中相机延期碰到视频人员已有工作，避开占用后末项由第 4 天改到第 6 天。</p></div>
      </div>
      <div className="pg-two pg-lines">
        <div><small>Still open / 没解决的两题</small><h3>跨年龄认人，和一处切镜</h3>
          <p>E002 连续三轮没把童年和成年认作同一人。E053 里，拧音量和远处攥手原本分在两镜，优化后却合到了一起。下一轮优先让导演确认这两类歧义，并把原本答对的题保留作回归检查。</p></div>
        <div><small>In practice / 实际项目</small><h3>467 项都有了负责人和日期</h3>
          <p>修复旧任务无法补派的问题后，项目内 467 项任务都已分配并排期。原定 2027 年 6 月底交付会有 141 项超期，截止日延至 11 月 30 日后才全部排下。分镜和视频共 336 项仍集中在一人手里。</p>
          <p>目前还没有团队工时对照。下一步让执行者交叉使用两种流程，分别记录从接单到开工的分钟数、首次追问和返工次数，再判断实际节省。</p></div>
      </div>
      <p className="pg-note">记录来源 2026.12.18 · 导演派单实评 01、六剧本评测 v1.1 逐题记录、V1.7 项目排期快照。截图为本地角色工作台，实验方案 D 单独离线验证。</p>
    </section>
  </div>
}
