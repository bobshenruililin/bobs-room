import { Three, FLOOR, smooth, pulse, beat } from './kit.mjs';
import { shell, rail, chair, table } from './scenery.mjs';
import { drawTravelMap, loadMap } from '../../travel.mjs';

const baseWood = kit => kit.surface(0xa78463,'walnut');
const blueMetal = kit => kit.surface(0x57819a,'',.29);
const brass = kit => kit.surface(0xbb9162,'',.25);

function horizon(kit, name, color, y = 1.67) {
  return kit.surfacePlane(8.35,2.9,0,y,-3.71,kit.surface(color,name));
}

export function roof(kit) {
  const deck=kit.surface(0xaa947f,'travertine'), frame=blueMetal(kit);
  const blue=kit.surface(0x5c87b0,'',.31);
  shell(kit,{floor:deck,trim:kit.surface(0x758b9d,'plywood'),open:true,tile:true});
  horizon(kit,'roof-sky',0xbbbed5);
  rail(kit,{z:-2.90,material:frame});
  rail(kit,{x:-4.06,z:-.88,width:3.81,angle:Math.PI/2,material:frame});
  kit.round(.80,1.32,-2.60,1.43,-2.11,kit.surface(0x737e85,'plywood'));
  kit.round(.84,.13,-2.60,2.16,-2.11,kit.surface(0x9c9b8b,'',.32));
  for(const x of [-3.10,-2.10]) for(const z of [-1.71,-2.52]){
    kit.block(.12,.71,.13,x,.59,z,frame,undefined,.025);
  }
  for(let i=0;i<7;i++) kit.block(.50,.048,.07,-2.09,.46+i*.23,-1.38,frame);
  for(const x of [-2.36,-1.81]) kit.block(.07,1.95,.07,x,1.15,-1.38,frame);
  for(const z of [-.83,.37,1.5]) {
    const arc=kit.ring(1.17,.068,1.53,.39,z,blue,undefined,Math.PI);
    arc.scale.y=1.13;
  }
  for(const x of [.41,1.53,2.65]) {
    kit.barrel([[x,.55,-1.12],[x,.83,-.33],[x,1.0,.22],[x,.87,1.02],[x,.63,1.63]],.055,blue);
  }
  const bob=kit.sprite('p40b',2.10,1.28,.68,.48);
  const bird=kit.prop('pigeon','See the rooftop inspiration photo',kit.sprite('roof-pigeon',.60,-1.46,1.18,-2.62),1.78,'pages',[.81,.68,.51],[0,.33,.065]);
  const light=kit.group(3.17,.35,1.70);
  kit.block(.44,.34,.42,0,.17,0,frame,light,.06);
  kit.round(.22,.32,0,.433,0,kit.surface(0x9b7848,'',.39),light,.18).rotation.x=.55;
  const spot = new Three.SpotLight(0xffdd8c,42,8,.45,.8,1.6);
  spot.position.set(3.16,2.65,2.59);kit.root.add(spot,spot.target);
  const cards=['BOB SHEN','PUBLIC HEALTH','BUILDS THINGS','…ALSO WRITES'].map((line,i)=>
    kit.sign(line,2.04,.53,-1.18,2.41,-.17,{size:62,background:['#efd4a0','#eac99a','#d0d7c7','#e3aa6d'][i]}));
  kit.prop('card','Meet Bob',cards[0],.6,'pages',[2.03,.54,.21],[-.14,-.12,0]);
  return(t,fx)=>{
    const flutter=Math.max(pulse(.18,1.08,1.64,2.65,t),fx('pigeon'));
    bird.position.set(-1.47+flutter*2.59,1.18+flutter*.93,-2.61+flutter*1.47);
    bird.rotation.z=.26*Math.sin(Math.PI*flutter);
    light.rotation.y=.28*flutter;
    spot.target.position.set(1.4,.52,-.2+flutter);
    bob.rotation.z=.075*beat(t,1.32,3.4,2);
    cards.forEach((card,i)=>{
      const a=2.10+i*.87,b=smooth(a,a+.58,t);
      card.visible=t>a;
      card.position.set(-1.62+1.55*(1-b)+.16*i,2.87-i*.45+.25*(1-b),.40+i*.16);
      card.rotation.z=(i%2?.105:-.105)*b+.10*(1-b);
    });
  };
}

export function balcony(kit) {
  const wood=baseWood(kit), iron=kit.surface(0x688982,'',.22), grass=kit.surface(0x6c855d,'cork');
  shell(kit,{floor:wood,trim:kit.surface(0x77765b,'walnut'),open:true,planks:true});
  horizon(kit,'balcony-sky',0xd4debc);
  rail(kit,{z:-2.47,material:iron});
  rail(kit,{x:-4.04,z:-.60,width:3.80,angle:Math.PI/2,material:iron});
  for(const x of [-3.72,3.6]){
    const plant=kit.group(x,FLOOR,-1.8);
    kit.round(.23,.48,0,.25,0,kit.surface(0xb77952,'travertine'),plant,.34);
    for(let i=0;i<7;i++) {
      const z=Math.sin(i*2.6)*.25;
      kit.barrel([[0,.33,0],[.075*Math.sin(i),.72,z*.4],[.22*Math.cos(i),.96+i*.037,z]],.024,iron,plant);
      kit.ball(.16,.084,.105,.28*Math.cos(i),.95+i*.041,z,grass,plant).rotation.z=i*.33;
    }
  }
  const couch=chair(kit,-1.67,-.41,-.42,kit.surface(0xbec3a2,'linen'),wood,{width:1.46,depth:1.61});
  couch.rotation.x=-.047;
  kit.prop('chair','See the deckchair photo',couch,1.1,'pages',[1.52,.98,1.12],[-.45,.58,.24]);
  const bob=kit.sprite('balcony-bob',1.62,-1.73,.34,.07);
  table(kit,{x:1.76,z:.11,width:2.43,depth:1.41,height:.80,wood});
  const map=kit.prop('map','Unfold the travel atlas',kit.group(-1.56,1.68,.73),1.1,'pages',[1.92,.43,1.08],[0,.10,0]);
  kit.block(1.85,.047,1.04,0,0,0,kit.surface(0xe8d3a6,'plaster'),map,.018);
  const canvas=document.createElement('canvas');
  const texture=new Three.CanvasTexture(canvas);
  texture.colorSpace=Three.SRGBColorSpace;
  texture.magFilter=Three.NearestFilter;
  const mapFace=kit.surfacePlane(1.70,.85,0,.028,0,new Three.MeshBasicMaterial({map:texture,toneMapped:false}),map);
  mapFace.rotation.x=-Math.PI/2;
  mapFace.visible=false;
  loadMap().then(data=>{
    if (kit.disposed) return;
    drawTravelMap(canvas,data);
    texture.needsUpdate=true;
    mapFace.visible=true;
    kit.invalidate();
  }).catch(()=>{});
  return(t,fx)=>{
    const chase=smooth(1.87,4.69,t);
    const land=smooth(4.55,6.12,t);
    map.position.set(-1.57+chase*3.33,1.69+Math.sin(chase*Math.PI)*1.31-land*.59+.19*fx('map'),
      .70-.59*chase+Math.sin(chase*Math.PI)*.86);
    map.rotation.set(-.59*(1-land)+.67*Math.sin(chase*Math.PI)-.30*fx('map'),.22*chase,.16*Math.sin(chase*6.28));
    bob.rotation.z=.11*beat(t,1.96,5.64,1.8)-.05*fx('chair');
  };
}

export function finish(kit) {
  const rubber=kit.surface(0xa46551,'asphalt'), side=kit.surface(0x6e8781,'cork'), line=kit.surface(0xebe1bc);
  shell(kit,{floor:side,trim:kit.surface(0x575f62,'asphalt'),open:true});
  horizon(kit,'finish-sky',0xd5d7cb);
  kit.block(5.88,.04,7.25,-.68,.28,0,rubber);
  for(let i=0;i<4;i++)kit.block(.040,.014,7.25,-3.55+i*1.91,.309,0,line);
  for(let z=0;z<8;z++) kit.block(.23,.009,.27,-2.76,.315,-3.27+z*.89,line);
  for(const x of [-2.92,2.38]){
    kit.block(.20,2.83,.20,x,1.72,-1.34,blueMetal(kit),undefined,.043);
    kit.round(.26,.096,x,.36,-1.34,kit.surface(0xc3ad8d));
  }
  kit.block(5.53,.39,.20,-.29,3.03,-1.34,kit.surface(0x8e4a51),undefined,.055);
  kit.sign('FINISH',1.56,.37,-.27,3.035,-1.23,{ink:'#612e49',size:69});
  const tapes=[-1,1].map(s=>{
    const tail=kit.group(s<0?-2.90:2.38,1.46,-1.18);
    kit.block(2.62,.09,.049,s*1.31,.03,0,kit.surface(0xe3b46c),tail,.012);
    tail.scale.x = -1;
    return tail;
  });
  const runner=kit.sprite('p19',2.51,-.62,FLOOR+ .06,2.45);
  const heart=kit.sprite('p21',2.36,-.58,FLOOR+.04,-.46);
  const pip=kit.prop('pip','Follow Pip into Pocket Rain',kit.sprite('crochet-pip',1.21,1.27,.29,.92),1.05,'spark',[1.17,1.28,.65],[0,.58,0]);
  const cloud=kit.prop('cloud','See the finish-line photo',kit.sprite('rain-cloud',1.11,1.29,2.6,-1.30),1.9,'pages',[1.62,1.21,.68],[0,.59,0]);
  const droplets=Array.from({length:17},(_,i)=>kit.ball(.042,.17,.045,0,0,0,kit.surface([0xb1cad0,0xbacdcc,0xdcc087][i%3])));
  table(kit,{x:3.45,z:1.18,width:.98,depth:.90,height:.58,wood:baseWood(kit)});
  for(const z of [.95,1.42]){
    const cup=kit.round(.14,.25,3.44,FLOOR+.75,z,kit.surface(0xcab48a),undefined,.185);
    kit.ring(.165,.018,3.44,FLOOR+.874,z,kit.surface(0xd9c6a0)).rotation.x=-Math.PI/2;
    cup.rotation.y=z;
  }
  return(t,fx)=>{
    const finish=smooth(.16,3.55,t);
    const splash=pulse(2.95,3.33,5.68,6.65,t);
    runner.visible=t<3.83;heart.visible=t>=3.83;
    runner.position.set(-.65+.39*finish,FLOOR+.043+.18*Math.abs(beat(t,.32,3.59,7)),2.46-3.25*finish);
    runner.rotation.z=.075*beat(t,.32,3.62,5);
    tapes.forEach((tape,i)=>tape.rotation.y=(i?1:-1)*1.43*smooth(2.87,3.61,t));
    pip.visible=t>4.76;
    pip.position.y=FLOOR+.20+1.65*(1-smooth(4.76,5.55,t))+.27*Math.abs(beat(t,5.54,6.65,4.6));
    cloud.position.y=2.27+.4*splash+.16*fx('cloud');
    cloud.rotation.z=.18*fx('cloud');
    droplets.forEach((drop,i)=>{
      drop.visible=splash>.12||fx('cloud')>.13;
      drop.position.set(1.4+Math.sin(i*2.4)*1.8,2.76-((t*2+i*.31)%2.19),-1.06+Math.cos(i*5.2)*1.08);
    });
  };
}

export function cabin(kit) {
  const walnut=baseWood(kit), stone=kit.surface(0x9a8175,'travertine');
  const charcoal=kit.surface(0x4e392e,'asphalt'), logMat=kit.surface(0x8b5d3e,'walnut');
  shell(kit,{wall:kit.surface(0xb08258,'walnut'),floor:walnut,trim:kit.surface(0x72503c,'walnut'),window:true,planks:true});
  horizon(kit,'cabin-sky',0xf0cbac);
  for(let i=0;i<10;i++){
    const log=kit.round(.142,3.91,-4.03,.41+i*.31,-1.39,logMat,undefined,.14,12);
    log.rotation.x=Math.PI/2;
  }
  const hearth=kit.group(.71,FLOOR,-1.32);
  kit.block(3.71,.23,2.47,0,.11,0,stone,hearth,.07);
  kit.block(3.24,2.34,.46,0,1.44,-.96,charcoal,hearth,.035);
  for(const side of [-1,1])for(let i=0;i<5;i++) {
    kit.block(.61,.385,1.10,side*1.36,.41+i*.392,-.18+i%2*.06,stone,hearth,.13);
  }
  kit.block(3.41,.22,1.36,0,2.27,-.16,walnut,hearth,.06);
  kit.block(2.11,.78,.55,0,2.76,-.44,stone,hearth,.074);
  const log=kit.prop('log','See the sunset photo',kit.group(-2.42,1.14,1.31),1.95,'drawer',[1.78,.72,.77],[-.46,-.04,0]);
  const body=kit.round(.21,1.62,0,0,0,logMat,log,.172,15);
  body.rotation.z=Math.PI/2;
  for(const x of [-.81,.81]){
    const cap=kit.round(.16,.025,x,0,0,kit.surface(0xc79562),log);
    cap.rotation.z=Math.PI/2;
    kit.ring(.096,.011,x,0,0,walnut,log).rotation.y=Math.PI/2;
  }
  const bob=kit.sprite('cabin-bob',2.68,-2.21,FLOOR,.73);
  const flareMotion=t=>smooth(4.06,6.41,t);
  const fireTap=kit.prop('fire','Fan the fire into rays',kit.group(.75,1.24,-1.26),.75,'spark',[3.05,2.48,1.25],[-.44,.29,.12],flareMotion);
  const flame=kit.group(.75,.68,-1.26);
  const spark=new Three.PointLight(0xff9860,22,5.4,2);
  spark.position.set(0,.72,.30);flame.add(spark);
  const rays=kit.group(.96,1.25,-1.58);
  const colors=[0xfab05a,0xf29054,0xc66862,0xa45374,0x925d93,0x745b94,0x567b91,0x619497,0x75a584,0xb3ad73,0xe0ba6f,0xf2c777,0xe3ad79,0xd38b80,0xd48d9a];
  const fan=colors.map((color,i)=>{
    const turn=kit.group(0,0,0,rays);
    const tri=new Three.Shape();
    tri.moveTo(0,0);tri.lineTo(-.16,2.49+(i%3)*.15);tri.lineTo(.16,2.49+(i%3)*.15);tri.closePath();
    const material=new Three.MeshStandardMaterial({color,roughness:.95,side:Three.DoubleSide,emissive:color,emissiveIntensity:.19});
    kit.mesh(new Three.ExtrudeGeometry(tri,{depth:.020,bevelEnabled:false}),material,0,0,0,turn);
    return turn;
  });
  const tongues = [0xee8148,0xf1a25a,0xebad5d,0xf9cb75,0xe58b63].map((color,i)=>
    kit.ball(.22-.027*i,.29+i*.11,.20,-.37+.162*i,.18+i*.043,.15+Math.sin(i)*.12,kit.surface(color),flame));
  return(t,fx)=>{
    const put=smooth(.48,3.07,t);
    const ignite=Math.max(smooth(2.39,3.73,t),fx('fire'));
    const flare=fx('fire',flareMotion(t));
    fireTap.position.y=1.24+.57*flare;
    fireTap.position.z=-1.35+.43*flare;
    log.position.set(-2.52+3.16*put+.27*fx('log'),2.97-2.39*put+.48*Math.sin(put*Math.PI)+.24*fx('log'),1.13-2.53*put);
    log.rotation.set(.23*fx('log'),.84*put,.38*(1-put)+fx('log')*.58);
    bob.rotation.z=-.15*beat(t,.42,3.48,1.83);
    flame.visible=true;
    spark.intensity=7+ignite*15*(1+.07*Math.sin(t*8));
    tongues.forEach((tongue,i)=>{
      tongue.visible=ignite>.06;
      tongue.rotation.z=Math.sin(t*6+i)*(.17+.17*fx('fire'))-.15;
      tongue.position.y=.19+i*.048+.1*beat(t+i*.045,2.35,8.6,3.1);
      tongue.scale.y=(.40+i*.105)*(.27+ignite*.73);
    });
    rays.visible=flare>.006;rays.position.y=1.10+flare*.16;rays.position.z=-1.58+flare*.70;
    fan.forEach((item,i)=>{
      item.rotation.z=(i-7)*.13*flare;
      item.rotation.x=-.46+Math.sin(i*.44)*.25*flare;
      item.rotation.y=.23*Math.cos(i*.39)*flare;
      item.scale.set(.46+flare*.55,.05+flare*.98,.90);
    });
  };
}
