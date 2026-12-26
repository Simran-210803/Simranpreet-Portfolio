import {useEffect,useRef} from 'react';

const WORDS=['</>','WEB','MOBILE','AI'];
const COLORS=['#93c5fd','#3fb98a','#a4b8ff','#69e3d2'];

// Dots that assemble into words, flee the pointer and burst on click.
export default function Particles({words=WORDS}){
 const ref=useRef(null);
 useEffect(()=>{
  const el=ref.current,ctx=el.getContext('2d');
  if(!ctx)return;
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w=0,h=0,raf,word=0,timer,visible=true;
  const mouse={x:-999,y:-999};
  const dots=Array.from({length:1600},()=>({x:Math.random()*600,y:Math.random()*600,vx:0,vy:0,tx:0,ty:0}));
  function shape(){
   if(!w||!h)return;
   const off=document.createElement('canvas');off.width=Math.round(w);off.height=Math.round(h);
   const o=off.getContext('2d',{willReadFrequently:true});
   o.font='900 100px Arial';
   const size=Math.min(100*w*.9/o.measureText(words[word]).width,h*.55);
   o.font='900 '+size+'px Arial';o.textAlign='center';o.textBaseline='middle';o.fillText(words[word],w/2,h/2);
   const data=o.getImageData(0,0,off.width,off.height).data,pts=[];
   for(let y=0;y<off.height;y+=4)for(let x=0;x<off.width;x+=4)if(data[(y*off.width+x)*4+3]>128)pts.push([x,y]);
   if(!pts.length)return;
   dots.forEach((d,i)=>{const p=pts[Math.floor(i*pts.length/dots.length)];d.tx=p[0];d.ty=p[1];});
  }
  function draw(){
   const day=document.documentElement.dataset.theme==='light';
   // fade the last frame instead of wiping it, which leaves light trails
   ctx.globalCompositeOperation='destination-out';ctx.fillStyle=still?'#000':'rgba(0,0,0,.3)';ctx.fillRect(0,0,w,h);
   ctx.globalCompositeOperation=day?'source-over':'lighter';
   ctx.fillStyle=day?['#27358f','#cc1f6b','#c2560a','#087f8c'][word%4]:COLORS[word%4];
   for(const d of dots){
    if(still){d.x=d.tx;d.y=d.ty;}
    else{
     const dx=d.x-mouse.x,dy=d.y-mouse.y,dist=Math.hypot(dx,dy)||1;
     if(dist<90){const f=(90-dist)/90*2.4;d.vx+=dx/dist*f;d.vy+=dy/dist*f;}
     d.vx=(d.vx+(d.tx-d.x)*.018)*.86;d.vy=(d.vy+(d.ty-d.y)*.018)*.86;d.x+=d.vx;d.y+=d.vy;
    }
    ctx.fillRect(d.x,d.y,2.2,2.2);
   }
  }
  function tick(){if(visible)draw();raf=requestAnimationFrame(tick);}
  const at=e=>{const r=el.getBoundingClientRect();mouse.x=e.clientX-r.left;mouse.y=e.clientY-r.top;};
  const away=()=>{mouse.x=mouse.y=-999;};
  const burst=e=>{at(e);for(const d of dots){d.vx+=(Math.random()-.5)*36;d.vy+=(Math.random()-.5)*36;}word=(word+1)%words.length;shape();};
  const ro=new ResizeObserver(()=>{const r=el.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);w=r.width;h=r.height;el.width=w*dpr;el.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);shape();if(still)draw();});
  const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;});
  ro.observe(el);io.observe(el);
  el.addEventListener('pointermove',at);el.addEventListener('pointerleave',away);
  if(!still){el.addEventListener('pointerdown',burst);if(words.length>1)timer=setInterval(()=>{word=(word+1)%words.length;shape();},3800);raf=requestAnimationFrame(tick);}
  return()=>{cancelAnimationFrame(raf);clearInterval(timer);ro.disconnect();io.disconnect();el.removeEventListener('pointermove',at);el.removeEventListener('pointerleave',away);el.removeEventListener('pointerdown',burst);};
 },[words.join()]);
 return <canvas ref={ref} className="particles" role="img" aria-label={'Particles forming '+words.join(', ')}/>;
}
