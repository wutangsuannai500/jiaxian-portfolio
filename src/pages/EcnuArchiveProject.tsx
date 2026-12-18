import { ArrowUpRight, Smartphone } from 'lucide-react'
import type { Project } from '../data/projects'
import './EcnuArchiveProject.css'

const prototypeUrl = 'https://kmitsu1313.github.io/-Design_Archive/'

const walkthrough = [
  {
    src: './images/ecnu/ecnu-sphere.jpg',
    alt: '球形空间首页中书籍文献图片与物品组成球体的页面截图',
    label: '01 / SPHERICAL ARCHIVE',
    title: '球形空间：原交互网站首页',
    body: '书籍、文献、图片与物品从中心汇聚，展开为可拖动旋转的球形馆藏。访客可以点击球面上的资料进入对应分类，在空间中建立对馆藏的第一印象，再进入后续资料库与阅读页面。',
    caption: '原交互首页 · 馆藏汇聚 / 拖动旋转 / 点击进入分类',
  },
  {
    src: './images/ecnu/ecnu-library.jpg',
    alt: '文献资料库书架式馆藏选阅页面截图',
    label: '02 / COLLECTION',
    title: '馆藏选阅：把书架变成浏览入口',
    body: '封面构成主要浏览路径。访客可以切换馆藏、查看当前书目信息，再通过 OPEN 进入对应内容，让「找资料」先从直观的封面识别开始。',
    caption: '书架式选阅 · 封面切换 / 当前书目 / 打开入口',
  },
  {
    src: './images/ecnu/ecnu-index.jpg',
    alt: '以年代和书籍封面组织资料索引的页面截图',
    label: '03 / ARCHIVE INDEX',
    title: '资料索引：从年代进入设计档案',
    body: '资料索引将年代、封面与书目信息放在同一视野中。封面随浏览形成前后层次，两侧保留年代与当前资料说明，帮助访客建立馆藏之间的时间关系。',
    caption: '资料索引 · 年代定位 / 馆藏切换 / 书目信息',
  },
  {
    src: './images/ecnu/ecnu-hongqi.jpg',
    alt: '红旗东风CA71章节连续阅读页面截图',
    label: '04 / HONGQI',
    title: '红旗：章节式连续阅读',
    body: '围绕东风 CA71 与 CA770 家族组织章节。原书照片、图纸和正文沿滚动路径展开，并配合目录、图像集合和阅读进度，让文献阅读保持连续而可定位。',
    caption: '已制作详情展示 · 章节导航 / 连续阅读 / 图像集合',
  },
  {
    src: './images/ecnu/ecnu-minsheng.jpg',
    alt: '共和国100个经典民生设计滚动图像叙事页面截图',
    label: '05 / 100 DESIGNS',
    title: '共和国 100 件设计：物件组成时代叙事',
    body: '以玻璃杯、缝纫机、收音机等民生物件为视觉主角，将年代、章节与物件图像串联成滚动叙事；图像集合与原书图文为深入查看提供入口。',
    caption: '已制作详情展示 · 滚动叙事 / 年代进度 / 原书图文',
  },
]

export default function EcnuArchiveProject({ project }: { project: Project }) {
  return (
    <div className="ecnu-project">
      <header className="ecnu-hero">
        <div className="ecnu-hero-copy">
          <div className="ecnu-project-number display">{project.no}</div>
          <p className="mono-label ecnu-kicker">{project.titleEn}</p>
          <h1 className="display">华东师范大学设计学院资料库<br />网页交互设计</h1>
          <p className="ecnu-hero-summary">{project.summary}</p>
          <a className="ecnu-primary-link" href={prototypeUrl} target="_blank" rel="noreferrer">
            打开交互原型 <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>

        <dl className="ecnu-meta">
          <div><dt>课程</dt><dd>华东师范大学<br />2026 学年第一学期项目实践课</dd></div>
          <div><dt>项目属性</dt><dd>小组作业</dd></div>
          <div><dt>我的分工</dt><dd>网页视觉与交互<br />参与手机端适配</dd></div>
          <div><dt>交付形态</dt><dd>可操作网页交互原型</dd></div>
        </dl>
      </header>

      <aside className="ecnu-prototype-note" aria-label="原型说明">
        <span className="mono-label">PROTOTYPE NOTE</span>
        <p>本页面记录的是课程小组交互原型，<strong>并非华东师范大学设计学院官方资料库</strong>。本次作品集仅展示「红旗」与「共和国 100 件设计」两个完整详情页，其余内容用于原型演示。</p>
      </aside>

      <section className="ecnu-intro" aria-labelledby="ecnu-background">
        <div>
          <p className="mono-label ecnu-section-label">PROJECT BACKGROUND</p>
          <h2 id="ecnu-background" className="display">让设计文献对学生与访客开放</h2>
        </div>
        <div className="ecnu-intro-copy">
          <p>项目背景来自学院搭建网页资料库的需求：既要服务熟悉资料的学生，也要让首次到访的外来访客能够自由浏览、理解并进入设计文献。</p>
          <p>我们将「球形空间」与「文献资料库」组合为一条连续路径：首页以球面馆藏建立第一印象，再从分类、书架和索引进入书籍详情与阅读。设计重点不是堆叠资料，而是让不同访客都能找到自己的浏览入口。</p>
          <div className="ecnu-role">
            <span className="mono-label">MY ROLE</span>
            <p>在小组中负责网页视觉与交互，包括馆藏浏览、资料索引与阅读路径的视觉组织，并参与手机端适配。</p>
          </div>
        </div>
      </section>

      <section className="ecnu-walkthrough" aria-labelledby="ecnu-walkthrough-title">
        <div className="ecnu-section-heading">
          <p className="mono-label ecnu-section-label">INTERACTION WALKTHROUGH</p>
          <h2 id="ecnu-walkthrough-title" className="display">从浏览馆藏，到进入一份文献</h2>
          <p>以下均为原交互原型的真实页面截图。</p>
        </div>

        {walkthrough.map((item, index) => (
          <article className={`ecnu-shot ${index % 2 ? 'ecnu-shot-reverse' : ''}`} key={item.src}>
            <figure>
              <img src={item.src} alt={item.alt} loading={index === 0 ? 'eager' : 'lazy'} />
              <figcaption className="mono-label">{item.caption}</figcaption>
            </figure>
            <div className="ecnu-shot-copy">
              <span className="mono-label">{item.label}</span>
              <h3 className="display">{item.title}</h3>
              <p>{item.body}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="ecnu-mobile" aria-labelledby="ecnu-mobile-title">
        <div className="ecnu-mobile-copy">
          <Smartphone size={28} strokeWidth={1.4} aria-hidden="true" />
          <p className="mono-label ecnu-section-label">RESPONSIVE ADAPTATION</p>
          <h2 id="ecnu-mobile-title" className="display">手机端保留同一条选阅路径</h2>
          <p>手机端重新组织书架、书目信息与底部导航，而不是简单缩小桌面页面。访客在小屏幕上仍能切换馆藏、查看当前书目并进入书库。</p>
          <p className="ecnu-mobile-team">手机端适配由小组成员共同完成，我参与其中的视觉与交互适配。</p>
        </div>
        <figure>
          <img src="./images/ecnu/ecnu-mobile.jpg" alt="手机端文献资料库书架和底部导航截图" loading="lazy" />
          <figcaption className="mono-label">390 px 视口 · 书架 / 书目信息 / 底部导航</figcaption>
        </figure>
      </section>

      <section className="ecnu-scope" aria-labelledby="ecnu-scope-title">
        <div>
          <p className="mono-label ecnu-section-label">PROTOTYPE SCOPE</p>
          <h2 id="ecnu-scope-title" className="display">原型完成范围</h2>
        </div>
        <div className="ecnu-scope-list">
          <div>
            <span>已制作详情展示</span>
            <p>「红旗」与「共和国 100 件设计」：围绕各自内容完成独立的阅读与图像叙事。</p>
          </div>
          <div>
            <span>其他馆藏</span>
            <p>用于演示封面、索引与整体信息架构，不在本作品集中作为完整详情页展示。</p>
          </div>
          <div>
            <span>项目边界</span>
            <p>课程交互原型，不代表真实学院官方资料库的信息、功能或上线状态。</p>
          </div>
        </div>
      </section>

      <section className="ecnu-external" aria-label="访问交互原型">
        <div>
          <p className="mono-label">LIVE PROTOTYPE · EXTERNAL LINK</p>
          <h2 className="display">在新窗口中体验完整交互原型</h2>
          <code>kmitsu1313.github.io/-Design_Archive/</code>
        </div>
        <a className="ecnu-primary-link" href={prototypeUrl} target="_blank" rel="noreferrer">
          访问原型网站 <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </section>
    </div>
  )
}
