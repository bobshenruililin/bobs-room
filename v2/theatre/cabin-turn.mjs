import { Three, FLOOR, WIDTH, DEPTH, smooth, pulse } from './kit.mjs';
import { works } from './carryistic.mjs';

function printTexture(width, height, draw) {
  const canvas = Object.assign(document.createElement('canvas'), {width, height});
  const context = canvas.getContext('2d');
  draw(context);
  const texture = new Three.CanvasTexture(canvas);
  texture.colorSpace = Three.SRGBColorSpace;
  return {texture, context};
}

function cardGrain() {
  let seed = 17413;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  return printTexture(512, 512, ctx => {
    ctx.fillStyle = '#efdfce';
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 14500; i++) {
      ctx.fillStyle = i % 5 ? '#65483315' : '#fffaf0a0';
      ctx.fillRect(random()*512, random()*512, .8+random()*2.7, .5+random()*.8);
    }
    ctx.lineWidth = .55;
    for (let i = 0; i < 6200; i++) {
      const x = random()*512, y = random()*512, length = 2+random()*12;
      ctx.strokeStyle = i % 3 ? '#fff8eb38' : '#563a2928';
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x+length, y-length*.35);
      ctx.stroke();
    }
  }).texture;
}

function folioTexture() {
  const texture = printTexture(2048, 104, ctx => {
    ctx.fillStyle='#f7e8ce';
    ctx.fillRect(0,0,2048,104);
    const width=2048/74;
    for(let i=0;i<74;i++){
      const first=works[i%works.length].color;
      const second=works[(i*7+3)%works.length].color;
      const x=width*i+2;
      ctx.fillStyle=first;
      ctx.fillRect(x,12,width-4,72);
      ctx.globalAlpha=.55;
      ctx.fillStyle=second;
      ctx.beginPath();
      ctx.moveTo(x,84);ctx.lineTo(x+width*.55,30+(i%5)*8);ctx.lineTo(x+width-4,72);ctx.lineTo(x+width-4,84);ctx.fill();
      ctx.globalAlpha=1;
      ctx.fillStyle='#fff0cd';
      ctx.fillRect(x+4,17+(i%4)*7,3,8);
      ctx.fillStyle='#ad765d';
      ctx.fillRect(x+1,90,width*.55,2);
    }
  }).texture;
  texture.anisotropy=4;
  return texture;
}

function ribbon(kit, material, knots, height, parent) {
  const curve=new Three.CatmullRomCurve3(knots.map(p=>new Three.Vector3(...p)));
  const segments=148;
  const positions=[], uv=[], indices=[];
  for(let i=0;i<=segments;i++){
    const u=i/segments, point=curve.getPointAt(u);
    positions.push(point.x,point.y,point.z,point.x,point.y+height,point.z+.019);
    uv.push(u,0,u,1);
    if(i<segments){const a=i*2; indices.push(a,a+2,a+1,a+1,a+2,a+3);}
  }
  const geometry=new Three.BufferGeometry();
  geometry.setIndex(indices);
  geometry.setAttribute('position',new Three.Float32BufferAttribute(positions,3));
  geometry.setAttribute('uv',new Three.Float32BufferAttribute(uv,2));
  geometry.computeVertexNormals();
  kit.mesh(geometry,material,0,0,0,parent);
  return growth=>geometry.setDrawRange(0,Math.ceil(growth*segments)*6);
}

function foldedStand(kit, width, material, parent) {
  const shape=new Three.Shape();
  shape.moveTo(0,0);shape.lineTo(.39,0);shape.lineTo(.06,.61);shape.closePath();
  const geometry=new Three.ExtrudeGeometry(shape,{depth:width,bevelEnabled:false});
  const stand=kit.mesh(geometry,material,width/2,0,-.024,parent);
  stand.rotation.y=-Math.PI/2;
}

function cutout(kit, texture, width, height, parent) {
  const face=new Three.MeshStandardMaterial({
    map:texture, alphaTest:.47, side:Three.DoubleSide, roughness:.94,
    emissive:0xeee1cf, emissiveMap:texture, emissiveIntensity:.13
  });
  const back=face.clone();
  back.emissiveIntensity=0;
  back.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.rgb=vec3(0.92,0.82,0.68);');
  };
  kit.surfacePlane(width,height,0,height/2,-.021,back,parent);
  return kit.surfacePlane(width,height,0,height/2,.007,face,parent);
}

export function cabinTurn(kit) {
  const grain=cardGrain();
  const stock=(color,extra={})=>new Three.MeshStandardMaterial({color,map:grain,roughness:.92,...extra});
  const kraft=stock(0xc68c5a), dark=stock(0x713d2c), seam=stock(0xffe3b6);
  const barks=[0x9b5134,0x88452e,0xa45c3c,0x925032].map(color=>stock(color));
  const floor=[0xe5b87f,0xd9a670,0xe8bea2,0xcf9a68].map(color=>stock(color));
  const stones=[0x9d8790,0xac9794,0x877680].map(color=>stock(color));
  const charcoal=stock(0x4c2d30);
  const brassy=kit.surface(0xd0a560,'',.23);
  const edges=kit.group();
  const board=(w,h,d,x,y,z,surface,group=edges)=> {
    kit.block(w,h,d,x,y,z,seam,group,.025);
    kit.block(w-.055,h-.047,d+.008,x,y,z,surface,group,.02);
  };
  kit.block(WIDTH,.46,DEPTH,0,0,0,dark,edges,.06);
  kit.block(WIDTH+.015,.034,DEPTH+.015,0,.182,0,seam,edges,.008);
  for(const at of [-.166,-.092,-.019,.056,.119]){
    kit.block(WIDTH-.033,.011,.016,0,at,DEPTH/2,at>0?kraft:barks[1],edges,.004);
  }
  for(let i=0;i<14;i++){
    kit.block(8.42,.079,.479,0,FLOOR-.032,-3.25+i*.50,floor[i%4],edges,.018);
  }
  const rear=kit.group(0,0,-3.45);
  const left=kit.group(-4.07,0,1.93,rear);
  left.rotation.y=Math.PI/2;
  for(let i=0;i<8;i++){
    board(8.42,.445,.22,0,.482+i*.433,0,barks[i%4],rear);
    board(4.75,.402,.24,0,.45+i*.39,0,barks[(i+1)%4],left);
  }
  // The folded strips have white exposed ends where the side wall is cut away.
  for(let i=0;i<8;i++) {
    kit.round(.137,.025,-4.07,.45+i*.39,4.323,seam,rear,.137,10).rotation.x=Math.PI/2;
    kit.ring(.083,.007,-4.07,.45+i*.39,4.343,kraft,rear);
  }
  const windowFrame=kit.group(-.89,2.83,-3.25);
  board(2.8,1.30,.095,0,0,0,seam,windowFrame);
  const sky=kit.texture(new URL('art/cabin-sky.webp',import.meta.url));
  kit.surfacePlane(2.60,1.10,0,0,.064,new Three.MeshStandardMaterial({map:sky,emissiveMap:sky,emissive:0xffa783,emissiveIntensity:.34,roughness:1}),windowFrame);
  kit.block(.048,1.14,.055,0,0,.113,kraft,windowFrame);
  kit.block(2.66,.044,.056,0,-.067,.113,kraft,windowFrame);

  const handle=kit.prop('handle','Close the drawer',kit.group(0,.06,DEPTH/2+.073),.20,'drawer',[1.2,.32,.28],[0,0,.10]);
  kit.barrel([[-.43,.047,.06],[-.32,-.082,.144],[0,-.129,.18],[.32,-.082,.144],[.43,.047,.06]],.041,brassy,handle);
  for(const side of [-1,1])kit.ball(.083,.082,.061,side*.43,.047,.007,brassy,handle);
  const hearth=kit.group(.78,FLOOR,-1.51);
  kit.block(3.43,.155,2.13,0,.08,.11,seam,hearth,.041);
  kit.block(3.34,.064,2.07,0,.18,.11,stones[0],hearth,.026);
  board(2.72,2.70,.36,0,1.39,-.62,stones[1],hearth);
  kit.block(1.68,1.54,.16,0,.99,-.40,charcoal,hearth,.048);
  for(const side of [-1,1])for(let row=0;row<5;row++) {
    board(.52,.361,.82,side*1.11,.371+row*.352,-.097+(row%2)*.045,stones[(row+side+4)%3],hearth);
  }
  board(2.96,.207,1.12,0,2.05,-.08,dark,hearth);
  kit.block(3.04,.052,1.18,0,2.175,-.08,kraft,hearth,.023);
  const door=kit.group(3.12,FLOOR,-2.77);
  kit.block(1.24,2.48,.26,0,1.25,0,charcoal,door,.028);
  board(1.02,2.25,.13,0,1.237,.190,barks[0],door);
  for(const y of [.68,1.74]){
    kit.block(.75,.78,.047,0,y,.281,dark,door,.013);
    kit.block(.63,.66,.050,0,y,.309,barks[1],door,.011);
  }
  kit.ball(.071,.073,.072,-.34,1.19,.37,brassy,door);
  kit.block(1.31,.071,.46,0,.054,.24,seam,door,.016);

  const actor=kit.group(-1.63,FLOOR+.008,1.75);
  foldedStand(kit,.61,seam,actor);
  const quiet=kit.group(0,0,0,actor);
  cutout(kit,kit.texture(new URL('art/turn-bob-scroll.webp',import.meta.url)),1.96,2.94,quiet);
  const throwBob=kit.group(0,0,0,actor);
  cutout(kit,kit.texture(new URL('art/cabin-bob.webp',import.meta.url)),1.38,2.88,throwBob);
  kit.photo(kit.group(-.58,2.38,.18,actor),'Reveal the sunset photograph',[.35,.42,.30],[0,0,0]);

  const tally=printTexture(256,256,()=>{});
  const tallyCard=kit.group(-2.96,2.64,-3.24);
  tallyCard.rotation.z=-.075;
  board(1.33,1.33,.083,0,0,0,seam,tallyCard);
  kit.surfacePlane(1.24,1.24,0,0,.052,new Three.MeshStandardMaterial({map:tally.texture,roughness:.95}),tallyCard);
  let count=-1;
  function updateTally(number){
    if(number===count)return;
    count=number;
    const ctx=tally.context;
    ctx.fillStyle='#efdbb1';ctx.fillRect(0,0,256,256);
    ctx.fillStyle='#6c3e34';
    ctx.textAlign='center';ctx.font='bold Italic 128px Georgia';ctx.fillText(String(number),128,146);
    ctx.font='bold 25px sans-serif';ctx.fillText('SCREENS',128,194);
    ctx.strokeStyle='#9c493a';ctx.lineWidth=5;
    ctx.beginPath();ctx.moveTo(46,213);ctx.quadraticCurveTo(126,207,204,213);ctx.stroke();
    tally.texture.needsUpdate=true;
  }

  const stripStock=folioTexture();
  const tapeMat=new Three.MeshStandardMaterial({map:stripStock,side:Three.DoubleSide,roughness:.92});
  const tapes=kit.group();
  const knots=[
    [2.9,.39,-2.20],[3.35,.51,-.68],[3.0,.43,1.61],[1.9,.36,2.91],[.43,.37,2.98],
    [-1.25,.68,2.58],[-2.88,1.03,2.72],[-3.66,1.29,1.77],[-3.27,1.28,1.22],
    [-2.14,1.05,1.15],[-.92,1.20,1.48],[-.78,1.09,2.15],[-2.54,.83,2.75],
    [-3.52,.56,2.37],[-3.88,.85,.18],[-3.58,1.62,-1.32],[-2.72,2.07,-2.64],
    [-.93,2.38,-2.95],[.13,2.77,-2.83],[1.72,2.55,-2.86],[2.29,2.15,-2.68],[2.91,2.85,-2.71],
  ];
  const drawScroll=ribbon(kit,tapeMat,knots,.41,tapes);
  kit.prop('log','Throw the log',tapes,.36,'pages',[2.0,1.3,1.9],[-2.07,1.01,1.77]);

  const envelope=kit.prop('note','Open Carry’s note',kit.group(3.08,FLOOR+.09,-2.49),.4,'pages',[.87,.27,.62],[0,.17,0]);
  const noteStock=stock(0xffe0a5,{emissive:0xe59d50,emissiveIntensity:.29});
  board(.88,.059,.60,0,0,0,noteStock,envelope);
  const flap=new Three.Shape();flap.moveTo(-.42,.225);flap.lineTo(0,-.135);flap.lineTo(.42,.225);flap.closePath();
  const flapMesh=kit.mesh(new Three.ShapeGeometry(flap),stock(0xffefc5),0,.038,0,envelope);
  flapMesh.rotation.x=-Math.PI/2;
  kit.ball(.082,.042,.079,0,.046,.13,stock(0xa3413b),envelope);

  const log=kit.group();
  kit.round(.219,1.57,0,0,0,tapeMat,log,.219,28).rotation.z=Math.PI/2;
  for(const side of [-1,1]){
    const cap=kit.round(.218,.048,side*.795,0,0,seam,log,.218,24);
    cap.rotation.z=Math.PI/2;
    for(const radius of [.051,.102,.152,.191])kit.ring(radius,.009,side*.824,0,0,barks[0],log).rotation.y=Math.PI/2;
  }
  const fire=kit.group(.70,.46,-1.39);
  const amber=new Three.PointLight(0xff984a,0,5,2);
  amber.position.set(.05,.70,.28);fire.add(amber);
  const tongues=[0xffbf69,0xff994a,0xf57444,0xffd981,0xfcb25c].map((color,i)=>{
    const height=1.12+(i%3)*.26, width=.40+(i%2)*.12;
    const shape=new Three.Shape();
    shape.moveTo(-width*.7,0);
    shape.bezierCurveTo(-width*1.21,.36,width*.14,height*.72,width*.18,height);
    shape.bezierCurveTo(width*.42,height*.56,width*1.06,.38,width*.64,0);
    shape.closePath();
    const flame=kit.mesh(new Three.ExtrudeGeometry(shape,{depth:.019,bevelEnabled:false,curveSegments:8}),
      stock(color,{emissive:color,emissiveIntensity:.52}),-.49+i*.234,.03,i*.086,fire);
    flame.castShadow=false;
    return flame;
  });
  const sparks=Array.from({length:13},(_,i)=>{
    const color=i%4===0 ? 0xffd68b : i%3===0 ? 0xd7744c : 0xed9d58;
    const fleck=kit.block(.045+(i%4)*.015,.093,.011,0,0,0,stock(color,{emissive:color,emissiveIntensity:.42}),fire,.003);
    fleck.castShadow=false;
    return fleck;
  });

  const fan=kit.group(.84,.69,-.74);
  const rays=works.map(({id,title,color},i)=>{
    const strip=kit.group(0,0,0,fan);
    strip.rotation.y=(i-7)*.010;
    const length=3.47+(i%3)*.17;
    const shape=new Three.Shape();shape.moveTo(-.017,0);shape.lineTo(-.192,length-.057);
    shape.lineTo(.23,length+.029);shape.lineTo(.018,0);shape.closePath();
    const material=stock(color,{emissive:color,emissiveIntensity:.23,side:Three.DoubleSide});
    const sheet=kit.mesh(new Three.ExtrudeGeometry(shape,{depth:.024,bevelEnabled:false}),material,0,0,0,strip);
    sheet.castShadow=false;
    kit.prop('ray-'+id,title,strip,.1,'spark',[.36,.77,.11],[0,length-.25,.05]);
    kit.effects.get('ray-'+id).surface=sheet;
    return strip;
  });
  kit.join(edges.children);
  kit.join(rear.children);
  kit.join(left.children);
  kit.join(hearth.children);
  const start=new Three.Vector3(-1.63,3.13,1.82), finish=new Three.Vector3(.70,.51,-1.14);
  const clamp=Three.MathUtils.clamp;

  return (t, fx, still, hover) => {
    const roll=smooth(10,10.92,t);
    const raise=smooth(10.57,11.35,t);
    const flight=clamp((t-11.35)/.80,0,1);
    const fanOut=smooth(12.34,13.50,t);
    drawScroll(smooth(.07,5.69,t));
    tapes.visible=t<10.91;
    tapes.position.set(-1.63*roll,1.18*roll,1.75*roll);
    tapes.scale.setScalar(1-.91*roll);
    quiet.visible=t<10.62;
    throwBob.visible=t>=10.62;
    actor.rotation.z=still ? 0 : -.051*pulse(.85,3,8.2,10.5,t) -.105*pulse(10.49,10.85,11.32,12.0,t);
    actor.rotation.y=still ? .15 : .06+.22*pulse(10.40,11.30,11.53,12.69,t);
    envelope.visible=t>=6 && t<10.40;
    envelope.position.z=-2.49+1.45*smooth(6.10,7.28,t);
    envelope.rotation.y=.15+.29*smooth(6.22,7.28,t);
    envelope.scale.setScalar(1+(!still && t<8 ? .04*Math.sin(Math.max(0,t-7.28)*7) : 0));
    updateTally(t<1.84?12:t<3.86?41:74);

    log.visible=t>=10.39;
    log.scale.setScalar(.36+.64*smooth(10.39,10.92,t));
    log.position.copy(start).lerp(finish,flight);
    log.position.y-=1.62*(1-raise);
    log.position.y+=.69*4*flight*(1-flight);
    log.rotation.set(.24*Math.sin(flight*Math.PI),-.14+.76*flight,-.35*(1-raise)+.34*Math.sin(flight*Math.PI));
    fire.visible=t>=12.0;
    const ignition=smooth(12.04,12.59,t);
    amber.intensity=ignition*(8.1+(!still ? .35*Math.sin(t*18) : 0));
    for(const [i,leaf] of tongues.entries()){
      leaf.scale.y=Math.max(.02,ignition*(.93+.14*pulse(12.04,12.49,12.75,13.50,t)));
      leaf.rotation.z=(i-2)*.13;
    }
    for(const [i,fleck] of sparks.entries()){
      const age=clamp((t-12.08-i*.036)/(.86+(i%4)*.11),0,1);
      fleck.visible=!still && age>0 && age<1;
      if(!fleck.visible) continue;
      const spread=(i-6)*.235;
      fleck.position.set(spread*age,.32+(1.5+i%5*.21)*age,.32+Math.sin(i*1.2)*age*.56);
      fleck.rotation.set(age*4.6,i*.76,spread*age+age*2.18);
      fleck.scale.setScalar(1-smooth(.72,1,age));
    }
    for(const [i,strip] of rays.entries()){
      strip.visible=fanOut>.03;
      const bloom=Math.max(.06,smooth(12.34+i*.021,13.1+i*.029,t));
      const picked=hover==='ray-'+works[i].id;
      strip.scale.set(picked?1.12:1,bloom*(picked?1.035:1),1);
      strip.rotation.z=(i-7)*.177*fanOut;
      strip.position.z=(i%3)*.043+(picked?.12:0);
    }
  };
}
