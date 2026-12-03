import { FLOOR, Three, beat, pulse, smooth } from './kit.mjs';
import { cardStand, contactShadow, practical, randomFrom } from './miniature-craft.mjs';

const archive=new URL('../../docs/redesign/ideation/round3/frames/',import.meta.url);
const evidence=new URL('art/evidence/',import.meta.url);
const cream=kit=>kit.surface(0xeed9ac);
const rose=kit=>kit.surface(0x9e6265);
const dark=kit=>kit.surface(0x594245);
const brass=kit=>kit.surface(0xaf8655);

function mounted(kit,url,width,height,x,y,z,parent) {
  const frame=kit.group(x,y,z,parent);
  kit.block(width+.10,height+.12,.037,0,0,0,cream(kit),frame,.008);
  kit.surfacePlane(width,height,0,0,.024,new Three.MeshBasicMaterial({map:kit.texture(url)}),frame);
  return frame;
}

function foldedPlane(kit,index) {
  const group=kit.group();
  const papery=[0xe7d3af,0xebc2a4,0xc68882,0xb2807d,0xf0dbb8,0xd7a898];
  const shape=new Three.Shape();
  shape.moveTo(0,.51);shape.lineTo(-.51,-.35);shape.lineTo(-.073,-.23);shape.lineTo(0,-.36);shape.closePath();
  const material=kit.surface(papery[index]);
  const wing=kit.mesh(new Three.ExtrudeGeometry(shape,{depth:.012,bevelEnabled:false}),material,0,0,0,group);
  const other=kit.mesh(wing.geometry.clone(),material,0,0,0,group);
  other.rotation.y=Math.PI;
  const crease=kit.mesh(new Three.BufferGeometry().setAttribute('position',new Three.Float32BufferAttribute([
    0,.51,0,0,-.34,0,0,-.35,.16,
  ],3)),new Three.MeshStandardMaterial({color:0xffe7bf,side:Three.DoubleSide,roughness:.96}),0,0,0,group);
  crease.geometry.computeVertexNormals();
  return {group,wing,other};
}

export function darkroomStory(kit,{book,cover,paper,photos,bob,glow}) {
  const palette=[0x895b61,0xbb846d,0x8e7a70].map(color=>kit.surface(color));
  const kitTray=kit.group(.97,1.255,-1.68);
  const tongs=kit.group(1.11,1.31,-1.18);
  const chem=kit.group(-2.54,1.38,-2.11);
  const paperCard=cream(kit);
  const planes=photos.map((print,i)=>{
    const image=mounted(kit,new URL('flight-'+(i+1)+'.webp',evidence),.376,.289,0,.018,.023,print);
    return {image,...foldedPlane(kit,i)};
  });
  kit.prop('develop','Develop the prints',kitTray,.8,'pages',[1.65,.40,1.10],[0,0,0]);
  for(let i=0;i<3;i++){
    const x=-2.22+i*1.04, z=-.48+i*.081;
    kit.block(.96,.09,.75,x,0,z,palette[i],kitTray,.020);
    kit.block(.81,.019,.62,x,.052,z,dark(kit),kitTray,.014);
    kit.block(.61,.012,.43,x,.065,z,kit.surface(0xa97a73),kitTray,.007).rotation.y=.06*i;
  }
  for(const side of [-1,1])kit.barrel([[0,0,.33],[.075*side,.02,-.06],[.16*side,.04,-.31]],.015,brass(kit),tongs);
  kit.ring(.071,.011,0,.006,.27,brass(kit),tongs,Math.PI*1.5).rotation.x=Math.PI/2;
  for(let i=0;i<7;i++){
    const x=-.73+i*.24,z=(i%2-.5)*.17,h=.27+i%3*.091;
    kit.round(.10,h,x,h*.46,z,palette[i%3],chem,.069,13);
    kit.round(.057,.042,x,h-.012,z,paperCard,chem,.058,12);
    kit.block(.091,.088,.035,x,.112,z+.086,paperCard,chem,.008);
  }
  const enlarger=kit.group(-3.18,FLOOR,-1.14);
  kit.round(.27,.076,0,.055,0,dark(kit),enlarger);
  kit.barrel([[0,.08,0],[0,2.30,0],[.31,2.33,.24]],.043,dark(kit),enlarger);
  kit.block(.38,.42,.48,.30,2.23,.25,palette[0],enlarger,.04);
  kit.round(.127,.086,.30,1.99,.25,paperCard,enlarger,.146,16);
  const developingLight=practical(enlarger,0xfc6d53,5,1.93);
  const borrowed=kit.delivery?.id==='ray'?new Three.Color(kit.delivery.color || '#886db2'):null;
  if(borrowed)glow.color.copy(borrowed);
  const wall=mounted(kit,new URL('screen/34.jpg',archive),.48,.58,3.15,2.58,-3.26);
  wall.rotation.z=-.102;
  for(let j=0;j<5;j++)kit.round(.066,.101,3.17+j*.14,.54,1.70,palette[j%3],undefined,.063,12);
  const door=kit.group(3.25,FLOOR,-2.9);
  kit.prop("exit","Open Yan’s notebook",door,.55,"pages",[1.28,2.33,.57],[0,1.15,.21]);
  kit.block(1.15,2.30,.14,0,1.14,0,paperCard,door,.026);
  kit.block(.91,2.17,.14,0,1.12,.04,dark(kit),door,.013);
  const flap=kit.group(.423,.065,.145,door);
  kit.block(.85,2.17,.071,-.423,1.06,0,palette[0],flap,.018);
  kit.ball(.044,.048,.045,-.742,1.03,.06,brass(kit),flap);

  return (t,still)=>{
    const opening=pulse(6.02,7.01,9.91,10.5,t);
    const develop=smooth(10.03,10.92,t);
    cover.rotation.z=2.68*Math.max(opening,smooth(12.3,13.63,t));
    book.position.z=.1+.11*opening;
    kitTray.rotation.z=still?0:beat(t,.44,4.99,2.2)*.068+develop*.076;
    tongs.rotation.x=.09*beat(t,.77,5.58,2.2);
    bob.rotation.z=-.076*beat(t,.82,5.66,1.5)+.036*develop;
    glow.intensity=3.6+9*opening+6.2*develop;
    developingLight(4+8*develop,t,still);
    flap.rotation.y=-1.05*smooth(10.60,11.32,t);
    for(const [i,item] of planes.entries()){
      const print=photos[i];
      const make=smooth(10.24+i*.15,10.73+i*.22,t);
      const fly=smooth(10.74+i*.22,12.00+i*.265,t);
      print.visible=make<.95;
      print.rotation.z=still?0:.056*beat(t,.7+i*.11,8.45,2.2);
      item.image.visible=make>.13;
      item.image.scale.setScalar(.89+.11*make);
      item.group.visible=make>.86 && fly<.999;
      item.group.position.set(-2.03+i*.71+(3.21-(-2.03+i*.71))*fly,2.31+.55*Math.sin(Math.PI*fly)-.84*fly,-2.06+i*.54+(-3.1-(-2.06+i*.54))*fly);
      item.group.rotation.set(-1.02*fly,.74*fly,-.58*fly+i*.04);
      item.wing.rotation.y=(1-make)*.68;
      item.other.rotation.y=Math.PI-(1-make)*.68;
    }
  };
}

export function readingStory(kit,{bob,goat,bulb,lens,lensAction}) {
  const pale=cream(kit), bronze=brass(kit);
  const station=kit.group(1.44,1.65,-1.86);
  const clock=kit.group(0,.76,.29,station);
  kit.prop('clock','Look at the clock',clock,.68,'tally',[.84,.77,.28],[0,0,0]);
  kit.prop('sync','Set both lamps to the same beat',kit.group(-.06,.43,.35,station),.65,'spark',[1.18,.94,.50],[0,0,0]);
  kit.ring(.369,.039,0,0,0,bronze,clock);
  kit.ball(.35,.35,.054,0,0,-.003,pale,clock);
  for(let i=0;i<12;i++){
    const angle=i*Math.PI/6;
    kit.block(.011,.057,.019,Math.sin(angle)*.268,Math.cos(angle)*.268,.056,dark(kit),clock).rotation.z=-angle;
  }
  const needle=kit.group(0,0,.067,clock);
  kit.block(.019,.29,.021,0,.116,0,dark(kit),needle,.005);
  kit.ball(.036,.037,.022,0,0,.019,bronze,needle);
  const lamps=[-1,1].map((side,i)=>{
    const stand=kit.group(side*1.02,-.64,0,station);
    kit.round(.21,.068,0,.037,0,bronze,stand,.204,14);
    kit.barrel([[0,.07,0],[0,.61,0],[.06,.85,.04]],.035,bronze,stand);
    const lampshade=new Three.MeshStandardMaterial({color:i?0x72908c:0xb18755,emissive:i?0x7eb9b1:0xe3ad70,emissiveIntensity:0,roughness:.94,side:Three.DoubleSide});
    const cap=kit.round(.288,.32,.063,.84,.044,lampshade,stand,.11,12);
    const light=practical(stand,i?0x90d4c7:0xffbd78,3.5,.72);
    const card=kit.group(side*1.09,.32,-.28,station);
    kit.block(1.25,.95,.068,0,0,0,pale,card,.018);
    for(let i=0;i<7;i++){
      kit.barrel([[-.45+i*.125,-.08,.042],[-.35+i*.12,.08,.048],[-.45+i*.125,.24,.049]],.007,dark(kit),card);
    }
    return {stand,shade:cap.material,light,card};
  });
  const teacup=kit.group(2.55,1.14,.48);
  kit.round(.091,.142,0,0,0,pale,teacup,.14,13);
  kit.ring(.058,.015,.096,.019,0,bronze,teacup);
  kit.round(.183,.026,0,-.076,0,pale,teacup);
  const knitting=kit.group(2.98,FLOOR,.84);
  kit.ball(.139,.107,.149,0,.11,0,rose(kit),knitting);
  for(let i=0;i<7;i++)kit.ring(.122,.012,0,.12,0,rose(kit),knitting).rotation.set(i*.24,i*.31,0);
  for(const z of [-.061,.078])kit.round(.014,.42,.046,.161,z,bronze,knitting,.014,8).rotation.z=.58;
  const cat=kit.group(-3.13,1.73,-2.67);
  kit.ball(.080,.107,.054,0,0,0,dark(kit),cat);
  for(const x of [-.046,.044])kit.round(.034,.085,x,.108,0,dark(kit),cat,0,5);
  for(let i=0;i<6;i++)kit.ball(.038,.008,.059,-.68+i*.24,FLOOR+.006,.26+Math.sin(i)*.16,dark(kit));
  cardStand(kit,goat,.30,.24);
  return(t,still)=>{
    const shared=smooth(10.14,11.42,t);
    const areLit=t>6;
    const turnTick=Math.max(0,t-10);
    const click=smooth(5.95,7.28,t);
    clock.visible=areLit;
    clock.position.y=.76+1.10*(1-click);
    clock.rotation.z=-.11*Math.sin(click*Math.PI);
    needle.rotation.z=(t>=10?-turnTick*2.75:-click*1.22);
    const sniff=pulse(.49,1.39,2.5,4.26,t);
    bob.rotation.z=-.084*sniff;
    goat.rotation.set(-.18*sniff,.20*shared,.081*sniff);
    lens.position.set(-.04,1.026+.54*shared,.04+.32*shared);
    lens.rotation.set(-1.52+1.36*shared,.21,-.18+.21*shared);
    lensAction.visible=shared>.89;
    bulb.intensity=8.3*(1-shared)+4*shared;
    for(const [i,result] of lamps.entries()){
      const time=t>=10?turnTick:Math.max(0,t-1+i*.36)*(.67+i*.90);
      const flash=still?.67:Math.exp(-(time%1.86)*(i?1.21:2.7));
      result.stand.visible=shared>.014;
      result.stand.scale.setScalar(.53+.47*shared);
      result.card.rotation.z=(i?1:-1)*.065*(1-shared);
      result.shade.emissiveIntensity=.13+flash*.76;
      result.light(8*shared*flash,t,still);
    }
  };
}

export function meditationStory(kit,{dog,panels}) {
  const letter=kit.group();
  kit.prop('note','Read Duoji’s note',letter,.52,'pages',[.61,.46,.49],[0,0,.07]);
  kit.sign('A way in',.55,.33,0,0,.039,{parent:letter,background:'#efcf90',ink:'#5f4a5a',size:73});
  kit.block(.60,.37,.048,0,0,0,cream(kit),letter,.014);
  const project=kit.group(0,.87,-2.53);
  kit.prop('tile','Fold the old room into a tile',project,.66,'pages',[2.18,1.37,.54],[0,.63,0]);
  const faces=kit.group(0,.85,0,project);
  const miniature=mounted(kit,new URL('../../assets/art/room-v4.webp',import.meta.url),1.96,1.35,0,0,0,faces);
  const side=[-1,1].map(sign=>{
    const wall=kit.group(sign*.99,0,0,faces);
    kit.block(.76,1.37,.042,sign*.38,0,0,kit.surface(sign===1?0x9e8498:0x806c8f),wall,.012);
    return wall;
  });
  const floor=kit.group(0,-.68,0,faces);
  kit.block(1.97,.76,.071,0,-.38,0,kit.surface(0xa28a69),floor,.012);
  const tree=kit.group(-2.81,FLOOR,-1.70);
  kit.round(.32,.169,0,.087,0,rose(kit),tree,.38,12);
  kit.barrel([[0,.13,0],[-.07,.62,.02],[.26,.86,.11]],.042,brass(kit),tree);
  const leaf=kit.surface(0x738963);
  for(let i=0;i<9;i++)kit.ball(.17,.069,.125,Math.sin(i*2.4)*.34,.55+i*.041,Math.cos(i)*.15,leaf,tree);
  for(const x of [-2.95,2.93]){
    const pad=kit.block(.69,.10,.62,x,.336,1.20,rose(kit),undefined,.049);
    pad.rotation.y=x*.09;
  }
  const gong=kit.round(.34,.10,2.76,1.06,-1.69,brass(kit));
  gong.rotation.x=Math.PI/2;
  for(const x of [2.23,3.32])kit.round(.04,1.44,x,.98,-1.74,dark(kit));
  kit.barrel([[2.23,1.67,-1.74],[2.74,1.69,-1.74],[3.32,1.67,-1.74]],.043,dark(kit));
  kit.round(.151,.073,-2.31,.33,.76,cream(kit));
  for(let i=0;i<3;i++){
    const stick=kit.round(.009,.42,-2.31+i*.04,.555,.76,rose(kit),undefined,.007,7);
    stick.rotation.z=i*.081;
  }
  contactShadow(kit,{x:-2.81,y:FLOOR,z:-1.70,rx:.43,rz:.29,parent:kit.root});
  const light=practical(kit.group(-1.22,.61,-2.19),0xffc87c,5,.68);
  return(t,still)=>{
    const note=smooth(6.07,7.18,t);
    letter.visible=t>6.02 && t<10.28;
    letter.position.set(dog.position.x-.41*note,dog.position.y+.36-.21*note,dog.position.z+.23);
    letter.rotation.set(-.24-.49*note,-.2,.19*note);
    project.visible=t>6.30 && t<13.79;
    const fold=smooth(10.15,11.69,t);
    const flight=smooth(11.67,13.68,t);
    const opening=smooth(6.30,7.10,t);
    project.scale.setScalar((.33+.67*opening)*(1-.82*flight));
    project.position.set(-1.48*flight,.86+2.81*flight,-2.51+2.78*flight);
    miniature.rotation.z=.053*fold;
    side.forEach((wall,i)=>{wall.rotation.y=(i?1:-1)*(1-fold)*1.25;});
    floor.rotation.x=(1-fold)*1.47;
    project.rotation.set(.24*fold+.27*flight,.22*opening-.81*flight,-1.64*flight);
    panels.forEach((panel,i)=>{panel.position.x=(i?1:-1)*(.83+1.33*smooth(3.21,4.93,t));});
    light(6+9*opening,t,still);
  };
}

export function galleryStory(kit,{bob,statue,cards,taps}) {
  const random=randomFrom(3681);
  const velvet=kit.surface(0xac6967), gold=brass(kit);
  const seat=kit.group(3.15,FLOOR,-.11);
  kit.block(.78,.156,.53,0,.46,0,velvet,seat,.035);
  for(const x of [-.30,.30]) for(const z of [-.16,.16])kit.block(.052,.46,.06,x,.23,z,gold,seat,.015);
  for(const post of [-.32,.32])kit.block(.067,.62,.053,post,.77,-.218,gold,seat);
  kit.block(.69,.12,.069,0,1.05,-.215,velvet,seat,.027);
  const guard=kit.group(0,.60,-.008,seat);
  kit.block(.39,.43,.063,0,.13,0,kit.surface(0x465568),guard,.031);
  kit.ball(.112,.116,.028,.146,.392,.038,kit.surface(0xcfa484),guard);
  kit.block(.226,.051,.091,.146,.487,.030,kit.surface(0x465568),guard,.018);
  guard.rotation.z=-.20;
  const rack=kit.group(-3.64,FLOOR,-.57);
  kit.block(.085,1.19,.43,0,.60,0,gold,rack,.013);
  for(let i=0;i<8;i++){
    const card=kit.block(.059,.23,.151,.15+random()*.04,.27+Math.floor(i/2)*.25,(i%2-.5)*.19,i%2?velvet:cream(kit),rack,.006);
    card.rotation.z=.14+(random()-.5)*.12;
  }
  kit.block(.48,.109,.075,.08,.99,-1.08,cream(kit));
  for(let i=0;i<6;i++){
    const node=kit.group(-2.8+i*1.1,2.96,-3.16);
    kit.block(.033,.56,.026,0,0,0,gold,node);
    kit.ring(.059,.012,0,-.26,0,velvet,node,Math.PI*1.4);
  }
  const posing=practical(kit.group(.57,1.2,1.71),0xffdbab,5.5,1.21);
  return(t,still,context={})=>{
    const pick=context.choice?.photo??0;
    const opening=smooth(5.78,7.42,t);
    const take=smooth(10.22,11.88,t);
    const rhythm=still?0:.13*Math.sin(t*3.7);
    taps.visible=opening>.015;
    if(t>=10){
      const poses=[-.09,-.31,.22,.39,.11,-.24];
      bob.rotation.set(-.15*take,.26*take,poses[pick]*take);
      statue.rotation.set(-.15*take,.26*take,poses[pick]*take);
      bob.position.z=1.34-.32*take;
    }
    for(const [i,print] of cards.entries()){
      const enter=smooth(5.88+i*.087,7.22+i*.098,t);
      const chosen=i===pick;
      const fromX=-2.74+(i%3)*2.27,fromY=2.63-Math.floor(i/3)*1.06;
      print.visible=enter>.04 && (chosen || take<.97);
      print.position.set(fromX*(1-(chosen?.84:.12)*take)+.23*(1-enter),
        fromY+(1-enter)*(1.03+i*.081)+(chosen?2.13-fromY:.51)*take,
        -2.7+.15*enter+(chosen?2.87:0)*take);
      print.rotation.set((1-enter)*.50, (1-take)*.10*Math.cos(i+rhythm),.05*(i%3-1)+.36*(1-enter));
      print.scale.setScalar(.54+.50*enter+(chosen?.32:.0)*take);
    }
    posing(2+7*take,t,still);
  };
}

export function kitchenStory(kit,{counter,duck,door,light}) {
  const cooker=kit.group(-.89,1.30,-2.09);
  kit.block(1.53,.085,.78,0,-.069,0,dark(kit),cooker,.035);
  for(const x of [-.48,.48])kit.ring(.231,.029,x,-.012,0,dark(kit),cooker).rotation.x=-Math.PI/2;
  const meal=kit.group(.19,.039,.055,cooker);
  kit.prop('cloche','Lift the lid',meal,.66,'pages',[1.16,.6,.83],[0,.27,0]);
  kit.prop('dish','Save me a taste',meal,.66,'pages',[1.16,.6,.83],[0,.27,0]);
  const lid=kit.group(0,.07,0,meal);
  const outer=[
    [0,.45],[.13,.43],[.257,.38],[.387,.27],[.437,.104],[.464,.071],[.463,.033],[.428,.03],
  ].map(([x,y])=>new Three.Vector2(x,y));
  kit.mesh(new Three.LatheGeometry(outer,26),new Three.MeshStandardMaterial({color:0xb69969,map:kit.grain,roughness:.86,metalness:.22}),0,0,0,lid);
  kit.ring(.473,.022,0,.046,0,cream(kit),lid).rotation.x=-Math.PI/2;
  kit.ring(.082,.023,0,.504,.01,brass(kit),lid,Math.PI*1.11);
  kit.round(.462,.036,0,.035,0,cream(kit),meal,.46,25);
  const vapour=Array.from({length:5},(_,i)=>{
    const smoke=new Three.MeshStandardMaterial({color:0xf5dfb5,roughness:1,transparent:true,depthWrite:false,opacity:.46,side:Three.DoubleSide});
    const points=Array.from({length:9},(_,n)=>[(n%2?-.058:.03)+.08*Math.sin(n*.54+i),n*.09,.08*Math.sin(n*.38)]);
    const curl=kit.barrel(points,.018+i*.002,smoke,meal);
    curl.castShadow=false;
    return curl;
  });
  const warm=practical(cooker,0xf9bc77,3.3,.13);
  const note=kit.sign('Not ready yet.',1.21,.34,.22,.81,.23,{parent:meal,background:'#efddad',size:68});
  const parcel=kit.delivery?.id==='parcel'?kit.group(.49,1.52,-1.73):null;
  if(parcel){
    kit.block(.69,.33,.48,0,0,0,kit.surface(0xb98763),parcel,.016);
    kit.block(.17,.338,.489,0,0,0,cream(kit),parcel,.007);
    kit.sign('Parcel',.42,.20,0,.15,.259,{parent:parcel,size:75});
  }
  for(let i=0;i<6;i++){
    const x=-3.7+i*.36;
    kit.ring(.08,.015,x,2.23,-3.18,brass(kit),undefined,Math.PI*1.3).rotation.z=.2;
    kit.block(.027,.209,.035,x,2.06,-3.15,brass(kit),undefined,.005);
    kit.ball(.072+i%2*.021,.081,.025,x,1.93,-3.15,i%2?rose(kit):dark(kit));
  }
  for(let i=0;i<4;i++)kit.block(.17,.113,.045,3.18+i*.15,2.43,-.945,kit.surface([0xa9524d,0xd9ac64,0x697f79][i%3]),undefined,.015).rotation.z=.18*i;
  const apron=kit.block(.61,.13,.49,.97,.958,.29,rose(kit),counter,.024);
  apron.rotation.y=-.18;
  const handle=kit.group(2.45,1.66,-.45);
  kit.prop('fridge','Open the museum fridge',handle,.63,'drawer',[1.29,1.67,.80],[0,0,.21]);
  return(t,still)=>{
    const peek=pulse(10.31,10.73,11.39,11.59,t);
    const slap=pulse(11.57,11.67,11.72,12.01,t);
    const stay=smooth(7.41,8.52,t);
    const open=smooth(6.04,6.65,t)*(1-stay*.82);
    if(t>=6){
      door.rotation.y=.08+1.44*open;
      light.intensity=8*open+3*stay;
      duck.position.lerp(new Three.Vector3(-.03,1.32,-1.92),stay);
      duck.rotation.z=.31*peek-.12*slap;
      duck.position.y+=.11*peek;
      duck.scale.set(1+.13*slap,1-.17*slap,1);
    }
    lid.position.y=.07+.33*peek-.032*slap;
    lid.rotation.z=-.17*peek+.061*slap;
    if(parcel && !still){
      const delivery=smooth(.8,2.12,t);
      parcel.position.y=1.43+.48*(1-delivery)+.19*Math.sin(Math.PI*delivery);
      parcel.rotation.z=(1-delivery)*.21;
      lid.rotation.z+=.073*beat(t,1.97,3.04,6);
    }
    lid.rotation.x=.07*peek;
    vapour.forEach((curl,i)=>{
      const fly=still?i/5:(t*.33+i*.23)%1;
      curl.visible=t>5.8 && t<12.28;
      curl.material.opacity=.29*(1-fly)*(1-slap);
      curl.position.set((i-2)*.083+.12*fly,.51+.36*fly,.08*Math.sin(i));
      curl.scale.setScalar(.64+.44*fly);
    });
    warm(5+10*peek,t,still);
    note.visible=t>=11.70;
    note.rotation.z=-.06;
  };
}

export function balconyStory(kit,{map,bob}) {
  const muted=rose(kit), stock=cream(kit);
  kit.prop('catch','Catch the map',map,.52,'pages',[1.94,.58,1.16],[0,.12,0]);
  kit.prop('unfold','Unfold the notebook',map,.52,'pages',[1.94,.58,1.16],[0,.12,0]);
  const notebook=kit.group(1.79,1.27,.29);
  kit.prop('map','Open my atlas',notebook,.66,'pages',[2.02,.52,1.09],[0,.12,.08]);
  const titles=['15.jpg','67.jpg','76.jpg'];
  const pages=titles.map((title,i)=>{
    const hinge=kit.group(-.71+i*.71,0,0,notebook);
    const backing=kit.block(.706,1.03,.041,0,0,0,stock,hinge,.007);
    const face=mounted(kit,new URL(title,archive),.54,.72,0,.03,.026,hinge);
    return {hinge,backing,face};
  });
  const line=kit.group(0,2.75,-2.27);
  kit.barrel([[-3.54,0,0],[-1.19,-.26,0],[1.02,-.32,0],[3.53,-.13,0]],.016,brass(kit),line);
  const towel=kit.group(-.45,-.31,0,line);
  for(let i=0;i<9;i++)kit.block(.112,.64-.02*i,.043,-.44+i*.106,-.31+i*.013,0,i%3?kit.surface(0x738a9a):stock,towel,.012);
  for(const px of [-.34,.35])kit.block(.039,.14,.027,px,.027,.025,brass(kit),towel,.003);
  const can=kit.group(3.10,FLOOR,1.18);
  kit.round(.186,.35,0,.17,0,kit.surface(0x718d86),can,.154,13);
  kit.ring(.17,.025,-.12,.28,-.04,kit.surface(0x718d86),can,Math.PI*1.5);
  kit.barrel([[.13,.18,0],[.38,.29,.03],[.44,.37,.03]],.03,kit.surface(0x718d86),can);
  const tea=kit.group(2.60,1.18,-.30);
  kit.round(.12,.132,0,0,0,muted,tea,.14,14);
  kit.round(.141,.026,0,-.079,0,stock,tea,.136,14);
  kit.ring(.069,.017,.11,.032,0,stock,tea);
  for(const x of [2.87,3.01])kit.round(.074,.32,x,.411,1.84,dark(kit),undefined,.057,12).rotation.x=Math.PI/2;
  const bird=kit.group(-2.84,1.35,-2.47);
  kit.ball(.124,.078,.044,.01,.09,0,kit.surface(0x80908e),bird);
  kit.ball(.064,.066,.055,.11,.139,0,kit.surface(0x6b817d),bird);
  kit.round(.026,.084,.168,.129,0,brass(kit),bird,0,6).rotation.z=-1.57;
  const glow=practical(kit.group(.81,1.41,-.32),0xffd589,5,1.8);

  return(t,still)=>{
    const gust=smooth(5.18,7.09,t);
    const land=smooth(6.33,7.16,t);
    const fold=smooth(10.01,13.10,t);
    map.visible=fold<.88;
    map.position.set(-1.56+3.33*gust,1.67+Math.sin(Math.PI*gust)*.98-.47*land,.72-.62*gust);
    map.rotation.set(-.63+.54*land+Math.sin(Math.PI*gust)*.94,.21*gust,.29*Math.sin(gust*9.06));
    bob.rotation.z=still?0:.097*beat(t,5.05,8.10,1.8);
    notebook.visible=fold>.014;
    pages.forEach(({hinge},i)=>{
      const unfold=smooth(10.08+i*.42,11.56+i*.51,t);
      hinge.position.y=(1-unfold)*i*.11;
      hinge.rotation.set(-1.31+.98*(1-unfold),0,(1-unfold)*(i%2?1:-1)*1.25);
    });
    towel.rotation.x=still?0:beat(t,4.93,7.36,2.1)*.26;
    bird.rotation.z=still?0:beat(t,4.40,7.91,3.1)*.20;
    glow(5+10*fold,t,still);
  };
}
