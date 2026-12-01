const clamp = (n, low = 0, high = 1) => Math.max(low, Math.min(high, n));
const span = (n, a, b) => clamp((n - a) / (b - a));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => t * t * (3 - 2 * t);
const random = n => (Math.sin(n * 123.217 + 17.147) * 43758.5453) % 1 + 1;
const noise = n => random(n) % 1;
const tau = Math.PI * 2;
const cream = '#f6e6b3';
const ink = '#292721';
const amber = '#ed9c45';
const blues = ['#3166ab','#4f9ec0','#bedfe5','#e7e9be'];
const rayColors = ['#fa865b','#f5c65d','#e8ac81','#b6bc6c','#82b5ab','#94a5cf','#d593b0','#f5af75'];

function polygon(c, points, fill, stroke, width = 2) {
  c.beginPath();
  points.forEach(([x,y],i) => i ? c.lineTo(x,y) : c.moveTo(x,y));
  c.closePath();
  if (fill) { c.fillStyle=fill; c.fill(); }
  if (stroke) { c.strokeStyle=stroke; c.lineWidth=width; c.stroke(); }
}
function line(c, points, color, width = 3) {
  c.beginPath();
  points.forEach(([x,y],i) => i ? c.lineTo(x,y) : c.moveTo(x,y));
  c.strokeStyle=color; c.lineWidth=width; c.lineCap='round'; c.lineJoin='round'; c.stroke();
}
function oval(c, x, y, rx, ry, fill, stroke, width = 2) {
  c.beginPath(); c.ellipse(x,y,Math.max(.01,rx),Math.max(.01,ry),0,0,tau);
  if (fill) { c.fillStyle=fill; c.fill(); }
  if (stroke) { c.strokeStyle=stroke; c.lineWidth=width; c.stroke(); }
}
function rotate(c,x,y,a,draw) {
  c.save(); c.translate(x,y); c.rotate(a); draw(); c.restore();
}
function card(c,x,y,w,h,color,angle=0) {
  rotate(c,x,y,angle,()=>{
    polygon(c,[[-w/2+2,-h/2],[w/2,-h/2+2],[w/2-2,h/2],[-w/2,h/2-2]],color,'#34282170');
    line(c,[[-w*.32,h*.29],[w*.26,h*.29]],'#382e2950',2);
  });
}
function label(c, copy, x, y, fill = cream, size = 14, align = 'center') {
  c.fillStyle=fill; c.font=`700 ${size}px DM Sans, sans-serif`; c.textAlign=align; c.fillText(copy,x,y);
}
function drop(c,x,y,s,color) {
  polygon(c,[[x,y-s*1.05],[x+s*.48,y-s*.1],[x+s*.31,y+s*.42],[x-s*.25,y+s*.49],[x-s*.48,y]],color);
}
function glow(c,x,y,r,color) {
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,color); g.addColorStop(1,'#ffffff00');
  c.fillStyle=g; c.fillRect(x-r,y-r,r*2,r*2);
}
function imageCover(c,im,x,y,w,h) {
  if (!im?.naturalWidth) return;
  const scale=Math.max(w/im.naturalWidth,h/im.naturalHeight);
  const iw=im.naturalWidth*scale, ih=im.naturalHeight*scale;
  c.save(); c.beginPath(); c.rect(x,y,w,h); c.clip();
  c.drawImage(im,x+(w-iw)/2,y+(h-ih)/2,iw,ih); c.restore();
}
function checkers(c,x,y,w,h,rows,cols) {
  for(let row=0;row<rows;row++) for(let col=0;col<cols;col++) {
    const dx=w/cols,dy=h/rows;
    c.fillStyle=(row+col)%2 ? ink : cream;
    c.fillRect(x+col*dx,y+row*dy,dx+.2,dy+.2);
  }
}

const effects = {
  leap({c,w,h,p,bob}) {
    const x=bob.x,y=bob.y+27;
    for(let i=0;i<18;i++){
      const a=i*tau/18, d=p*(85+noise(i)*210);
      const cx=x+Math.cos(a)*d,cy=y+Math.sin(a)*d;
      line(c,[[cx,cy],[cx+Math.cos(a)*28*p,cy+Math.sin(a)*28*p]],i%3?'#c8e2f4':cream,2+p*4);
    }
  },
  handshake({c,w,h,p,bob}) {
    const x=bob.x,y=bob.y+68;
    const r=lerp(-55,x-45,ease(span(p,0,.45)));
    polygon(c,[[r-90,y+17],[r-25,y-22],[r-13,y-36],[r+16,y-33],[r+27,y-16],[r+18,y+10],[r-14,y+16],[r-80,y+43]],'#d9a879','#554034',4);
    card(c,lerp(x,x+Math.min(w*.22,134),span(p,.45,1)),y+80,112*span(p,.38,.8),76,cream,-.18);
  },
  pose({c,w,h,p,cursor,count}) {
    for(let i=0;i<3;i++) oval(c,w*.5-34+i*34,h*.16,9,9,i<Math.max(count,Math.floor(p*3))?cream:'#4c3e32',cream);
    const {x,y}=cursor;
    polygon(c,[[x-16,y+28],[x-25,y+5],[x-21,y-5],[x-11,y+6],[x-11,y-31],[x-2,y-33],[x+2,y-10],[x+8,y-28],[x+16,y-23],[x+17,y+9],[x+12,y+27]],'#e2d2ad','#74644f');
    for(let i=0;i<6;i++){
      const x=w*(.13+.148*i),y=lerp(-110,h*.49+Math.sin(i)*35,span(p,.5+i*.035,.9+i*.012));
      const s=Math.min(45,w*.095);
      card(c,x,y+34,s,21,'#907a62');
      polygon(c,[[x-s*.25,y+23],[x-s*.35,y-4],[x-s*.12,y-19],[x+s*.15,y-19],[x+s*.28,y+23]],'#decfb2','#9b8569');
      oval(c,x,y-28,s*.16,s*.25,'#e1d2b7');
    }
  },
  pat({c,w,h,p,bob}) {
    const x=lerp(w*.69,bob.x,ease(span(p,0,.5))), y=bob.y-28+Math.sin(p*18)*13;
    line(c,[[w*.68,h*.36],[x+35,y-24],[x,y]],'#dfcdaa',27);
    for(let i=0;i<4;i++) line(c,[[x-16+i*8,y-5],[x-17+i*8,y+13]],'#ecdfbf',5);
    for(let i=0;i<6;i++){
      const k=span(p,.64+i*.028,.93);
      if(k>0) card(c,w*(.12+i*.15),h*.83-54*k,w*.13,61,cream,(i-2.5)*.04);
    }
  },
  tray({c,w,h,p,photo,cursor}) {
    const x=w*.51,y=h*.66, sw=Math.min(w*.79,326), sh=157;
    rotate(c,x,y,Math.sin(p*24)*.08+(cursor.x/w-.5)*.17,()=>{
      polygon(c,[[-sw*.5,-sh*.34],[sw*.5,-sh*.34],[sw*.43,sh*.49],[-sw*.44,sh*.5]],'#301b1f','#e7a68f',6);
      c.fillStyle='#70474a'; c.fillRect(-sw*.4,-sh*.25,sw*.8,sh*.58);
      c.save(); c.globalAlpha=span(p,.11,.76);
      card(c,0,3,sw*.67,sh*.66,cream);
      imageCover(c,photo,-sw*.31,-sh*.26,sw*.62,sh*.52);
      c.restore();
      for(let i=0;i<5;i++)line(c,[[-sw*.34+i*8,5+i*8],[-sw*.21,8+i*8],[-sw*.11,4+i*8]],'#ebd5c487',2);
    });
  },
  film({c,w,h,p,photo}) {
    const sw=Math.min(w*.37,195), sh=130,y=h*.37+37*Math.sin(p*3);
    rotate(c,w*.5,y,-.065,()=>{
      const x=w*.62-p*w*2.5;
      c.fillStyle=ink; c.fillRect(x-sw*2,-sh/2,sw*8,sh);
      for(let i=-12;i<52;i++){
        c.fillStyle=cream; c.fillRect(x+i*sw/7,-sh/2+5,sw/12,8); c.fillRect(x+i*sw/7,sh/2-13,sw/12,8);
      }
      for(let i=-2;i<6;i++) imageCover(c,photo,x+i*sw+7,-sh/2+19,sw-14,sh-38);
    });
  },
  feed({c,w,h,p,bob,cursor}) {
    const t=ease(span(p,0,.67)), x=lerp(cursor.active?cursor.x:w*.8,bob.x,t),y=lerp(h*.54,bob.y+49,t);
    if(p<.7){
      polygon(c,[[x-32,y-10],[x-16,y-27],[x+14,y-26],[x+35,y-10],[x+25,y+20],[x-23,y+20]],'#efa848','#804727',3);
      line(c,[[x-25,y+1],[x-10,y+5],[x+3,y+1],[x+15,y+6],[x+29,y+1]],'#596935',6);
    } else {
      oval(c,bob.x,bob.y+53,Math.sin(span(p,.7,1)*Math.PI)*39,18,ink,cream,3);
    }
  },
  duck({c,w,h,p}) {
    const x=lerp(w*.94,w*.04,ease(p)),y=h*.76+Math.sin(p*44)*11;
    polygon(c,[[x-42,y+2],[x-21,y-16],[x+7,y-19],[x+24,y-37],[x+39,y-37],[x+47,y-17],[x+36,y+7],[x+18,y+29],[x-23,y+26]],'#f6cc48','#ad722b',3);
    polygon(c,[[x+43,y-24],[x+64,y-18],[x+47,y-9]],'#e97e31');
    oval(c,x+35,y-24,3,4,ink);
    line(c,[[x-8,y+24],[x-18+Math.sin(p*44)*15,y+41]],amber,5);
    line(c,[[x+12,y+27],[x+13-Math.sin(p*44)*15,y+41]],amber,5);
  },
  fridge({c,w,h,p}) {
    const s=ease(p),x=w*.75;
    glow(c,x,h*.52,w*(.16+s*.68),'#fff7d8');
    polygon(c,[[x,h*.26],[x+Math.max(5,w*.45*(1-s)),h*.19],[x+w*.32*(1-s),h*.86],[x,h*.76]],'#f8e3ab','#c4a574',4);
    c.fillStyle=`rgba(255,249,223,${span(p,.64,1)*.88})`; c.fillRect(0,0,w,h);
  },
  scrub({c,w,h,p}) {
    const x=w*.08,y=h*.29,width=w*.84;
    c.save(); c.beginPath(); c.roundRect(x,y,width,h*.32,12); c.clip();
    c.fillStyle='#92b9c3'; c.fillRect(x,y,width,h*.32);
    for(let i=0;i<24;i++){
      const bw=Math.max(16,w*.042), bx=x+i*bw-p*w*.34;
      c.fillStyle=i%2?'#345b77':'#50778d'; c.fillRect(bx,y+h*.12-noise(i)*43,bw-3,h*.3);
    }
    c.restore();
    line(c,[[x,y],[x+width,y],[x+width,y+h*.32],[x,y+h*.32],[x,y]],cream,5);
    label(c,p<.46?'HONG KONG':'SHENZHEN',w*.5,h*.67);
  },
  metro({c,w,h,p}) {
    const points=[[.12,.59],[.28,.59],[.42,.38],[.63,.38],[.78,.57],[.88,.57]].map(([x,y])=>[x*w,y*h]);
    c.fillStyle='#142e75a8'; c.fillRect(0,h*.27,w,h*.46);
    for(let i=1;i<points.length;i++){
      const f=span(p,(i-1)*.14,i*.14);
      if(f>0){
        const [ax,ay]=points[i-1],[bx,by]=points[i];
        line(c,[[ax,ay],[lerp(ax,bx,f),lerp(ay,by,f)]],'#fff0ae',7);
        oval(c,ax,ay,7,7,'#fff0ae','#273b75',3);
        if(f===1)oval(c,bx,by,7,7,'#fff0ae','#273b75',3);
      }
    }
    label(c,'HONG KONG',w*.12,h*.65,cream,11);
    if(p>.6)label(c,'SHENZHEN',w*.88,h*.63,cream,11);
  },
  spotlight({c,w,h,p,cursor,bob}) {
    const x=lerp(cursor.x,bob.x,span(p,.2,.68));
    c.fillStyle='#191322a1'; c.beginPath(); c.rect(0,0,w,h); c.ellipse(x,h*.56,w*.17,h*.46,0,0,tau); c.fill('evenodd');
    glow(c,x,h*.52,Math.min(w*.29,240),'#fff2b359');
    oval(c,x,h*.87,Math.min(w*.2,174),18,'#f8d9915f');
  },
  applause({c,w,h,p}) {
    const y=ease(p)*h*.47;
    for(let j=0;j<17;j++){
      const x=j*w/16;
      polygon(c,[[x-w*.037,0],[x+w*.039,0],[x+w*.039,h*.53-y],[x,h*.56-y],[x-w*.039,h*.54-y]],j%2?'#7e2939':'#a03a48');
    }
    for(let i=0;i<6;i++) oval(c,w*.5-55+i*22,h*.83,6,6,i<p*6?cream:'#633345');
    if(p>.45) card(c,w*.5,h*.72-span(p,.45,1)*h*.2,Math.min(w*.46,154),160,cream,-.09);
  },
  chain({c,w,h,p,cursor}) {
    const x=lerp(w*.58,cursor.x,.28),y=h*(.58+p*.24);
    for(let i=0;i<14;i++) oval(c,lerp(w*.52,x,i/13),y*i/13,8+(i%2)*4,16,null,'#dbcfab',4);
    polygon(c,[[0,0],[w,0],[w,h*(.36-p*.33)],[w*.5,h*(.41-p*.33)],[0,h*(.36-p*.33)]],'#873540');
    oval(c,x,y,17,21,null,cream,6);
  },
  cards({c,w,h,p}) {
    for(let i=0;i<9;i++){
      const col=i%3,row=Math.floor(i/3), t=ease(span(p,i*.027,.82+i*.018));
      const x=lerp(w*.55,w*(.24+col*.26),t),y=lerp(h*.23,h*(.28+row*.23),t);
      const width=Math.min(w*.21,112);
      card(c,x,y,width,82,rayColors[i%rayColors.length],(col-1)*.1);
      label(c,String(i+1).padStart(2,'0'),x,y+6,ink,19);
    }
  },
  heat({c,w,h,p,photo}) {
    c.fillStyle=`rgba(212,64,35,${p*.43})`; c.fillRect(0,0,w,h);
    const x=w*.83,y=h*.29;
    line(c,[[x,y],[x,y+198]],cream,24);
    line(c,[[x,y+198],[x,y+198-p*176]],'#b84439',10);
    oval(c,x,y+198,19,19,'#b84439',cream,4);
    for(let i=0;i<5;i++)line(c,[[x+13,y+19+i*34],[x+26,y+19+i*34]],cream,3);
    const t=span(p,.59,1), bw=Math.min(w*.46,260);
    if(t>0){
      card(c,w*.45,h*(.67-t*.16),bw*t,168,cream,-.08);
      imageCover(c,photo,w*.45-bw*t*.41,h*(.55-t*.16),bw*t*.82,136);
    }
  },
  haze({c,w,h,p}) {
    for(let i=0;i<13;i++){
      const y=h-i*34-p*125;
      const points=Array.from({length:31},(_,j)=>[w*j/30,y+Math.sin(j*.55+p*11+i*.35)*12]);
      line(c,points,i%2?'#fff4ac32':'#ac6c3944',4+p*8);
    }
    glow(c,w*.5,h*.85,w*.56,'#f6bc4a78');
  },
  filament({c,w,h,p}) {
    const x=w*.48,y=h*.42;
    glow(c,x,y,142,'#ffdd828a'); oval(c,x,y,11+p*14,11+p*14,'#e9b55a',cream,3);
    for(let i=0;i<11;i++){
      const a=i*tau/11, r=Math.min(w*.46,240)*span(p,i*.019,.86);
      const bx=x+Math.cos(a)*r,by=y+Math.sin(a)*r*.85;
      line(c,[[x,y],[x+Math.cos(a+.22)*r*.45,y+Math.sin(a+.22)*r*.43],[bx,by]],cream,3);
      for(const dir of [-1,1])line(c,[[lerp(x,bx,.72),lerp(y,by,.72)],[bx+Math.cos(a+dir*.7)*r*.26,by+Math.sin(a+dir*.7)*r*.22]],cream,2);
    }
  },
  lens({c,w,h,p,cursor,photo}) {
    const x=clamp(cursor.x,0,w),y=clamp(cursor.y,0,h),r=lerp(42,Math.min(w*.47,205),ease(p));
    line(c,[[x+r*.66,y+r*.68],[x+r*1.22,y+r*1.21]],'#54422d',19);
    c.save(); c.beginPath(); c.arc(x,y,r,0,tau); c.clip();
    imageCover(c,photo,x-r,y-r,r*2,r*2); c.restore();
    oval(c,x,y,r,r,null,cream,7);
    line(c,[[x-r*.63,y-r*.32],[x-r*.41,y-r*.59],[x-r*.12,y-r*.73]],'#ffffffe6',4);
  },
  count({c,w,h,p,count}) {
    const n=Math.max(count,Math.ceil(p*10)),x=w*.5,y=h*.31,bw=Math.min(w*.83,380);
    card(c,x,y,bw,103,cream,-.02);
    for(let i=0;i<n;i++){
      const g=Math.floor(i/5),j=i%5,xx=x+(g-.5)*bw*.45+(j-1.5)*bw*.047;
      if(j===4)line(c,[[xx-bw*.22,y+18],[xx-bw*.03,y-22]],'#244773',5);
      else line(c,[[xx-2,y-24],[xx+2,y+23]],'#244773',5);
    }
  },
  gust({c,w,h,p,cursor}) {
    const x=lerp(w*.79,cursor.x,ease(p)),y=h*.39+Math.sin(p*8)*76,bw=Math.min(w*.40,196);
    rotate(c,x,y,Math.sin(p*9)*.34,()=>{
      polygon(c,[[-bw*.5,-28],[-bw*.17,-46],[bw*.15,-31],[bw*.5,-48],[bw*.48,45],[bw*.15,57],[-bw*.18,40],[-bw*.5,57]],'#efdfa6','#7d734d',3);
      line(c,[[-bw*.47,22],[-bw*.22,-5],[0,13],[bw*.24,-19],[bw*.48,-4]],'#568597',6);
      line(c,[[-bw*.17,-42],[-bw*.18,43]],'#827755',2); line(c,[[bw*.15,-29],[bw*.15,53]],'#827755',2);
    });
  },
  run({c,w,h,p}) {
    if(p<.57){
      const y=h*(.31+span(p,0,.57)*.43);
      const left=Math.max(w*.06,18), width=w-left*2, hh=26;
      const rip=span(p,.38,.57)*w*.27;
      rotate(c,w*.5,y,-.016,()=>{
        checkers(c,-w*.5+left-rip,-hh/2,width/2,hh,2,8);
        checkers(c,rip,-hh/2,width/2,hh,2,8);
        polygon(c,[[-rip,-hh/2],[-rip+7,-6],[-rip-5,0],[-rip+3,8],[-rip,hh/2]],cream);
      });
    }
    for(let i=0;i<46;i++){
      const t=span(p,.39+noise(i)*.1,.98);
      if(t<=0)continue;
      const x=w*.5+(noise(i+78)-.5)*w*t*1.6, y=h*.63-(1-t)*Math.sin(t*Math.PI)*290+t*(noise(i+96)-.4)*300;
      if(t>.53) drop(c,x,y,5+noise(i+76)*8,blues[i%4]);
      else card(c,x,y,8+noise(i)*10,13,i%2?cream:ink,t*i*.8);
    }
    if(p>.67) pip(c,w*.5,h*.45,span(p,.67,.98)*78);
  },
  umbrella({c,w,h,p,cursor}) {
    for(let i=0;i<36;i++){
      const x=noise(i)*w,y=(noise(i+30)*h+p*h*2.6)%h;
      drop(c,x,y,4+noise(i+70)*9,blues[i%4]);
    }
    const x=lerp(cursor.x,w*.5,span(p,.47,1)),y=h*.52, r=Math.min(w*.28,135);
    const canopy=Array.from({length:19},(_,i)=>{
      const a=Math.PI+i*Math.PI/18; return [x+Math.cos(a)*r,y+Math.sin(a)*r*.64];
    });
    line(c,[[x,y],[x,y+109],[x+11,y+117],[x+18,y+106]],cream,7);
    polygon(c,[...canopy,[x+r*.61,y-7],[x+r*.33,y+7],[x,y-8],[x-r*.33,y+7],[x-r*.66,y-7]],'#c65758','#ecdfb7',3);
    if(p>.53)pip(c,x,y-68,span(p,.53,.95)*69);
  },
  puddle({c,w,h,p,photo}) {
    const x=w*.5,y=lerp(h*.77,h*.52,ease(span(p,.48,1))),s=ease(span(p,.3,1));
    const rx=lerp(58,w*.74,s),ry=lerp(13,h*.57,s);
    oval(c,x,y,rx,ry,'#385f9a','#aed4df',3);
    c.save(); c.beginPath(); c.ellipse(x,y,rx*.9,ry*.84,0,0,tau); c.clip();
    c.globalAlpha=span(p,.42,.91);
    imageCover(c,photo,x-rx,y-ry,rx*2,ry*2); c.restore();
    for(let i=1;i<=3;i++)oval(c,x,y,rx*i*.31,ry*i*.23,null,'#d1e3dc9b',2);
    if(p<.44)drop(c,x,lerp(h*.13,y,ease(span(p,0,.44))),12,'#bedfe5');
  },
  log({c,w,h,p,cursor,roomBox,bob}) {
    const hearth=clamp(roomBox.x+roomBox.width*.79,w*.56,w*.89);
    const t=ease(span(p,0,.68));
    const x=lerp(cursor.active?lerp(bob.x,cursor.x,span(p,0,.23)):bob.x,hearth,t);
    const y=lerp(bob.y+bob.height*.1,h*.76,t)-Math.sin(t*Math.PI)*40;
    if(p<.75){
      c.save();c.translate(x,y);c.scale(bob.width/164,bob.width/164);
      rotate(c,0,0,-.22+t*.47,()=>{
        polygon(c,[[-74,-19],[61,-23],[76,-10],[73,20],[-71,22],[-83,7]],'#754426','#eaae70',4);
        oval(c,67,0,13,20,'#d59956','#663c26',3);
        oval(c,67,0,7,13,null,'#93623c',2);
        for(let i=-1;i<=1;i++)line(c,[[-71,i*10],[-10,i*10+4],[48,i*10-1]],'#c18b54',3);
      });
      c.restore();
    }
    fire(c,hearth,h*.79,span(p,.43,.78),p);
    rays(c,w,h,hearth,h*.77,span(p,.61,1));
  },
  spark({c,w,h,p,roomBox}) {
    const x=clamp(roomBox.x+roomBox.width*.79,w*.57,w*.89), y=h*.79;
    fire(c,x,y,.45+p*.28,p);
    for(let i=0;i<rayColors.length;i++){
      const t=ease(span(p,i*.045,.68+i*.028));
      const xx=lerp(x,w*(.12+i*.105),t), yy=y-t*(125+noise(i)*180);
      if(t>0)polygon(c,[[xx,yy-9],[xx+4,yy],[xx,yy+9],[xx-4,yy]],rayColors[i]);
    }
    rays(c,w,h,x,y,span(p,.3,1),true);
  },
  divine({c,w,h,p,bob}) {
    const t=span(p,0,.8),x=bob.x,y=h*.81;
    glow(c,x,h*.57,Math.min(w*.78,440),'#fff3b4b0');
    for(let i=0;i<7;i++){
      const offset=(i-3)*h*.085, xx=lerp(x,w,t);
      polygon(c,[[0,h*.11+i*h*.1],[x,y+offset*.39],[0,h*.17+i*h*.1]],'#f8d87c3c');
      polygon(c,[[xx,h*.05+i*h*.12],[x,y+offset*.39],[xx,h*.11+i*h*.12]],'#fff5b250');
    }
    mandala(c,x,y,Math.min(w*.26,170),p);
    shoji(c,w,h,span(p,.58,1));
  },
  breath({c,w,h,p,bob}) {
    const s=.72+.28*Math.sin(p*Math.PI*4-Math.PI/2), r=Math.min(w*.32,190)*s;
    oval(c,bob.x,h*.52,r,r,'#a6b2cf39','#fae8af',4);
    oval(c,bob.x,h*.52,r+10,r+10,null,'#f2d98a77',2);
    label(c,p<.24||p>.5&&p<.74?'Breathe in':'Breathe out',w*.5,h*.15,cream,18);
    shoji(c,w,h,span(p,.74,1));
  },
};

function pip(c,x,y,s) {
  if(s<=0)return;
  drop(c,x,y,s*1.12,'#132b52'); drop(c,x,y-2,s,'#80c6db');
  oval(c,x-s*.16,y+s*.08,s*.042,s*.049,ink);
  oval(c,x+s*.16,y+s*.08,s*.042,s*.049,ink);
}
function fire(c,x,y,s,t) {
  if(s<=0)return;
  glow(c,x,y-27,220*s,'#ffd083b0');
  for(let i=0;i<5;i++){
    const cx=x+(i-2)*14*s, length=(67+noise(i)*48+Math.sin(t*21+i)*15)*s;
    polygon(c,[[cx-20*s,y],[cx-25*s,y-length*.39],[cx-8*s,y-length*.6],[cx+5*s,y-length],[cx+15*s,y-length*.45],[cx+26*s,y-length*.2],[cx+17*s,y]],rayColors[i%3]);
  }
}
function rays(c,w,h,x,y,p,oneAtATime=false) {
  if(p<=0)return;
  const s=ease(p), length=Math.hypot(w,h)*1.2;
  for(let i=0;i<rayColors.length;i++){
    const t=oneAtATime?span(p,i*.07,.53+i*.06):s;
    if(t<=0)continue;
    const a=-Math.PI+i*Math.PI/7, b=a+.27*t;
    polygon(c,[[x,y],[x+Math.cos(a)*length*t,y+Math.sin(a)*length*t],[x+Math.cos(b)*length*t,y+Math.sin(b)*length*t]],rayColors[i]);
    line(c,[[x,y],[x+Math.cos(a+.014)*length*t,y+Math.sin(a+.014)*length*t]],'#f8dea879',2);
  }
}
function mandala(c,x,y,r,p) {
  c.save(); c.translate(x,y); c.scale(1,.4); c.rotate(p*.73);
  for(let i=0;i<12;i++){
    const a=i*tau/12;
    polygon(c,[[Math.cos(a-.15)*r*.43,Math.sin(a-.15)*r*.43],[Math.cos(a)*r,Math.sin(a)*r],[Math.cos(a+.15)*r*.43,Math.sin(a+.15)*r*.43]],'#f9c95161','#ffdd94',3);
  }
  oval(c,0,0,r*1.08,r*1.08,null,'#ffda80',4);
  oval(c,0,0,r*.43,r*.43,null,'#fff5c5',3);
  c.restore();
}
function shoji(c,w,h,t) {
  if(t<=0)return;
  const x=w*.52, y=h*.22, width=Math.min(w*.72,454), height=h*.69;
  const s=ease(t);
  glow(c,x,y+height*.45,width*(.65+s*.45),'#fff4bab0');
  c.fillStyle='#fff4c4';c.fillRect(x-width*.5,y,width,height);
  c.save();c.beginPath();c.rect(x-width*.5,y,width,height);c.clip();
  for(const side of [-1,1]){
    const px=x-width*.25+width*.25*side+side*width*.52*s;
    card(c,px+width*.25,y+height*.5,width*.51,height,'#e7c992');
    for(let i=1;i<5;i++)line(c,[[px,y+height*i/5],[px+width*.5,y+height*i/5]],'#8c623f',5);
    for(let i=0;i<3;i++)line(c,[[px+width*i*.25,y],[px+width*i*.25,y+height]],'#8c623f',5);
  }
  c.restore();
  line(c,[[x-width*.5,y+height],[x-width*.5,y],[x+width*.5,y],[x+width*.5,y+height]],'#896044',6);
}

function paperEdge(c,w,h,t,edgeOnly=false) {
  const edge=lerp(w+30,-28,t);
  const points=Array.from({length:25},(_,i)=>[edge+(noise(i+8)-.5)*37+Math.sin(i*.5)*11,h*i/24]);
  if(edgeOnly){
    line(c,points,'#d3ac7b',10);
    line(c,points.map(([x,y])=>[x+4,y]),'#f5e5b9',5);
  } else {
    c.beginPath();c.moveTo(0,0);
    for(const [x,y] of points)c.lineTo(x,y);
    c.lineTo(0,h);c.closePath();c.clip();
  }
}
function pixelEdge(c,w,h,t) {
  const px=Math.round(h/17);
  c.beginPath();
  for(let y=0;y<h;y+=px)for(let x=0;x<w;x+=px){
    if(noise(x*.073+y*.039)<t*.7+t*.3*x/w)continue;
    c.rect(x,y,px,px);
  }
  c.clip();
}

export function geometry(room,w,h) {
  const [,,sw,sh]=room.crop;
  const scale=Math.max(w/sw,h/sh);
  const width=sw*scale,height=sh*scale;
  const [ax,ay,ah]=room.anchor;
  return { x:clamp(w*.5-width*ax,w-width,0), y:clamp(h*.94-height*ay,h-height,0), width,height,ah };
}

export function figureBox(room,roomBox,w,h,aspect,variant,p) {
  let s=roomBox.ah*(variant==='leap'?1+p*.48:variant==='run'?.47+p*.64:1);
  let shift=0, rise=0, a=0;
  if(variant==='leap')rise=155*ease(p);
  if(variant==='run'){shift=Math.sin(p*43)*13*(1-p);rise=Math.abs(Math.sin(p*43))*16*(1-p);a=Math.sin(p*43)*.034;}
  if(variant==='duck')shift=-p*w*.09;
  if(variant==='divine')rise=95*ease(p);
  if(variant==='breath')rise=75*span(p,.55,1);
  if(variant==='spotlight'){a=Math.sin(span(p,.48,.9)*Math.PI)*.14;rise=-a*95;}
  if(variant==='feed')a=-Math.sin(span(p,.64,1)*Math.PI)*.09;
  const height=Math.min(h*.72,h*s,w*.90/aspect),width=height*aspect;
  const x=clamp(room.anchor[0]*roomBox.width+roomBox.x+shift,width*.5+6,w-width*.5-6);
  const y=clamp(room.anchor[1]*roomBox.height+roomBox.y-height-rise,h*.06,h-height);
  return {x,y,width,height,a};
}

function galleryWall(c,w,h,gallery) {
  c.fillStyle='#e6dac2';c.fillRect(0,0,w,h);
  const columns=w/h<.82?2:3,rows=6/columns;
  const gap=Math.min(w*.035,24),padX=w*.055,padTop=h*.102,padBottom=h*.12;
  const width=(w-padX*2-gap*(columns-1))/columns,height=(h-padTop-padBottom-gap*(rows-1))/rows;
  gallery.forEach((image,i)=>{
    const x=padX+i%columns*(width+gap),y=padTop+Math.floor(i/columns)*(height+gap);
    c.fillStyle='#bba78a';c.fillRect(x+3,y+5,width,height);
    c.fillStyle='#fff3d9';c.fillRect(x,y,width,height);
    imageCover(c,image,x+7,y+7,width-14,height-22);
    label(c,['03','64','69','65','81','70'][i],x+width*.5,y+height-4,ink,10);
  });
}

export function drawScene(canvas,room,variant,media,state) {
  const {clientWidth,clientHeight}=canvas, dpr=Math.min(devicePixelRatio,2);
  if(!clientWidth||!clientHeight)return;
  const pixelW=Math.round(clientWidth*dpr),pixelH=Math.round(clientHeight*dpr);
  if(canvas.width!==pixelW||canvas.height!==pixelH){canvas.width=pixelW;canvas.height=pixelH;}
  const h=600,w=clientWidth/clientHeight*h;
  const c=canvas.getContext('2d');
  const {progress,reduced,preview,playing,down,count,cursor:xy,sample}=state;
  const cursor={x:xy.x*w,y:xy.y*h,active:xy.active};
  const p=span(progress,0,.74), reveal=span(progress,.74,1);
  c.setTransform(pixelW/w,0,0,pixelH/h,0,0);
  c.fillStyle=room.color;c.fillRect(0,0,w,h);
  if(sample&&media.sample){
    imageCover(c,media.sample,0,0,w,h);return;
  }
  if(reveal>0){
    if(variant==='pat'&&media.gallery?.length===6)galleryWall(c,w,h,media.gallery);
    else imageCover(c,media.photo,0,0,w,h);
    if(reveal>=1)return;
    c.save();
    if(reduced)c.globalAlpha=1-reveal;
    else if(variant==='breath')pixelEdge(c,w,h,reveal);
    else paperEdge(c,w,h,reveal);
  }
  const roomBox=geometry(room,w,h);
  if(media.world?.naturalWidth){
    const {x,y,width,height}=roomBox;
    if(variant==='run'&&playing&&!reduced){
      const stretch=1+p*.33;
      const x0=x-(stretch-1)*width*.5,y0=y-(stretch-1)*height*.38;
      const sx=width*stretch/room.crop[2],sy=height*stretch/room.crop[3];
      c.drawImage(media.world,...room.crop,x0,y0,width*stretch,height*stretch);
      // Cover the static checkerboard with adjacent sky while the separate tape moves.
      c.drawImage(media.world,102,1130,196,18,x0+44*sx,y0+54*sy,202*sx,37*sy);
    }else c.drawImage(media.world,...room.crop,x,y,width,height);
  }
  const figure=media.figure;
  const motion=reduced||!playing?'':variant;
  const aspect=figure?.naturalHeight?figure.naturalWidth/figure.naturalHeight:.54;
  const bob=figureBox(room,roomBox,w,h,aspect,motion,p);
  if(figure?.naturalWidth){
    oval(c,bob.x,bob.y+bob.height-4,bob.width*.35,9,'#241c2454');
    rotate(c,bob.x,bob.y+bob.height*.55,bob.a,()=>{
      if(room.flip)c.scale(-1,1);
      if(variant==='log'&&!reduced&&(playing||preview)){
        const handsAndBody=[[0,1],[0,.226],[.12,.226],[.092,.181],[.119,.147],[.145,.154],[.146,.134],[.173,.135],[.184,.127],[.216,.125],[.235,.149],[.262,.156],[.29,.161],[.282,.183],[.255,.21],[.25,.22],[.61,.22],[.635,.186],[.626,.152],[.651,.135],[.682,.127],[.697,.112],[.748,.104],[.777,.106],[.799,.123],[.813,.144],[.799,.178],[.77,.216],[1,.226],[1,1]];
        polygon(c,handsAndBody.map(([x,y])=>[(x-.5)*bob.width,(y-.55)*bob.height]));
        c.clip();
      }
      c.drawImage(figure,-bob.width*.5,-bob.height*.55,bob.width,bob.height);
    });
  }
  if(!reduced&&(playing||preview||count)){
    c.save();
    effects[variant]({c,w,h,p,bob,cursor,count,photo:media.photo,down,roomBox});
    c.restore();
  }
  if(reveal>0){
    c.restore();
    if(!reduced&&variant!=='breath')paperEdge(c,w,h,reveal,true);
  }
}
