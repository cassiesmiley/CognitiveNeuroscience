// 初始化入口

// 生成星空背景
function initStars(){
  const wrap=document.getElementById('title-stars');
  if(!wrap)return;
  for(let i=0;i<90;i++){
    const s=document.createElement('div');
    s.className='star';
    s.style.cssText=`left:${Math.random()*100}%;top:${Math.random()*100}%;
      width:${Math.random()*2.5+0.5}px;height:${Math.random()*2.5+0.5}px;
      --dur:${2+Math.random()*4}s;--del:${Math.random()*3}s;opacity:${Math.random()*0.6+0.1}`;
    wrap.appendChild(s);
  }
}

// 页面加载：清除旧登录和XP，每次必须重新登录、重新积累
window.addEventListener('DOMContentLoaded',()=>{
  initStars();
  localStorage.removeItem('playerData_lesson10');
  localStorage.removeItem('xp_lesson10');
});
