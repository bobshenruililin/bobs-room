import { Three, FLOOR, smooth, pulse, beat } from './kit.mjs';
import { shell, lamp, table, shelves, hingedBook } from './scenery.mjs';
import { trainEntrance } from './train-entrance.mjs';
import { libraryStory, trainStory } from './story-acts.mjs';
import { gymStory } from './ensemble-scenes.mjs';
import { meditationStory } from './prop-scenes.mjs';
import { buildDuoji } from './duoji.mjs';

const metal = kit => kit.surface(0xa78a6a,'',.42);
const timber = kit => kit.surface(0x9c7858,'walnut');

function munchPose(kit, actor, face) {
  const {width,height}=face.geometry.parameters;
  const geometry=new Three.PlaneGeometry(width,height,54,145);
  face.geometry.dispose();
  face.geometry=geometry;

  function handWeight(x,y) {
    return pulse(30,52,82,98,x)*pulse(111,121,164,226,y);
  }
  function paperPoint(point,x,y) {
    return point.set((x/211-.5)*width,(1-y/609)*height,0);
  }

  // The original fingertip texture passes in front of the apple as the hand lifts it.
  const outline=new Three.Shape();
  const fingers=[[46,142],[50,131],[58,125],[69,119],[76,116],[79,119],[72,124],
    [65,132],[61,138],[72,131],[81,124],[87,123],[90,127],[85,135],[75,147],[69,155],[56,155],[48,149]];
  fingers.forEach(([x,y],i)=>{if(i) outline.lineTo(x,-y);else outline.moveTo(x,-y);});
  outline.closePath();
  const fingertips=new Three.ShapeGeometry(outline);
  const foreground=kit.mesh(fingertips,face.material,0,0,.122,actor);
  foreground.castShadow=foreground.receiveShadow=false;
  const uv=fingertips.attributes.uv, finger=fingertips.attributes.position;
  const point=new Three.Vector3();
  for(let i=0;i<finger.count;i++){
    const x=finger.getX(i), y=-finger.getY(i);
    uv.setXY(i,x/211,1-y/609);
    paperPoint(point,x,y);
    finger.setXYZ(i,point.x,point.y,0);
  }
  const moving=[];
  for(const layer of [geometry,fingertips]){
    const {position,uv}=layer.attributes;
    for(let i=0;i<position.count;i++){
      const x=uv.getX(i)*211, y=(1-uv.getY(i))*609;
      const jaw=layer===geometry ? pulse(87,98,107,134,x)*pulse(116,127,145,168,y) : 0;
      const hand=handWeight(x,y);
      if(jaw>0 || hand>0) moving.push({position,i,x:position.getX(i),y:position.getY(i),jaw,hand});
    }
  }
  // One source of motion drives both the paper fingers and their contact point.
  const held=new Three.Vector3();
  const gripX=73, gripY=130;
  const weight=handWeight(gripX,gripY);
  let previousLift=-1, previousChew=-1;
  return (lift,chew,fruit)=>{
    const dx=-.036*(1-lift), dy=-.057*(1-lift);
    paperPoint(held,gripX,gripY);
    fruit.position.set(held.x+dx*weight,held.y+dy*weight,.036);
    if(lift===previousLift && chew===previousChew) return;
    previousLift=lift;
    previousChew=chew;
    for(const point of moving){
      point.position.setX(point.i,point.x+dx*point.hand);
      point.position.setY(point.i,point.y+dy*point.hand-chew*.042*point.jaw);
    }
    geometry.attributes.position.needsUpdate=true;
    finger.needsUpdate=true;
  };
}

function apple(kit, actor) {
  const fruit=kit.group(-.208,1.914,.12,actor);
  const skin=kit.surface(0xbb5c4e,'glaze');
  const whole=kit.ball(.082,.086,.077,0,0,0,skin,fruit);
  const bittenGeometry=new Three.SphereGeometry(1,32,24);
  const position=bittenGeometry.attributes.position;
  const colors=new Float32Array(position.count*3);
  const peel=new Three.Color(0xb75344), flesh=new Three.Color(0xf6dba0);
  const cut=new Three.Vector3(.57,.37,.78).normalize();
  const point=new Three.Vector3();
  for(let i=0;i<position.count;i++){
    point.fromBufferAttribute(position,i);
    const aboveCut=point.dot(cut)-.62;
    if(aboveCut>0) point.addScaledVector(cut,-aboveCut*1.30);
    position.setXYZ(i,point.x*.082,point.y*.086,point.z*.077);
    (aboveCut>0?flesh:peel).toArray(colors,i*3);
  }
  bittenGeometry.setAttribute('color',new Three.BufferAttribute(colors,3));
  bittenGeometry.computeVertexNormals();
  const bitten=kit.mesh(bittenGeometry,new Three.MeshStandardMaterial({vertexColors:true,roughness:.74}),0,0,0,fruit);
  kit.barrel([[-.007,.065,0],[-.016,.097,0],[-.027,.109,0]],.008,kit.surface(0x574337),fruit);
  kit.ball(.030,.008,.015,-.036,.098,.007,kit.surface(0x708461),fruit).rotation.z=-.23;
  return {fruit,whole,bitten};
}

function eastRailDisplay(kit) {
  const canvas=document.createElement('canvas');
  canvas.width=900;
  canvas.height=152;
  const ctx=canvas.getContext('2d');
  const map=new Three.CanvasTexture(canvas);
  map.colorSpace=Three.SRGBColorSpace;
  let lastStation=-1;
  kit.block(3.78,.51,.091,0,3.10,-2.748,kit.surface(0x3d494b,'',.18));
  kit.surfacePlane(3.66,.428,0,3.10,-2.692,new Three.MeshBasicMaterial({map,toneMapped:false})).castShadow=false;
  return station=>{
    if(station===lastStation) return;
    lastStation=station;
    ctx.fillStyle='#243336'; ctx.fillRect(0,0,900,152);
    ctx.fillStyle='#76bad3'; ctx.fillRect(0,0,900,9);
    ctx.font='700 28px sans-serif';
    ctx.fillStyle='#f7f1df';
    ctx.fillText('EAST RAIL LINE',22,49);
    ctx.fillStyle='#8ac0d3';
    ctx.fillRect(286,74,546,8);
    ctx.font='650 28px sans-serif';
    ['FANLING','SHEUNG SHUI','LO WU'].forEach((name,i)=>{
      const x=286+i*270;
      ctx.beginPath(); ctx.arc(x,78,13,0,Math.PI*2);
      ctx.fillStyle=i===station ? '#f2b66e' : '#e3ecdf'; ctx.fill();
      ctx.textAlign='center';
      ctx.fillText(name,x,128);
    });
    ctx.textAlign='start';
    map.needsUpdate=true;
  };
}

export function train(kit) {
  const silver=kit.surface(0xbfc5bf,'glaze',.18), ivory=kit.surface(0xe7ddc9,'linen');
  const graphite=kit.surface(0x687b7a,'plywood'), red=kit.surface(0xa34843,'',.27);
  const pale=kit.surface(0xe4dbba), floor=kit.surface(0x829992,'asphalt');
  const rubber=kit.surface(0x536763,'asphalt');
  shell(kit,{floor,trim:graphite,open:true,planks:true});
  const leftGlazing=kit.surface(0x93abb2,'train-sky');
  const viewFromWindow=kit.group(0,0,-3.67);
  kit.surfacePlane(9.0,2.98,0,1.9,0,leftGlazing,viewFromWindow);

  const platform=kit.group(0,0,-3.54);
  const tile=kit.surface(0x985951,'travertine');
  kit.block(6.94,2.69,.12,0,1.60,-.006,tile,platform,.021);
  for(let x=-6;x<=6;x++) kit.block(.016,2.65,.013,x*.536,1.60,.061,graphite,platform);
  for(const height of [.58,1.12,2.04,2.71]) kit.block(6.92,.023,.014,0,height,.067,graphite,platform);
  kit.block(6.9,.14,.19,0,2.81,.042,ivory,platform,.027);
  kit.block(4.8,.033,.51,0,.287,.16,pale,platform,.007);
  for(let i=0;i<19;i++) kit.ball(.029,.013,.029,-2.27+i*.25,.312,.24,tile,platform);
  const stopSign=kit.group(0,2.08,.095,platform);
  kit.block(2.93,.96,.043,0,0,0,pale,stopSign,.022);
  kit.sign('上水',2.63,.51,0,.147,.027,{size:105,background:'#f5dfb7',ink:'#4d3735',parent:stopSign});
  kit.sign('SHEUNG SHUI',2.63,.26,0,-.271,.029,{size:52,background:'#f5dfb7',ink:'#4d3735',parent:stopSign});

  // Wall modules, sliding silver leaves, and a cutaway of the overhead fittings.
  for(const side of [-1,1]){
    const x=side*3.52;
    kit.block(1.74,.83,.176,x,.72,-3.20,silver,undefined,.043);
    kit.block(1.73,.53,.176,x,3.11,-3.18,ivory,undefined,.041);
    kit.block(1.55,.107,.25,x,1.34,-3.09,graphite,undefined,.021);
    kit.block(1.56,.104,.23,x,2.69,-3.09,graphite,undefined,.022);
    kit.block(.191,2.62,.23,x+side*.75,1.70,-3.09,silver,undefined,.051);
    kit.block(.15,2.54,.22,x-side*.74,1.74,-3.09,silver,undefined,.04);
    kit.barrel([[x,3.16,-3.11],[x,3.36,-2.82],[x,3.40,-2.23],[x,3.37,-.55]],.071,red);
    for(const z of [-2.14,-1.37,-.62]){
      const hand=kit.ring(.145,.022,x,3.04,z,ivory);
      hand.scale.y=1.18;
      hand.rotation.y=Math.PI/2;
      kit.round(.027,.23,x,3.25,z,graphite,undefined,.028,10);
    }
    const bench=kit.group(side*2.96,FLOOR,-1.57);
    bench.rotation.y=-side*.27;
    kit.block(2.18,.178,.77,0,.47,0,silver,bench,.042);
    const benchBack=kit.story?kit.surface(0x466b9a):silver;
    kit.block(2.21,.55,.15,0,.76,-.38,benchBack,bench,.035);
    if(kit.story)kit.block(2.05,.050,.697,0,.58,.006,benchBack,bench,.012);
    kit.block(2.10,.049,.042,0,.472,.393,graphite,bench,.011);
    for(const p of [-.52,0,.52]) kit.block(.014,.50,.017,p,.77,-.294,graphite,bench);
    for(const p of [-.82,.82]) kit.block(.091,.40,.63,p,.237,.014,graphite,bench,.016);
  }
  kit.block(8.35,.14,.84,0,3.48,-3.06,ivory,undefined,.037);
  kit.block(7.92,.051,.115,0,3.402,-2.72,pale,undefined,.013);
  kit.block(4.32,.047,.36,0,FLOOR+.035,-2.91,rubber,undefined,.012);
  kit.block(4.32,.018,.059,0,FLOOR+.062,-2.73,pale,undefined,.004);
  for (const side of [-1,1]){
    const x=side*2.26;
    kit.barrel([[x,.29,-2.48],[x,.65,-2.36],[x,2.82,-2.36],[x,3.23,-2.56]],.060,red);
    kit.barrel([[x,1.18,-2.44],[x+.21*side,.95,-2.10],[x+.40*side,.69,-1.96]],.040,red);
  }

  const doors=[-1,1].map(side=>{
    const group=kit.group(side*1.052,FLOOR,-2.91);
    kit.block(2.10,1.08,.157,0,.544,0,silver,group,.041);
    kit.block(2.10,.48,.157,0,2.52,0,silver,group,.039);
    for(const x of [-.953,.953]){
      kit.block(.194,1.37,.168,x,1.64,0,silver,group,.029);
    }
    kit.block(.034,2.75,.062,-side*1.041,1.374,.079,graphite,group);
    kit.block(1.91,.103,.102,0,2.283,.032,graphite,group,.026);
    kit.block(1.91,.097,.102,0,1.061,.032,graphite,group,.024);
    kit.block(.167,.032,.065,-side*.71,.92,.113,pale,group,.012);
    const glass=new Three.MeshStandardMaterial({color:0x8aaba9,opacity:.22,transparent:true,roughness:.18,side:Three.DoubleSide});
    kit.surfacePlane(1.74,1.19,0,1.671,.004,glass,group).castShadow=false;
    return group;
  });
  const lineDisplay=eastRailDisplay(kit);
  const gate=kit.prop('doors','Enter Crossing Lives',kit.group(0,FLOOR,-2.64),.64,'drawer',[3.49,2.68,.52],[0,1.25,-.04]);

  const bob=kit.sprite('train-bob',2.52,-1.07,FLOOR,1.02);
  if(kit.story && !kit.roomEntrances)bob.scale.setScalar(1.13);
  const photoRail=kit.group(-2.26,2.63,-2.36);
  kit.photo(photoRail,'See the photograph by the red handrail',[.40,.78,.40],[-.10,-.04,.04]);
  const pose=munchPose(kit,bob,bob.children[0]);
  const mouth=kit.ball(.056,.024,.011,-.032,2.030,.019,kit.surface(0x6e352e),bob);
  const {fruit,whole,bitten}=apple(kit,bob);
  kit.prop('apple','Make Bob take another bite',fruit,2.40,'bite',[.42,.43,.32],[0,0,0]);
  const biteEffect=kit.effects.get('apple');
  biteEffect.anchor=kit.group(-.39,.29,.092,fruit);
  biteEffect.sample=elapsed=>elapsed;
  const stationLight=new Three.PointLight(0xffdbab,0,6,1.9);
  stationLight.position.set(0,2.3,-2.58);
  kit.root.add(stationLight);
  const playTurn=kit.story?trainStory(kit):null;
  if(kit.roomEntrances){
    const scenery=kit.root.children.slice();
    const interior=kit.group();
    interior.add(...scenery);
    kit.entrance=trainEntrance(kit,interior);
  }

  return (t,fx,still)=>{
    const voyage=playTurn?.(t,still);
    const brake=voyage?voyage.arrived*(1-voyage.crossing):smooth(2.29,3.76,t);
    const open=voyage?.open??smooth(3.65,4.91,t);
    platform.visible=t>=1.98;
    platform.position.x=7.85*(1-brake)-(voyage?.crossing??0)*3.7;
    viewFromWindow.position.x=.33*(1-brake)*Math.sin(t*2.08);
    lineDisplay(brake>.91 ? 1 : 0);

    const biteTime=kit.still ? t : fx('apple',t);
    const lift=pulse(.14,.73,.91,1.51,biteTime);
    const openJaw=pulse(.40,.67,.76,.88,biteTime);
    const chew=.63*pulse(.99,1.055,1.15,1.26,biteTime)
      +.43*pulse(1.36,1.43,1.53,1.65,biteTime)
      +.17*pulse(1.77,1.82,1.86,2.04,biteTime);
    const jaw=Math.max(openJaw,chew);
    const nod=pulse(.71,.86,.95,1.30,biteTime);
    const shift=pulse(2.18,2.57,2.91,3.61,t);
    bob.position.set(-1.07+.16*shift+.145*open,FLOOR,1.02-.19*open);
    bob.rotation.set(.032*shift+.072*nod,.14*open,-.054*lift-.11*shift+.015*chew);
    pose(lift,jaw,fruit);
    mouth.visible=jaw>.11;
    mouth.scale.y=.008+.026*jaw;
    mouth.position.y=2.033-.011*jaw;
    fruit.rotation.set(-.058*lift,-.21*lift,-.13+.26*lift);
    whole.visible=biteTime<.835;
    bitten.visible=!whole.visible;

    doors.forEach((door,i)=>{door.position.x=(i?1:-1)*(1.052+1.59*open);});
    stationLight.intensity=3*brake+7*open;
    gate.visible=open>=.99;
  };
}

function buildChain(kit, x, grip, metal) {
  const holder=kit.group();
  const post=new Three.Vector3(x,1.83,-1.06);
  const end=new Three.Vector3(), span=new Three.Vector3(), tangent=new Three.Vector3();
  const axis=new Three.Vector3(1,0,0), roll=new Three.Quaternion();
  const links=Array.from({length:13},(_,i)=>{
    const link=kit.ring(.127,.029,0,0,0,metal,holder);
    link.scale.x=1.36;
    return {link,twist:new Three.Quaternion().setFromAxisAngle(axis,i%2?1.32:.19)};
  });
  return {
    holder,
    follow(matrix,tension,offset) {
      post.set(x,1.83,-1.06);
      if(offset) post.add(offset);
      end.copy(grip).applyMatrix4(matrix);
      span.subVectors(end,post);
      const sag=.34-.29*tension;
      holder.position.copy(post).lerp(end,.5);
      holder.position.y-=sag;
      links.forEach(({link,twist},i)=>{
        const t=(i+1)/links.length;
        link.position.copy(post).addScaledVector(span,t).sub(holder.position);
        link.position.y-=sag*Math.sin(Math.PI*t);
        link.scale.x=1.36+(offset?.length() ?? 0)*.28;
        tangent.copy(span);
        tangent.y-=sag*Math.PI*Math.cos(Math.PI*t);
        link.quaternion.copy(roll.setFromUnitVectors(axis,tangent.normalize())).multiply(twist);
      });
    }
  };
}

export function gym(kit) {
  const wood=timber(kit), navy=kit.surface(0x657a8a,'plywood'), pale=kit.surface(0xafafa5,'plaster');
  const gold=kit.surface(0xb19468,'',.46);
  const walls=shell(kit,{wall:kit.surface(0x778998,'plywood'),floor:kit.surface(0x8f9290,'cork'),
    trim:navy,planks:true,movingWalls:kit.roomEntrances});
  kit.block(5.35,.065,4.95,.05,.32,-.34,kit.surface(0x879f9c,'linen'),undefined,.03);
  for(const x of [-2.50,2.61]) kit.block(.05,.011,4.86,x,.363,-.34,pale);
  for(const x of [-3.31,3.23]){
    const wall=x<0 ? walls?.left : walls?.right;
    kit.round(.23,.13,x,.33,-1.13,gold,wall);
    kit.round(.09,2.08,x,1.36,-1.13,navy,wall);
    kit.round(.14,.14,x,2.44,-1.13,gold,wall);
    if(wall){
      const loop=kit.ring(.116,.027,x,1.83,-1.06,gold,wall);
      loop.rotation.y=Math.PI/2;
    }
  }
  const bob=kit.sprite('gym-bob',2.24,0,FLOOR+.08,.46);
  const body=bob.children[0].geometry.parameters;
  // Grip centres on the 530 × 532 gym cutout. The end links sit just behind the fists.
  const chains=[[42,154,-3.31],[480,151,3.23]].map(([x,y,post])=>
    buildChain(kit,post,new Three.Vector3((x/530-.5)*body.width,(1-y/532)*body.height,-.063),gold)
  );
  const stage=kit.group(1.5,.35,-2.60);
  kit.block(2.98,.22,1.40,0,.14,0,wood,stage,.051);
  kit.block(2.71,1.57,.13,0,1.03,-.61,kit.surface(0x4e4356,'velour'),stage);
  kit.block(2.83,.13,.22,0,1.86,-.02,gold,stage,.03);
  const curtains=[-1,1].map(side=>kit.block(1.38,1.52,.103,side*.71,1.035,.12,kit.surface(0x9b5955,'velour'),stage,.04));
  kit.sign('ASTERWIND',1.23,.29,0,1.11,-.31,{parent:stage,size:60});
  const crane=kit.sprite('paper-crane',.75,-2.18,1.80,-1.50);
  kit.photo(crane,'See the original chain photograph',[1.01,.83,.53],[-.09,.39,0]);
  const cheer=kit.sign('ADD OIL!',1.06,.38,.16,.92,.075,{parent:crane,background:'#f6db9e',size:70});
  const curtainMotion=t=>smooth(5.08,7.20,t);
  const chainTap=kit.prop('chain','Pull the chains',kit.group(),.86,'drawer',[1.71,.98,1.22],[0,.05,0],curtainMotion);
  const entrance=new Three.Vector3(1.5,1.18,-2.35);
  const playTurn=kit.story?gymStory(kit,{bob,chains,curtains,crane,cheer,chainTap,entrance}):null;
  if(walls) kit.entrance={
    duration:1610, carry:[.16,.61], fold:[.12,.51], cue:[.60,'drawer'],
    pose(amount) {
      // Each chain follows the eyelet on its own moving wall, all the way to Bob’s fist.
      const strain=pulse(.28,.54,.65,.94,amount);
      const shunt=1-smooth(.43,.87,amount);
      const settle=pulse(.77,.85,.89,.99,amount);
      walls.left.position.set(-1.61*shunt,0,-.18*shunt);
      walls.right.position.set(1.47*shunt,0,-.24*shunt);
      walls.rear.position.z=-1.48*(1-smooth(.58,.94,amount))+.071*settle;
      stage.position.y=.35-1.72*(1-smooth(.64,.96,amount));
      bob.position.y=FLOOR+.08-.19*strain;
      bob.position.z=.46+.61*strain;
      bob.rotation.x=-.24*strain;
      bob.rotation.z=-.058*strain;
      bob.updateMatrix();
      chains[0].follow(bob.matrix,strain,walls.left.position);
      chains[1].follow(bob.matrix,strain,walls.right.position);
    }
  };
  return(t,fx,still,hover,context)=>{
    if(playTurn){playTurn(t,still,context);return;}
    const tug=fx('chain');
    const pull=Math.max(pulse(.50,1.4,4.63,6.3,t),tug);
    const open=fx('chain',curtainMotion(t));
    bob.position.z=.46+.52*pull;
    bob.rotation.set(-.10*pull,0,.054*beat(t,.85,5.00,4)+.09*tug);
    bob.updateMatrix();
    chains.forEach(chain=>chain.follow(bob.matrix,pull));
    chainTap.position.copy(chains[1].holder.position).lerp(entrance,smooth(.7,1,open));
    crane.position.set(-2.22+1.79*smooth(2.24,4.76,t),1.83+.92*pulse(2.23,3.35,4.61,5.1,t),-1.51);
    crane.rotation.z=.35*beat(t,2.15,5.1,2.25);
    cheer.visible=pulse(2.63,2.94,4.12,4.81,t)>.12;
    curtains.forEach((curtain,i)=>{curtain.position.x=(i?1:-1)*(.71+.46*open);curtain.scale.x=1-.72*open;});
  };
}

export function library(kit) {
  const wood=timber(kit), light=kit.surface(0xc5a884,'plaster'), shadow=kit.surface(0x77634d,'walnut');
  shell(kit,{wall:light,floor:kit.surface(0xbfa17d,'walnut'),trim:shadow,window:true,planks:true});
  kit.surfacePlane(3.46,2.28,0,2.03,-3.72,kit.surface(0xeaead1,'library-sky'));
  const inks=[0x958252,0xab6c52,0x526f73,0xc7a97e,0x809382].map(color=>kit.surface(color,'linen'));
  shelves(kit,-2.92,-2.72,2.15,3,shadow,inks);
  shelves(kit,-3.72,-.22,2.65,3,shadow,inks,Math.PI/2);
  const desk=table(kit,{x:1.10,z:-.68,width:2.73,depth:1.35,height:.87,wood});
  lamp(kit,2.03,1.24,-1.02,metal(kit),kit.surface(0xa9976e),{height:.81});
  for(let i=0;i<3;i++)kit.block(.74-i*.05,.075,.44,-.63,.967+.08*i,-.13,inks[i],desk,.018);
  const fan = t => pulse(5.1,5.72,7.38,8.46,t);
  const {book,cover}=hingedBook(kit,{parent:desk,x:.41,y:.99,z:.14,cloth:inks[1],
    coverLabel:'FIELD NOTES',leftLabel:'TEMPERATURE',rightLabel:'HOSPITAL STAYS'});
  kit.photo(book,'Open the field book and see the research poster',[1.13,.46,.76],[0,.12,0],.54,t=>fan(t)*.69);
  const sun=new Three.PointLight(0xffb56d,19,11,2);sun.position.set(-1.21,3.35,-2.66);kit.root.add(sun);
  const shade=kit.group(0,3.05,-3.35);
  for (let i=0;i<6;i++)kit.block(3.28,.12,.19,0,-.18*i,0,kit.surface(0xc4b194,'linen'),shade,.016);
  const scale=kit.group(2.64,1.68,-2.92);
  kit.round(.101,1.13,0,.04,0,kit.surface(0xe3ccac),scale,.09);
  kit.round(.031,.86,0,-.01,.092,kit.surface(0x6f5444),scale,.032);
  const column=kit.round(.033,.79,0,-.38,.12,kit.surface(0xad664f),scale,.034);
  kit.ball(.112,.11,.096,0,-.48,.095,kit.surface(0xb56544),scale);
  const bob=kit.sprite('p52',2.56,-1.0,FLOOR,.74);
  if(kit.story && !kit.roomEntrances)bob.scale.setScalar(1.12);
  const playTurn=kit.story?libraryStory(kit,{desk,bob,shade,sun,scale,column}):null;
  return(t,fx,still)=>{
    const hot=pulse(.9,3.75,5.31,7.47,t);
    const fanning=fx('photo',-1)<0 ? fan(t) : 0;
    sun.position.x=-1.27+2.67*smooth(.40,5.5,t);
    sun.intensity=16+hot*32;
    shade.scale.y=.18+.57*smooth(6.2,7.78,t);
    column.scale.y=.25+.75*hot;column.position.y=-.38+.31*hot;
    bob.rotation.z=-.11*hot+.09*beat(t,4.7,8.25,2.3);
    cover.rotation.z=2.99*fx('photo',.69*fanning);
    book.rotation.set(.83*fanning+.19*fanning*Math.sin(t*10),.22*fanning,-.13*fanning);
    book.position.y=.99+fanning*.70;
    book.position.x=.41-fanning*.76;
    playTurn?.(t,still);
  };
}

export function meditation(kit) {
  const wood=timber(kit), ink=kit.surface(0x5c506a,'walnut'), gold=kit.surface(0xc1a167,'',.37);
  const tile=kit.surface(0x87827b,'travertine');
  shell(kit,{wall:kit.surface(0x65516e,'linen'),floor:tile,trim:ink,tile:true});
  for(let i=0;i<3;i++){
    kit.block(4.7-i*.31,.16,3.06-i*.32,0,FLOOR+.075+i*.152,-.69,wood,undefined,.055);
  }
  kit.round(1.13,.07,0,.734,-.51,kit.surface(0xb19563,'linen'),undefined,1.14);
  const windowBack = new URL('../../assets/art/room-v4.webp',import.meta.url);
  kit.surfacePlane(2.94,1.96,0,1.76,-3.33,new Three.MeshBasicMaterial({map:kit.texture(windowBack),toneMapped:false}));
  const panels=[-1,1].map(side=>{
    const door=kit.group(side*.83,.84,-2.98);
    kit.block(1.64,1.95,.13,0,.97,0,kit.surface(0xbb9c87,'linen'),door,.025);
    for(let i=0;i<4;i++)kit.block(1.65,.043,.073,0,.15+i*.57,.068,ink,door);
    for(const x of [-.74,-.26,.26,.74])kit.block(.044,1.93,.078,x,.98,.076,ink,door);
    return door;
  });
  const entrance=kit.group(0,.83,-2.91);
  const openDoor=t=>smooth(4.67,7.29,t);
  kit.prop('doorway','Open the doors to my first room',entrance,.75,'drawer',[3.12,1.92,.42],[0,1.06,.045],openDoor);
  const banners=['META','MSFT','NVIDIA'].map((label,i)=>{
    const x=-2.75+i*2.75;
    kit.barrel([[x-.54,3.34,-2.83],[x+.54,3.34,-2.83]],.039,gold);
    return kit.sign(label,.91,1.03,x,2.93,-2.82,{background:['#a78b5e','#685d80','#567670'][i],ink:'#eee5c4',size:48});
  });
  const brand=kit.sprite('p85',1.66,0,.77,.02);
  kit.photo(banners[0],'See the photograph beneath the banners',[.94,.90,.47],[-.40,.05,.02]);
  const {dog,pose:dogPose}=buildDuoji(kit);
  const lap=new Three.CatmullRomCurve3([
    new Three.Vector3(.61,.84,-2.88),new Three.Vector3(1.29,.76,-1.87),
    new Three.Vector3(2.35,.32,-.71),new Three.Vector3(2.47,FLOOR,1.35),
    new Three.Vector3(.70,FLOOR,2.31),new Three.Vector3(-1.58,FLOOR,1.84),
    new Three.Vector3(-1.13,FLOOR,.64),new Three.Vector3(.72,FLOOR,1.28),
    new Three.Vector3(1.63,FLOOR,1.48)
  ]);
  const tangent=new Three.Vector3();
  let facing=1;
  const aureole=kit.group(0,1.83,-.57);
  const mats=[0xdab271,0xcd8c87,0x9481ac].map(color=>new Three.MeshStandardMaterial({color,emissive:color,emissiveIntensity:.68,roughness:.87}));
  for(let i=0;i<3;i++)kit.ring(.69+i*.21,.025,0,0,-.015*i,mats[i],aureole);
  const playTurn=kit.story?meditationStory(kit,{dog,panels}):null;
  return(t,fx,still)=>{
    const lift=Math.max(pulse(1.05,3.65,4.6,6.59,t),.66*fx('photo'));
    aureole.visible=lift>.03;
    aureole.scale.setScalar(.47+lift*.63);
    aureole.rotation.y=.37*Math.sin(t*.81);
    brand.position.y=.77+.57*lift;
    const pass=fx('doorway',openDoor(playTurn?t+1.17:t));
    panels.forEach((door,i)=>door.position.x=(i?1:-1)*(.83+1.33*pass));
    banners.forEach((banner,i)=>banner.rotation.z=.017*Math.sin(t*2.32+i)+.056*beat(t,2.32,6.23,2.5));
    const run=Math.max(0,Math.min(1,(t-5.70)/3.16));
    const running=run>0 && run<1;
    dog.visible=pass>.37 && t>=5.70;
    const distance=.65*run+.35*smooth(0,1,run);
    lap.getPointAt(distance,dog.position);
    lap.getTangentAt(distance,tangent);
    if(Math.abs(tangent.x)>.19) facing=tangent.x>0 ? 1 : -1;
    dog.position.y=Math.max(FLOOR,dog.position.y)+.049*Math.abs(Math.sin(t*27.5))*running;
    dog.rotation.y=-.14*tangent.z;
    dog.rotation.z=running ? -.08*tangent.x : 0;
    dogPose(t-5.70,running ? facing : 1,running);
    playTurn?.(t,still);
  };
}
