export interface Film {
  id: string
  title: string
  titleEn: string
  year: string
  duration: string
  genre: string
  model: string
  statement: string
  synopsis: string
  craft: string[]
  video: string
  poster?: string
  gallery: { src: string; caption: string }[]
}

export const films: Film[] = [
  {
    id: 'next-stop',
    title: '下一站',
    titleEn: 'NEXT STOP',
    year: '2026',
    duration: '04:00',
    genre: '科幻灾难短片',
    model: 'AI 影像创作',
    statement: '横跨四十一光年，只为把爱带回家。',
    synopsis:
      '一个执拗的飞船工程师横跨四十一光年，只为把一座“空舱”里的爱带回家——而她毕生要接的那个人，早在每一段她睡着的路上，替她先走了一遍，在前面等她。',
    craft: ['四十一光年的星际旅程', '空舱、休眠与等待', '科幻灾难 / 情感叙事'],
    video: './videos/next-stop-web.mp4',
    poster: './images/films/next-stop-1.jpg',
    gallery: [
      { src: './images/films/next-stop-1.jpg', caption: '《下一站》分镜资料 01 · 飞船工程师与星际航行' },
      { src: './images/films/next-stop-2.jpg', caption: '《下一站》分镜资料 02 · 城市与人物近景' },
      { src: './images/films/next-stop-3.jpg', caption: '《下一站》分镜资料 03 · 人群与叙事瞬间' },
      { src: './images/films/next-stop-4.jpg', caption: '《下一站》分镜资料 04 · 舱内光影' },
      { src: './images/films/next-stop-5.jpg', caption: '《下一站》分镜资料 05 · 人物动作与情绪' },
      { src: './images/films/next-stop-6.jpg', caption: '《下一站》分镜资料 06 · 舱外作业' },
      { src: './images/films/next-stop-7.jpg', caption: '《下一站》分镜资料 07 · 太空与飞船' },
      { src: './images/films/next-stop-8.jpg', caption: '《下一站》分镜资料 08 · 陌生星球与探索' },
      { src: './images/films/next-stop-9.jpg', caption: '《下一站》分镜资料 09 · 飞行与危险' },
      { src: './images/films/next-stop-10.jpg', caption: '《下一站》分镜资料 10 · 星体与远景' },
      { src: './images/films/next-stop-11.jpg', caption: '《下一站》设定资料 11 · 宇航服三视图' },
    ],
  },
  {
    id: 'daedalus',
    title: '代达罗斯',
    titleEn: 'DAEDALUS',
    year: '2026.12.14',
    duration: '01:00',
    genre: '日系二维手绘动画 · 概念短片',
    model: '可灵 4.5 Preview',
    statement: '于坠落中唤醒风，于极限处学会飞翔。',
    synopsis:
      '在被静止禁锢的世界里，少女代达罗斯纵身跃下高台，穿越云海、森林与雪原，于坠落中唤醒风、于极限处学会飞翔，重写了伊卡洛斯的坠落宿命。',
    craft: [
      '松弛手绘墨线 / 平涂赛璐璐 / 水粉背景',
      '胶片颗粒与棱镜色散',
      '一镜到底 · 四次遮挡转场（云 → 树叶 → 雪 → 云）',
      '管弦乐 + 现代电子 · 128 BPM · 大调',
    ],
    video: './videos/daedalus-web.mp4',
    poster: './images/films/daedalus-3.jpg',
    gallery: [
      { src: './images/films/daedalus-1.jpg', caption: '《代达罗斯》分镜资料 01 · 纯白空间中的坠落' },
      { src: './images/films/daedalus-2.jpg', caption: '《代达罗斯》分镜资料 02 · 穿越森林' },
      { src: './images/films/daedalus-3.jpg', caption: '《代达罗斯》分镜资料 03 · 云海与光' },
      { src: './images/films/daedalus-4.jpg', caption: '《代达罗斯》分镜资料 04 · 雪原与前行' },
      { src: './images/films/daedalus-5.jpg', caption: '《代达罗斯》分镜资料 05 · 林间身影' },
    ],
  },
  {
    id: 'travel-journal',
    title: '手账旅行记',
    titleEn: 'TRAVEL JOURNAL',
    year: '2026.06',
    duration: '00:45',
    genre: '音乐广告片',
    model: 'Seedance 2.0',
    statement: '走过的每一页，都是远方。',
    synopsis:
      '一个人，一本手账，一场说走就走的旅行。她走过一座又一座城市，手账一页页被写满，装下路过的风景、遇见的人和当时的心情。音乐推到最满，脚步没有停——所有走过的，都在记下来。',
    craft: ['一个人 / 一本手账 / 一场旅行', '城市漫游与手账拼贴', '45 秒音乐广告叙事'],
    video: './videos/travel-journal-web.mp4',
    poster: './images/films/travel-journal-poster.jpg',
    gallery: [],
  },
]
