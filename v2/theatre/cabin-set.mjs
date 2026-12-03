import { DEPTH, FLOOR, Three, WIDTH } from './kit.mjs';
import { clutter, contactShadow, crayon, endGrain, jitter, logWall, randomFrom, stock, stoneCourse, texture, timber } from './miniature-craft.mjs';

export function cabinSet(kit) {
  const random=randomFrom(76021);
  const boardGrain=crayon('wood');
  const wood=color=>stock(boardGrain,color);
  const chestnut=wood(0x955336), fir=wood(0xb27a4d);
  const bark=stock(crayon('bark'),0xa35936);
  const rings=stock(endGrain(),0xffffff);
  const ivory=kit.surface(0xf1dab0);
  const felt=crayon('fabric');
  const iron=kit.surface(0x594643);
  const metal=kit.surface(0xa47542);
  const moss=kit.surface(0x745241);
  const edge=kit.group();
  kit.block(WIDTH,.46,DEPTH,0,0,0,wood(0x7d442f),edge,.04);
  for(const y of [-.166,-.092,-.019,.055,.12,.182]){
    kit.block(WIDTH-.018,.017,.014,0,y,DEPTH/2+.007,y>.10?ivory:chestnut,edge,.003);
  }
  const floors=[0xb17c4c,0xcb9b6b,0xd2a36f,0x9f6a44].map(wood);
  for(let i=0;i<15;i++){
    const plank=kit.block(8.42,.074,.473,(random()-.5)*.07,FLOOR-.033,-3.47+i*.493,floors[i%4],edge,.018);
    plank.rotation.y=(random()-.5)*.004;
  }
  kit.join(edge.children);

  const shell=kit.group();
  logWall(kit,{length:8.16,courses:9,radius:.229,origin:[-.06,.409,-3.43],axis:[1,0,0],random,bark,rings,chinking:ivory,parent:shell});
  logWall(kit,{length:4.65,courses:8,radius:.227,origin:[-4.03,.567,-1.22],axis:[0,0,1],random,bark,rings,chinking:ivory,parent:shell});
  const saddle=kit.surface(0x60402e);
  for(let i=0;i<8;i++){
    const groove=kit.ring(.159,.017,-4.025,.565+i*.352,-3.37,saddle,shell,Math.PI*1.14);
    groove.rotation.z=.22;groove.rotation.y=.20;
  }

  const window=kit.group(-.85,2.73,-3.17);
  kit.block(2.84,1.34,.18,0,0,-.025,ivory,window,.022);
  kit.block(2.75,1.26,.20,0,0,.006,chestnut,window,.025);
  const sky=kit.texture(new URL('art/cabin-sky.webp',import.meta.url));
  kit.surfacePlane(2.51,1.04,0,0,.117,stock(sky,0xfde1bb,{emissiveMap:sky,emissive:0xff9762,emissiveIntensity:.40}),window);
  kit.block(.049,1.04,.056,0,0,.152,fir,window);
  kit.block(2.54,.049,.056,0,-.09,.152,fir,window);
  kit.block(2.98,.102,.31,0,-.625,.099,fir,window,.018);
  kit.block(3.07,.093,.08,0,.626,.168,metal,window,.016);
  const check=texture(128,128,(p,w,h)=>{
    p.fillStyle='#f5dcae';p.fillRect(0,0,w,h);
    for(let i=0;i<8;i+=2){
      p.fillStyle='#b95a4fb0';p.fillRect(i*16,0,16,h);p.fillRect(0,i*16,w,16);
    }
    p.strokeStyle='#fff4d45b';
    for(let i=0;i<128;i+=3){p.beginPath();p.moveTo(0,i);p.lineTo(128,i);p.stroke();}
  });
  const gingham=stock(check,0xffffff);
  for(const side of [-1,1]){
    for(let i=0;i<5;i++){
      const fold=kit.block(.096,1.00-i*.051,.041,side*(1.28-i*.084),.067+i*.015,.208+(i%2)*.051,gingham,window,.012);
      fold.rotation.z=side*(i*.041-.033);
    }
    kit.block(.40,.041,.059,side*1.134,-.17,.284,ivory,window);
  }

  const hearth=kit.group(.78,FLOOR,-1.51);
  const mortar=kit.surface(0x47352f);
  const soot=texture(128,160,(p,w,h)=>{
    const coal=p.createRadialGradient(w*.5,h*.73,3,w*.46,h*.52,h*.62);
    coal.addColorStop(0,'#30212a');coal.addColorStop(.65,'#191b29');coal.addColorStop(1,'#503431');
    p.fillStyle=coal;p.fillRect(0,0,w,h);
    for(let i=0;i<1100;i++){p.fillStyle=i%3?'#f1dbb624':'#15172274';p.fillRect(random()*w,random()*h,2+random()*8,.8);}
  });
  kit.block(3.40,.15,2.38,0,.075,.19,ivory,hearth,.038);
  kit.block(3.33,.066,2.34,0,.175,.19,kit.surface(0x988787),hearth,.025);
  kit.block(2.64,2.45,.35,0,1.41,-.61,mortar,hearth,.032);
  kit.surfacePlane(1.84,1.72,0,1.03,-.421,stock(soot,0xffffff),hearth);
  const pieces=[];
  for(let course=0;course<6;course++){
    for(const side of [-1,1]){
      for(let row=0;row<2;row++){
        pieces.push({x:side*(.93+row*.31)+(course%2-.5)*.056,y:.344+course*.272,z:.018+(row%2)*.07,w:.325,h:.247,d:.73});
      }
    }
  }
  for(let i=0;i<9;i++){
    const a=.09+i*.37;
    pieces.push({x:Math.cos(a)*.87,y:1.19+Math.sin(a)*.76,z:.048,w:.37,h:.26,d:.82,angle:a-Math.PI/2});
  }
  for(let row=0;row<4;row++){
    const w=3-row%2;
    for(let i=0;i<w;i++)pieces.push({x:(i-(w-1)/2)*.50,y:2.47+row*.26,z:-.165,w:.51,h:.244,d:.67});
    pieces.push({x:-.61,y:2.47+row*.26,z:-.40,w:.25,h:.242,d:.48});
    pieces.push({x:.61,y:2.47+row*.26,z:-.40,w:.25,h:.242,d:.48});
  }
  stoneCourse({pieces,material:stock(crayon('stone'),0xbb9990),parent:hearth,random});
  kit.block(1.82,.115,.82,0,3.47,-.15,chestnut,hearth,.036);
  const mantel=kit.group(0,2.18,.22,hearth);
  timber({length:3.02,radius:.143,random,bark,rings,parent:mantel});
  kit.block(3.13,.062,.82,0,.112,.024,fir,mantel,.021);
  const framed=kit.prop('mantel-photo','Open the log photograph',kit.group(.65,.328,.33,mantel),.34,'pages',[.56,.57,.25],[0,0,0]);
  framed.rotation.z=-.084;
  kit.block(.56,.64,.078,0,0,0,chestnut,framed,.018);
  kit.block(.483,.559,.083,0,.005,.006,ivory,framed,.008);
  kit.surfacePlane(.408,.490,0,.007,.055,new Three.MeshBasicMaterial({
    map:kit.texture(new URL('../../docs/redesign/ideation/round3/frames/76.jpg',import.meta.url)),
  }),framed);
  const wax=kit.surface(0xead7a4);
  kit.round(.079,.196,-.45,.245,.38,wax,mantel,.071,12);
  kit.round(.012,.043,-.45,.359,.38,iron,mantel,.011,6);
  for(const [i,x] of [-1.08,-.87,-.74].entries()){
    const cone=kit.round(.052+i*.005,.124+i*.025,x,.22,.315,moss,mantel,.026,9);
    cone.rotation.z=.14+i*.36;
    kit.ring(.044,.012,x,.222,.315,fir,mantel).rotation.x=Math.PI/2;
  }
  for(const x of [-.59,.59]){
    kit.barrel([[x-.11,.208,.55],[x,.313,.52],[x,.37,.19],[x,.24,-.30]],.036,iron,hearth);
    kit.ball(.061,.062,.061,x,.38,.24,metal,hearth);
  }
  for(let i=0;i<5;i++)kit.block(1.48,.033,.032,0,.25,-.36+i*.135,iron,hearth);
  const embers=kit.group(0,.269,.015,hearth);
  for(let i=0;i<2;i++){
    const char=kit.group(-.17+i*.37,.026,-.17+i*.22,embers);
    char.rotation.y=.33+i*.57;
    timber({length:1.11,radius:.087,random,bark:kit.surface(0x4a342b),rings,parent:char});
  }
  const ash=kit.surface(0x766361);
  clutter(Array.from({length:13},()=>({radius:.067,make(x,z,angle){
    kit.block(.065+random()*.058,.018,.038,x,.278,z,ash,hearth).rotation.y=angle;
  }})),[-.62,.62,.13,.68],random);
  kit.barrel([[1.60,.07,.60],[1.57,.24,.57],[1.51,.76,.38],[1.48,1.23,.19]],.022,iron,hearth);
  kit.ring(.061,.015,1.48,1.23,.19,metal,hearth);
  kit.barrel([[1.73,.07,.50],[1.71,.65,.47],[1.59,1.16,.24]],.024,iron,hearth);

  const door=kit.group(3.18,FLOOR,-2.77);
  kit.block(1.32,2.53,.25,0,1.22,0,ivory,door,.014);
  kit.block(1.16,2.39,.21,0,1.22,.066,chestnut,door,.018);
  for(let i=0;i<4;i++){
    kit.block(.268,2.26,.056,-.416+i*.277,1.205,.193,i%2?fir:chestnut,door,.012);
  }
  for(const y of [.37,1.88]){
    kit.block(.95,.09,.065,0,y,.235,moss,door,.011);
    for(const x of [-.43,.43])kit.ball(.026,.026,.019,x,y,.275,metal,door);
  }
  kit.block(.32,.07,.09,-.26,1.17,.28,iron,door,.021);
  kit.ball(.064,.069,.066,-.34,1.18,.335,metal,door);
  kit.block(1.41,.068,.51,0,.048,.234,ivory,door,.016);
  for(let i=0;i<3;i++)kit.round(.043,.15,-.93-i*.28,1.87+i*.065,.075,metal,door,.043,10).rotation.x=Math.PI/2;
  const scarf=stock(felt,0x924c53);
  for(let i=0;i<4;i++)kit.block(.093,.59-i*.062,.027,-1.07-i*.04,1.61+i*.039,.155+i*.011,scarf,door,.008).rotation.z=-(.10+i*.065);
  const crate=kit.group(3.34,FLOOR,.43);
  kit.block(1.10,.084,.76,0,.06,0,chestnut,crate,.009);
  for(const side of [-1,1]){
    kit.block(.065,.35,.76,side*.52,.227,0,fir,crate,.012);
    for(let j=0;j<3;j++)kit.block(1.03,.090,.053,0,.135+j*.103,side*.35,j%2?chestnut:fir,crate,.011);
  }
  for(let i=0;i<6;i++){
    const branch=kit.group((i%3-.94)*.26,.18+Math.floor(i/3)*.16,(i%2-.5)*.24,crate);
    branch.rotation.y=(i%3)*.36;branch.rotation.z=.014*i;
    timber({length:.59+i*.055,radius:.090+i%3*.017,bark,rings,random,parent:branch,axis:[0,0,1]});
  }
  const axe=kit.group(2.67,1.87,-3.12);
  axe.rotation.z=-.41;
  kit.barrel([[.21,-.51,0],[.09,-.17,0],[.01,.14,0]],.047,fir,axe);
  kit.block(.31,.224,.098,-.09,.173,0,iron,axe,.037).rotation.z=.18;

  const rug=kit.group(.73,FLOOR+.014,1.65);
  rug.rotation.y=-.06;
  const rugStock=texture(384,248,(p,w,h)=>{
    p.fillStyle='#a45747';p.fillRect(0,0,w,h);
    const colors=['#e2b88c','#843c39','#e3c49c','#3f6261','#ebcc92','#a14f42'];
    for(let i=0;i<18;i++){p.fillStyle=colors[i%6];p.fillRect(0,i*14,w,8+(i%4));}
    for(let i=0;i<8300;i++){
      p.strokeStyle=i%4?'#fff2cc45':'#50343258';
      const x=random()*w,y=random()*h;p.beginPath();p.moveTo(x,y);p.lineTo(x+(i%3?2:0),y+(i%3?0:4));p.stroke();
    }
  });
  const rugMesh=kit.surfacePlane(3.96,1.93,0,.004,0,stock(rugStock,0xffffff,{side:Three.DoubleSide}),rug);
  rugMesh.rotation.x=-Math.PI/2;
  for(const side of [-1,1])for(let i=0;i<27;i++){
    const tassel=kit.block(.014,.011,.13+random()*.09,-1.95+i*.147,.014,side*(.987+random()*.05),ivory,rug);
    tassel.rotation.y=(random()-.5)*.21;
  }
  kit.join(rug.children);
  const chair=kit.group(-3.35,FLOOR,.62);
  chair.rotation.y=.64;
  const russet=stock(felt,0x9b4e46);
  for(const x of [-.38,.38]){
    kit.barrel([[x,.15,-.62],[x,.035,-.36],[x,.01,.04],[x,.05,.41],[x,.14,.62]],.046,chestnut,chair);
    kit.barrel([[x,.12,.30],[x,.53,.31],[x,.87,.29]],.037,fir,chair);
    kit.barrel([[x,.13,-.38],[x,.69,-.31],[x,1.29,-.44],[x,1.47,-.49]],.044,chestnut,chair);
    kit.block(.10,.060,.72,x,.89,.015,fir,chair,.018);
  }
  kit.block(.79,.10,.72,0,.54,-.019,fir,chair,.021);
  kit.block(.66,.12,.64,0,.63,-.025,russet,chair,.035);
  for(let i=0;i<5;i++){
    const slat=kit.block(.091,.70,.045,-.284+i*.142,1.095,-.374,fir,chair,.021);
    slat.rotation.x=-.163;
  }
  kit.block(.86,.091,.079,0,1.46,-.469,chestnut,chair,.02);
  kit.block(.23,.49,.052,.225,1.00,-.318,stock(felt,0xd2a867),chair,.009).rotation.z=.11;
  contactShadow(kit,{x:-3.35,y:FLOOR,z:.62,rx:.64,rz:.64,parent:kit.root});

  const table=kit.group(-2.82,FLOOR,-1.80);
  kit.round(.43,.093,0,.68,0,fir,table,.43,18);
  for(const angle of [0,2.09,4.18]){
    const x=.23*Math.cos(angle),z=.23*Math.sin(angle);
    kit.barrel([[x*1.4,.005,z*1.4],[x,.4,z],[x,.66,z]],.037,chestnut,table);
  }
  const lamp=kit.group(-.12,.73,.08,table);
  const amber=kit.surface(0xebbc68);
  kit.round(.14,.046,0,.022,0,iron,lamp,.14,14);
  kit.round(.136,.25,0,.18,0,new Three.MeshStandardMaterial({color:0xf0ad56,emissive:0xf9a640,emissiveIntensity:.21,roughness:1}),lamp,.076,12);
  kit.round(.18,.057,0,.321,0,iron,lamp,.072,12);
  kit.ring(.107,.014,0,.359,0,metal,lamp,Math.PI);
  for(let i=0;i<3;i++){
    const a=i*Math.PI*2/3;
    kit.barrel([[Math.cos(a)*.137,.04,Math.sin(a)*.137],[Math.cos(a)*.083,.32,Math.sin(a)*.083]],.013,metal,lamp);
  }
  const mug=kit.group(.223,.73,.061,table);
  kit.round(.073,.134,0,.069,0,kit.surface(0x668381),mug,.080,13);
  kit.ring(.055,.014,.076,.09,0,ivory,mug);
  kit.block(.194,.033,.151,.188,.737,-.162,ivory,table);
  kit.block(.179,.033,.128,.197,.76,-.168,amber,table).rotation.y=.18;
  const broom=kit.group(-3.63,FLOOR,-2.48);
  broom.rotation.z=.16;
  kit.round(.026,1.41,0,.76,0,fir,broom,.023,9);
  for(let i=0;i<7;i++)kit.round(.021,.22,(i-3)*.037,.11,0,amber,broom,.014,7).rotation.z=(i-3)*.093;
  kit.block(.191,.043,.083,0,.166,.01,chestnut,broom);
  return { bark, rings, random };
}
