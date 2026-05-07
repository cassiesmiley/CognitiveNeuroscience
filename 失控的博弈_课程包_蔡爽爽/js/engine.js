// 游戏状态
const STATE={chId:0,sceneIdx:0,maxReached:0,typing:false,typingTimer:null};

// 获取学生立绘（charImg已包含上传照片或性别默认图）
function getStudentSprite(){
  if(!playerData)return'media/student_male.png';
  return playerData.charImg||'media/student_male.png';
}

function startChapter(id){
  const ch=CHAPTERS.find(c=>c.id===id);
  if(!ch)return;
  STATE.chId=id; STATE.sceneIdx=0; STATE.maxReached=0;
  document.getElementById('game-bg').style.backgroundImage=`url('${ch.bg}')`;
  showScreen('game-screen');
  updateNameplate();
  renderScene();
  XP.add(5);
}

function renderScene(){
  const ch=CHAPTERS.find(c=>c.id===STATE.chId);
  if(!ch)return;
  const sc=ch.scenes[STATE.sceneIdx];
  if(!sc)return;

  // 进度条
  const pct=(STATE.sceneIdx+1)/ch.scenes.length*100;
  document.getElementById('prog-fill').style.width=pct+'%';

  // 角色立绘：左侧=老师，右侧=学生（默认自动显示）
  const L=document.getElementById('char-left');
  const R=document.getElementById('char-right');
  if(sc.left){L.src=sc.left;L.style.display='block';}else{L.style.display='none';}
  // 右侧：有显式 right 字段则用它，否则自动显示学生立绘
  if('right' in sc){
    if(sc.right){R.src=sc.right;R.style.display='block';}else{R.style.display='none';}
  }else{
    R.src=getStudentSprite();R.style.display='block';
  }

  // 全息屏
  const holo=document.getElementById('holo-screen');
  if(sc.holo){
    holo.classList.add('on');
    holo.classList.toggle('holo-front',!!sc.holoFront);
    document.getElementById('holo-title-text').textContent=sc.holoTitle||'◈ 全息屏';
    document.getElementById('holo-body').innerHTML=sc.holoContent||'';
  } else {
    holo.classList.remove('on');
    holo.classList.remove('holo-front');
  }

  // 选择题
  const cp=document.getElementById('choice-panel');
  const fb=document.getElementById('feedback-box');
  fb.classList.remove('on'); cp.classList.remove('on');
  if(sc.type==='choice'){
    cp.classList.add('on');
    document.getElementById('choice-q').textContent=sc.choiceTitle||'';
    const opts=document.getElementById('choice-opts');
    opts.innerHTML='';
    (sc.choices||[]).forEach(c=>{
      const btn=document.createElement('button');
      btn.className='c-opt'; btn.textContent=c.text;
      btn.onclick=()=>handleChoice(c,btn);
      opts.appendChild(btn);
    });
    document.getElementById('dlg-speaker').textContent='';
    document.getElementById('dlg-text').textContent='';
    document.getElementById('btn-next').disabled=true;
  } else if(sc.type==='end'){
    showCompletion();return;
  } else {
    // 普通对话
    document.getElementById('dlg-speaker').textContent=sc.name||'';
    typeText(sc.text||'');
    document.getElementById('btn-next').disabled=false;
  }

  document.getElementById('btn-prev').disabled=(STATE.sceneIdx===0);
  if(STATE.sceneIdx>STATE.maxReached){STATE.maxReached=STATE.sceneIdx;XP.add(5);}
}

function typeText(txt){
  const el=document.getElementById('dlg-text');
  if(STATE.typingTimer)clearInterval(STATE.typingTimer);
  el.textContent=''; let i=0; STATE.typing=true;
  STATE.typingTimer=setInterval(()=>{
    el.textContent+=txt[i++];
    if(i>=txt.length){clearInterval(STATE.typingTimer);STATE.typing=false;}
  },28);
}

function skipTyping(){
  if(STATE.typing&&STATE.typingTimer){
    clearInterval(STATE.typingTimer); STATE.typing=false;
    const ch=CHAPTERS.find(c=>c.id===STATE.chId);
    const sc=ch&&ch.scenes[STATE.sceneIdx];
    if(sc&&sc.text)document.getElementById('dlg-text').textContent=sc.text;
  }
}

function handleChoice(choice,btn){
  document.querySelectorAll('.c-opt').forEach(b=>b.disabled=true);
  btn.style.borderColor='var(--p)';
  const fb=document.getElementById('feedback-box');
  fb.innerHTML=choice.fb||''; fb.classList.add('on');
  if(choice.xp)XP.add(choice.xp);
  document.getElementById('btn-next').disabled=false;
}

function updateNameplate(){
  if(!playerData)return;
  document.getElementById('np-name').textContent=playerData.name;
  const img=document.getElementById('np-badge');
  if(playerData.photo)img.src=playerData.photo;
  else img.src=RANKS[XP._rank]&&RANKS[XP._rank].badge||'';
}

function showCompletion(){
  document.getElementById('comp-xp-val').textContent=XP._earned;
  document.getElementById('completion-screen').classList.add('active');
}

function openIframe(src,label){
  document.getElementById('iframe-label').textContent='◈ '+label;
  document.getElementById('iframe-el').src=src;
  document.getElementById('iframe-modal').classList.add('active');
}

function closeIframe(){
  document.getElementById('iframe-modal').classList.remove('active');
  document.getElementById('iframe-el').src='about:blank';
}
