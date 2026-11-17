/* =========================================================
   摄影图库 · 数据文件
   以后想改图片、评论，只改这个文件即可，主程序不用动。
   注意：以下两个变量名必须与主程序里引用的保持一致。
   ========================================================= */

var PHOTOS = [
  {id:1, title:'银杏大道', author:'林小鹿', category:'landscape',  color:'#c4943a', url:'https://agent.qianwen.com/service/e5933ca8-4502-41/ac6975949b0fc332991f4e67c23c45d3'},
  {id:2, title:'窗边少女', author:'陈一凡', category:'portrait',   color:'#8b6b4a', url:'https://agent.qianwen.com/service/e5933ca8-4502-41/35acbb994151f81651b7d3eb83732002'},
  {id:3, title:'落叶长椅', author:'王大山', category:'street',     color:'#6b7c3e', url:'https://agent.qianwen.com/service/e5933ca8-4502-41/66bcce0cd79fc020f4ae189ccf71dd9d'},
  {id:4, title:'柿子红了', author:'苏小暖', category:'still-life', color:'#c45a3a', url:'https://agent.qianwen.com/service/e5933ca8-4502-41/2f779b76dd936bec8b4bc02b4a1e0606'},
  {id:5, title:'晨雾湖畔', author:'赵云开', category:'landscape',  color:'#5a7a8b', url:'https://agent.qianwen.com/service/e5933ca8-4502-41/f76549613977216a7af80ba770ba159e'},
  {id:6, title:'老巷时光', author:'周半仙', category:'street',     color:'#7a6b5a', url:'https://agent.qianwen.com/service/e5933ca8-4502-41/995e657fffb9d96fadac8668104fe905'},
  {id:7, title:'秋日私语', author:'李沐阳', category:'portrait',   color:'#9b7a5a', url:'https://agent.qianwen.com/service/e5933ca8-4502-41/a6618e18cf88b580ff415f9230502efe'},
  {id:8, title:'丰收时节', author:'何田田', category:'still-life', color:'#b8923e', url:'https://agent.qianwen.com/service/e5933ca8-4502-41/ec748f2d1e4936085b66e903d7a762c5'}
];

var COMMENTS = [
  {name:'林小鹿', time:'10-22 14:30', content:'这周去了趟植物园，银杏叶正好全黄了，光线穿过树叶的感觉太美了。建议大家早上9点前去，光线最柔和。', tags:['拍摄技巧','银杏']},
  {name:'陈一凡', time:'10-23 09:15', content:'想请教大家，拍秋日人像用什么焦段比较好？我手里有50和85两个定焦，感觉85压缩感更强但空间受限。', tags:['器材讨论','人像']},
  {name:'王大山', time:'10-23 20:45', content:'今天在老街拍到一张特别满意的街拍，一个老人坐在门口晒太阳，旁边趴着一只猫。那种安静的秋日氛围绝了。', tags:['街拍','故事感']},
  {name:'苏小暖', time:'10-24 11:00', content:'分享一个小技巧：拍柿子的话可以试试逆光，果肉会透出暖暖的橙色，特别好看。注意曝光补偿要加一档。', tags:['拍摄技巧','静物']}
];
