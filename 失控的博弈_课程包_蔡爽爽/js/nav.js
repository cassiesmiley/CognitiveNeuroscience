// 导航 + 全息控制 + 上色游戏

function goSceneNext(){
  if(STATE.typing){skipTyping();return;}
  const ch=CHAPTERS.find(c=>c.id===STATE.chId);
  if(!ch)return;
  if(STATE.sceneIdx<ch.scenes.length-1){
    STATE.sceneIdx++; renderScene();
  } else if(ch.next!=null){
    startChapter(ch.next); XP.add(80);
  }
}

function goScenePrev(){
  if(STATE.sceneIdx>0){STATE.sceneIdx--;renderScene();}
}

// 全息屏缩放
let holoScale=1;
function resizeHolo(dir){
  const el=document.getElementById('holo-screen');
  holoScale=Math.max(0.5,Math.min(1.4,holoScale+dir*0.1));
  el.style.width=(74*holoScale)+'%';
}

function closeHolo(){
  document.getElementById('holo-screen').classList.remove('on');
}

// 上色游戏
let paintColor='#4fc3f7';

function selectColor(color,btn){
  paintColor=color;
  document.querySelectorAll('.color-swatch').forEach(b=>b.classList.remove('active'));
  if(btn)btn.classList.add('active');
}

function fillRegion(id,el){
  el.style.fill=paintColor;
  // 检查是否点中目标区域
  const ch=CHAPTERS.find(c=>c.id===STATE.chId);
  const sc=ch&&ch.scenes[STATE.sceneIdx];
  if(sc&&sc.colorTarget&&id===sc.colorTarget){
    const ok=document.getElementById('coloring-ok-'+sc.colorTarget);
    if(ok)ok.style.display='block';
    XP.add(25);
  }
}

// 键盘快捷键
document.addEventListener('keydown',e=>{
  const active=document.querySelector('.screen.active');
  if(!active||active.id!=='game-screen')return;
  if(e.key==='ArrowRight'||e.key===' '||e.key==='PageDown')goSceneNext();
  else if(e.key==='ArrowLeft'||e.key==='PageUp')goScenePrev();
  else if(e.key.toLowerCase()==='d')skipTyping();
  else if(e.key==='Escape')showChapterSelect();
});
