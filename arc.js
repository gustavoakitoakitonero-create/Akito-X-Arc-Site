'use strict';
function openGuide() {
  if (location.hash === '#test-guide') document.getElementById('test-guide').open = true;
}
openGuide();
window.addEventListener('hashchange', openGuide);
if (Date.now() >= Date.parse('2026-12-21T01:29:43.422Z')) {
  document.querySelectorAll('a[href="https://fluxer.gg/CoGeKhha"]').forEach(link => link.remove());
}
// Somente contagens agregadas por segundo, sem logs de processo.
const bins = [24,23,24,24,24,24,27,27,26,26,26,26,26,19,26,26,25,25,26,25,25,26,25,26,26,24,22,23,21,20,20,21,20,21,20,24,32,32,33,30,33,32,32,31,29,30,30,30,30,30,25,24,26,27,27,27,27,28,27,27,27,27,26,26,26,27,24,20,19,19,19,28,31,23,22,22,21,24,24,28,28,29,28,27,20,21,21,20,28,30,29,29,30,29,29,22,21,22,20,20,20,25,27,26,24,28,26,28,28,26,24,21,19,20,19,20,21,20,20,21];
const orbit = document.querySelector('#orbit');
const svg = document.querySelector('#line');
const seek = document.querySelector('#seek');
const label = document.querySelector('#readout');
const total = label.textContent;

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

function chart(){
  const w=svg.clientWidth,h=svg.clientHeight, pad=26, range=w-pad-10;
  const x=i=>pad+range*i/119, y=n=>10+(h-36)*(35-n)/20;
  const ticks=[15,20,25,30,35].map(n=>'<path d="M'+pad+' '+y(n)+'h'+range+'" stroke="'+(n===30?'#d3ae66':'#243446')+'" '+(n===30?'stroke-dasharray="5 5"':'')+'/><text x="0" y="'+(y(n)+4)+'" fill="'+(n===30?'#ffd484':'#91a5bd')+'">'+n+'</text>').join('');
  const seconds=(w>480?[1,20,40,60,80,100,120]:[1,30,60,90,120]).map(s=>'<text x="'+x(s-1)+'" y="'+(h-2)+'" text-anchor="middle" fill="#91a5bd">'+s+'s</text>').join('');
  const line=bins.map((n,i)=>(i?'L':'M')+x(i)+' '+y(n)).join(' ');
  svg.innerHTML='<defs><linearGradient id="fill" x2="0" y2="1"><stop stop-color="#28dfff" stop-opacity=".4"/><stop offset="1" stop-color="#158aff" stop-opacity=".02"/></linearGradient></defs><g font-family="Consolas,monospace" font-size="11">'+ticks+seconds+'</g><path fill="url(#fill)" d="'+line+'V'+y(15)+'H'+pad+'Z"/><path fill="none" stroke="#62ddff" stroke-width="2" stroke-linejoin="round" d="'+line+'"/><g id="cursor"></g>';
  seek.hidden=false;
  function update(){
    const i=Number(seek.value)-1,n=bins[i];
    label.textContent=document.documentElement.lang==='en'?'Second '+(i+1)+' · '+n+' events':'Segundo '+(i+1)+' · '+n+' eventos';
    seek.setAttribute('aria-valuetext',label.textContent);
    svg.querySelector('#cursor').innerHTML='<path stroke="#fff" opacity=".4" d="M'+x(i)+' 10V'+y(15)+'"/><circle fill="#06284a" stroke="#affaff" stroke-width="3" cx="'+x(i)+'" cy="'+y(n)+'" r="5"/>';
  }
  function reset(){label.textContent=total;svg.querySelector('#cursor').replaceChildren()}
  seek.onfocus=seek.oninput=update;
  seek.onblur=reset;
  seek.onpointerleave=()=>{if(document.activeElement!==seek)reset()};
  seek.onpointermove=ev=>{seek.value=Math.round((ev.offsetX-pad)*119/range)+1;update()};
  if(document.activeElement===seek)update();
}
const language=document.querySelector('.language');
function syncAnchor(){
  language.hash=['#resultados','#diario','#participar','#topo'].includes(location.hash)?location.hash:'';
}
syncAnchor();
addEventListener('hashchange',syncAnchor);
new ResizeObserver(paint).observe(orbit);
new ResizeObserver(chart).observe(svg);
