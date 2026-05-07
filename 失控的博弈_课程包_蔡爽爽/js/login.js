let playerData=null;
let selectedChar='';
let playerPhoto=null;

function selectChar(type){
  selectedChar=type;
  ['av-upload','av-male','av-female'].forEach(id=>document.getElementById(id).classList.remove('selected'));
  document.getElementById(type==='male'?'av-male':'av-female').classList.add('selected');
  playerPhoto=null;
}

function triggerUpload(){document.getElementById('file-inp').click();}

function handleUpload(e){
  const f=e.target.files[0]; if(!f)return;
  const r=new FileReader();
  r.onload=ev=>{
    playerPhoto=ev.target.result; selectedChar='upload';
    ['av-upload','av-male','av-female'].forEach(id=>document.getElementById(id).classList.remove('selected'));
    document.getElementById('av-upload').classList.add('selected');
  };
  r.readAsDataURL(f);
}

function doLogin(){
  const id=document.getElementById('inp-id').value.trim();
  const name=document.getElementById('inp-name').value.trim();
  const err=document.getElementById('login-err');
  if(!id||!name){err.textContent='请填写学号和姓名';return;}
  const rec=STUDENT_ROSTER[id];
  if(!rec){err.textContent='❌ 学号不存在，请检查输入';return;}
  if(rec.name!==name){err.textContent=`❌ 姓名与学号不匹配，请核对`;return;}
  if(!selectedChar) selectedChar=rec.gender==='男'?'male':'female';
  playerData={name,id,gender:rec.gender,
    charType:selectedChar,
    photo:playerPhoto,
    charImg:playerPhoto||(selectedChar==='male'?'media/student_male.png':'media/student_female.png')
  };
  localStorage.setItem('playerData_lesson10',JSON.stringify(playerData));
  XP.init();
  showTitleScreen();
}

function showTitleScreen(){
  showScreen('title-screen');
  document.getElementById('title-player').textContent='欢迎，'+playerData.name+' 同学';
  setTimeout(()=>{
    document.getElementById('title-line').classList.add('on');
    document.getElementById('title-sub').classList.add('on');
  },100);
}

function showScreen(id){
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
  const el=document.getElementById(id);
  if(el) el.classList.add('active');
}

function showChapterSelect(){
  showScreen('chapter-select');
  const grid=document.getElementById('chapter-grid');
  grid.innerHTML='';
  CHAPTERS.forEach(ch=>{
    const d=document.createElement('div');
    d.className='ch-card';
    d.innerHTML=`<div class="ch-num">第 ${ch.id} 章</div>
      <div class="ch-title">${ch.title}</div>
      <div class="ch-desc">${ch.desc}</div>`;
    d.onclick=()=>startChapter(ch.id);
    grid.appendChild(d);
  });
}

function resumeGame(){
  if(STATE&&STATE.chId!=null) showScreen('game-screen');
  else if(CHAPTERS.length) startChapter(0);
}
