// SVG 素材库：脑图、图表、流程图

function svgPFCBrain() {
  return `<svg viewBox="0 0 460 280" width="100%" style="display:block;max-height:50vh">
  <defs>
    <filter id="glow"><feGaussianBlur stdDeviation="2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  </defs>
  <!-- 大脑外轮廓（侧面） -->
  <path d="M58,232 Q30,178 36,110 Q50,50 104,26 Q162,6 240,10 Q320,6 374,40 Q430,76 440,158 Q448,226 414,248 Q378,268 308,274 Q200,280 128,262 Q88,250 58,232 Z"
    fill="#0d1a3a" stroke="#4fc3f7" stroke-width="2"/>
  <!-- 颞叶下缘 -->
  <path d="M58,232 Q88,250 128,262 Q165,270 200,272 Q185,280 155,278 Q108,272 70,252 Q46,238 50,222 Z"
    fill="#0d1533" stroke="#4fc3f7" stroke-width="1"/>
  <!-- PFC区域（前额叶，可点击） -->
  <path class="brain-region" id="r-pfc"
    d="M58,232 Q30,178 36,110 Q50,50 104,26 Q128,16 150,16 Q145,148 140,260 Q104,264 58,232 Z"
    fill="rgba(79,195,247,.12)" stroke="rgba(79,195,247,.7)" stroke-width="2" stroke-dasharray="6,3"
    onclick="fillRegion('pfc',this)" title="前额叶皮层 PFC"/>
  <!-- 运动皮层 -->
  <path class="brain-region" id="r-motor"
    d="M150,16 Q178,10 198,16 L193,266 L140,260 Z"
    fill="rgba(100,221,23,.1)" stroke="rgba(100,221,23,.4)" stroke-width="1.5" stroke-dasharray="6,3"
    onclick="fillRegion('motor',this)" title="运动皮层"/>
  <!-- 顶叶 -->
  <path class="brain-region" id="r-parietal"
    d="M198,16 Q262,8 316,24 L308,250 Q248,260 193,266 Z"
    fill="rgba(196,107,255,.1)" stroke="rgba(196,107,255,.4)" stroke-width="1.5" stroke-dasharray="6,3"
    onclick="fillRegion('parietal',this)" title="顶叶"/>
  <!-- 枕叶 -->
  <path class="brain-region" id="r-occipital"
    d="M316,24 Q374,40 430,76 Q448,158 414,248 Q378,268 308,274 L308,250 Z"
    fill="rgba(255,138,101,.1)" stroke="rgba(255,138,101,.4)" stroke-width="1.5" stroke-dasharray="6,3"
    onclick="fillRegion('occipital',this)" title="枕叶"/>
  <!-- 脑沟线条 -->
  <path d="M150,20 Q142,95 142,200" fill="none" stroke="rgba(79,195,247,.2)" stroke-width="1"/>
  <path d="M198,16 Q192,90 194,190" fill="none" stroke="rgba(196,107,255,.2)" stroke-width="1"/>
  <path d="M316,24 Q310,105 310,200" fill="none" stroke="rgba(255,138,101,.2)" stroke-width="1"/>
  <path d="M80,72 Q96,105 88,142" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="1.5"/>
  <path d="M100,56 Q114,88 108,126" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="1.5"/>
  <path d="M250,28 Q258,72 254,115 Q252,148 256,182" fill="none" stroke="rgba(255,255,255,.07)" stroke-width="1.5"/>
  <!-- 文字标注 -->
  <text x="97" y="134" fill="#4fc3f7" font-size="13" font-family="PingFang SC,sans-serif" text-anchor="middle" font-weight="700" filter="url(#glow)">PFC</text>
  <text x="97" y="150" fill="rgba(79,195,247,.7)" font-size="9" font-family="PingFang SC,sans-serif" text-anchor="middle">前额叶</text>
  <text x="170" y="138" fill="rgba(100,221,23,.85)" font-size="9" font-family="PingFang SC,sans-serif" text-anchor="middle">运动</text>
  <text x="252" y="135" fill="rgba(196,107,255,.85)" font-size="11" font-family="PingFang SC,sans-serif" text-anchor="middle">顶叶</text>
  <text x="372" y="158" fill="rgba(255,138,101,.85)" font-size="11" font-family="PingFang SC,sans-serif" text-anchor="middle">枕叶</text>
</svg>`;
}

function svgACCBrain() {
  return `<svg viewBox="0 0 460 300" width="100%" style="display:block;max-height:50vh">
  <!-- 大脑内侧面轮廓 -->
  <path d="M230,18 Q362,16 414,122 Q440,202 396,268 Q350,306 250,308 Q160,308 112,275 Q68,240 55,185 Q42,128 70,80 Q100,38 150,22 Q186,14 230,18 Z"
    fill="#0d1a3a" stroke="#4fc3f7" stroke-width="2"/>
  <!-- 脑干 -->
  <path d="M250,308 Q228,314 220,334 Q232,342 252,342 Q270,342 268,320 Q266,308 250,308 Z"
    fill="#0d1533" stroke="#4fc3f7" stroke-width="1.5"/>
  <!-- 胼胝体 -->
  <path id="r-cc"
    d="M105,165 Q192,146 290,150 Q342,153 378,168 Q342,183 290,185 Q192,180 105,175 Z"
    fill="rgba(255,255,255,.14)" stroke="rgba(255,255,255,.38)" stroke-width="1.5"/>
  <!-- ACC（前扣带皮层，可点击） -->
  <path class="brain-region" id="r-acc"
    d="M88,150 Q142,108 194,105 Q194,130 192,150 Q155,152 108,165 Q97,157 88,150 Z"
    fill="rgba(255,107,157,.15)" stroke="rgba(255,107,157,.75)" stroke-width="2" stroke-dasharray="6,3"
    onclick="fillRegion('acc',this)" title="前扣带皮层 ACC"/>
  <!-- PCC（后扣带） -->
  <path class="brain-region" id="r-pcc"
    d="M192,105 Q250,97 308,106 Q342,112 378,128 Q378,150 342,158 Q308,162 292,135 Q248,127 192,130 Z"
    fill="rgba(79,195,247,.1)" stroke="rgba(79,195,247,.35)" stroke-width="1.5" stroke-dasharray="6,3"
    onclick="fillRegion('pcc',this)" title="后扣带皮层"/>
  <!-- mPFC -->
  <path class="brain-region" id="r-mpfc"
    d="M70,80 Q100,38 150,22 Q186,14 230,18 Q200,66 170,90 Q144,112 114,122 Q100,130 88,150 Q78,122 70,80 Z"
    fill="rgba(100,221,23,.1)" stroke="rgba(100,221,23,.32)" stroke-width="1.5" stroke-dasharray="6,3"
    onclick="fillRegion('mpfc',this)" title="内侧前额叶 mPFC"/>
  <!-- 小脑区域 -->
  <path d="M396,268 Q380,290 350,298 Q310,306 280,300 L250,308 Q320,310 370,290 Q410,275 414,258 Z"
    fill="rgba(255,255,255,.04)" stroke="rgba(255,255,255,.12)" stroke-width="1"/>
  <!-- 标注 -->
  <text x="138" y="130" fill="#ff6b9d" font-size="13" font-family="PingFang SC,sans-serif" text-anchor="middle" font-weight="700">ACC</text>
  <text x="138" y="145" fill="rgba(255,107,157,.75)" font-size="8" font-family="PingFang SC,sans-serif" text-anchor="middle">前扣带皮层</text>
  <text x="292" y="122" fill="rgba(79,195,247,.8)" font-size="10" font-family="PingFang SC,sans-serif" text-anchor="middle">PCC</text>
  <text x="148" y="68" fill="rgba(100,221,23,.8)" font-size="10" font-family="PingFang SC,sans-serif" text-anchor="middle">mPFC</text>
  <text x="244" y="170" fill="rgba(255,255,255,.5)" font-size="9" font-family="PingFang SC,sans-serif" text-anchor="middle">胼胝体</text>
</svg>`;
}

function svgFMRI() {
  return `<svg viewBox="0 0 520 230" width="100%" style="display:block">
  <!-- 背景网格 -->
  <line x1="68" y1="28" x2="68" y2="198" stroke="rgba(255,255,255,.1)" stroke-width="1"/>
  <line x1="68" y1="198" x2="500" y2="198" stroke="rgba(255,255,255,.1)" stroke-width="1"/>
  <line x1="68" y1="28" x2="500" y2="28" stroke="rgba(255,255,255,.05)" stroke-width="1" stroke-dasharray="4,4"/>
  <line x1="68" y1="78" x2="500" y2="78" stroke="rgba(255,255,255,.05)" stroke-width="1" stroke-dasharray="4,4"/>
  <line x1="68" y1="128" x2="500" y2="128" stroke="rgba(255,255,255,.05)" stroke-width="1" stroke-dasharray="4,4"/>
  <line x1="68" y1="178" x2="500" y2="178" stroke="rgba(255,255,255,.05)" stroke-width="1" stroke-dasharray="4,4"/>
  <!-- Y轴标签 -->
  <text transform="rotate(-90 18 115)" x="18" y="115" fill="rgba(255,255,255,.45)" font-size="9" font-family="PingFang SC,sans-serif" text-anchor="middle">ACC 激活强度</text>
  <!-- X轴标签 -->
  <text x="68"  y="212" fill="rgba(255,255,255,.4)" font-size="9" font-family="PingFang SC,sans-serif" text-anchor="middle">0s</text>
  <text x="176" y="212" fill="rgba(255,255,255,.4)" font-size="9" font-family="PingFang SC,sans-serif" text-anchor="middle">+2s</text>
  <text x="284" y="212" fill="rgba(255,255,255,.4)" font-size="9" font-family="PingFang SC,sans-serif" text-anchor="middle">+4s</text>
  <text x="392" y="212" fill="rgba(255,255,255,.4)" font-size="9" font-family="PingFang SC,sans-serif" text-anchor="middle">+6s</text>
  <!-- 蓝色：字色一致（低） -->
  <polygon points="68,198 68,194 120,190 170,186 210,184 250,182 290,181 330,182 370,184 410,186 460,188 500,190 500,198"
    fill="rgba(79,195,247,.07)"/>
  <polyline points="68,194 120,190 170,186 210,184 250,182 290,181 330,182 370,184 410,186 460,188 500,190"
    fill="none" stroke="#4fc3f7" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <!-- 橙色：字色不一致（高峰） -->
  <polygon points="68,198 68,193 110,182 150,166 190,144 228,122 265,106 290,100 318,108 350,124 385,144 420,162 460,176 500,186 500,198"
    fill="rgba(255,138,101,.08)"/>
  <polyline points="68,193 110,182 150,166 190,144 228,122 265,106 290,100 318,108 350,124 385,144 420,162 460,176 500,186"
    fill="none" stroke="#ff8a65" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <!-- 峰值标记 -->
  <circle cx="290" cy="100" r="5" fill="#ff8a65"/>
  <line x1="290" y1="100" x2="290" y2="198" stroke="rgba(255,138,101,.22)" stroke-width="1" stroke-dasharray="4,3"/>
  <text x="290" y="94" fill="#ff8a65" font-size="9" font-family="PingFang SC,sans-serif" text-anchor="middle">峰值</text>
  <!-- 图例 -->
  <line x1="78" y1="36" x2="108" y2="36" stroke="#ff8a65" stroke-width="2.5"/>
  <text x="114" y="40" fill="#ff8a65" font-size="10" font-family="PingFang SC,sans-serif">字色不一致（冲突条件）</text>
  <line x1="78" y1="52" x2="108" y2="52" stroke="#4fc3f7" stroke-width="2.5"/>
  <text x="114" y="56" fill="#4fc3f7" font-size="10" font-family="PingFang SC,sans-serif">字色一致（对照条件）</text>
  <text x="284" y="20" fill="rgba(255,255,255,.65)" font-size="11" font-family="PingFang SC,sans-serif" text-anchor="middle">ACC 激活时间曲线（fMRI）</text>
</svg>`;
}

function svgNeuralFlow() {
  const steps = [
    ['👁','视觉输入','看到用蓝色写的"红"字','#4fc3f7'],
    ['⚡','冲突产生','自动阅读通路说"红"；颜色命名通路说"蓝"——两者同时抢夺输出','#ffd54f'],
    ['🚨','ACC 检测冲突','前扣带皮层侦测到冲突，立即激活，向 PFC 发出警报','#ff6b9d'],
    ['👔','PFC 加强控制','前额叶 CEO 接到警报，加大对颜色通路的支持，压制阅读通路','#7c4dff'],
    ['✅','成功输出','你说出："蓝色"——整个过程不到 1 秒','#69f0ae']
  ];
  let html = `<div style="padding:14px 20px">`;
  steps.forEach(([icon,title,desc,color],i) => {
    html += `<div style="display:flex;gap:12px;align-items:flex-start;margin-bottom:${i<4?'10px':'0'}">
      <div style="width:32px;height:32px;border-radius:50%;background:${color}22;
        border:1.5px solid ${color};display:flex;align-items:center;justify-content:center;
        font-size:14px;flex-shrink:0">${icon}</div>
      <div style="flex:1">
        <div style="font-size:13px;font-weight:700;color:${color};margin-bottom:3px">${title}</div>
        <div style="font-size:12px;color:#90a4ae;line-height:1.6">${desc}</div>
      </div>
    </div>`;
    if (i < 4) html += `<div style="margin:0 0 0 16px;width:2px;height:10px;background:${color}40"></div>`;
  });
  html += `<div style="margin-top:12px;padding:10px;background:rgba(255,255,255,.05);border-radius:8px;
    font-size:12px;color:#b0bec5;text-align:center">
    你们在第二轮里多花的那几百毫秒——<strong style="color:#e8eaf6">就是这条 ACC→PFC 回路协商的时间成本</strong>
  </div></div>`;
  return html;
}

function svgColorPicker(targetId) {
  const colors = ['#4fc3f7','#ffd54f','#ff6b9d','#7c4dff','#69f0ae','#ff8a65'];
  return `<div style="display:flex;gap:8px;justify-content:center;margin-bottom:10px;padding:0 16px">
    ${colors.map((c,i) => `<div class="color-swatch${i===0?' active':''}"
      style="background:${c}" onclick="selectColor('${c}',this)" title="${c}"></div>`).join('')}
    <span style="font-size:11px;color:#546e7a;align-self:center;margin-left:6px">选色后点击脑区上色</span>
  </div>
  <div id="coloring-ok-${targetId}" style="display:none;margin:8px 16px 0;padding:9px;
    background:rgba(79,195,247,.12);border-radius:8px;text-align:center;
    font-size:13px;color:#4fc3f7">✓ 找到了！继续听讲，了解它的工作原理。</div>`;
}
