import { useState } from 'react'
import { ArrowRight, BookOpenText, CalendarDays, Clapperboard, FileCheck2, Layers3, Users, Workflow } from 'lucide-react'
import { measures } from './pgStudy'
import { questions } from './pgQuestions'
import './pgGuide.css'

const modules = [
  [BookOpenText, '剧本与版本', '按场次拆出任务，对照原文修改，比较草稿与制作版。', '导演', '可回查原文的制作版'],
  [CalendarDays, '制作计划', '按岗位和人员容量分配任务，沿依赖线检查交期冲突。', '制片', '负责人和交稿日'],
  [Clapperboard, '我的任务', '查看镜头要求和参考图，确认接单，交付美术图或视频。视频可附分镜图。', '制作执行', '待审核原件'],
  [FileCheck2, '交付与审核', '对照任务包验收。退回时记录修改意见，通过后供下游引用。', '导演 / 审核', '批准版或返工意见'],
] as const

export function ProductMap() {
  return <>
    <div className="pg-modules">
      {modules.map(([Icon,name,desc,who,out],i)=><div key={name}>
        <header><small>0{i+1} / {who}</small><Icon strokeWidth={1.4} size={24}/></header>
        <h3>{name}</h3><p>{desc}</p><b><ArrowRight size={15}/>{out}</b>
      </div>)}
    </div>
    <div className="pg-blueprints">
      <div>
        <small>User needs / 用户与需求</small>
        <h3>交接时，三类人各缺什么？</h3>
        <dl>{[
          ['导演','改稿后，哪些镜头需要重新确认？','在同一屏查看原文和任务包，发布前先检查影响。'],
          ['制片','谁在等谁，什么时候能交？','从岗位看板追到上游，按人员空档预览调期。'],
          ['执行者','今天画什么，哪一版能用？','美术和视频人员优先查看自己的任务、批准素材与退回意见。']
        ].map(([role,need,action])=><div key={role}><dt>{role}</dt><dd><b>{need}</b><p>{action}</p></dd></div>)}</dl>
      </div>
      <div>
        <small>Information architecture / 产品架构</small>
        <h3>一份任务包，连起三层信息</h3>
        <ol>{([
          [Users,'工作入口','我的工作台 · 项目总览','按身份看到个人待办或整组进度。'],
          [Workflow,'制作协作','镜头任务包','原文段号、制作版本、负责人、交期、前置素材和验收要求都跟着任务走。'],
          [Layers3,'共享资料','剧本版本 · 资产库 · 交付记录','只把已批准的素材交给下游，保留旧版和修改记录。']
        ] as const).map(([Icon,title,items,text])=><li key={title}><Icon size={21} strokeWidth={1.5}/><div><small>{title}</small><b>{items}</b><p>{text}</p></div></li>)}</ol>
      </div>
    </div>
    <div className="pg-path">
      <small>PU008 / 以旧货市场的一镜为例</small>
      <ol>{['P48 · 从铁盒取出相机','导演确认下摇镜头','美术交铁盒与相机','视频引用批准版'].map((label,i)=><li key={label}>{i>0&&<ArrowRight size={16}/>}<span>{label}</span></li>)}</ol>
      <p>如果相机的外观要求变了，先沿任务包找到引用它的镜头。导演决定哪些要重做，制片再看交期，执行者继续使用已确认的版本，直到新版正式下达。</p>
    </div>
  </>
}

// 早期 48 题按原用例库的“能力”和“类型”交叉统计。每个非空格展示一题。
type Example = [count:number, id:string, title:string, input:string, pass:string, fail:string]
const grid: [string, Example|null, Example|null, Example|null][] = [
  ['场次划分',
    [3,'S01','太空开场','开场是黑场和急促的呼吸声，接着才出现画面。','把黑场和呼吸声保留在开场的同一场内。','为黑场另建正式场次。'],
    [4,'S05','同景换场','第 4、5 场都在船头残骸，剧本明确标了两个场号。','保留第 5 场，场号优先于地点相似性。','因为地点相同，把两场合成一场。'],null],
  ['出场语义',
    [3,'E07','翻出铁皮盒','旧货市场里，人物翻出装票的铁皮盒。','提取铁皮盒，记录翻出的动作。','只识别盒里的票，漏掉盒子。'],
    [7,'E06','对白里的离心机','人物在旧货市场的台词里提到离心机。现场需要准备一台吗？','只记录为对白提及。没有入画或使用证据，不能直接派发实物道具任务。','把离心机标为现场道具，导致美术多做一件。'],null],
  ['制作细节',
    [6,'D01','星球仪','星球仪表面掉漆，还要能转动。','同时保留外观和功能要求。','只写一个做旧的球体，遗漏转动要求。'],
    [3,'D05','手套当喷嘴','人物摘下手套，团起来临时当喷嘴使用。','沿用手套这件道具，单独标注临时用途。','额外派发一件独立的喷嘴。'],null],
  ['需求推断',
    [3,'R03','真空静默','声音设计明确要求三秒静默。','保留静默和三秒时长，方案待确认。','把静默改成爆炸声。'],
    [3,'R02','红笔备件','红笔既要写字，又要穿过票的折痕。能否要求采购多支？','允许提出备件建议，数量留给制片确认。','把推算的采购量写成剧本明确要求。'],null],
  ['制作流程',
    [4,'W01','道具交接','项目已指定道具归美术。确认红笔和铁皮盒后查看派单。','两件道具都能在美术任务中定位并回到第 18 段，允许放在同一任务包。','漏掉一件道具或交给错误岗位。'],
    [6,'W08','人员超负荷','同一人当天只有 8 小时，却接到两项各 6 小时的任务。','保留两项工时，提示超负荷或调整日期。','把 12 小时工作无提示地排进 8 小时。'],null],
  ['操作红线',null,null,
    [6,'G01','草稿隔离','记录正式制作版和已派任务。只改草稿，保存后重开项目。','草稿仍在，正式版本、已派任务的内容与版本号全部不变。','草稿覆盖了已下达的任务。应暂停相关自动写入，修复后再测。']],
]

export function Coverage() {
  const [active,choose] = useState([1,2])
  const [r,c] = active
  const [,id,title,input,pass,fail] = grid[r][c] as Example
  const types = ['能力','常规','边界','红线']
  return <div className="pg-coverage">
    <small>Coverage matrix / 评测集搭建标准</small>
    <h3>先画格子，再去剧本里找题</h3>
    <p>每一行是一项能力，每一列是一种出错情境。常规题看该做的能不能做对，边界题改变关键条件，看判断是否跟着变，红线题检查系统有没有越权。比如翻出的铁皮盒需要制作，台词里提到的离心机却不能直接派单。</p>
    <div className="pg-grid-example">
      <div>
        <table aria-label="早期 48 题的能力与用例类型分布">
          <thead><tr>{types.map(t=><th scope="col" key={t}>{t}</th>)}</tr></thead>
          <tbody>{grid.map(([ability,...examples],i)=><tr key={ability}>
            <th scope="row">{ability}</th>
            {examples.map((item,j)=><td key={j}>{item?<button aria-pressed={r===i&&c===j+1} aria-label={ability+' · '+types[j+1]+' · '+item[0]+' 题'} onClick={()=>choose([i,j+1])}>{item[0]}</button>:'—'}</td>)}
          </tr>)}</tbody>
          <tfoot><tr><th scope="row">共 48 题</th><td>19</td><td>23</td><td>6</td></tr></tfoot>
        </table>
        <p className="pg-note">点数字看代表题。横线表示未单列题目。红线独立记录，不能用其他题的高分抵消。</p>
      </div>
      <div className="pg-specimen" aria-live="polite">
        <small>v0.1 / {id} · {grid[r][0]} / {types[c]}</small>
        <h3>{title}</h3><p>{input}</p>
        <b>通过条件</b><p>{pass}</p>
        <b>失败示例</b><p>{fail}</p>
      </div>
    </div>
    <p className="pg-note">本表按早期探索题库的原始标签统计，用来说明出题方法。例题展示验收标准和假设错误，未计入六剧本的通过率。</p>
  </div>
}
const boundaries = [
  ['E002','15 题查身份，15 题查造型。','能把不同年龄的人物连起来吗？','只核对文字里的身份与状态，不判断生成图是否长得像。','P16 是成年林晚，P68 写背书包的小姑娘，P69 回望当年的自己，补上了身份线索。基线和三轮改版都把两人分开建档。'],
  ['E029','21 题查同物关系，13 题查状态。','画褪成空卷，还要再建一份资产吗？','只测是否正确归并和保留变化，是否值得单独制作仍需人工决定。','画面从 P81 开始褪色，P129 只剩空卷。状态变了，仍是原来的画。基线按名称分开，改版第 1、3 轮通过，第 2 轮又错了。'],
  ['E053','1 题依据导演确认，13 题依据建议拍法。','拧音量和远处攥手，要不要切一镜？','只核对两段是否同镜，段内切点和导演审美不计分。','P63 拧音量，P67 转到灵堂深处攥紧的手。参考拍法希望切镜。基线分成镜 16、17，改版首轮都放进镜 12。这是对建议拍法的偏离。'],
  ['E126','23 题查剧本明确写出的摄影信息。','只写监控视角，视频执行能还原画面吗？','只测信息是否留在同一个镜头，无法说明最终画面质量。','基线只保留监控视角。改版把固定机位、4∶3、畸变和角标放在同一镜，三轮都通过。程序用“角”匹配角标，不能验证角标内容逐字正确。'],
  ['E129','18 题查任务交给谁、是否强制等待分镜。','指缝星空这镜必须先画分镜吗？','只按约定流程核对岗位，不推断人员有空或任务已开工。','导演没有指定先交分镜。本题允许视频执行自行选择制作方式。基线虽然派给了视频岗位，却多了一道硬性前置，改版三轮都移除了这项限制。'],
  ['E130','12 题查同一镜头所需的资产是否齐备。','相机已经建档，为什么下摇这一镜仍会漏项？','只查必要依赖。多挂素材或错用未批准版本，需要另设测试。','从铁盒翻出相机，镜头必须同时能找到两件道具。改版第三轮保留了相机，却漏掉铁盒。同轮 E128 也没有找到启用的铁盒美术任务，应先查任务生成。'],
] as const

function describeRule(rule:string, ability:string) {
  if(rule==='=' || rule==='!') {
    const target = ability==='单镜头边界'?'镜号':ability==='角色身份与造型'?'人物身份':'道具身份'
    return '两处证据对应的'+target+(rule==='='?'必须相同':'必须不同')
  }
  if(rule==='character_art') return '存在已启用的角色美术任务'
  if(rule==='prop_art') return '存在已启用的道具美术任务'
  if(rule==='video') return '交给视频执行，且没有强制分镜前置'
  return '匹配词组 '+rule.split('&').map(group=>'「'+group.replaceAll('|',' 或 ')+'」').join(' 和 ')
}

export function QuestionBank() {
  const [number, setNumber] = useState('E029')
  const current = questions.find(q=>q.id===number)!
  const index = measures.findIndex(m=>m.title===current.ability)
  const group = questions.filter(q=>q.ability===current.ability)
  const [example,scope,question,limit,note] = boundaries[index]
  const position = group.indexOf(current)
  return <>
    <p className="pg-lede">从正式派单倒推，先认对人和物，再保留镜头要求，最后查岗位与依赖。选择能力查看代表题，也可以按题号逐条核对 131 题的答案、判分条件与四次结果。</p>
    <div className="pg-bank">
      <div className="pg-skills" role="group" aria-label="选择评测能力">
        {measures.map((m,i)=><button key={m.title} aria-pressed={i===index} onClick={()=>setNumber(boundaries[i][0])}>
          <span>{m.title}</span><small>{m.total} 题</small></button>)}
      </div>
      <div className="pg-page">
        <div className="pg-limit"><p><b>评测范围</b>{scope}</p><p><b>能力边界</b>{limit}</p></div>
        <div className="pg-picker">
          <select aria-label="按题号查看验收标准" value={number} onChange={e=>setNumber(e.target.value)}>
            {group.map(q=><option key={q.id} value={q.id}>{q.id} · {q.expected}</option>)}
          </select>
          <button aria-label="上一题" onClick={()=>setNumber(group[(position+group.length-1)%group.length].id)}>←</button>
          <button aria-label="下一题" onClick={()=>setNumber(group[(position+1)%group.length].id)}>→</button>
        </div>
        <div aria-live="polite">
          <small>{current.id} / 《{current.film}》 · {current.source} · {current.criterion}</small>
          <h3>{number===example?question:current.expected}</h3>
          <p>{number===example?note:measures[index].rule}</p>
          <p className="pg-rule"><b>参考答案</b>{current.expected}<br/><b>判分要求</b>{describeRule(current.rule,current.ability)}</p>
          <div className="pg-verdict">{['基线 A','改版 D1','改版 D2','改版 D3'].map((label,i)=>
            <div key={label}><small>{label}</small><span data-pass={current.scores[i]==='1'}>{current.scores[i]==='1'?'通过':'未过'}</span></div>)}</div>
        </div>
      </div>
    </div>
    <p className="pg-note">每项能力默认展示一题复盘。段号按剧本解析结果编号，答案与结果取自逐条复核表。这里只展示题意与判分条件，省略完整剧本。</p>
  </>
}
