/* =========================================================
   演示用数据（此处内联，保证双击可直接打开）
   实际项目里这两段来自独立的 data.js，主程序只负责渲染。
   ========================================================= */
var PHOTOS = [
  {id:3,title:'校园里的一抹红',author:'王',category:'still-life',     color:'#6b7c3e', url:'../p/2026/IMGSV-03.jpg'},
  {id:6,title:'校园里的静谧绿色',author:'原',category:'still-life',     color:'#7a6b5a', url:'../p/2026/IMGSV-04.jpg'},
  {id:4,title:'童年时光',author:'原',category:'portrait', color:'#c45a3a', url:'../p/2026/IMGP9924a.gif'},
  {id:12,title:'童年时光',author:'原',category:'portrait', color:'#c45a3a', url:'../p/2026/IMGP8470.JPG'},
  {id:2,title:'广场演出',author:'原',category:'portrait',   color:'#8b6b4a', url:'../p/2026/IMGP6747y_s.jpg'},

  {id:7,title:'广场演出',author:'李',category:'portrait',   color:'#9b7a5a', url:'../p/2026/IMGP6765y1_s.jpg'},
  {id:8,title:'广场演出',author:'原',category:'portrait', color:'#b8923e', url:'../p/2026/IMGP6765y_s.jpg'},
  {id:1,title:'广场演出',author:'原',category:'portrait',  color:'#c4943a', url:'../p/2026/IMGP6700y_s.jpg'},

  {id:5,title:'夏日莲湖',author:'原',category:'landscape',  color:'#5a7a8b', url:'../p/2026/IMGP6313a.jpg'},
  {id:11,title:'采风活动合影',author:'原',category:'exercise',  color:'#5a7a8b', url:'../p/2026/20260323105525_52_1920b.jpg'},
  /* 短视频作品：title / author / category / duration 为占位，请按实际情况修改 */
  {id:9,title:'莲湖采风',author:'原',category:'video',  color:'#c4943a',
   type:'video', videoUrl:'../p/2026/20260618yuhcf.mp4', poster:'../p/2026/20260618yuhcf-poster.jpg', duration:'0:30'},
  {id:10,title:'粉黛园里',author:'原',category:'video',  color:'#c4943a',
   type:'video', videoUrl:'../p/2026/92325e9ac1f0cddc63ea493e435be118.mp4', poster:'../p/2026/92325e9ac1f0cddc63ea493e435be118-poster.jpg', duration:'0:30'}
];
var COMMENTS = [
  {name:'学员李',time:'10-22 14:30',content:'银杏叶黄了，光线穿过树叶的感觉太美了。建议早上9点前去，光线最柔和。',tags:['拍摄技巧','银杏']},
  {name:'学员张',time:'10-23 09:15',content:'拍秋日人像用什么焦段比较好？有50和85两个定焦，感觉85压缩感更强但空间受限。',tags:['器材讨论','人像']},
  {name:'学员杨',time:'10-23 20:45',content:'阳光中疏影闪烁，安静的秋日氛围。',tags:['风光','故事感']},
  {name:'学员王',time:'10-24 11:00',content:'拍秋果可以试试逆光，会透出暖暖的橙色，曝光补偿要加一档。',tags:['拍摄技巧','静物']}
];