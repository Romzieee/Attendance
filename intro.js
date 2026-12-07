(function(){
try{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;if(sessionStorage.getItem('att_intro'))return;sessionStorage.setItem('att_intro','1')}catch(e){}
var css=`
#intro{position:fixed;inset:0;z-index:99999;background:#000;display:flex;flex-direction:column;align-items:center;justify-content:center;transition:opacity 1.4s ease;overflow:hidden}
#intro svg{width:min(80vw,46vh);height:auto;overflow:visible;position:relative;z-index:1}
#intro .bgl{position:absolute;inset:0;opacity:0;animation:i-bg 1.6s ease 5s forwards;background:radial-gradient(circle at 10% 8%,rgba(255,255,255,.14) 0 28%,transparent 28.4%),radial-gradient(circle at 92% 95%,rgba(255,255,255,.12) 0 36%,transparent 36.4%),repeating-linear-gradient(115deg,rgba(255,255,255,.05) 0 28px,transparent 28px 84px),linear-gradient(135deg,#3f5df0,#9b5cf6)}
@keyframes i-bg{to{opacity:1}}
#intro .sp{position:absolute;background:#fff;clip-path:polygon(50% 0,60% 40%,100% 50%,60% 60%,50% 100%,40% 60%,0 50%,40% 40%);opacity:.2;animation:i-tw var(--t) ease-in-out var(--w) infinite alternate}
#intro .dt{position:absolute;border-radius:50%;opacity:.9}
@keyframes i-tw{0%{opacity:.1;transform:scale(.5)}100%{opacity:1;transform:scale(1.15)}}
#intro .f{opacity:0;animation:i-fly .85s cubic-bezier(.2,.9,.25,1) var(--d) forwards}
@keyframes i-fly{from{opacity:0;transform:translate(var(--x,0),var(--y,0))}to{opacity:1;transform:none}}
#intro .badge{opacity:0;transform-box:fill-box;transform-origin:center;animation:i-badge .9s cubic-bezier(.2,.9,.3,1.2) 2.3s forwards;filter:drop-shadow(0 0 14px rgba(225,233,247,.95))}
@keyframes i-badge{from{opacity:0;transform:scale(.4)}to{opacity:1;transform:scale(1)}}
#intro .tick{stroke-dasharray:120;stroke-dashoffset:120;animation:i-draw .6s ease 2.8s forwards}
@keyframes i-draw{to{stroke-dashoffset:0}}
#intro .ring{fill:none;stroke:#e6edf8;stroke-width:3;opacity:0;transform-box:fill-box;transform-origin:center;animation:i-ring 1.5s ease-out var(--d) 2}
@keyframes i-ring{0%{opacity:.95;transform:scale(1)}100%{opacity:0;transform:scale(2.5)}}
#intro .glow{opacity:0;animation:i-glow 2.2s ease 2.3s forwards}
@keyframes i-glow{0%{opacity:0}35%{opacity:.9}100%{opacity:.35}}
#intro .tw{position:relative;z-index:1;margin-top:2vh;opacity:0;animation:i-tin .5s ease 3.7s forwards;filter:drop-shadow(1px 1px 0 #3a3a3a) drop-shadow(2px 2px 0 #2c2c2c) drop-shadow(3px 3px 0 #1e1e1e) drop-shadow(0 0 16px rgba(255,255,255,.28))}
@keyframes i-tin{to{opacity:1}}
#intro .tt{display:block;font:800 clamp(34px,12vw,66px)/1.1 system-ui,-apple-system,Roboto,sans-serif;letter-spacing:.06em;color:transparent;background:linear-gradient(105deg,#6b6b6b 0%,#6b6b6b 42%,#fff 50%,#6b6b6b 58%,#6b6b6b 100%);background-size:300% 100%;background-position:100% 0;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:i-sweep 2.2s ease-in-out 3.8s forwards,i-settle .7s ease 5.4s forwards}
@keyframes i-sweep{to{background-position:0 0}}
@keyframes i-settle{to{filter:brightness(1.8)}}
#intro .beam{position:absolute;top:-70%;left:-30%;width:30%;height:240%;background:radial-gradient(ellipse at center,rgba(255,255,255,.75) 0%,rgba(255,255,255,0) 65%);filter:blur(8px);transform:rotate(18deg);opacity:0;mix-blend-mode:screen;pointer-events:none;animation:i-beam 2.2s ease-in-out 3.8s forwards}
@keyframes i-beam{0%{left:-30%;opacity:0}15%{opacity:1}85%{opacity:1}100%{left:100%;opacity:0}}
`;
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var rows='',cols=['#ff7f7f','#72d6c1','#ffb84d'];
var fl=[['0,-700px','700px,0','700px,0',1.0,1.1,1.2],['700px,0','-700px,0','0,700px',1.2,1.3,1.4],['-700px,0','0,700px','700px,0',1.4,1.5,1.6]];
for(var i=0;i<3;i++){var y=178+i*68,a=fl[i];
function v(s){var p=s.split(',');return '--x:'+p[0]+';--y:'+p[1]}
rows+='<circle class="f" cx="192" cy="'+(y+22)+'" r="22" fill="'+cols[i]+'" style="'+v(a[0])+';--d:'+(a[3]-.2)+'s"/>'+
'<rect class="f" x="228" y="'+(y+8)+'" width="108" height="14" rx="7" fill="#cbd3f5" style="'+v(a[1])+';--d:'+(a[4]-.2)+'s"/>'+
'<rect class="f" x="228" y="'+(y+26)+'" width="72" height="12" rx="6" fill="#e3e8fb" style="'+v(a[2])+';--d:'+(a[5]-.2)+'s"/>'}
var svg='<svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="ig"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>'+
'<rect class="f" x="140" y="112" width="232" height="302" rx="38" fill="#fff" style="--x:-700px;--y:0;--d:.2s"/>'+
'<g class="f" style="--x:0;--y:-600px;--d:.5s"><rect x="200" y="84" width="112" height="56" rx="22" fill="#ffd36e"/><ellipse cx="256" cy="112" rx="16" ry="14" fill="#b8860b"/></g>'+
rows+
'<circle class="glow" cx="366" cy="376" r="130" fill="url(#ig)"/>'+
'<circle class="ring" cx="366" cy="376" r="74" style="--d:2.4s"/><circle class="ring" cx="366" cy="376" r="74" style="--d:2.75s"/><circle class="ring" cx="366" cy="376" r="74" style="--d:3.1s"/>'+
'<g class="badge"><circle cx="366" cy="376" r="74" fill="#fff"/><circle cx="366" cy="376" r="64" fill="#22c55e"/><path class="tick" d="M339 377 L360 398 L395 355" fill="none" stroke="#fff" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/></g></svg>';
var el=document.createElement('div');el.id='intro';
var bg='<div class="bgl">',cc=['#ff7f7f','#72d6c1','#ffd36e'];
for(var k=0;k<30;k++){var z=6+Math.random()*16;bg+='<i class="sp" style="left:'+(Math.random()*96)+'%;top:'+(Math.random()*96)+'%;width:'+z+'px;height:'+z+'px;--t:'+(.8+Math.random()*1.8).toFixed(2)+'s;--w:-'+(Math.random()*2).toFixed(2)+'s"></i>'}
for(var k=0;k<9;k++){var z=6+Math.random()*6;bg+='<i class="dt" style="left:'+(Math.random()*96)+'%;top:'+(Math.random()*96)+'%;width:'+z+'px;height:'+z+'px;background:'+cc[k%3]+'"></i>'}
bg+='</div>';
el.innerHTML=bg+svg+'<div class="tw"><span class="tt">Attendance</span><div class="beam"></div></div>';
document.body.appendChild(el);
var done=false;
function end(){if(done)return;done=true;el.style.opacity='0';setTimeout(function(){el.remove();st.remove()},1500)}
setTimeout(end,7300);
el.addEventListener('click',end);
})();
