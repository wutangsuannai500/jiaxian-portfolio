export interface ProjectSection {
  heading: string
  body?: string[]
  bullets?: string[]
}

export interface Project {
  slug: string
  no: string
  title: string
  titleEn: string
  category: string
  date: string
  role: string
  status: string
  experience?: string
  summary: string
  intro: string[]
  tools: string[]
  preview: string
  gallery: { src: string; caption: string }[]
  sections: ProjectSection[]
  facts: { label: string; value: string }[]
  note?: string
}

export const projects: Project[] = [
  {
    slug: 'productiongraph',
    no: '01',
    title: 'ProductionGraph',
    titleEn: 'AI FILM PRODUCTION WORKSPACE',
    category: 'AI 影视制片协作工具',
    date: '2026.11 — 至今',
    role: '独立产品项目 · 产品 / 设计 / 开发',
    status: 'V1.7 · 在线体验版',
    experience: './productiongraph/',
    summary: '面向中小型影视与 AI 短片团队的制片协作工具，将剧本、分镜任务、排期和交付素材连在同一工作台里，让改稿、派单与验收始终对齐同一版本。',
    tools: ['Figma', 'Codex', 'MiniMax', 'DeepSeek', 'React', 'Python'],
    preview: './images/pg17/board.jpg',
    intro: [],
    gallery: [],
    sections: [],
    facts: [],
  },
  {
    slug: 'ai-films',
    no: '02',
    title: 'AI 影视',
    titleEn: 'AI MOVING IMAGE · THREE SHORT FILMS',
    category: 'AI 影像叙事 · 三部短片',
    date: '2026.06 — 2026.12',
    role: '个人影像项目 · AI 短片创作',
    status: '3 Films · 可在线播放',
    summary: '从星际救援、坠落与飞翔，到手账中的城市漫游，三部 AI 短片构成一组关于抵达、自由与记忆的影像练习。',
    intro: [],
    tools: ['AI 影像', '可灵 4.5 Preview', 'Seedance 2.0'],
    preview: './images/films/next-stop-1.jpg',
    gallery: [],
    sections: [],
    facts: [],
  },
  {
    slug: 'ecnu-books',
    no: '03',
    title: '华东师范大学设计学院资料库网页交互设计',
    titleEn: 'ECNU DESIGN ARCHIVE · INTERACTION PROTOTYPE',
    category: '网页资料库 · 视觉与交互设计',
    date: '2026 学年第一学期',
    role: '课程小组作业 · 网页视觉 / 交互',
    status: '交互原型 · 非官方网站',
    summary: '面向学生与外来访客的学院网页资料库原型，从可拖动旋转的球形馆藏首页出发，串联书架选阅、资料索引和连续阅读。',
    intro: [
      '项目来自学院搭建网页资料库的需求：服务熟悉资料的学生，也让首次到访的外来访客能够自由浏览并进入设计文献。',
      '这是华东师范大学 2026 学年第一学期项目实践课的小组作业。我负责网页视觉与交互，并参与手机端适配。',
    ],
    tools: ['Figma', 'HTML / CSS / JavaScript', 'Responsive Web'],
    preview: './images/ecnu/ecnu-sphere.jpg',
    gallery: [
      { src: './images/ecnu/ecnu-sphere.jpg', caption: '球形空间 · 原交互首页 / 馆藏汇聚 / 拖动旋转' },
      { src: './images/ecnu/ecnu-library.jpg', caption: '馆藏选阅 · 书架式浏览与书目入口' },
      { src: './images/ecnu/ecnu-index.jpg', caption: '资料索引 · 年代、封面与书目信息' },
      { src: './images/ecnu/ecnu-hongqi.jpg', caption: '红旗 · 章节导航与连续阅读' },
      { src: './images/ecnu/ecnu-minsheng.jpg', caption: '共和国 100 件设计 · 滚动图像叙事' },
      { src: './images/ecnu/ecnu-mobile.jpg', caption: '手机端 · 书架、书目信息与底部导航' },
    ],
    sections: [
      {
        heading: '项目背景',
        body: ['学院需要搭建面向学生与外来访客的网页资料库。原型以球形空间作为首页，将馆藏选阅与文献资料库组合，让访客从球面资料、封面、分类和索引进入书籍详情与阅读。'],
      },
      {
        heading: '完成范围',
        bullets: [
          '本次作品集仅展示「红旗」与「共和国 100 件设计」两个完整详情页',
          '其余馆藏用于演示封面、索引与整体信息架构',
          '课程交互原型，并非真实学院官方资料库',
        ],
      },
    ],
    facts: [
      { label: '课程', value: '项目实践 · 小组作业' },
      { label: '分工', value: '网页视觉 / 交互' },
      { label: '适配', value: '参与手机端适配' },
      { label: '状态', value: '课程交互原型' },
    ],
    note: '并非华东师范大学设计学院官方资料库。本次作品集仅展示「红旗」与「共和国 100 件设计」两个完整详情页，其余内容为原型演示。',
  },
]
