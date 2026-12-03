import { FLOOR, Three, beat, pulse, smooth } from './kit.mjs';
import { books, contactShadow, practical, randomFrom, stock, texture } from './miniature-craft.mjs';

const evidence=new URL('art/evidence/',import.meta.url);
const card=kit=>kit.surface(0xead5b0);

function framed(kit, name, width, height, x, y, z, parent) {
  const mount=kit.group(x,y,z,parent);
  kit.block(width+.14,height+.14,.052,0,0,0,card(kit),mount,.008);
  const map=kit.texture(new URL(name,evidence));
  kit.surfacePlane(width,height,0,0,.031,new Three.MeshBasicMaterial({map}),mount);
  return mount;
}

function paddedTexture(title, background, ink, lines, width=384, height=242) {
  return texture(width,height,(p,w,h)=>{
    p.fillStyle=background;p.fillRect(0,0,w,h);
    p.strokeStyle=ink;p.lineWidth=4;p.strokeRect(10,10,w-20,h-20);
    p.fillStyle=ink;p.font='700 36px Georgia';p.textAlign='center';p.fillText(title,w/2,69,w-34);
    p.font='600 23px Georgia';
    lines.forEach((line,i)=>p.fillText(line,w/2,113+i*33,w-37));
    for(let i=0;i<5;i++){p.globalAlpha=.27;p.fillRect(53,204+i*4,w-106-i*14,1);}
  });
}

export function trainStory(kit) {
  const silver=kit.surface(0xbeb1a3), red=kit.surface(0xa5534f);
  const kraft=kit.surface(0xa8754e), pale=card(kit), paper=kit.surface(0xd8aa71);
  const gloss=paddedTexture('Healthcare', '#c8d9d6','#244b52',['Greater Bay Area','Follow-up programme']);
  const poster=kit.group(2.74,2.31,-2.55);
  const hinges=[];
  let parent=poster;
  for(let i=0;i<4;i++){
    const hinge=kit.group(i?.366:-.73,0,0,parent);
    const geometry=new Three.PlaneGeometry(.366,1.05);
    const uv=geometry.attributes.uv;
    for(let v=0;v<uv.count;v++)uv.setX(v,(uv.getX(v)+i)/4);
    kit.block(.367,1.074,.027,.183,0,-.012,pale,hinge);
    kit.mesh(geometry,stock(gloss,0xffffff,{side:Three.DoubleSide}),.183,0,.015,hinge);
    if(i>0)kit.block(.018,1.05,.014,0,0,.020,paper,hinge);
    hinges.push(hinge);
    parent=hinge;
  }
  kit.prop('poster','Fold the policy poster',poster,.6,'pages',[1.55,1.02,.26],[0,0,.02]);
  const parcel=kit.group();
  kit.prop('parcel','Open the parcel',parcel,.6,'pages',[1.22,.52,.84],[0,.18,.01]);
  kit.block(.94,.275,.59,0,.15,0,kraft,parcel,.028);
  kit.block(.21,.277,.607,0,.151,.004,pale,parcel,.013);
  const flaps=[-1,1].map(side=>{
    const flap=kit.group(side*.453,.303,0,parcel);
    kit.block(.47,.027,.586,-side*.229,.010,0,paper,flap);
    kit.block(.112,.013,.539,-side*.232,.029,0,pale,flap);
    return flap;
  });
  kit.sign('FIELD NOTES',.56,.15,-.12,.337,.04,{parent:parcel,size:50}).rotation.x=-Math.PI/2;
  const hands=[-1,1].map(side=>{
    const hand=kit.group(side*.70,.12,-.09,parcel);
    kit.block(.47,.124,.22,side*.13,0,0,side===1?red:silver,hand,.021);
    kit.block(.25,.121,.21,-side*.12,.006,0,kit.surface(0xc39574),hand,.025);
    for(let i=0;i<4;i++)kit.block(.085,.039,.043,-side*.22,i*.010,.074-i*.048,kit.surface(0xe1ab88),hand,.008);
    return hand;
  });
  const grid=kit.group(2.65,2.10,-2.43);
  const shots=[
    framed(kit,'train-licence.webp',.64,.81,-.62,.31,0,grid),
    framed(kit,'train-parcels.webp',.68,.81,.18,.36,.01,grid),
    kit.group(.63,-.38,.071,grid),
  ];
  kit.sign('TUITION',.67,.29,0,0,.055,{parent:shots[2],size:69,background:'#ede0c4'});
  kit.sign('REPORTED',.67,.20,0,-.202,.055,{parent:shots[2],size:63,background:'#ede0c4'});
  for(const [i,shot] of shots.entries()){
    shot.rotation.z=(i-1)*.085;
    kit.ball(.029,.032,.027,0,.387,.034,red,shot);
  }
  const caveat=kit.sign('Advertising, not completed applications.',1.60,.30,-.17,-.42,.052,{parent:grid,size:44});
  caveat.rotation.z=-.034;
  const tiny=kit.surfacePlane(.45,.31,-.76,-.78,.015,stock(gloss,0xffffff),grid);
  tiny.rotation.z=.069;
  const highlight=practical(kit.group(0,1.36,-2.34),0xffbc6e,7,1.1);
  const strip=kit.group(0,3.36,-2.56);
  for(let i=0;i<8;i++)kit.block(.37,.028,.099,-1.74+i*.50,0,0,kit.surface(i===5?0xbb604e:0xe6cf9f),strip,.007);
  for(const [i,x] of [-2.47,-.94,.64,2.05].entries()){
    for(let j=0;j<4;j++)kit.block(.142,.013,.050,x+.11*j,FLOOR+.009,2.7-i*1.2+j*.08,i%2?red:pale).rotation.y=.74;
  }
  const tote=kit.group(-3.13,FLOOR,-.17);
  kit.block(.53,.57,.305,0,.29,0,paper,tote,.072);
  kit.ring(.171,.025,0,.62,.02,kraft,tote,Math.PI);
  const newspaper=kit.group(-2.82,.81,-1.49);
  kit.block(.54,.018,.35,0,0,0,pale,newspaper,.007).rotation.y=.14;
  for(let i=0;i<8;i++)kit.block(.33-i%3*.04,.003,.012,.025,.013,-.127+i*.035,silver,newspaper).rotation.y=.14;
  const umbrella=kit.group(3.48,FLOOR+.30,1.16);
  umbrella.rotation.z=-.43;
  kit.round(.051,.74,0,.17,0,red,umbrella,.009,9);
  kit.ring(.085,.014,0,.58,0,kraft,umbrella,Math.PI*1.33);
  contactShadow(kit,{x:-3.13,y:FLOOR,z:-.17,rx:.35,rz:.28,parent:kit.root});

  return (t,still) => {
    const arrive=smooth(6.08,7.30,t);
    const dispatch=smooth(10.62,11.38,t);
    const travel=pulse(11.33,11.75,12.02,12.36,t);
    const receive=smooth(12.09,12.80,t);
    const returned=smooth(12.70,13.47,t);
    const folding=smooth(10.13,10.81,t);
    poster.visible=t<11.43;
    poster.position.set(2.74-2.57*dispatch,2.31-1.51*dispatch,-2.55-.33*dispatch);
    poster.rotation.set(-.58*folding,0,.085*folding);
    hinges.forEach((hinge,i)=>{hinge.rotation.y=i?(i%2?1:-1)*folding*2.63:0;});
    parcel.visible=t>=6 && t<13.16;
    parcel.position.set(1.37*(1-arrive)+.85*dispatch-.87*receive,.59+.12*arrive+.24*receive,-2.71+1.08*arrive-1.35*dispatch+.85*receive);
    parcel.scale.setScalar(1-.50*travel);
    const lid=pulse(7.62,8.14,9.89,10.40,t)*1.12+returned*1.27;
    flaps.forEach((flap,i)=>{flap.rotation.z=(i?1:-1)*lid;});
    hands.forEach((hand,i)=>{hand.visible=i===0?t>6 && t<7.3:t>10.6 && t<12.92;});
    grid.visible=returned>.01;
    grid.scale.setScalar(.67+.33*returned);
    shots.forEach((shot,i)=>{shot.position.z=(1-returned)*(.24+i*.07);});
    highlight(18*travel+5.5*returned,t,still);
    const doors=pulse(5.88,6.62,10.71,11.48,t)+smooth(12.14,12.88,t);
    return {open:Math.min(1,doors), crossing:travel, arrived:arrive};
  };
}

export function libraryStory(kit, {desk, bob, shade, sun, scale, column}) {
  const random=randomFrom(5213);
  const cream=card(kit), blue=kit.surface(0xa5c9d5);
  const wood=kit.surface(0x8b614a), green=kit.surface(0x7b894c);
  const coil=kit.group(2.28,1.00,-2.31);
  kit.prop('thermometer','Unroll the thermometer',scale,.53,'pages',[.78,1.45,.40],[0,-.21,.04]);
  kit.prop('diary','Read the diary',kit.group(.52,1.10,-.51,desk.parent),.56,'pages',[1.06,.54,.74],[0,0,0]);
  const body=kit.block(.53,1.57,.097,0,.026,.02,cream,scale,.035);
  body.position.z=-.069;
  const eyebrows=[-1,1].map(s=>{
    const line=kit.block(.082,.022,.010,s*.12,.648,.105,wood,scale,.004);
    line.rotation.z=s*.34;
    kit.ball(.027,.045,.009,s*.12,.547,.111,wood,scale);
    return line;
  });
  const mouth=kit.ball(.052,.038,.011,0,.461,.094,wood,scale);
  const tempRoll=kit.round(.21,.82,0,0,0,cream,coil,.21,16);
  tempRoll.rotation.z=Math.PI/2;
  for(let i=1;i<5;i++)kit.ring(i*.035,.008,.418,0,0,wood,coil).rotation.y=Math.PI/2;
  const calendar=texture(384,1408,(p,w,h)=>{
    const strip=h/11;
    for(let year=0;year<11;year++){
      p.fillStyle=year%2?'#8fb9ca':'#e6b67a';p.fillRect(0,year*strip,w,strip);
      p.fillStyle='#f1e1be';p.fillRect(0,year*strip,w,8);
      for(let month=0;month<12;month++){
        const x=22+(month%6)*58,y=year*strip+19+Math.floor(month/6)*49;
        p.strokeStyle='#5c514f';p.lineWidth=2;
        p.strokeRect(x,y,46,37);
      }
    }
    for(let i=0;i<2300;i++){
      p.fillStyle=i%3?'#fff1c760':'#8b6f6444';p.fillRect(random()*w,random()*h,1+random()*5,1.2);
    }
  });
  const folds=new Three.BufferGeometry();
  const p=[],uv=[],indices=[];
  for(let i=0;i<=66;i++){
    const u=i/66, x=2.24-2.97*u+.23*Math.sin(u*6);
    const y=FLOOR+.052+.62*Math.exp(-u*15)+.075*Math.abs(Math.sin(u*Math.PI*11));
    const z=-2.2+4.79*u;
    p.push(x-.565,y,z-.13,x+.565,y,z+.13);
    uv.push(0,1-u,1,1-u);
    if(i<66){const a=i*2;indices.push(a,a+2,a+1,a+1,a+2,a+3);}
  }
  folds.setAttribute('position',new Three.Float32BufferAttribute(p,3));
  folds.setAttribute('uv',new Three.Float32BufferAttribute(uv,2));
  folds.setIndex(indices);
  folds.computeVertexNormals();
  const dates=kit.mesh(folds,stock(calendar,0xffffff,{side:Three.DoubleSide}),0,0,0);
  const snowshape=new Three.Shape();
  for(let i=0;i<36;i++){
    const a=i*Math.PI/18;
    const r=i%6===0?1:i%3===0?.67:.29;
    if(i===0)snowshape.moveTo(r,0);else snowshape.lineTo(r*Math.cos(a),r*Math.sin(a));
  }
  snowshape.closePath();
  const ice=new Three.ShapeGeometry(snowshape);
  const flakes=Array.from({length:29},(_,i)=>{
    const layer=kit.mesh(ice,kit.surface(i%7?0xeaefe9:0xbcdbe8),0,0,0);
    layer.material.side=Three.DoubleSide;
    layer.castShadow=false;
    return {layer,x:random()*7.1-3.55,y:random()*3.5,z:random()*5.4-2.49,size:.13+random()*.17,speed:.36+random()*.56};
  });
  const cool=practical(kit.group(-1.78,1.68,-2.45),0x8ab9fa,9,.48);
  const deskLight=practical(kit.group(1.88,1.49,-.77),0xffc886,4.2,.29);
  const visitor=kit.delivery?.id==='pip'?kit.sprite('crochet-pip',.86,2.80,1.15,-.36):null;
  const rain=visitor?Array.from({length:13},(_,i)=>kit.ball(.032,.109,.025,0,0,0,kit.surface(i%2?0xb5d6e6:0x90bed5))):[];
  const shelf=kit.group(-2.92,FLOOR,-2.73);
  books(kit,{count:12,length:1.87,x:0,y:2.50,z:0,random,parent:shelf});
  const radiator=kit.group(2.97,FLOOR,-.09);
  radiator.rotation.y=.49;
  for(let i=0;i<9;i++)kit.round(.068,.59,-.51+i*.127,.39,0,cream,radiator,.074,9);
  kit.barrel([[-.60,.17,.05],[.49,.17,.05],[.56,.09,.06]],.039,wood,radiator);
  const globe=kit.group(-2.79,1.36,-1.40);
  kit.round(.237,.104,0,-.03,0,wood,globe,.19,13);
  const earth=kit.ball(.246,.243,.246,0,.34,0,blue,globe);
  kit.ring(.29,.019,0,.34,0,wood,globe,Math.PI*1.18).rotation.z=.34;
  for(let i=0;i<5;i++){
    const land=kit.ball(.066+.03*random(),.034+.028*random(),.024,-.14+random()*.26,.25+random()*.25,.22,green,globe);
    land.rotation.z=random();
  }
  const ladder=kit.group(-3.11,FLOOR,-2.30);
  ladder.rotation.x=-.18;
  for(const x of [-.224,.224])kit.block(.049,2.16,.062,x,1.08,0,wood,ladder,.012);
  for(let i=0;i<8;i++)kit.block(.47,.053,.056,0,.20+i*.24,.033,wood,ladder,.013);
  for(const x of [-.22,.22])kit.round(.081,.055,x,.06,0,kit.surface(0x413b35),ladder).rotation.z=Math.PI/2;
  const mug=kit.group(.95,1.05,-.29,desk);
  kit.round(.077,.163,0,0,0,cream,mug,.089,13);
  kit.ring(.064,.013,.087,.017,0,wood,mug).rotation.z=.14;
  kit.round(.070,.01,0,.081,0,kit.surface(0x8e6650),mug);
  const sunDisk=kit.ball(.195,.195,.033,.49,2.35,-3.67,new Three.MeshStandardMaterial({color:0xffcb66,emissive:0xff9b37,emissiveIntensity:.57}));
  const print=framed(kit,'heat-poster.webp',.47,.65,3.61,2.75,-2.93);
  print.rotation.z=-.09;
  contactShadow(kit,{x:2.96,y:FLOOR,z:-.09,rx:.76,rz:.23,parent:kit.root});
  return (t,still)=>{
    const warm=pulse(.5,3.44,6,8.3,t);
    const snow=pulse(5.97,6.72,10.25,12.15,t);
    const unwind=smooth(10.19,12.99,t);
    const wind=still?0:beat(t,1.9,6.0,2.9);
    sun.intensity=8+39*warm;
    if(visitor){
      const rainstorm=pulse(.25,1.18,5.08,6.1,t);
      sun.intensity*=1-.62*rainstorm;
      column.scale.y*=1-.55*rainstorm;
      column.position.y-=.12*rainstorm;
      visitor.position.y=1.15+.16*rainstorm;
      rain.forEach((drop,i)=>{
        drop.visible=rainstorm>.015;
        drop.position.set(2.48+Math.sin(i*3)*.66,FLOOR+.14+((i*.23-t*.89+14)%1.24),-.38+Math.cos(i)*.47);
        drop.scale.setScalar(.68+.32*rainstorm);
      });
    }
    sunDisk.position.x=-1.12+2.42*smooth(.2,5.6,t);
    sunDisk.position.y=2.29+.44*Math.sin(smooth(.2,5.6,t)*Math.PI);
    sunDisk.scale.setScalar(1-.31*smooth(6,8,t));
    shade.scale.y=.29+.48*(1-warm);
    bob.rotation.z=-.064*warm+.042*wind;
    scale.rotation.z=.05*wind-.082*snow;
    eyebrows.forEach((line,i)=>{line.rotation.z=(i?1:-1)*(.41-.52*snow);});
    mouth.scale.y=.029+.022*warm+.009*snow;
    earth.rotation.y=t*.17;
    cool(31*snow+5*unwind,t,still);
    deskLight(5+13*unwind,t,still);
    coil.visible=unwind>.012;
    tempRoll.rotation.x=-5.8*unwind;
    coil.scale.setScalar(.89-.16*unwind);
    dates.visible=unwind>.009;
    folds.setDrawRange(0,Math.ceil(unwind*66)*6);
    for(const flake of flakes){
      flake.layer.visible=snow>.05;
      if(!flake.layer.visible)continue;
      const swing=still?0:Math.sin(t*1.8+flake.x)*.27;
      flake.layer.position.set(flake.x+swing,FLOOR+.07+(flake.y+5-t*flake.speed)%3.42,flake.z+swing*.41);
      flake.layer.rotation.set(.2+flake.x*.14,flake.z+t*.37,swing);
      flake.layer.scale.setScalar(flake.size*(.62+.38*snow));
    }
  };
}

function braid(kit, parent, path, size) {
  const curve=new Three.CatmullRomCurve3(path.map(p=>new Three.Vector3(...p)));
  const tangent=new Three.Vector3(), normal=new Three.Vector3(0,1,0);
  const pieces=[];
  for(let i=0;i<3;i++){
    const points=Array.from({length:96},(_,s)=>{
      const t=s/95, point=curve.getPointAt(t);
      tangent.copy(curve.getTangentAt(t)).normalize();
      const wave=t*115+i*Math.PI*2/3;
      normal.set(0,Math.sin(wave)*size*.56,Math.cos(wave)*size*.61);
      const q=new Three.Quaternion().setFromUnitVectors(new Three.Vector3(1,0,0),tangent);
      return point.add(normal.applyQuaternion(q));
    });
    const geometry=new Three.TubeGeometry(new Three.CatmullRomCurve3(points),96,size*.53,5,false);
    kit.mesh(geometry,kit.surface([0x4875a7,0x7aa8d0,0xb9d6e8][i]),0,0,0,parent);
    pieces.push(geometry);
  }
  return reveal=>{
    for(const piece of pieces)piece.setDrawRange(0,Math.ceil(reveal*96)*30);
  };
}

export function finishStory(kit, {runner, heart, pip, track, tapes, droplets, cloud}) {
  const random=randomFrom(2136);
  const cream=card(kit), coral=kit.surface(0xb9584e), ocean=kit.surface(0x5e8baf);
  const route=kit.group(.50,FLOOR+.09,.88);
  route.rotation.x=-Math.PI/2;
  const map=framed(kit,'pocket-rain-map.webp',3.36,2.12,0,0,0,route);
  map.rotation.z=-.13;
  kit.sign('Hong Kong',.67,.23,-.925,.71,.05,{parent:map,background:'#ede0bf',ink:'#3c5976',size:60});
  kit.sign('Timor-Leste',.79,.23,.83,-.70,.05,{parent:map,background:'#ede0bf',ink:'#3c5976',size:53});
  const span=kit.group();
  kit.prop('tape','Take hold of the finish tape',span,.64,'pages',[3.8,.35,.70],[0,1.47,-1.12]);
  const stretched=braid(kit,span,[[-2.89,1.48,-1.17],[-1.77,1.40,-.79],[-.63,1.31,.36],[.30,1.32,.31],[1.06,1.42,-.78],[2.38,1.48,-1.17]],.048);
  const yarn=kit.group();
  kit.prop('yarn','Pull the yarn',yarn,.63,'pages',[1.33,1.14,.77],[1.23,1.14,-.27]);
  const path=braid(kit,yarn,[[-2.84,1.47,-1.15],[-1.70,1.14,.41],[-1.01,.50,1.96],[-.18,.39,1.83],[.51,.41,1.13],[1.22,.41,.76],[1.50,.51,.31],[1.85,.91,.03],[1.78,1.28,.58],[1.42,1.31,.88]],.055);
  const barrier=kit.group();
  for(const side of [-1,1])for(let i=0;i<4;i++){
    const x=side*3.4, z=-2.81+i*1.42;
    const patch=kit.group(x,FLOOR,z,barrier);
    patch.rotation.y=side*1.31;
    for(const a of [-1,1])kit.barrel([[a*.45,.02,-.16],[a*.42,.53,0],[a*.46,.02,.15]],.031,cream,patch);
    kit.block(1.12,.19,.049,0,.45,.028,cream,patch,.015);
    for(let stripe=0;stripe<4;stripe++)kit.block(.14,.155,.018,-.45+stripe*.28,.45,.058,coral,patch).rotation.z=-.28;
  }
  for(let i=0;i<9;i++){
    const x=2.57+(i%3)*.23, z=-2.62+Math.floor(i/3)*.31;
    kit.round(.072,.16,x,FLOOR+.08,z,coral,undefined,.026,8);
    kit.round(.082,.024,x,FLOOR+.015,z,cream,undefined,.084,8);
  }
  const water=kit.round(.173,.48,3.42,1.13,1.16,ocean,undefined,.162,14);
  water.rotation.z=.06;
  kit.round(.177,.046,3.42,1.382,1.16,cream,undefined,.167,13);
  for(let i=0;i<4;i++)kit.round(.073,.092,3.18+(i%2)*.40,.94,1.19+Math.floor(i/2)*.24,cream,undefined,.081,10);
  const crowd=kit.group(0,FLOOR,-2.57);
  const colors=[0xb16a57,0x688f9e,0xb7926a,0x74804d,0x565a88].map(color=>kit.surface(color));
  for(let i=0;i<12;i++){
    const x=-3.67+i*.665,y=.59+random()*.37;
    kit.block(.24,y*.68,.081,x,.13+y*.26,i%2*.13,colors[i%5],crowd,.02).rotation.z=(random()-.5)*.31;
    kit.ball(.106,.111,.04,x,.18+y*.68,i%2*.13,kit.surface(i%3?0xd3a77e:0xb38670),crowd);
  }
  kit.join(crowd.children);
  kit.sign('•',.42,.38,-3.52,2.31,-1.33,{ink:'#7d745d',size:58,background:'#dac8a9'});
  const overcast=practical(kit.group(1.49,1.75,-1.22),0x88b6ff,6.5,1.1);
  return (t,still)=>{
    const approach=smooth(.23,4.75,t);
    const stretch=pulse(4.55,5.38,10.20,11.01,t);
    const unwind=smooth(10.29,12.94,t);
    const landing=smooth(12.60,13.57,t);
    const stride=still?0:Math.abs(beat(t,.25,4.65,7.5));
    track.position.z=.47*(1-approach);
    runner.visible=t<5.26;
    heart.visible=!runner.visible;
    runner.position.set(-.65+.23*approach,FLOOR+.046+.14*stride,2.48-2.43*approach);
    runner.rotation.z=-.048+.065*stride;
    heart.position.set(-.50,FLOOR,-.22);
    heart.rotation.z=-.074*stretch;
    span.visible=stretch>.08;
    stretched(stretch);
    tapes.forEach((tape,i)=>{tape.visible=t<4.56;tape.rotation.y=(i?1:-1)*.30*stretch;});
    yarn.visible=t>=8;
    path(unwind);
    route.visible=unwind>.12;
    route.scale.setScalar(.22+.78*smooth(.12,.62,unwind));
    route.position.y=FLOOR+.104+.23*(1-unwind);
    route.rotation.x=-Math.PI/2+.55*(1-unwind);
    pip.visible=unwind>.84;
    pip.position.set(1.53-.28*landing,FLOOR+.33+1.46*(1-landing)+.22*Math.sin(Math.PI*landing),1.03);
    pip.rotation.z=-.21*(1-landing);
    cloud.position.y=2.37+landing*.17;
    droplets.forEach((drop,i)=>{
      drop.visible=landing>.05;
      drop.position.set(.9+Math.sin(i*2.4)*2.8,2.76-((t*1.65+i*.31)%2.19),-1.06+Math.cos(i*5.2)*1.43);
    });
    overcast(12*landing,t,still);
  };
}
