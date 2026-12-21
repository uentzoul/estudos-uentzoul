/* Gravuras originais do Laboratório. Coordenadas estáveis em cada visita. */
(()=>{
'use strict';
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const svg=(view,body,align='xMidYMid')=>`<svg viewBox="0 0 ${view}" preserveAspectRatio="${align} slice" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const color=(id,stops,direction='vertical')=>{
 const radial=direction==='radial', kind=radial?'radialGradient':'linearGradient',axis=radial?'':direction==='vertical'?'x2="0" y2="1"':direction==='horizontal'?'':'x2="1" y2="1"';
 return `<${kind} id="la-${id}" ${axis}>${stops.split(' ').map((s,i,a)=>`<stop offset="${i/(a.length-1)}" stop-color="#${s.split('/')[0]}" stop-opacity="${s.split('/')[1]||1}"/>`).join('')}</${kind}>`;
};
const fill=id=>'url(#la-'+id+')';
function atencao(){
 let seed=195;const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 const n=a=>Math.round(rand()*a);
 const tree=(x,y,h,c)=>`<path fill="${c}" transform="translate(${x} ${y}) scale(${(h/100).toFixed(2)})" d="M0-100l-4 21 2-1-7 12 5-1-9 15 6-2-9 14 6-1-10 15 9-2-13 15 10-2-12 14 24-4v9h4v-9l22 3-12-13 9 2-11-16 10 3-13-18 8 2-11-16 8 2-9-14 5 2-6-12 3 2Z"/>`;
 const coast=(start,end,height,y,c,step)=>`<path fill="${c}" d="M${start} ${y-height} Q${start+(end-start)*.57} ${y-height*.13} ${end} ${y} H${start}Z"/>${many(step,i=>{const t=i/step;return tree(Math.round(start+(end-start)*t),y-Math.floor(height*(1-t)**1.88)+3,Math.round((.25+rand())*(1-t)*height+5),c)})}`;
 const birds=[[683,158,1.08,-7],[714,103,.55,9],[790,186,.48,-4],[945,126,.48,14],[1003,178,.34,-4],[735,210,.33,-21],[836,104,.27,-13],[1076,99,.37,15],[671,197,.25,-12]];
 return svg('1200 400',`<defs>
 ${color('night','111d42 464980 a27699 f8ac88 ed9781')}
 ${color('mist','fff9b9/.9 ffcd8b/.47 f89887/.15 f6ac7b/0','radial')}
 ${color('water','ffc095 d4848c 6f608d 313968 132040')}
 ${color('shimmer','fff7b5/.95 ffd288/.56 ffa274/0')}
 ${color('sun','fffdf2 fffac4 ffc388')}
 ${color('far','705780 955a85 d68796')}
 ${color('near','333465 554775')}
 <path id="la-swallow" d="M41-10Q29-15 21-9C3-26-17-33-43-28C-27-25-14-15-9-6Q-22-6-31-1L-62-6L-40 4L-57 17L-27 6Q-9 12 7 7C-2 16-13 27-26 30Q3 31 22 1Q32-1 35-8Z"/>
 </defs><path fill="${fill('night')}" d="M0 0h1200v300H0z"/>
 ${many(95,()=>`<circle cx="${360+n(840)}" cy="${n(175)}" r="${.45+rand().toFixed(2)*.95}" fill="#fff7d9" opacity=".${2+n(6)}"/>`)}
 <ellipse cx="895" cy="201" rx="368" ry="284" fill="${fill('mist')}"/>
 <circle cx="896" cy="154" r="90" fill="none" stroke="#fff1ba" opacity=".3"/>
 <circle cx="896" cy="154" r="78" fill="${fill('sun')}"/>
 <g fill="#ffddb6" opacity=".6"><path d="M738 200q36-4 64-4l9-3 68-1 13 3 70 4zM962 156l174-11-64 8 13 1zM462 133l110-4 10-4 53 1 74 8zM1012 74l71-4 25-4 98 1v5z"/><path d="M531 229l109-11 129 2 19 4 82 3zM982 209l192-14 32 5v11z"/></g>
 <path d="M0 205L420 132L535 201 567 196 603 209 637 203 706 232 775 218 789 222 823 212 889 239 914 231 962 242 1049 189 1081 201 1152 160 1200 170V280H0Z" fill="${fill('far')}"/>
 <path d="M0 120L370 109 477 140 524 174 551 176 592 199 653 220 691 242 737 246 812 276H0ZM1200 180L1154 165 1095 202 1052 210 977 253 934 263 895 275H1200Z" fill="${fill('near')}"/>
 <path d="M0 268H1200V400H0Z" fill="${fill('water')}"/>
 <path d="M845 268h102l48 131H785z" fill="${fill('shimmer')}"/>
 <g data-lake>${many(132,()=>{let y=n(130),x=n(790)+438;return `<path d="M${x} ${y+268}h${n(65)+8}" stroke="${rand()>.48?'#534171':'#ffe4ad'}" opacity=".${n(4)+1}" stroke-width="${1+Math.floor(y/55)}"/>`})}
 ${many(39,()=>`<rect x="${818+n(116)}" y="${268+n(83)}" width="${5+n(60)}" height="2" rx="1" fill="#fff5bb" opacity=".${3+n(6)}"/>`)}</g>
 ${coast(450,800,55,279,'#302950',75)}${coast(1204,953,81,284,'#282444',72)}
 ${coast(1208,1045,89,320,'#191d3a',42)}
 <path d="M0 164L439 219 549 274 612 281 648 321 715 343 795 400H0ZM1200 254L1182 283 1130 320 1094 336 1036 370 969 400H1200Z" fill="#11192e"/>
 ${many(44,i=>tree(411+6*i,270+Math.floor(i*1.74),27+n(125-i*2),'#11192e'))}
 ${tree(1176,333,207,'#11192e')}${tree(1150,354,145,'#11192e')}${tree(1101,366,77,'#11192e')}
 ${birds.map(([x,y,s,r],i)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><g data-flier><use href="#la-swallow" fill="${[0,1,2,7].includes(i)?'#fff5db':'#20203a'}"/><path d="M20-7Q9 0-24 4L-2 6 15 2Z" opacity=".55" fill="${i<=2?'#c68677':'#141427'}"/></g></g>`).join('')}`,'xMaxYMid');
}
function motion(host,reduced){
 if(reduced||!host.animate)return;
 const sky=host.querySelector('.lab-land');
 const list=Array.from(sky.querySelectorAll('[data-flier]'),(bird,i)=>bird.animate([
  {transform:'translate(0,0)'},{transform:'translate(15px,-10px) rotate(-5deg)'},{transform:'translate(29px,5px) rotate(4deg)'}],
  {duration:5100+i*337,delay:-1250*i,iterations:Infinity,direction:'alternate',easing:'ease-in-out'}));
 list.push(sky.querySelector('[data-lake]').animate([{opacity:.6,transform:'translateX(-6px)'},{opacity:1,transform:'translateX(5px)'}],{duration:3400,direction:'alternate',iterations:Infinity,easing:'ease-in-out'}));
 const observer=typeof IntersectionObserver!=='undefined'&&new IntersectionObserver(([e])=>list.forEach(x=>e.isIntersecting?x.play():x.pause()));
 if(observer)observer.observe(sky);
 return ()=>{if(observer)observer.disconnect();list.forEach(x=>x.cancel())};
}
const poster=(id,colors,body,defs='')=>svg('480 220',`<defs>${color(id,colors,'diagonal')}${defs}</defs>
 <path d="M0 0h480v220H0z" fill="${fill(id)}"/>${body}`);
const star=(x,y,r=1)=>`<path transform="translate(${x} ${y}) scale(${r})" fill="#fffad0" d="M0-12Q1-1 9 0Q1 1 0 12Q-1 1-9 0Q-1-1 0-12"/>`;
function stroop(){
 return poster('ink','331738 934054 ff9d73',`<path d="M0 15L258 0 0 158ZM480 220H195L480 61Z" fill="#281635" opacity=".32"/>
 <g transform="rotate(-11 240 110)">${['#30294a','#6386ce','#64d5bc','#ffbd60','#e75253','#fff0ce'].map((c,i)=>`<g transform="translate(${66+i*11} ${96-i*11})"><rect width="281" height="120" rx="7" y="4" fill="#281830" opacity=".42"/><rect width="281" height="118" rx="6" fill="${c}"/></g>`).join('')}
 <g transform="translate(121 41)"><rect x="7" y="7" width="267" height="104" rx="3" fill="none" stroke="#bc714f"/>
 <g font-family="Georgia,serif" text-anchor="middle" font-weight="bold" font-size="82" letter-spacing="-3"><text x="141" y="90" fill="#ebb994">AZUL</text><text x="138" y="87" fill="#d83249">AZUL</text></g>
 <path d="M14 24V14h10M257 14h10v10M14 94v10h10m233 0h10V94" fill="none" stroke="#9e624e" stroke-width="2"/></g></g>${star(77,47)}${star(413,148,1.4)}${star(433,125,.65)}`);
}
function pavlov(){
 return poster('room','151e39 3a5273 e8a264',`<path fill="#17243d" d="M32 220V104a109 109 0 1 1 218 0v116Z"/>
 <circle cx="141" cy="117" r="99" fill="#435683"/><circle cx="141" cy="117" r="99" fill="none" stroke="#d09861" stroke-width="3"/>
 <path d="M79 38v144m61-168v110M45 116h200" stroke="#17243d" stroke-width="8"/>
 <path d="M0 172l119-26 42 9 70-3 249-18v87H0Z" fill="#192639"/>
 <path d="M87 220Q123 144 173 130L263 172L263 221" fill="${fill('fur')}"/>
 <path d="M104 220q34-64 66-57l49 28-22 29" fill="#eb9135"/>
 <path d="M128 107Q119 43 193 41Q215 40 230 28L222 43Q256 36 275 66L290 91L327 101Q332 145 289 153L256 159L239 198L140 170Z" fill="${fill('fur')}"/>
 <path d="M152 59Q109 40 97 106T113 166Q150 171 161 111Q174 62 152 59Z" fill="${fill('ear')}"/>
 <path d="M109 125Q120 66 146 64Q119 85 109 125" fill="#efa75f"/>
 <path d="M212 204L221 168Q217 144 239 127Q268 109 271 82L286 92L330 102Q328 153 284 155L259 160L249 220H221Z" fill="#fff1cd"/>
 <path d="M288 137Q285 164 266 160Q254 158 260 135" fill="#d65463"/><path d="M274 141l-3 10" stroke="#873449" stroke-width="3"/>
 <path d="M250 127Q267 149 306 133" stroke="#401d29" stroke-width="4" fill="none" stroke-linecap="round"/>
 <ellipse cx="235" cy="97" rx="16" ry="20" fill="#fffae0"/><ellipse cx="239" cy="97" rx="13" ry="16" fill="#271e2d"/><circle cx="244" cy="90" r="5" fill="white"/>
 <path d="M214 72Q224 58 236 66" stroke="#fff0da" stroke-linecap="round" stroke-width="6" fill="none"/><path d="M310 97Q350 95 324 119Q316 122 307 105Z" fill="#251829"/>
 <path d="M143 157Q220 189 266 158L261 177Q206 207 136 173Z" fill="#117a75" stroke="#154245" stroke-width="3"/><circle cx="249" cy="188" r="14" fill="#ffc067" stroke="#b86326" stroke-width="4"/>
 <g transform="translate(356 72) rotate(11)"><path d="M0-89V-28" stroke="#293244" stroke-width="5"/>
 <circle cy="-22" r="8" stroke="#ffda86" stroke-width="5" fill="none"/><circle cy="26" r="8" fill="#e8a34a" stroke="#784627" stroke-width="3"/>
 <path d="M-30 21Q-21 17-20-2C-17-29 17-29 20-2Q21 17 30 21Z" fill="${fill('bell')}"/>
 <rect x="-31" y="17" rx="4" width="62" height="9" fill="#ffd68b" stroke="#934921" stroke-width="2"/>
 <path d="M-37 3q-6 6-4 17M37 3q6 6 4 17" fill="none" stroke="#ffe89f" stroke-linecap="round" stroke-width="3"/></g>
 ${star(399,124)}${star(82,90,.66)}${star(315,35,.54)}`,
 color('fur','fff2b0 fbb453 e38726','diagonal')+color('ear','e78231 ad491c 562529','diagonal')+color('bell','9d481b ffdd89 e6963e 95451d','horizontal'));
}
function asch(){
 const faces=many(5,i=>`<g transform="translate(${43+i*98} ${[184,176,191,171,177][i]}) scale(${i>2?-1:1} 1)">
 <path d="M-58 54Q-53 17-14 13V4L-24-21C-35-54 14-59 17-31L25-19 20-18 18-8 9-6 11 13Q48 19 56 53" fill="${i%2?'#192542':'#111932'}"/>
 <path d="M-17-41Q14-58 17-31L25-19 20-18 18-8 9-6 17-10 18-20 22-20 15-31Q10-47-17-41" fill="#ffa678"/>
 </g>`);
 return poster('forum','101632 51658e dca586',`<path d="M0 220L124 0H376L480 195" fill="#ffddb1" opacity=".14"/>
 <g stroke="#c8e1dd" stroke-opacity=".3" fill="none">${many(8,i=>`<path d="M0 ${27*i}H480"/>`)}${many(10,i=>`<path d="M${25+i*48} 0V220"/>`)}</g>
 <rect x="88" y="26" width="86" height="126" rx="5" fill="#121d34"/><rect x="187" y="26" width="199" height="126" rx="5" fill="#121d34"/>
 <g transform="translate(0 -7)" stroke="#fbddb0"><rect x="88" y="26" width="86" height="126" rx="5" fill="#ebd6ac"/><rect x="187" y="26" width="199" height="126" rx="5" fill="#273657"/>
 <path d="M131 134V57" stroke="#273657" stroke-width="8"/><path d="M233 134V83M286 134V57M339 134V40" stroke-width="8"/></g>${faces}`);
}
function piaget(){
 const glass=(x,y,w,h,z)=>`<g transform="translate(${x} ${y})">
 <ellipse cy="${h+3}" rx="${w*.6}" ry="9" fill="#08263e" opacity=".6"/>
 <path d="M-${w/2} 0v${h}a${w/2} 12 0 0 0 ${w} 0V0" fill="${fill('glass')}" stroke="#cffffe" stroke-width="2"/>
 <path d="M-${w/2-4} ${h-z-4}v${z}a${w/2-4} 10 0 0 0 ${w-8} 0v-${z}" fill="${fill('sea')}"/>
 <ellipse cy="${h-z-4}" rx="${w/2-4}" ry="9" fill="#7dffe9" stroke="#dafff9" stroke-width="2"/>
 <ellipse rx="${w/2}" ry="12" fill="#18344a" fill-opacity=".4" stroke="#dffdf5" stroke-width="2"/>
 <path d="M-${w/2-10} 12v${h-18}" stroke="white" stroke-width="5" opacity=".55" stroke-linecap="round"/>
 ${many(7,i=>`<path d="M${w/2-4} ${h-i*14-8}h-${i%2?9:16}" stroke="#fffde4" stroke-width="2"/>`)}</g>`;
 return poster('waterlab','121c37 226075 52b5aa',`<circle cx="234" cy="116" r="152" fill="#ffc586"/>
 <circle cx="234" cy="116" r="170" fill="none" stroke="#ffeabc" opacity=".65"/>
 <path d="M0 105L480 59V220H0" fill="#155568" opacity=".49"/>
 <ellipse cx="236" cy="203" rx="214" ry="46" fill="#104457"/>
 <ellipse cx="236" cy="195" rx="214" ry="43" fill="#358785" stroke="#95e6d4"/>
 ${glass(174,48,83,128,96)}${glass(309,76,126,104,40)}${star(85,105)}${star(238,45,.75)}${star(395,142,.9)}`,color('glass','548595 b2eae9/0.6 184968/0.45 b4e0df/.88','horizontal')+color('sea','1bb7b7 095579 37939a','diagonal'));
}
function skinner(){
 const cog=(x,y,r,teeth)=>`<g transform="translate(${x} ${y}) scale(${r/50})" fill="none" stroke="${fill('gear')}"><circle r="46" stroke-width="12"/><circle r="54" stroke-width="13" stroke-dasharray="${169.65/teeth} ${169.65/teeth}"/><circle r="11" stroke-width="5"/>${many(6,i=>`<path d="M0 12v31" transform="rotate(${i*60})" stroke-width="7"/>`)}</g>`;
 return poster('clock','091a2d 215456 906437',`<g opacity=".46">${cog(15,96,83,30)}${cog(98,198,43,20)}${cog(415,198,78,28)}</g>
 <g fill="none" stroke="#ffcc87" opacity=".6"><circle cx="246" cy="123" r="111"/><circle cx="246" cy="123" r="115" stroke-dasharray="1 7" stroke-width="4"/></g>
 <path d="M222 159l5 29 14 6m21-42 4 36 14 6" stroke="#df8f3f" stroke-width="6" fill="none"/>
 <path d="M100 187L151 144Q175 107 238 88C271 75 244 28 291 33Q321 33 317 63Q302 77 309 106C320 166 262 195 194 158Q165 189 100 187Z" fill="${fill('neck')}" stroke="#fac777" stroke-width="2"/>
 <g fill="none" stroke="#ffdf8f"><path d="M256 70q24 18 52 12m-52-6q26 20 52 12M237 98q7 33 74 21M235 105q10 33 76 22"/></g>
 <path d="M279 133Q246 76 188 119L137 158Q245 171 279 133Z" fill="#133547" stroke="#edac56" stroke-width="3"/>
 <path d="M217 122L153 151 212 138 189 154 227 143" fill="#6cc9c4"/>
 <circle cx="295" cy="55" r="10" fill="#091a2d" stroke="#ffc66a" stroke-width="4"/><circle cx="298" cy="52" r="3" fill="#fffadb"/>
 <path d="M316 55Q335 57 341 72L311 66Z" fill="#ffcb6c"/>
 ${cog(233,132,26,14)}<rect x="146" y="190" rx="6" width="197" height="11" fill="${fill('gear')}"/>
 ${star(167,64)}${star(333,99,.8)}${star(115,118,.62)}`,color('gear','ad5926 ffd885 af7233 ffd385','diagonal')+color('neck','499a9c 80eacc 107484 163f62 092741 3d918e','diagonal'));
}
function milgram(){
 return poster('office','251630 634578 dc8a7d',`<path d="M0 220L160 0H376L480 129V220" fill="#ffbd98" opacity=".15"/>
 <rect x="57" y="36" width="363" height="182" rx="18" fill="#130d22"/>
 <rect x="57" y="26" width="363" height="171" rx="16" fill="${fill('panel')}" stroke="#ebba87" stroke-width="3"/>
 ${[75,402].map(x=>[44,179].map(y=>`<circle cx="${x}" cy="${y}" r="5" fill="#f0bc8b"/><path d="M${x-3} ${y-3}l6 6" stroke="#301f2a" stroke-width="2"/>`).join('')).join('')}
 <path d="M111 142V85Q238-3 365 85V142Z" fill="#ffdfac" stroke="#160f23" stroke-width="6"/>
 <g transform="translate(238 182)">${many(31,i=>`<path transform="rotate(${i*3-45})" d="M0-129v${i%5?8:16}" stroke="${i<24?'#452940':'#b13436'}" stroke-width="${i%5?2:4}"/>`)}
 <path d="M-94-92A131 131 0 0 1 94-92" fill="none" stroke="#8d6157"/>
 <path d="M27-125L-12-39H-20Z" fill="#bd3d37"/></g>
 <rect x="128" y="158" width="218" height="23" fill="#20192a" rx="6"/>
 ${many(8,i=>`<circle cx="${148+i*25}" cy="169" r="6" fill="${i>4?'#76566b':'#ff9956'}" stroke="#c29479"/>`)}`,color('panel','826181 473956 362337','diagonal'));
}
window.PsicoLabArt=Object.freeze({atencao,stroop,asch,pavlov,skinner,piaget,milgram,motion});
})();
