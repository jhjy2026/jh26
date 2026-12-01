// news_data.js
// 首页「最新动态」数据配置
// 新增动态：在数组最前面加一条；date=日期，title=标题，url=链接（站内相对路径或站外完整链接）
// 字段说明：
//   date  显示日期，格式 YYYY-MM-DD
//   title 动态标题
//   url   点击跳转地址；站内文章用 w/xxx.html，站外用完整 http(s) 链接
//        若无链接，留空字符串 ''，将显示为纯文字
const NEWS_DATA = [
  {
    date: '2026-11-30',
    title: '朗诵习作《学会宽容》视频发布',
    url: 'w/r26031002.html'
  },
  {
    date: '2026-11-30',
    title: '朗诵习作《枫桥夜泊》视频发布',
    url: 'w/r26031001.html'
  },
  {
    date: '2026-10-12',
    title: '钟山秋叶红 重游中山陵',
    url: 'https://www.meipian.cn/5r8lilzm?share_depth=1'
  },
  {
    date: '2026-10-12',
    title: '《诗意中国》作者欧震（诵读练习）',
    url: 'https://www.meipian.cn/5rba5gvf?share_depth=1'
  },
  {
    date: '2026-10-12',
    title: '幸福广场庆祝演出舞台摄影',
    url: 'w/w26101501.html'
  },
  {
    date: '2026-09-16',
    title: '北湖公园采风',
    url: 'w/w26100201.html'
  },
  {
    date: '2026-08-08',
    title: '校园里的红红绿绿与老老少少',
    url: 'w/w260708.html'
  },
  {
    date: '2026-06-18',
    title: '夏日莲湖采风-映日荷花别样红',
    url: 'w/w260618.html'
  },
  {
    date: '2026-03-15',
    title: '走访溪街七十二坊',
    url: 'w/m26051701.html'
  },
  {
    date: '2026-03-15',
    title: '参加摄影班《春到雨山湖》采风活动',
    url: 'w/m26040803.html'
  },
  {
    date: '2026-03-12',
    title: '音乐班排练今年央视春晚新曲《立春》',
    url: 'w/w26041601.html'
  },
  {
    date: '2026-03-08',
    title: '适合老年业余摄影爱好者的几款手机AI修图工具',
    url: 'w/w260510-02.html'
  }
];
