// Layout check of Zoryk and the garage; run in the page like layout.js
async () => { const q=i=>document.getElementById(i),bad=[],W=innerWidth,H=innerHeight,w=t=>new Promise(r=>setTimeout(r,t));await document.fonts.ready;
 const inb=(n,s)=>document.querySelectorAll(s).forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&(r.left<-1||r.top<-1||r.right>W+1||r.bottom>H+1))bad.push([n,e.id||e.textContent])});
 const over=(a,b)=>{const x=a.getBoundingClientRect(),y=b.getBoundingClientRect();return x.width&&y.width&&x.left<y.right&&y.left<x.right&&x.top<y.bottom&&y.top<x.bottom};
 const M=window.garage||window.mole,n=(M.CARS||M.LEVELS).length;inb('title','#title *,#snd');for(const i of['hub','snd','low'])if(over(document.querySelector('h1'),q(i)))bad.push('h1 over '+i);if(over(q('low'),q('hub')))bad.push('low over hub');
 for(let i=0;i<n;i++){M.begin(i);await w(20);inb('card'+i,'#card,#card button');if(q('card').scrollHeight>q('card').clientHeight+1)bad.push(['card'+i,'scrolls']);
  if(window.garage){q('ok').click();for(let j=0;j<30;j++)M.step(.05);const R=p=>(p.k=='big'?50:p.k=='bucket'?70:48)*M.Z*.95;for(const p of M.s.parts){if(p.x-30<0||p.x+30>W||p.y+30>H||p.y-30<0)bad.push(['part out',i,p.k])}for(const a of M.s.parts)for(const b of M.s.parts)if(a!=b&&Math.hypot(a.x-b.x,a.y-b.y)<52)bad.push(['parts close',i,a.k,b.k,Math.hypot(a.x-b.x,a.y-b.y)|0]);for(const s of M.CARS[i].slots){const o=M.spotOf(s);if(o.x<20||o.x>W-20||o.y<20)bad.push(['slot out',i,s[0]])}
   for(let k=0;k<9;k++){q('c').dispatchEvent(new KeyboardEvent('keydown',{key:' ',bubbles:true,cancelable:true}))}inb('paint','#bar *')}
  q('card').close()}
 const kinds=window.garage?['abc','cnt','hue']:['abc','num','hue'];for(const k of kinds){lessons.setStep(k,5);M.lesson(k);await w(20);inb('lesson '+k,'#card,#card button');q('ok').click();for(let j=0;j<20;j++)M.step(.05);M.draw();inb('lesson play '+k,'#bar *,#home,#snd');for(const p of M.s.parts||[]){if(p.x-36*1<0||p.x+36>W||p.y+36>H||(!q('bar').hidden&&W<H&&p.y+40>q('bar').getBoundingClientRect().top))bad.push(['lesson part',k,p.x|0,p.y|0])}lessons.setStep(k,0);M.lesson(k);q('card').close()}
 q('home').click();
 return{size:[W,H],problems:bad} }
