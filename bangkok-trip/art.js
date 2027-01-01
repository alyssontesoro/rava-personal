/* Pastel landmark illustrations, drawn in code. Every scene uses one palette and one set of shapes, on a 400 x 132 canvas with the ground near y=108. */
window.ART=(()=>{
const C={sky:'#cfe6f5',mint:'#d3eede',peach:'#fcdfc8',apricot:'#f9cdaa',lilac:'#e0d7f3',butter:'#fbecb8',rose:'#f8d2d8',sage:'#bfdcbb',teal:'#a9dad4',sand:'#f3e5cd',coral:'#f2aa9b',gold:'#f1cf7c',plum:'#9a8ac0',deep:'#6d7ba6',pine:'#86b89f',terra:'#dc9f7e',cream:'#fffaf0',blue:'#a4cdea',night:'#cbc8ef',wood:'#c9a27e',leaf:'#9ccaa4'};
const n=v=>Math.round(v*10)/10;
const R=(x,y,w,h,f,r,o)=>`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"${r?` rx="${r}"`:''} fill="${f}"${o?` opacity="${o}"`:''}/>`;
const Ci=(x,y,r,f,o)=>`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${f}"${o?` opacity="${o}"`:''}/>`;
const El=(x,y,rx,ry,f,o)=>`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${f}"${o?` opacity="${o}"`:''}/>`;
const Pa=(d,f,o)=>`<path d="${d}" fill="${f}"${o?` opacity="${o}"`:''}/>`;
const Li=(d,s,w,o)=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w||2}" stroke-linecap="round" stroke-linejoin="round"${o?` opacity="${o}"`:''}/>`;
const G=(t,s)=>`<g transform="${t}">${s}</g>`;
const bg=c=>R(0,0,400,132,c);
const sun=(x,y,r,c)=>Ci(x,y,r*1.8,c,.4)+Ci(x,y,r,c);
const cloud=(x,y,s,c,o)=>{s=s||1;c=c||C.cream;return `<g opacity="${o||.9}">`+El(x,y,22*s,6.5*s,c)+El(x-8*s,y-5*s,10*s,7*s,c)+El(x+7*s,y-7*s,12*s,9*s,c)+`</g>`};
const ground=(c,y)=>R(0,y||108,400,132-(y||108),c);
const hill=(c,y,a)=>Pa(`M0 ${y} Q100 ${y-a} 200 ${y} T400 ${y} V132 H0Z`,c);
const water=(c,y,hi)=>R(0,y,400,132-y,c)+[[36,7,26],[128,13,18],[228,6,30],[318,14,22],[84,20,14],[278,21,16],[180,19,12]].map(([x,d,w])=>y+d<130?Li(`M${x} ${y+d}h${w}`,hi||C.cream,1.6,.75):'').join('');
const tree=(x,b,s,c)=>R(x-1.5*s,b-10*s,3*s,10*s,C.wood)+Ci(x,b-15*s,8*s,c)+Ci(x-5.5*s,b-10*s,5.5*s,c)+Ci(x+5.5*s,b-10*s,5.5*s,c);
const palm=(x,b,h,c)=>Li(`M${x} ${b} Q${x+5} ${b-h/2} ${x+2} ${b-h}`,C.wood,3)+[[-18,0],[-13,-9],[0,-13],[13,-9],[18,0]].map(([dx,dy])=>Li(`M${x+2} ${b-h} Q${x+2+dx*.5} ${b-h+dy-5} ${x+2+dx} ${b-h+dy+7}`,c||C.pine,3)).join('');
const skyline=(b,c,seed,o)=>{let s='',x=-4,i=seed||1;while(x<400){const w=13+((i*37)%17),h=12+((i*53)%32);s+=R(x,b-h,w,h,c,1.5,o);x+=w+2;i++}return s};
const chedi=(x,b,h,c,c2)=>{const w=h*.6;return R(x-w/2,b-h*.1,w,h*.1,c2)+R(x-w*.42,b-h*.19,w*.84,h*.09,c)+R(x-w*.34,b-h*.27,w*.68,h*.08,c2)+
  Pa(`M${n(x-w*.3)} ${n(b-h*.27)} C${n(x-w*.3)} ${n(b-h*.52)} ${n(x-w*.1)} ${n(b-h*.56)} ${n(x-w*.07)} ${n(b-h*.64)} L${n(x+w*.07)} ${n(b-h*.64)} C${n(x+w*.1)} ${n(b-h*.56)} ${n(x+w*.3)} ${n(b-h*.52)} ${n(x+w*.3)} ${n(b-h*.27)}Z`,c)+
  R(x-w*.09,b-h*.69,w*.18,h*.05,c2)+Pa(`M${n(x-w*.07)} ${n(b-h*.69)} L${x} ${n(b-h)} L${n(x+w*.07)} ${n(b-h*.69)}Z`,c)};
const prang=(x,b,h,c,c2,c3)=>{const w=h*.52;let s=Pa(`M${n(x-w/2)} ${b} L${n(x-w*.37)} ${n(b-h*.16)} L${n(x+w*.37)} ${n(b-h*.16)} L${n(x+w/2)} ${b}Z`,c2);
  for(let i=0;i<6;i++){const y0=b-h*.16-i*h*.1,ww=w*(.35-i*.043);s+=R(x-ww,y0-h*.1,ww*2,h*.1+.5,i%2?c2:c,1.5)+R(x-ww-1.5,y0-h*.1,ww*2+3,1.8,c3||C.cream,0,.85)}
  const yt=b-h*.76;return s+Pa(`M${n(x-w*.09)} ${n(yt)} Q${n(x-w*.13)} ${n(yt-h*.12)} ${x} ${n(b-h)} Q${n(x+w*.13)} ${n(yt-h*.12)} ${n(x+w*.09)} ${n(yt)}Z`,c)};
const hall=(x,b,w,h,wall,r1,r2,trim)=>{trim=trim||C.gold;let s=R(x-w*.36,b-h*.42,w*.72,h*.42,wall);
  for(let i=0;i<4;i++)s+=R(x-w*.31+i*w*.205-1.5,b-h*.42,3,h*.42,C.cream,0,.85);
  s+=Pa(`M${n(x-w*.07)} ${b} v-${n(h*.2)} q${n(w*.07)} -${n(h*.12)} ${n(w*.14)} 0 v${n(h*.2)}Z`,r2);
  [[.5,.42,.78,r1],[.4,.5,.9,r2],[.29,.58,1,r1]].forEach(([hw,y0,y1,f])=>{s+=Pa(`M${n(x-w*hw)} ${n(b-h*y0)} L${x} ${n(b-h*y1)} L${n(x+w*hw)} ${n(b-h*y0)}Z`,f)});
  return s+Li(`M${x} ${n(b-h)} q1 -${n(h*.07)} 5 -${n(h*.1)}`,trim,2)+Li(`M${n(x-w*.5)} ${n(b-h*.42)} q-5 -2 -6 -8`,trim,2)+Li(`M${n(x+w*.5)} ${n(b-h*.42)} q5 -2 6 -8`,trim,2)};
const tower=(x,b,w,h,c,win,cols,rows)=>{cols=cols||3;rows=rows||6;let s=R(x-w/2,b-h,w,h,c,2);const gw=w/(cols*2+1),gh=h/(rows*2+1);for(let r=0;r<rows;r++)for(let k=0;k<cols;k++)s+=R(x-w/2+gw*(1+2*k),b-h+gh*(1+2*r),gw,gh,win||C.cream,0,.65);return s};
const stall=(x,b,w,c1,c2,h)=>{h=h||34;c2=c2||C.cream;let s=R(x+2,b-h,2,h,C.wood)+R(x+w-4,b-h,2,h,C.wood)+R(x,b-h*.36,w,h*.36,C.sand,2);const k=Math.max(3,Math.round(w/9)),sw=w/k;for(let i=0;i<k;i++)s+=Pa(`M${n(x+i*sw)} ${n(b-h)} h${n(sw)} v8 q-${n(sw/2)} 6 -${n(sw)} 0Z`,i%2?c2:c1);return s};
const boat=(x,y,w,hull,roof)=>Pa(`M${x} ${y} L${n(x+w*.1)} ${y+8} H${n(x+w*.84)} Q${n(x+w)} ${y+6} ${n(x+w*1.03)} ${y-8} Q${n(x+w*.93)} ${y} ${n(x+w*.8)} ${y}Z`,hull)+(roof?R(x+w*.2,y-13,w*.5,3.6,roof,1.8)+R(x+w*.25,y-10,1.6,10,C.wood)+R(x+w*.64,y-10,1.6,10,C.wood):'');
const tuk=(x,b,s,c,c2)=>G(`translate(${x} ${b}) scale(${s})`,Pa('M0 -5 v-9 q0 -3 3 -3 h15 l7 7 h5 q2 0 2 2 v3Z',c)+R(-1,-25,23,3.4,c2,1.7)+R(1,-22,1.6,6,c2)+R(18,-22,1.6,6,c2)+R(5,-15,8,5,C.cream,1,.8)+Ci(5,-3,3.4,C.deep)+Ci(5,-3,1.3,C.cream)+Ci(25,-3,3.4,C.deep)+Ci(25,-3,1.3,C.cream));
const lights=(x1,x2,y,sag,cols)=>{let s=Li(`M${x1} ${y} Q${(x1+x2)/2} ${y+sag*2} ${x2} ${y}`,C.wood,1,.8);const k=Math.round((x2-x1)/16);for(let i=1;i<k;i++){const t=i/k,xx=x1+(x2-x1)*t,yy=y+sag*2*2*t*(1-t);s+=Ci(xx,yy+2.5,2.3,cols[i%cols.length])}return s};
const lantern=(x,y,c,s)=>{s=s||1;return Li(`M${x} ${y-9*s} v${4*s}`,C.wood,1)+El(x,y,5.5*s,6.5*s,c)+R(x-2.4*s,y-7.4*s,4.8*s,1.8*s,C.gold)+R(x-2.4*s,y+5.6*s,4.8*s,1.8*s,C.gold)+Li(`M${x} ${y+7*s} v${5*s}`,C.gold,1.2)};
const shop=(x,b,w,h,c,aw)=>R(x,b-h,w,h,c,2)+R(x-2,b-h-3,w+4,4,C.cream,2,.9)+[0,1].map(r=>[0,1].map(k=>R(x+w*.14+k*w*.44,b-h+7+r*h*.25,w*.28,h*.16,C.cream,1.5,.85)).join('')).join('')+Pa(`M${x-2} ${n(b-h*.36)} h${w+4} l-3 7 h-${w-2}Z`,aw)+R(x+w*.36,b-h*.22,w*.28,h*.22,C.cream,1.5,.9);
const bag=(x,b,w,h,c,d)=>R(x,b-h,w,h,c,3)+R(x,b-h,w,h*.16,C.cream,3,.45)+Li(`M${n(x+w*.28)} ${b-h} q0 -${n(h*.32)} ${n(w*.22)} -${n(h*.32)} q${n(w*.22)} 0 ${n(w*.22)} ${n(h*.32)}`,d,2.2);
const spark=(x,y,s,c)=>Pa(`M${x} ${y-4*s} q${.8*s} ${3.2*s} ${4*s} ${4*s} q-${3.2*s} ${.8*s} -${4*s} ${4*s} q-${.8*s} -${3.2*s} -${4*s} -${4*s} q${3.2*s} -${.8*s} ${4*s} -${4*s}Z`,c||C.cream);
const bts=(y,c,tc)=>R(0,y,400,5,c)+[40,140,240,340].map(x=>R(x-3,y+5,6,108-y-5,c)+R(x-9,y+3,18,4,c,2)).join('')+R(96,y-15,150,15,tc||C.cream,5)+R(96,y-6,150,2.4,C.coral)+[0,1,2,3,4,5,6,7].map(i=>R(104+i*18,y-12,11,5,C.blue,1.5)).join('');
const steam=(x,y,c)=>Li(`M${x} ${y} q-4 -5 0 -10 q4 -5 0 -10`,c||C.cream,2,.8)+Li(`M${x+8} ${y+2} q-4 -5 0 -10 q4 -4 0 -9`,c||C.cream,2,.6);
const vendor=(x,y,c)=>Ci(x,y-9,3.4,C.peach)+Pa(`M${x-5} ${y} q0 -7 5 -7 q5 0 5 7Z`,c)+Pa(`M${x-8} ${y-9} L${x} ${y-16} L${x+8} ${y-9}Z`,C.sand);
const flower=(x,y,s)=>[0,72,144,216,288].map(a=>G(`rotate(${a} ${x} ${y})`,El(x,y-4.2*s,2.6*s,4.4*s,C.cream))).join('')+Ci(x,y,2*s,C.gold);
const S={
home:()=>bg(C.peach)+sun(338,30,12,C.butter)+cloud(96,26,1)+cloud(250,18,.7)+skyline(108,'#f6cfb8',4)+ground(C.sand)+shop(34,108,54,60,C.rose,C.coral)+shop(92,108,54,70,C.mint,C.pine)+shop(150,108,62,82,C.butter,C.terra)+shop(216,108,54,66,C.lilac,C.plum)+shop(274,108,54,74,C.teal,C.deep)+
  Li('M181 26 v-14',C.wood,1.6)+Pa('M181 12 l12 4 l-12 4Z',C.coral)+Pa('M176 52 q5 -7 10 0 q0 6 -5 10 q-5 -4 -5 -10Z',C.coral)+palm(352,108,44)+tuk(300,124,1.25,C.coral,C.deep)+R(0,124,400,8,'#ead9bd'),
dmk:()=>bg(C.sky)+sun(56,30,11,C.butter)+cloud(120,70,1.1)+cloud(300,30,1)+cloud(356,76,.8)+hill(C.sage,112,6)+R(0,116,400,16,'#d9dfe6')+[20,80,140,200,260,320,380].map(x=>R(x,122,26,2.4,C.cream)).join('')+
  R(44,62,8,52,C.cream)+Pa('M34 62 h28 l-5 -13 h-18Z',C.teal)+R(36,46,24,4,C.deep,2)+Li('M48 46 v-9',C.deep,1.6)+
  G('translate(216 56) rotate(-14) scale(1.25)',Pa('M-42 0 Q-42 -7 -32 -7 H22 Q40 -6 46 0 Q40 6 22 7 H-32 Q-42 7 -42 0Z',C.cream)+Pa('M-4 3 L-22 25 H-11 L12 4Z',C.coral)+Pa('M-6 -5 L-18 -21 H-10 L8 -6Z',C.coral,.75)+Pa('M-40 -4 L-50 -21 H-41 L-28 -6Z',C.coral)+[0,1,2,3,4,5].map(i=>R(-20+i*8.5,-3.4,4.6,3,C.blue,1)).join('')+Pa('M30 -4 q9 1 13 4 h-13Z',C.blue)),
icon:()=>bg(C.apricot)+sun(70,70,15,C.butter)+cloud(200,22,.9,C.cream,.7)+skyline(92,'#f3b995',2)+tower(262,92,22,78,C.plum,C.cream,2,9)+tower(318,92,20,64,C.deep,C.cream,2,8)+
  Pa('M120 92 L132 52 L176 40 L238 50 L252 92Z',C.teal)+Pa('M132 52 L176 40 L168 92 L120 92Z',C.blue)+Pa('M176 40 L238 50 L210 92 L168 92Z',C.cream,.45)+Li('M132 52 L252 92 M176 40 L168 92 M238 50 L210 92 M146 48 L140 92',C.cream,1.2,.8)+
  water(C.blue,92)+[150,176,202,228].map((x,i)=>Li(`M${x} 100 q-7 -${22+i%2*10} -16 -2`,C.cream,2,.9)+Li(`M${x} 100 q7 -${22+i%2*10} 16 -2`,C.cream,2,.9)).join('')+boat(40,112,60,C.coral,C.cream)+boat(310,118,50,C.plum,C.butter),
palace:()=>bg(C.sky)+cloud(70,24,1)+cloud(330,30,.8)+tree(24,100,1.2,C.leaf)+tree(382,100,1.1,C.leaf)+chedi(84,100,72,C.gold,'#e9bd5f')+hall(196,100,132,88,C.cream,C.coral,C.sage)+prang(300,100,66,C.sage,C.gold)+hall(356,100,54,46,C.cream,C.coral,C.teal)+
  R(0,98,400,14,C.cream)+[...Array(20)].map((_,i)=>R(6+i*20,93,10,6,C.cream,1.5)).join('')+R(0,110,400,3,'#eadfca')+ground('#e3edd5',112),
watpho:()=>bg('#fbe3d6')+R(0,0,400,14,C.coral,0,.6)+[22,366].map(x=>R(x,14,12,88,C.coral)+R(x-3,14,18,5,C.gold)+R(x-3,97,18,5,C.gold)).join('')+[70,330].map(x=>Li(`M${x} 14 v16`,C.gold,1.2)+Pa(`M${x-6} 30 h12 l-3 9 h-6Z`,C.butter)).join('')+
  R(34,102,332,12,C.plum,3,.55)+R(44,96,312,8,C.lilac,3)+R(62,78,46,18,C.coral,6)+
  Pa('M96 84 Q98 60 150 56 Q230 50 300 68 Q330 76 338 96 H96Z',C.gold)+Pa('M104 96 Q170 70 338 96Z','#e9bd5f',.7)+R(334,62,15,34,C.gold,5)+[0,1,2].map(i=>Ci(341.5,70+i*9,2.2,C.lilac)).join('')+
  Ci(98,66,16,C.gold)+Pa('M82 64 Q84 46 98 46 Q112 46 114 62 Q98 52 82 64Z','#e0b050')+Pa('M94 47 q4 -12 8 0Z','#e0b050')+Li('M90 68 q4 2.5 8 0',C.terra,1.4)+Li('M96 75 q4 2 7 0',C.terra,1.3)+ground('#f3d9c9',114),
watarun:()=>bg('#f9d8d6')+R(0,0,400,46,C.lilac,0,.55)+sun(200,84,20,C.butter)+cloud(70,30,1,C.cream,.8)+cloud(330,40,.9,C.cream,.8)+prang(112,100,40,C.cream,C.mint,C.coral)+prang(288,100,40,C.cream,C.mint,C.coral)+prang(150,100,56,C.cream,C.teal,C.coral)+prang(250,100,56,C.cream,C.teal,C.coral)+prang(200,100,92,C.cream,C.mint,C.coral)+
  tree(60,100,1,C.leaf)+tree(340,100,1,C.leaf)+R(0,98,400,5,C.sand)+water(C.blue,102)+Pa('M176 103 h48 l-14 26 h-20Z',C.cream,.35)+boat(40,118,52,C.coral,C.butter),
river:()=>bg(C.sky)+sun(330,30,11,C.butter)+cloud(110,26,1)+skyline(84,'#bcd6e6',5)+prang(300,84,40,'#d6e6ee','#c4dbe6')+R(0,82,400,4,C.sage)+water(C.blue,86)+
  R(30,84,86,4,C.wood)+R(36,60,3,26,C.wood)+R(108,60,3,26,C.wood)+Pa('M26 62 h96 l-8 -10 h-80Z',C.teal)+
  Pa('M150 104 L160 114 H330 Q348 112 352 98 Q340 104 326 104Z',C.cream)+R(176,92,120,12,C.butter,2)+[0,1,2,3,4,5].map(i=>R(182+i*19,95,12,6,C.blue,1.5)).join('')+R(170,88,132,4,C.coral,2)+Li('M318 104 v-22',C.wood,1.6)+Pa('M318 82 l14 4.5 l-14 4.5Z',C.coral),
ongang:()=>bg(C.mint)+cloud(320,20,.8)+shop(8,86,46,52,C.rose,C.coral)+shop(58,86,46,62,C.butter,C.terra)+shop(296,86,46,60,C.lilac,C.plum)+shop(346,86,46,50,C.teal,C.deep)+
  R(108,40,184,46,C.sand,2)+Ci(140,62,13,C.coral,.8)+Pa('M160 82 q14 -34 30 0Z',C.teal)+Ci(214,58,9,C.gold)+Pa('M232 82 l14 -26 l14 26Z',C.plum,.7)+Ci(272,66,7,C.rose)+
  R(0,86,400,6,'#eadfca')+water(C.blue,92)+Pa('M104 92 Q200 44 296 92 H280 Q200 60 120 92Z',C.cream)+Li('M106 84 Q200 36 294 84',C.coral,2)+[130,165,200,235,270].map((x,i)=>Li(`M${x} ${[73,63,60,63,73][i]} v${[10,9,8,9,10][i]}`,C.coral,1.6)).join('')+
  lights(10,390,10,5,[C.coral,C.gold,C.cream,C.rose]),
thipsamai:()=>bg(C.butter)+R(0,86,400,46,C.sand)+R(0,86,400,3,'#e6d3b0')+
  Pa('M36 70 Q70 112 120 70Z',C.deep)+Li('M120 70 h22',C.deep,4)+R(56,104,44,5,C.deep,2.5)+Pa('M60 68 q6 -22 14 -6 q4 -20 12 -4 q6 -14 10 10Z',C.coral)+Pa('M70 68 q5 -12 9 -2 q4 -9 8 2Z',C.gold)+steam(58,44,C.cream)+
  El(228,98,78,22,C.cream)+El(228,96,62,16,'#fff')+Pa('M184 96 q0 -16 44 -16 q44 0 44 16 q0 10 -44 10 q-44 0 -44 -10Z',C.gold)+Li('M196 88 l56 16 M212 82 l50 14 M260 84 l-56 18 M244 81 l-52 16',C.cream,1.4,.8)+
  Pa('M276 100 a9 9 0 0 1 18 0Z',C.leaf)+Li('M176 104 q6 -3 12 0 M180 108 q6 -3 12 0',C.cream,1.6)+Li('M150 116 L300 122 M150 121 L300 127',C.wood,2.2)+
  R(338,62,22,44,C.apricot,5)+R(343,52,12,12,C.coral,3)+R(338,78,22,12,C.cream,0,.6),
chatuchak:()=>bg(C.sky)+cloud(66,26,.9)+cloud(330,22,1)+tree(20,108,1.3,C.leaf)+tree(382,108,1.3,C.leaf)+R(189,40,22,68,C.cream)+R(185,36,30,6,C.sand,2)+Pa('M183 36 L200 12 L217 36Z',C.coral)+Ci(200,54,8,C.butter)+Ci(200,54,6,'#fff')+Li('M200 54 v-4 M200 54 h3',C.deep,1.3)+R(194,88,12,20,C.teal,6)+
  stall(36,108,46,C.coral)+stall(88,108,46,C.teal)+stall(138,108,42,C.gold)+stall(220,108,42,C.plum)+stall(268,108,46,C.pine)+stall(320,108,46,C.rose)+
  [...Array(19)].map((_,i)=>Pa(`M${12+i*20} ${i%2?20:17} l6 0 l-3 8Z`,[C.coral,C.gold,C.teal,C.plum][i%4])).join('')+Li('M10 17 Q200 24 390 17',C.wood,.9,.8)+ground(C.sand)+R(0,122,400,10,'#ead9bd'),
union:()=>bg(C.lilac)+R(60,24,280,84,C.cream,4)+R(60,24,280,12,C.plum,4,.7)+[0,1,2,3,4,5].map(i=>R(76+i*44,46,30,24,C.blue,3,.7)+R(76+i*44,78,30,30,C.rose,3,.6)).join('')+R(184,72,32,36,C.plum,3)+ground('#d9cfee')+
  bag(96,126,48,50,C.rose,C.coral)+bag(152,128,58,62,C.mint,C.pine)+bag(222,126,46,46,C.butter,C.terra)+bag(278,128,40,40,C.teal,C.deep)+spark(60,58,1.4)+spark(338,86,1.2)+spark(206,52,1),
siam:()=>bg(C.sky)+cloud(60,22,.9)+cloud(340,26,.8)+R(12,34,110,74,C.lilac,3)+[0,1,2,3].map(i=>R(22+i*25,44,16,54,C.cream,2,.55)).join('')+
  Pa('M140 108 V40 L200 26 L260 40 V108Z',C.teal)+Li('M140 58 L260 58 M140 80 L260 80 M170 33 V108 M200 26 V108 M230 33 V108',C.cream,1.2,.8)+R(276,30,112,78,C.rose,3)+[0,1,2].map(r=>[0,1,2,3].map(k=>R(286+k*25,40+r*20,16,11,C.cream,1.5,.7)).join('')).join('')+
  bts(74,'#d7dce6',C.cream)+tree(70,108,.9,C.leaf)+tree(190,108,.9,C.leaf)+tree(300,108,.9,C.leaf)+ground('#dfe5ea')+R(0,120,400,12,'#d2d9e0'),
yaowarat:()=>bg(C.night)+Ci(338,24,11,C.butter)+Ci(343,21,10,C.night)+spark(60,18,.8)+spark(250,14,.7)+spark(140,30,.6)+
  R(0,26,76,82,C.plum,2,.8)+R(80,40,52,68,C.deep,2,.7)+R(270,36,56,72,C.deep,2,.7)+R(330,22,70,86,C.plum,2,.8)+
  [[14,30,16,52,C.coral],[40,44,16,40,C.gold],[92,48,14,44,C.mint],[112,60,14,34,C.rose],[280,44,14,46,C.gold],[302,56,14,36,C.teal],[342,30,16,54,C.coral],[368,46,16,40,C.butter]].map(([x,y,w,h,c])=>R(x,y,w,h,c,3)+[...Array(Math.floor(h/10))].map((_,i)=>R(x+3.5,y+5+i*10,w-7,2.2,C.cream,1)+R(x+w/2-1.1,y+3.5+i*10,2.2,6,C.cream,1)).join('')).join('')+
  R(160,66,9,42,C.coral)+R(231,66,9,42,C.coral)+Pa('M146 68 Q200 50 254 68 L246 60 Q200 46 154 60Z',C.teal)+Pa('M160 56 Q200 42 240 56 L234 49 Q200 38 166 49Z',C.pine)+R(170,70,60,10,C.gold,2)+
  lantern(150,84,C.coral)+lantern(250,84,C.coral)+lights(76,330,22,4,[C.coral,C.gold,C.cream])+ground('#b9b5e0')+R(286,98,46,14,C.cream,3)+Pa('M282 98 h54 l-6 -9 h-42Z',C.coral)+Ci(294,114,3.4,C.deep)+Ci(324,114,3.4,C.deep)+steam(306,88),
platinum:()=>bg(C.rose)+R(30,18,340,90,C.cream,4,.5)+Li('M46 36 H354',C.wood,2.6)+Li('M60 36 V112 M340 36 V112 M48 112 h24 M328 112 h24',C.wood,2.6)+
  [C.mint,C.butter,C.lilac,C.coral,C.teal,C.peach,C.plum,C.gold].map((c,i)=>{const x=82+i*34;return Li(`M${x} 36 v5 l-7 5 M${x} 41 l7 5`,C.deep,1.3)+(i%2?Pa(`M${x-8} 46 q8 5 16 0 l8 6 l-5 7 l-4 -3 v30 h-14 v-30 l-4 3 l-5 -7Z`,c):Pa(`M${x-6} 46 q6 5 12 0 l2 12 l9 34 h-34 l9 -34Z`,c)+R(x-7,57,14,3,C.cream,1.5,.8))}).join('')+ground('#f3c2ca',112)+spark(40,24,1.1)+spark(366,70,1),
t21:()=>bg(C.sky)+cloud(66,24,1)+cloud(338,20,.8)+hill(C.sage,100,10)+water(C.blue,104)+
  Li('M-4 58 Q50 66 118 24 Q195 100 282 24 Q350 66 404 58',C.coral,2.4)+[146,170,195,220,246].map((x,i)=>Li(`M${x} ${[47,61,66,61,47][i]} V86`,C.coral,1)).join('')+[30,60,88,312,340,370].map((x,i)=>Li(`M${x} ${[62,55,42,42,55,62][i]} V86`,C.coral,1)).join('')+
  [[112,0],[276,0]].map(([x])=>R(x,22,12,88,C.coral,2)+R(x+3,34,6,9,C.sky)+R(x+3,50,6,9,C.sky)+R(x+3,66,6,9,C.sky)).join('')+R(0,84,400,6,C.coral)+
  R(166,92,74,32,'#ee9d8f',5)+R(172,97,62,8,C.cream,2)+R(172,110,62,8,C.cream,2)+[186,200,214].map(x=>R(x,97,2,8,'#ee9d8f')+R(x,110,2,8,'#ee9d8f')).join('')+Ci(182,125,4.5,C.deep)+Ci(224,125,4.5,C.deep)+Ci(182,125,1.8,C.cream)+Ci(224,125,1.8,C.cream),
safari:()=>bg(C.butter)+sun(330,34,14,C.apricot)+cloud(120,24,.9,C.cream,.7)+hill(C.sage,102,10)+hill('#cfe3b8',112,-6)+
  Li('M78 112 Q80 86 74 66 M78 90 Q92 80 98 68',C.wood,3.4)+El(78,62,44,10,C.pine)+El(100,56,22,7,C.leaf)+El(52,57,20,6,C.leaf)+
  [[186,112,1],[262,114,.72]].map(([x,b,s])=>G(`translate(${x} ${b}) scale(${s})`,[-11,-4,8,15].map(dx=>R(dx,-30,3.2,30,C.gold)).join('')+El(3,-34,18,9.5,C.gold)+Pa('M11 -37 L24 -80 L31 -78 L21 -31Z',C.gold)+El(31,-81,8.5,4.8,C.gold)+Li('M26 -85 v-5 M30 -85 v-5',C.terra,1.6)+Ci(34,-82,1,C.deep)+[[-6,-36,2.8],[3,-31,3],[11,-36,2.4],[17,-50,2.3],[21,-63,2],[-3,-39,2],[24,-72,1.6]].map(([a,b2,r])=>Ci(a,b2,r,C.terra)).join('')+Li('M-14 -36 q-6 6 -4 13',C.gold,1.8))).join('')+
  [30,140,230,330,376].map(x=>Li(`M${x} 118 l-3 -7 M${x} 118 v-9 M${x} 118 l3 -7`,C.pine,1.6)).join(''),
pier:()=>bg(C.mint)+cloud(90,20,.9)+skyline(70,'#bfe0cf',7)+R(0,70,400,8,C.sand)+R(0,78,400,4,'#e3d3b6')+water(C.teal,82)+
  R(18,40,3,44,C.wood)+R(112,40,3,44,C.wood)+Pa('M8 42 h116 l-10 -12 h-96Z',C.coral)+R(14,82,114,5,C.wood)+
  Pa('M150 104 L162 116 H350 Q372 114 378 96 Q362 104 346 104Z',C.deep)+R(170,88,170,16,C.cream,2)+[0,1,2,3,4,5,6,7].map(i=>R(176+i*21,91,14,8,C.blue,1.5)).join('')+R(164,84,182,5,C.rose,2.5)+R(170,100,170,4,C.coral)+
  Li('M140 116 q-10 -10 -22 -2 M134 122 q-12 -6 -20 2',C.cream,2,.9),
market:()=>bg(C.peach)+tower(330,108,26,92,'#f6cdb2',C.cream,2,10)+R(324,10,38,8,'#f6cdb2',4)+skyline(108,'#f8d3ba',9)+Li('M14 30 Q200 42 386 30',C.wood,1.2)+
  [C.coral,C.mint,C.butter,C.lilac,C.teal,C.rose,C.cream,C.gold,C.sage].map((c,i)=>{const x=36+i*41,y=34+Math.sin((i+.5)/9*Math.PI)*5;return Pa(`M${x-5} ${n(y)} q5 4 10 0 l9 5 l-4 7 l-4 -2 v17 h-12 v-17 l-4 2 l-4 -7Z`,c)}).join('')+
  stall(20,108,84,C.coral,C.cream,38)+stall(112,108,84,C.teal,C.cream,38)+stall(204,108,84,C.plum,C.cream,38)+stall(296,108,84,C.pine,C.cream,38)+ground(C.sand)+R(0,122,400,10,'#ead9bd'),
goang:()=>bg('#fbe1e5')+[...Array(10)].map((_,i)=>R(i*44,0,22,132,C.rose,0,.35)).join('')+R(0,80,400,52,C.cream)+R(0,80,400,3,'#f0d9c4')+
  El(176,104,84,22,'#fff')+El(176,102,68,16,C.sand,.5)+Pa('M120 100 q0 -26 40 -26 q40 0 40 26Z',C.cream)+Pa('M120 100 q0 -26 40 -26 q40 0 40 26Z','#fff',.6)+
  [0,1,2,3,4].map(i=>Pa(`M${190+i*9} 88 q6 -6 12 0 l2 14 h-12Z`,i%2?C.peach:C.cream)+Li(`M${190+i*9} 88 q6 -6 12 0`,C.gold,1.6)).join('')+[130,142,154].map(x=>Ci(x,110,6,C.leaf)+Ci(x,110,3.4,C.mint)).join('')+
  Pa('M282 84 h64 q0 26 -32 26 q-32 0 -32 -26Z',C.teal)+El(314,84,32,6,C.mint)+steam(306,72,'#fff')+El(366,112,14,6,C.coral)+El(366,111,9,3.4,'#e98a7c')+Li('M40 122 L120 112 M40 127 L120 117',C.wood,2.2),
baiyoke:()=>bg(C.sky)+sun(60,34,12,C.butter)+skyline(112,'#b9d6e8',3)+skyline(118,'#a8cbe0',11)+
  R(140,52,22,66,C.cream,2)+[C.coral,C.gold,C.mint,C.teal,C.lilac,C.rose].map((c,i)=>R(140,56+i*10,22,5,c)).join('')+
  R(186,26,30,92,C.sand,2)+[0,1,2,3].map(i=>R(190+i*7,30,3,88,'#e3cfae')).join('')+R(180,18,42,10,C.gold,5)+R(188,10,26,8,C.apricot,4)+Li('M201 10 v-9',C.deep,1.8)+
  cloud(150,44,1.1)+cloud(262,70,1)+cloud(330,26,.8)+ground('#c3dcea',118),
cworld:()=>bg('#dcd6f4')+[[84,34,C.coral],[316,30,C.gold],[200,20,C.mint]].map(([x,y,c])=>[0,45,90,135,180,225,270,315].map(a=>G(`rotate(${a} ${x} ${y})`,Li(`M${x} ${y-6} v-9`,c,1.8))).join('')+Ci(x,y,2,c)).join('')+
  R(70,46,260,62,C.cream,4)+R(70,46,260,8,C.plum,4,.6)+R(156,58,88,34,C.teal,3)+Pa('M176 86 l14 -16 l12 10 l10 -8 l14 14Z',C.mint)+Ci(224,66,4,C.butter)+[0,1,2].map(i=>R(84+i*22,62,14,30,C.blue,2,.6)+R(258+i*22,62,14,30,C.blue,2,.6)).join('')+R(186,94,28,14,C.plum,2)+
  lights(70,330,44,4,[C.coral,C.gold,C.cream,C.mint])+R(26,86,24,22,C.cream,2)+Pa('M22 88 h32 l-16 -22Z',C.gold)+Ci(38,98,5,C.gold)+R(350,84,26,24,C.cream,2)+Pa('M346 86 h34 l-17 -22Z',C.coral)+Ci(363,97,5,C.coral)+ground('#cbc3ea')+spark(30,30,1)+spark(372,50,1.1),
erawan:()=>bg(C.butter)+skyline(108,'#f3dc98',6,.8)+R(120,100,160,10,C.cream,2)+R(134,92,132,8,C.sand,2)+[150,180,214,244].map(x=>R(x,52,6,40,C.cream)).join('')+
  Pa('M136 54 h128 l-14 -12 h-100Z',C.gold)+Pa('M156 42 h88 l-12 -10 h-64Z','#e9bd5f')+Pa('M174 32 h52 l-10 -9 h-32Z',C.gold)+Pa('M188 23 h24 l-12 -20Z','#e9bd5f')+
  Pa('M186 92 q0 -18 14 -18 q14 0 14 18Z',C.gold)+Ci(200,68,6.5,C.gold)+Ci(190,70,4,'#e9bd5f')+Ci(210,70,4,'#e9bd5f')+Pa('M197 62 l3 -6 l3 6Z','#e9bd5f')+
  [[136,58,180,58],[220,58,264,58]].map(([a,b,c,d])=>Li(`M${a} ${b} Q${(a+c)/2} ${b+16} ${c} ${d}`,C.apricot,1)+[0,1,2,3,4,5,6].map(i=>{const t=(i+.5)/7;return Ci(a+(c-a)*t,b+32*t*(1-t),2.6,i%2?C.gold:C.apricot)}).join('')).join('')+
  [100,300].map(x=>R(x-5,96,10,14,C.terra,2)+steam(x-3,92,C.cream)).join('')+ground('#f3dfa6')+flower(60,112,1.1)+flower(340,114,1.1)+flower(84,122,.9),
jim:()=>bg('#dcebd5')+Ci(330,28,12,C.butter,.8)+tree(40,104,1.8,C.leaf)+tree(366,104,1.7,C.leaf)+[110,150,250,290].map(x=>R(x,84,4,24,C.wood)).join('')+
  R(100,52,200,34,C.terra,2)+[0,1,2,3,4].map(i=>R(116+i*37,60,20,18,'#c9856a',2)+R(125+i*37,60,2,18,C.terra)).join('')+R(96,84,208,4,'#c9856a')+
  Pa('M84 54 Q92 50 100 42 L200 12 L300 42 Q308 50 316 54Z','#c9856a')+Pa('M130 44 L200 22 L270 44Z',C.terra)+Li('M84 54 q-5 -1 -7 -7 M316 54 q5 -1 7 -7 M200 12 v-7',C.wood,2)+Li('M300 88 l22 20 M292 88 l22 20',C.wood,2)+
  ground(C.sage)+El(200,120,96,10,C.blue)+[[150,120],[196,123],[238,118]].map(([x,y])=>El(x,y,9,3.4,C.leaf)+Ci(x+2,y-1,2,C.rose)).join('')+
  [[12,108,-30],[30,112,10],[372,110,-14],[390,106,24]].map(([x,y,a])=>G(`rotate(${a} ${x} ${y})`,Pa(`M${x} ${y} q-9 -22 0 -44 q9 22 0 44Z`,C.pine))).join(''),
bacc:()=>bg('#f6efe3')+R(0,0,400,132,C.lilac,0,.35)+[[200,118,190,78,C.cream],[200,118,158,62,'#ece4f5'],[200,118,126,47,C.cream],[200,118,94,33,'#ece4f5'],[200,118,62,20,C.cream]].map(([x,y,rx,ry,c])=>El(x,y,rx,ry,c)).join('')+El(200,118,34,9,C.lilac)+
  [[190,78],[158,62],[126,47],[94,33],[62,20]].map(([rx,ry])=>Li(`M${200-rx} 118 A${rx} ${ry} 0 0 1 ${200+rx} 118`,C.plum,1.4,.55)).join('')+
  [[70,34,26,20,C.coral],[112,24,20,26,C.teal],[260,22,28,20,C.gold],[306,34,22,24,C.mint]].map(([x,y,w,h,c])=>R(x-2,y-2,w+4,h+4,C.cream,2)+R(x,y,w,h,c,1)).join('')+
  [[120,104,C.coral],[170,92,C.teal],[232,96,C.plum],[286,106,C.gold],[204,112,C.pine]].map(([x,y,c])=>Ci(x,y-9,3,C.peach)+Pa(`M${x-4} ${y} v-5 q4 -4 8 0 v5Z`,c)).join(''),
pattaya:()=>bg(C.sky)+sun(330,30,12,C.butter)+cloud(90,24,1)+cloud(240,16,.7)+R(0,84,400,24,C.teal)+[[30,92,24],[250,96,30],[330,90,20],[120,100,18]].map(([x,y,w])=>Li(`M${x} ${y} h${w}`,C.cream,1.6,.75)).join('')+
  Pa('M126 106 V84 L136 62 L146 84 L154 52 L164 76 L176 40 L186 70 L200 8 L214 70 L224 40 L236 76 L246 52 L254 84 L264 62 L274 84 V106Z',C.terra)+Pa('M160 106 V86 L176 58 L190 84 L200 40 L210 84 L224 58 L240 86 V106Z',C.wood)+R(192,86,16,20,'#b98c66',8)+[140,166,234,260].map(x=>R(x,90,5,10,'#b98c66',2.5)).join('')+
  Pa('M0 108 Q200 96 400 108 V132 H0Z',C.sand)+palm(54,112,46)+Pa('M310 100 q22 -22 44 0Z',C.coral)+Pa('M321 100 q11 -22 22 0Z',C.cream)+Li('M332 100 v18',C.wood,1.8)+R(316,116,34,4,C.rose,2),
ayutthaya:()=>bg(C.peach)+sun(322,56,16,C.butter)+cloud(90,26,.9,C.cream,.7)+Li('M180 26 q4 -4 8 0 q4 -4 8 0 M214 36 q3 -3 6 0 q3 -3 6 0',C.terra,1.4)+
  prang(52,106,58,'#e7b394',C.terra,C.sand)+chedi(136,106,62,'#e7b394',C.terra)+chedi(204,106,76,C.terra,'#c9856a')+chedi(272,106,62,'#e7b394',C.terra)+
  [[320,24],[338,16],[356,28],[374,12]].map(([x,h])=>R(x,106-h,8,h,C.terra,1.5)).join('')+tree(386,106,1,C.leaf)+R(0,104,400,5,'#e7b394')+ground(C.sage,108)+hill('#cfe3b8',124,4),
saket:()=>bg(C.sky)+cloud(70,28,1)+cloud(336,22,.9)+Pa('M60 110 Q70 52 200 46 Q330 52 340 110Z',C.sage)+Pa('M96 110 Q110 70 200 64 Q290 70 304 110Z',C.leaf,.7)+
  Li('M84 106 Q200 78 316 100 M110 86 Q200 64 300 84',C.cream,3)+R(156,40,88,14,C.cream,2)+[0,1,2,3,4,5].map(i=>R(164+i*13,44,6,10,C.sky,3)).join('')+chedi(200,40,40,C.gold,'#e9bd5f')+
  tree(40,110,1.2,C.pine)+tree(362,110,1.2,C.pine)+ground('#d3e8cc',110)+R(120,112,160,3,C.wood)+[134,158,182,206,230,254].map(x=>Li(`M${x} 115 v3`,C.wood,1.2)+Pa(`M${x-5} 127 q0 -9 5 -9 q5 0 5 9Z`,C.gold)+Ci(x,128,1.4,C.terra)).join(''),
khaosan:()=>bg('#ead3ee')+Ci(60,22,10,C.butter,.9)+R(0,20,96,88,C.plum,2,.7)+R(304,14,96,94,C.plum,2,.7)+R(100,40,50,68,C.deep,2,.55)+R(250,36,50,72,C.deep,2,.55)+
  [[96,26,52,13,C.coral],[86,44,44,12,C.butter],[104,61,50,13,C.mint],[92,79,40,12,C.rose],[252,22,52,13,C.gold],[270,40,44,12,C.teal],[246,57,50,13,C.coral],[268,75,42,12,C.cream]].map(([x,y,w,h,c])=>R(x,y,w,h,c,3)+R(x+5,y+h/2-1.2,w*.5,2.4,C.deep,1.2,.6)+Ci(x+w-8,y+h/2,2.4,C.deep,.5)).join('')+
  lights(96,304,14,5,[C.coral,C.gold,C.cream,C.mint])+ground('#d6bfe0')+R(0,120,400,12,'#cdb4d8')+tuk(176,122,1.5,C.teal,C.coral)+R(38,96,34,14,C.cream,3)+Pa('M34 96 h42 l-5 -8 h-32Z',C.gold)+steam(50,86)+R(330,92,26,18,C.coral,5)+R(335,86,16,8,C.terra,3),
jodd:()=>bg(C.night)+Ci(330,24,11,C.butter)+Ci(335,21,10,C.night)+spark(70,16,.8)+spark(200,12,.7)+tower(36,92,26,64,'#b4b0e2',C.butter,2,7)+tower(370,92,24,52,'#b4b0e2',C.butter,2,6)+
  [[84,78,.7],[126,78,.7],[168,78,.7],[210,78,.7],[252,78,.7],[294,78,.7]].concat([[50,96,.85],[100,96,.85],[150,96,.85],[200,96,.85],[250,96,.85],[300,96,.85],[350,96,.85]],[[20,118,1.05],[82,118,1.05],[144,118,1.05],[206,118,1.05],[268,118,1.05],[330,118,1.05]]).map(([x,b,s],i)=>{const c=[C.rose,C.butter,C.mint,C.teal,C.lilac,C.coral,C.cream][i%7];return Pa(`M${x-24*s} ${b-14*s} L${x} ${b-30*s} L${x+24*s} ${b-14*s}Z`,c)+R(x-22*s,b-14*s,44*s,3*s,C.cream,0,.7)+R(x-20*s,b-14*s,1.6,14*s,C.wood)+R(x+19*s,b-14*s,1.6,14*s,C.wood)+R(x-14*s,b-7*s,28*s,7*s,C.sand,1.5)}).join('')+
  lights(10,390,40,4,[C.butter,C.cream,C.coral])+ground('#b9b5e0',118)+steam(150,84)+steam(262,66),
asiatique:()=>bg(C.apricot)+sun(90,60,14,C.butter)+cloud(210,20,.8,C.cream,.7)+
  Ci(300,56,44,C.cream,.25)+Li('M300 12 a44 44 0 1 0 .1 0Z',C.plum,2.6)+[0,30,60,90,120,150].map(a=>G(`rotate(${a} 300 56)`,Li('M300 12 V100',C.plum,1,.8))).join('')+[...Array(12)].map((_,i)=>{const a=i/12*Math.PI*2;return Ci(300+44*Math.sin(a),56-44*Math.cos(a),4.2,[C.coral,C.mint,C.butter,C.teal][i%4])}).join('')+Li('M300 56 L284 104 M300 56 L316 104',C.plum,2.6)+Ci(300,56,4,C.plum)+
  [[120,0],[176,0],[232,0]].map(([x],i)=>Pa(`M${x} 104 V78 L${x+26} 62 L${x+52} 78 V104Z`,[C.sand,C.terra,C.sand][i])+R(x+18,84,16,20,C.cream,8,.8)+Ci(x+26,74,3.4,C.cream,.8)).join('')+
  R(0,102,400,4,C.wood)+water(C.blue,106)+Pa('M14 104 q30 12 84 0 l-6 12 h-70Z',C.deep)+Li('M36 104 V40 M58 104 V30 M80 104 V44',C.wood,2)+[[36,52],[58,42],[80,56]].map(([x,y])=>Pa(`M${x-9} ${y} h18 l-2 16 h-14Z`,C.cream)).join('')+lights(116,290,58,4,[C.coral,C.butter,C.cream]),
mahanakhon:()=>bg(C.peach)+R(0,0,400,50,C.rose,0,.5)+sun(84,66,15,C.butter)+cloud(300,26,.9,C.cream,.8)+skyline(112,'#f3c3b0',2)+skyline(118,'#eeb3a4',8)+
  R(184,8,32,110,C.blue,2)+[...Array(13)].map((_,i)=>R(184,14+i*8,32,1.2,C.cream,0,.7)).join('')+R(194,8,1.2,110,C.cream,0,.6)+R(205,8,1.2,110,C.cream,0,.6)+
  [[184,22],[184,30],[190,30],[184,38],[190,46],[196,46],[196,54],[202,54],[202,62],[208,62],[208,70],[214,70],[208,78],[210,86],[214,86]].map(([x,y])=>R(x-.5,y,6.5,8,C.peach)).join('')+
  [[216,18],[218,36],[178,58],[176,72],[180,90]].map(([x,y])=>R(x,y,6,8,C.blue,0,.8)).join('')+R(180,4,40,5,C.cream,2.5)+ground('#eab0a2',118),
floating:()=>bg(C.mint)+skyline(66,'#c2e3d0',5,.8)+[[10,40,70],[300,36,90]].map(([x,y,w])=>R(x,y+14,w,24,C.sand,2)+Pa(`M${x-6} ${y+16} L${x+w/2} ${y} L${x+w+6} ${y+16}Z`,C.terra)+[0,1,2].map(i=>R(x+8+i*(w-16)/2-1.5,y+38,3,16,C.wood)).join('')).join('')+palm(120,72,42)+palm(270,70,36)+water(C.teal,70)+
  [[40,92,88,C.terra,[C.coral,C.gold,C.leaf]],[170,108,96,C.wood,[C.gold,C.coral,C.rose]],[286,90,82,C.plum,[C.leaf,C.butter,C.coral]]].map(([x,y,w,c,f])=>boat(x,y,w,c)+[0,1,2,3,4,5].map(i=>Ci(x+w*.3+i*6.5,y-3-(i%2)*4,4,f[i%3])).join('')+vendor(x+w*.72,y+1,C.cream)).join('')+
  Pa('M196 92 q22 -22 44 0Z',C.coral)+Pa('M207 92 q11 -22 22 0Z',C.cream)+Li('M218 92 v14',C.wood,1.6),
rest:()=>bg(C.mint)+[...Array(7)].map((_,i)=>R(i*64,0,32,132,C.cream,0,.35)).join('')+R(0,84,400,48,C.sand)+R(0,84,400,3,'#e6d3b0')+
  El(150,106,76,20,'#fff')+El(150,104,60,14,C.cream)+Pa('M106 102 q0 -20 30 -20 q30 0 30 20Z','#fff')+[0,1,2].map(i=>Pa(`M${158+i*12} 104 q-4 -18 14 -22 q6 12 -4 22Z`,i%2?C.butter:C.gold)).join('')+Ci(128,88,1.4,C.deep)+Ci(138,86,1.4,C.deep)+Ci(146,90,1.4,C.deep)+
  Pa('M262 56 h36 l-5 58 h-26Z',C.apricot)+Pa('M264 72 h32 l-3.5 42 h-25Z',C.terra,.55)+R(262,56,36,5,C.cream,2,.8)+Li('M286 56 l8 -22',C.coral,3)+R(268,64,7,7,C.cream,1.5,.7)+R(280,74,7,7,C.cream,1.5,.7)+
  R(326,96,50,20,C.cream,10)+Ci(376,106,10,'#fff')+Li('M376 106 m-5 0 a5 5 0 1 1 5 5',C.sand,1.6)+flower(52,110,1.5)+flower(78,122,1.1)+flower(230,122,1),
city:()=>skyline(96,'#fffaf0',3,.35)+tower(70,104,22,64,C.cream,C.blue,2,8)+tower(330,104,24,78,C.cream,C.blue,2,9)+prang(200,104,70,C.cream,C.mint,C.coral)+chedi(130,104,44,C.gold,'#e9bd5f')+hall(270,104,70,52,C.cream,C.coral,C.sage)+R(0,102,400,4,C.sand)+water(C.blue,106)+boat(40,120,56,C.coral,C.butter)+boat(300,122,46,C.plum,C.cream)
};
S.rachini=S.ratchawong=S.river;
const NAME={home:'a row of pastel shophouses',dmk:'a plane taking off',icon:'a glass riverside mall with fountains',palace:'golden spires and tiered temple roofs',watpho:'a golden reclining Buddha',watarun:'porcelain temple spires on the river at dawn',river:'an express boat at a river pier',ongang:'a footbridge over a canal',thipsamai:'pad thai wrapped in egg beside a wok',chatuchak:'a clock tower among market stalls',union:'shopping bags in front of a mall',siam:'a skytrain passing the malls',yaowarat:'neon signs and a Chinese gate at night',platinum:'a rack of clothes',t21:'a red bridge and a double-decker bus',safari:'giraffes under an acacia tree',pier:'a canal boat at a pier',market:'market stalls with shirts on a line',goang:'a plate of chicken rice with soup',baiyoke:'a tall tower above the clouds',cworld:'a mall with fireworks',erawan:'a golden shrine with garlands',jim:'a teak house in a garden',bacc:'a white spiral gallery',pattaya:'a carved wooden temple by the sea',ayutthaya:'brick temple ruins at sunset',saket:'a golden chedi on a green hill',khaosan:'a street of signs with a tuk-tuk',jodd:'rows of night market tents',asiatique:'a ferris wheel by the river',mahanakhon:'a pixelated glass tower',floating:'fruit boats on a canal',rest:'mango sticky rice and iced tea',city:'the Bangkok riverside'};
const TINT=[C.peach,C.sky,C.mint,C.rose,C.butter,C.lilac,C.apricot];
function svg(k,i){
  const key=S[k]?k:(k==='rachini'||k==='ratchawong'?'river':null);if(!key)return '';
  const inner=key==='city'?bg(TINT[(i||0)%TINT.length])+sun(368,26,11,C.cream)+cloud(100,22,1)+cloud(250,16,.7)+S.city():S[key]();
  return `<svg class="art" viewBox="0 0 400 132" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration: ${NAME[key==='river'?'river':key]||''}">${inner}</svg>`;
}
const TONE={home:'warm',dmk:'sky',icon:'warm',palace:'sky',watpho:'rose',watarun:'rose',river:'sky',rachini:'sky',ratchawong:'sky',ongang:'green',thipsamai:'warm',chatuchak:'sky',union:'violet',siam:'sky',yaowarat:'violet',platinum:'rose',t21:'sky',safari:'warm',pier:'green',market:'warm',goang:'rose',baiyoke:'sky',cworld:'violet',erawan:'warm',jim:'green',bacc:'violet',pattaya:'sky',ayutthaya:'warm',saket:'sky',khaosan:'violet',jodd:'violet',asiatique:'warm',mahanakhon:'warm',floating:'green',rest:'green'};
const CITY=['warm','sky','green','rose','warm','violet','warm'];
const tone=(k,i)=>k==='city'?CITY[(i||0)%CITY.length]:(TONE[k]||'warm');
return {svg,tone,keys:Object.keys(S)};
})();
