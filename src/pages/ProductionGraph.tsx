import { useRef, useState } from 'react'
import { ArrowDown, Plus, X } from 'lucide-react'
import type { Project } from '../data/projects'
import { measures } from './pgStudy'
import './ProductionGraph.css'
import { Coverage, ProductMap, QuestionBank, UserProfiles } from './pgGuide'

const roles = [
  {
    name: '导演', image: 'web-director', caption: '导演工作台 · 视频、美术、剧本', detail: 'cam8', crop: [250, 510, 498, 215],
    focus: 'PU008 · 从下摇至铁盒的镜头定位到原文证据',
    title: '这句改动，会让谁重做？',
    steps: [
      ['定位原文', '从剧本入口打开原文对照。选中旧货市场的下摇镜头，右侧同步标出对应段落。'],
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
    name: '视频', image: 'web-video', caption: '视频工作台 · 可制作的镜头和待批准的上游素材', detail: 'web-delivery', crop: [841, 295, 577, 480],
    focus: 'PU001 · 提交视频时，可按需附上分镜图',
    title: '今天哪些镜头能开工？',
    steps: [
      ['分清状态', '先看可以制作的任务。切到等待上游，就能看见还缺哪一项输入。'],
      ['检查素材', '进入任务详情查看参考资产和批准版，核对当前镜头所需的角色、场景和道具。'],
      ['交视频', '视频人员自行决定是否使用分镜。需要时可以随视频附上分镜图，导演只审核这次视频交付。'],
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
        <h2>让剧本、任务与交付<br/>对齐同一版本</h2>
        <p>面向中小型影视与 AI 短片团队的制片协作工具，把<mark>剧本、镜头任务、排期和交付素材</mark>连在同一个工作台里，让改稿、派单和验收都能对齐同一版本。</p>
        {project.experience && <div className="pg-try">
          <a href={project.experience} target="_blank" rel="noopener noreferrer">在线体验 ProductionGraph ↗</a>
          <span>任选一个岗位，看看导演如何改稿、制片如何排期，或美术和视频人员如何交付。<br/>示例取自《下一班》前三场。改动只存本浏览器，体验版不调用云端 AI。</span>
        </div>}
        <button className="pg-eval-link" onClick={()=>jump('pg4')}>六剧本离线评测 · 131 题通过率 <b>57.3% → 94.7%</b><ArrowDown size={14}/></button>
      </div>
      <Shot file="board" label="制作计划 / 按岗位查看 467 项任务" eager/>
    </header>
    <nav className="pg-index" aria-label="项目章节">
      {[
        ['pg0','产品概览'],['pg-map','产品设计'],['pg1','岗位体验'],['pg4','AI 验证与迭代']
      ].map(([id,name],i)=>
        <button key={id} onClick={()=>jump(id)}><small>0{i+1}</small>{name}<ArrowDown size={14}/></button>)}
    </nav>
    <section id="pg0">
      <Title no="01" name="产品概览" title="产品背景"/>
      <div className="pg-two pg-intro">
        <div>
          <p>随着 AI 视频工具普及，短片与互动影游的制作门槛降低，越来越多团队从“个人尝试”走向“多人协作”。一部片子推进过程中，团队不仅要频繁改剧本，还要同步管理镜头任务、美术与视频素材、排期进度以及审核版本。</p>
          <p>但在实际制作（包括我在第七大道·辉夜工作室的分镜实习经历）中，剧本、分镜、聊天反馈和交付素材往往分散在文档、网盘和微信群里，很容易出现任务漏派、执行人员用错旧版素材、改稿后排期失控等问题。因此，本项目希望通过一个轻量化协作工作台，将剧本内容与下游制作任务直接绑定，降低团队沟通与核对成本，提升整体交付效率。</p>
        </div>
        <div><dl>{[['项目时间',project.date],['我的角色',project.role],['负责内容','用户访谈、流程设计、交互原型、AI 评测'],['交付','V1.7 单机角色工作台 · 离线实验档案']].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        <div className="pg-tools">{project.tools.map(t=><small key={t}>{t}</small>)}</div></div>
      </div>
      <header className="pg-title pg-sub"><small>User profiles</small><h2>用户画像</h2></header>
      <UserProfiles/>
    </section>
    <section id="pg-map">
      <Title no="02" name="产品设计" title="产品目标"/>
      <ol className="pg-goals">
        <li>搭建完整的 AI 影视制片协作工作台基础框架，打通从剧本拆解到审核交付的主流程</li>
        <li>通过角色化与模块化设计，覆盖改稿同步、排期派单、素材交付和审核验收四个高频场景</li>
        <li>降低团队跨岗位核对与沟通门槛，减少任务漏派、用错版本和临时延期风险</li>
        <li>结合 AI 辅助剧本拆解与离线评测优化，完成产品设计、交互原型及可体验版本搭建</li>
      </ol>
      <header className="pg-title pg-sub"><small>Product map</small><h2>功能架构</h2></header>
      <ProductMap/>
    </section>
    <section id="pg1">
      <Title no="03" name="岗位体验" title="一份剧本，四类岗位如何协作？"/>
      <Walkthrough/>
      <div className="pg-example">
        <div><small>Change preview / 改稿试算</small><h3>多做一天，为什么晚交三天？</h3>
          <p>我在项目副本里改了一段光线描述，按每项直接改动多花 1 天试算。系统找出 3 项直接影响，沿依赖关系算出 31 项预计顺延，末次交稿从 11 月 30 日推到 12 月 3 日。</p>
          <p>制片可以逐项查交期、上游等待和中间空档，再决定是否重排。这个预览没有写入正式计划。</p></div>
        <Shot file="impact" label="制作影响 / 发布制作版和调整日期分开确认" crop={[410,288,850,465]}/>
      </div>
    </section>
    <section id="pg4">
      <Title no="04" name="AI 验证与迭代" title="用 6 部短片剧本验证 AI 拆解与派单效果"/>
      <h3>AI 直接拆剧本，容易出什么错？</h3>
      <div className="pg-two pg-contrast">
        <div>
          <small>重复派单</small>
          <h4>同一件道具被拆成两份</h4>
          <div className="pg-trace"><span>老式机械相机</span><span>相机</span></div>
          <p><b>原版</b>剧本先写“老式机械相机”，后文简称“相机”。AI 按名字建了两份资产，美术可能要做两遍。</p>
          <p><b>优化后</b>两处描述指向同一台相机，合并为一份资产，保留两处原文依据。</p>
        </div>
        <div>
          <small>信息错乱</small>
          <h4>不同人的同名道具被合成一份</h4>
          <div className="pg-trace"><span>阿贵的空药瓶</span><span>年轻人的空药瓶</span></div>
          <p><b>原版</b>两个角色各拿着一个“空药瓶”。AI 把它们当成同一件道具，混淆了两人的道具信息。</p>
          <p><b>优化后</b>按持有人和场次分别建档，美术能看清每个药瓶归谁、在哪一场出现。</p>
        </div>
      </div>

      <h3 className="pg-sub">从拆剧本到派单，我改了三步</h3>
      <div className="pg-three">
        <div><small>01</small><h4>合并同片上下文</h4>
          <p>把同一部短片的各场戏放在一起看。即使道具换了叫法，AI 也能结合前后动作，认出它在另一场戏里出现过。</p></div>
        <div><small>02</small><h4>回到原文核对证据</h4>
          <p>合并资产或补充道具前，先核对剧本原文。依据不足时，留给导演确认，AI 暂不派单。</p></div>
        <div><small>03</small><h4>理清岗位与依赖规则</h4>
          <p>取消不必要的分镜前置要求。镜头所需的参考素材齐备后，视频人员就能直接开工。</p></div>
      </div>

      <h3 className="pg-sub">验证结果与当前边界</h3>
      <div className="pg-final">
        <div><small>6 部短片剧本 / 131 题离线评测通过率</small>
          <em>57.3% → 94.7%</em>
          <strong>三轮复测平均通过率较原版提升 37.4 个百分点</strong>
          <p>单段提取和排期联动规则测试的通过率也有明显提升。</p>
        </div>
        <div>
          <h4>哪些情况还要导演确认？</h4>
          <p>AI 有时认不出童年和成年的角色是同一个人，少数镜头的切分也不稳定。这两类歧义优先交给导演确认。</p>
          <h4>实际能省多少时间？</h4>
          <p>下一步计划在真实团队中对照新旧流程，记录从接单到开工的用时，验证实际能节省多少时间。</p>
        </div>
      </div>

      <details className="pg-appendix">
        <summary>展开查看完整实验附录（覆盖矩阵、131 题题库与三轮复测明细）<Plus size={18} aria-hidden="true"/></summary>
        <Coverage/>
        <h3>131 题评测题库</h3>
        <QuestionBank/>
        <h3 className="pg-sub">原版与优化版的三轮复测明细</h3>
        <p>使用 DeepSeek Flash 按同一套标准评分。原版 A 测试一次，通过 75 题。优化版 D 固定输入、提示和模型，温度设为 0，三轮分别通过 127、123、122 题。优化时已参考这套题，单段提取与排期测试另行计分。</p>
        <Results/>
        <p className="pg-note">记录来源 2026.12.18 · 导演派单实评 01、六剧本评测 v1.1 逐题记录、V1.7 项目排期快照。截图为本地角色工作台，实验方案 D 单独离线验证。</p>
      </details>
    </section>
  </div>
}
