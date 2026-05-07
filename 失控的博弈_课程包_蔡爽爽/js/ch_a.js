// Ch.0 ~ Ch.2
const CHAPTERS=[
{id:0,title:'Ch.0 · 开场钩子',desc:'粉色大象——"控制"的悖论',bg:'media/background 1.png',next:1,scenes:[
 {left:'media/stand and smile.png',name:'蔡青谕',text:'好，在我们正式开始之前，我想先做一个小测试。'},
 {left:'media/hello.png',name:'蔡青谕',holo:true,holoTitle:'◈ 思维实验',
  holoContent:'<div style="height:100%;display:flex;align-items:center;justify-content:center;padding:40px"><div style="font-size:52px;color:#fff;font-weight:900;text-align:center;line-height:1.5;letter-spacing:0.04em;text-shadow:0 0 30px rgba(255,255,255,0.3)">千万不要去想<br>一只粉色的大象</div></div>',
  text:'请大家跟我一起——千万不要去想一只粉色的大象。'},
 {left:'media/thinking.png',name:'蔡青谕',holo:true,holoTitle:'◈ 你想到了吗？',
  holoContent:'<div style="height:100%;display:flex;align-items:center;justify-content:center;padding:10px"><img src="media/pink elephant.png" style="max-width:100%;max-height:100%;object-fit:contain;border-radius:8px"></div>',
  text:'（停顿两秒）怎么样？有没有人脑子里已经出现了粉色大象？'},
 {type:'choice',choiceTitle:'你的脑子里出现了什么？',choices:[
  {text:'🐘 马上就想到了！',xp:10,fb:'<div style="font-size:22px;font-weight:900;color:#ff6b9d;margin-bottom:12px">🐘 讽刺过程理论</div><div style="font-size:16px;line-height:1.9">越压制越激活。<br>你监控"有没有大象"时，<strong style="color:#ffd54f">反而一直在想它</strong>。</div><div style="font-size:12px;color:#90a4ae;margin-top:14px;font-style:italic">— Ironic Process Theory &nbsp;·&nbsp; Wegner, 1994</div>'},
  {text:'🧠 我努力忍住了',xp:10,fb:'努力控制本身就说明大脑在运转。等会儿你会看到这背后的神经机制！'},
  {text:'🤔 一片空白？',xp:10,fb:'有趣！高度专注时有时会产生空白效果。但实验室里大多数人还是会想到的。'}
 ]},
 {left:'media/stand and smile.png',name:'蔡青谕',holo:true,holoTitle:'◈ 今日课程',
  holoContent:'<div style="height:100%;display:flex;align-items:center;justify-content:center;padding:8px"><img src="slides/04.png" style="max-width:100%;max-height:100%;object-fit:contain;border-radius:6px"></div>',
  text:'今天这节课，我们要亲身体验大脑里的博弈，然后用神经科学把它看清楚。'},
]},
{id:1,title:'Ch.1 · Stroop实战 · 第一轮',desc:'流畅体验——字色一致',bg:'media/background 2.png',next:2,scenes:[
 {left:'media/introduction.png',name:'蔡青谕',holo:true,holoTitle:'◈ 实验规则',
  holoContent:'<div style="height:100%;display:flex;align-items:center;justify-content:center;padding:8px"><img src="slides/06.png" style="max-width:100%;max-height:100%;object-fit:contain;border-radius:6px"></div>',
  text:'现在来做实验。规则——看到词语，忽略字的意思，只大声喊出字的颜色。'},
 {type:'stroop',holo:true,holoTitle:'◈ 第一轮 · 字色一致',
  holoContent:'<div style="display:grid;grid-template-columns:1fr 1fr;gap:18px;padding:22px;text-align:center"><div style="font-size:50px;color:#f44336;font-weight:900;text-shadow:0 0 18px #f44336">红</div><div style="font-size:50px;color:#2196f3;font-weight:900;text-shadow:0 0 18px #2196f3">蓝</div><div style="font-size:50px;color:#4caf50;font-weight:900;text-shadow:0 0 18px #4caf50">绿</div><div style="font-size:50px;color:#ffd54f;font-weight:900;text-shadow:0 0 18px #ffd54f">黄</div></div>',
  left:'media/happy.png',name:'蔡青谕',text:'来，大声喊出这些字的颜色！'},
 {left:'media/clap.png',name:'蔡青谕',text:'好！很流畅对吗？字和颜色一致，大脑没有冲突，感觉根本不费力。'},
]},
{id:2,title:'Ch.2 · Stroop实战 · 冲突爆发',desc:'字义与颜色冲突时……',bg:'media/background 2.png',next:3,scenes:[
 {left:'media/introduction.png',name:'蔡青谕',
  text:'好，现在第二轮，规则完全不变——继续喊颜色，但有点不一样了。'},
 {type:'stroop',holo:true,holoTitle:'◈ 第二轮 · 字色不一致',
  holoContent:'<div style="display:grid;grid-template-columns:1fr 1fr;gap:18px;padding:22px;text-align:center"><div style="font-size:50px;color:#2196f3;font-weight:900;text-shadow:0 0 18px #2196f3">红</div><div style="font-size:50px;color:#4caf50;font-weight:900;text-shadow:0 0 18px #4caf50">蓝</div><div style="font-size:50px;color:#ffd54f;font-weight:900;text-shadow:0 0 18px #ffd54f">绿</div><div style="font-size:50px;color:#f44336;font-weight:900;text-shadow:0 0 18px #f44336">黄</div></div>',
  left:'media/thinking.png',name:'蔡青谕',text:'继续——喊出这些字的颜色！只喊颜色！'},
 {left:'media/NONONO.png',name:'蔡青谕',holo:true,holoTitle:'◈ Stroop效应',
  holoContent:'<div style="height:100%;display:flex;align-items:center;justify-content:center;padding:8px"><img src="slides/09.png" style="max-width:100%;max-height:100%;object-fit:contain;border-radius:6px"></div>',
  text:'哎！有人卡住了。有人脱口而出念了字义对不对？这个"卡住感"——你大脑里在发生什么？'},
 {type:'choice',choiceTitle:'第二轮，你脑子里是什么感觉？',choices:[
  {text:'两个声音在"打架"',xp:15,fb:'完美！大脑里确实有两个系统在抢夺控制权，这正是今天要研究的神经机制。'},
  {text:'脑子转不过来，卡顿了',xp:15,fb:'那个"卡顿"不是能力问题——你的大脑正在协调两股冲突的神经信号。'},
  {text:'我脱口而出说了字义',xp:15,fb:'"阅读通路"太自动化，比"颜色通路"快了一步——这就是Stroop效应的核心。'}
 ],holo:true,holoTitle:'◈ 实时体验实验室',
  holoContent:'<div style="height:100%;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:16px;padding:28px 20px 20px"><div style="font-size:14px;color:#b0bec5;text-align:center;letter-spacing:.05em">想看看你的反应时数据？体验真实Stroop实验</div><button onclick="openIframe(\'interactive/02_Stroop效应：实时体验实验室.html\',\'Stroop效应：实时体验实验室\')" style="background:linear-gradient(135deg,#4fc3f7,#7c4dff);border:none;color:#fff;padding:13px 32px;border-radius:24px;font-size:15px;cursor:pointer;font-weight:700;letter-spacing:.06em;box-shadow:0 4px 20px rgba(79,195,247,.3)">🧪 进入实时体验实验室</button></div>'},
 {left:'media/bingo.png',name:'蔡青谕',text:'太棒了！下面来揭开谜底——你大脑里"打架"的到底是什么？'},
]},
];
