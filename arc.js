'use strict';
function openGuide() {
  if (location.hash === '#test-guide') document.getElementById('test-guide').open = true;
}
openGuide();
window.addEventListener('hashchange', openGuide);
const orbit = document.querySelector('#orbit');
function paint() {
  const w=orbit.clientWidth,h=orbit.clientHeight;
  if (!w || !h) return;
  const dpi=Math.min(devicePixelRatio, 2);
  orbit.width=w*dpi;orbit.height=h*dpi;
  const ctx=orbit.getContext('2d');
  ctx.scale(dpi,dpi);
  ctx.translate(w*.51,h*.5);
  const size=Math.min(w*.53,h*.80);
  ctx.scale(size/400,size/400);
  ctx.rotate(-.57);
  let seed=455;
  const random=()=> (seed=seed*16807%2147483647)/2147483647;
  for(let i=0;i<480;i++){
    const theta=random()*Math.PI*2, radius=80+random()*280;
    const x=Math.cos(theta)*radius*1.12,y=Math.sin(theta)*radius*.72;
    const s=random()*1.6;
    ctx.fillStyle='rgba(131,214,255,'+random()*.61+')';
    ctx.fillRect(x,y,s,s);
  }
  ctx.globalCompositeOperation='lighter';
  for(let j=0;j<145;j++){
    const r=j/144;
    const grad=ctx.createLinearGradient(-290,-130,280,170);
    grad.addColorStop(0,'#1960da');grad.addColorStop(.38,'#1363ef');
    grad.addColorStop(.69,'#21daf5');grad.addColorStop(1,'#0462fd');
    ctx.strokeStyle=grad;
    ctx.globalAlpha=.23+.47*Math.pow(Math.cos(r*Math.PI*3),8);
    ctx.lineWidth=j%12===0?1.25:.72;
    ctx.beginPath();
    for(let i=0;i<=380;i++){
      const t=i/380*2*Math.PI,twist=2*t+r*3.7;
      const radius=228+74*Math.cos(twist)+14*r;
      const x=radius*Math.cos(t)+29*Math.sin(t*2);
      const y=radius*Math.sin(t)*.62+72*Math.sin(twist);
      ctx.lineTo(x,y);
    }
    ctx.closePath();ctx.stroke();
  }
}

const language=document.querySelector('.language');
function syncAnchor(){
  language.hash=['#resultados','#diario','#participar','#topo'].includes(location.hash)?location.hash:'';
}
syncAnchor();
addEventListener('hashchange',syncAnchor);
new ResizeObserver(paint).observe(orbit);
