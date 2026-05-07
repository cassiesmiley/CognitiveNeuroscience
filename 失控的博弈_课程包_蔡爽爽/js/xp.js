const RANKS=[
  {name:'练气',title:'练气·脑科萌新',badge:'assets/badges/badge_1_练气.png',gif:'assets/levelup/levelup_1_练气.gif',min:0,max:299},
  {name:'筑基',title:'筑基·学术小白',badge:'assets/badges/badge_2_筑基.png',gif:'assets/levelup/levelup_2_筑基.gif',min:300,max:699},
  {name:'结丹',title:'结丹·算力行者',badge:'assets/badges/badge_3_结丹.png',gif:'assets/levelup/levelup_3_结丹.gif',min:700,max:1199},
  {name:'元婴',title:'元婴·课题大佬',badge:'assets/badges/badge_4_元婴.png',gif:'assets/levelup/levelup_4_元婴.gif',min:1200,max:1999},
  {name:'化神',title:'化神·脑机主宰',badge:'assets/badges/badge_5_化神.png',gif:'assets/levelup/levelup_5_化神.gif',min:2000,max:2999},
  {name:'渡劫',title:'渡劫·逻辑战神',badge:'assets/badges/badge_6_渡劫.png',gif:'assets/levelup/levelup_6_渡劫.gif',min:3000,max:4999},
  {name:'大乘',title:'大乘·认知宗师',badge:'assets/badges/badge_7_大乘.png',gif:'assets/levelup/levelup_7_大乘.gif',min:5000,max:7999},
  {name:'至尊',title:'赛博·全脑至尊',badge:'assets/badges/badge_8_至尊.png',gif:'assets/levelup/levelup_8_至尊.gif',min:8000,max:99999},
];

const XP={
  _xp:0,_rank:0,_earned:0,
  init(){
    const s=JSON.parse(localStorage.getItem('xp_lesson10')||'{}');
    this._xp=s.xp||0; this._rank=s.rank||0; this.updateUI();
  },
  add(amt){
    this._xp+=amt; this._earned+=amt;
    const nr=RANKS.findLastIndex(r=>this._xp>=r.min);
    if(nr>this._rank){this._rank=nr;showLevelUp(RANKS[nr]);}
    localStorage.setItem('xp_lesson10',JSON.stringify({xp:this._xp,rank:this._rank}));
    this.updateUI(); showXPToast(amt);
  },
  updateUI(){
    const r=RANKS[this._rank];
    const el=n=>document.getElementById(n);
    el('np-rank').textContent=r.title;
    el('np-badge').src=r.badge;
    const pct=Math.min(100,((this._xp-r.min)/(r.max-r.min))*100);
    el('xp-fill').style.width=pct+'%';
  }
};

function showXPToast(amt){
  const t=document.getElementById('xp-toast');
  t.textContent='+'+amt+' XP';
  t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'),2000);
}

function showLevelUp(rank){
  document.getElementById('lu-gif').src=rank.gif;
  document.getElementById('lu-text').textContent='境界提升：'+rank.title;
  document.getElementById('levelup-overlay').classList.add('active');
}

function closeLevelUp(){
  document.getElementById('levelup-overlay').classList.remove('active');
}
