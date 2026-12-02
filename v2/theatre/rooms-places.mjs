import { Three, FLOOR, smooth, pulse, beat } from './kit.mjs';
import { shell, lamp, table, shelves, seatBack, hingedBook } from './scenery.mjs';

const metal = kit => kit.surface(0xa78a6a,'',.42);
const timber = kit => kit.surface(0x9c7858,'walnut');

function paperJaw(face) {
  const {width,height}=face.geometry.parameters;
  const geometry=new Three.PlaneGeometry(width,height,42,122);
  face.geometry.dispose();
  face.geometry=geometry;
  const {position,uv}=geometry.attributes;
  const jaw=[];
  // The fingers overlap the left corner of the mouth on the 211 × 609 cutout.
  for(let i=0;i<position.count;i++){
    const x=uv.getX(i)*211, y=(1-uv.getY(i))*609;
    const weight=pulse(81,94,103,137,x)*pulse(117,123,136,158,y);
    if(weight>0) jaw.push({i,y:position.getY(i),weight});
  }
  let previous=-1;
  return amount=>{
    if(amount===previous) return;
    previous=amount;
    for(const point of jaw) position.setY(point.i,point.y-amount*.035*point.weight);
    position.needsUpdate=true;
  };
}

export function train(kit) {
  const cream=kit.surface(0xbeb5a4,'plaster'), red=kit.surface(0xa84b4b,'',.19);
  const blue=kit.surface(0x748da2,'plywood'), floor=kit.surface(0x746e79,'asphalt');
  shell(kit,{wall:cream,floor,trim:blue,open:true,planks:true});
  const sky=kit.group(0,0,-3.61);
  kit.surfacePlane(8.7,3.22,0,1.96,0,kit.surface(0xc2c6d7,'train-sky'),sky);
  for(const x of [-3.42,3.45]) {
    kit.block(1.70,.78,.18,x,.68,-3.34,cream);
    kit.block(1.70,.33,.19,x,3.47,-3.34,cream);
    kit.block(.13,2.91,.22,x-.78,1.88,-3.31,cream,undefined,.031);
    kit.block(.17,2.94,.24,x+.79,1.86,-3.30,cream,undefined,.039);
    kit.block(1.63,.07,.29,x,1.20,-3.20,metal(kit),undefined,.018);
  }
  kit.block(5.67,.31,.28,0,3.39,-3.24,cream,undefined,.06);
  kit.block(4.75,.09,.15,0,3.22,-3.05,metal(kit),undefined,.015);
  kit.block(4.31,.044,.37,0,FLOOR+.025,-2.89,metal(kit),undefined,.014);
  kit.block(.25,2.91,2.7,-4.16,1.77,-2.24,cream,undefined,.055);
  kit.block(.23,1.23,2.55,4.19,.87,-2.39,cream,undefined,.050);
  const seats=kit.surface(0x596d86,'velour');
  seatBack(kit,-2.80,-1.63,2.22,seats,blue,.28);
  seatBack(kit,2.36,-1.7,2.28,seats,blue,-.22);
  seatBack(kit,2.93,1.07,1.83,seats,blue,-Math.PI/2);
  for (const x of [-2.24,2.13]) {
    kit.barrel([[x,.32,-2.67],[x,.65,-2.51],[x,2.82,-2.49],[x,3.20,-2.62],[x,3.25,-3.01]],.052,red);
  }
  const doors=[-1,1].map(side=>{
    const door=kit.group(side*1.04,FLOOR,-2.87);
    const inner=kit.surface(0x9296aa,'plywood');
    kit.block(2.05,.98,.16,0,.49,0,cream,door,.03);
    kit.block(2.05,.56,.16,0,2.72,0,cream,door,.03);
    for(const x of [-.95,.95]) kit.block(.161,1.48,.166,x,1.69,0,cream,door,.021);
    kit.block(1.86,1.46,.023,0,1.71,-.062,inner,door);
    kit.surfacePlane(1.72,1.08,0,1.77,-.048,kit.surface(0x91a1c0,'train-sky'),door);
    kit.block(.13,.21,.115,-side*.77,.81,.106,red,door,.042);
    return door;
  });
  const bob=kit.sprite('train-bob',2.64,-1.08,FLOOR,.82);
  const moveJaw=paperJaw(bob.children[0]);
  const fruit=kit.prop('apple','Take a bite and see the photo',kit.group(-.183,2.083,.102,bob),1.44,'pages',[.61,.61,.48],[-.11,-.17,0]);
  kit.ball(.088,.088,.083,0,0,0,kit.surface(0xb6553c),fruit);
  kit.barrel([[0,.058,0],[.011,.11,0],[.021,.12,0]],.012,kit.surface(0x674331),fruit);
  const biteMark=kit.ball(.031,.04,.014,.038,.022,.071,kit.surface(0xf1d6a2),fruit);
  const doorway = kit.group(0,FLOOR,-2.76);
  const doorMotion = t => smooth(5.12,6.35,t);
  kit.prop('doors','Open the train doors',doorway,.64,'drawer',[4.17,2.64,.54],[0,1.38,0],doorMotion);
  const station=kit.sign('CROSSING LIVES',2.25,.31,0,2.77,-3.22,{background:'#dbcca8',size:64});
  kit.block(.54,.17,.12,0,3.39,-3.04,blue,undefined,.024);
  const lampMat=new Three.MeshStandardMaterial({color:0x77a896,emissive:0x77a896,emissiveIntensity:.16});
  kit.ball(.086,.049,.034,0,3.394,-2.96,lampMat);
  return(t,fx)=>{
    const bite=Math.max(pulse(.36,.91,1.21,1.88,t),fx('apple'));
    const chew=.63*Math.abs(beat(t,1.68,3.4,5.3));
    const open=fx('doors',doorMotion(t));
    sky.position.x=Math.sin(t*.29)*.14;
    bob.rotation.z=-.026*bite+.018*beat(t,.39,5,1.4);
    moveJaw(Math.max(bite,chew));
    fruit.position.set(-.187+.043*bite,2.06+.061*bite,.099);
    fruit.rotation.z=-.23*bite;
    biteMark.visible=t>1.25 || bite>.85;
    doors.forEach((door,i)=>door.position.x=(i?1:-1)*(1.04+1.75*open));
    station.visible=open>.75;
    lampMat.emissiveIntensity=.16+open*.92;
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
    follow(matrix,tension) {
      end.copy(grip).applyMatrix4(matrix);
      span.subVectors(end,post);
      const sag=.34-.29*tension;
      holder.position.copy(post).lerp(end,.5);
      holder.position.y-=sag;
      links.forEach(({link,twist},i)=>{
        const t=(i+1)/links.length;
        link.position.copy(post).addScaledVector(span,t).sub(holder.position);
        link.position.y-=sag*Math.sin(Math.PI*t);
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
  shell(kit,{wall:kit.surface(0x778998,'plywood'),floor:kit.surface(0x8f9290,'cork'),trim:navy,planks:true});
  kit.block(5.35,.065,4.95,.05,.32,-.34,kit.surface(0x879f9c,'linen'),undefined,.03);
  for(const x of [-2.50,2.61]) kit.block(.05,.011,4.86,x,.363,-.34,pale);
  for(const x of [-3.31,3.23]){
    kit.round(.23,.13,x,.33,-1.13,gold);
    kit.round(.09,2.08,x,1.36,-1.13,navy);
    kit.round(.14,.14,x,2.44,-1.13,gold);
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
  const crane=kit.prop('crane','See the chain photo',kit.sprite('paper-crane',.75,-2.18,1.80,-1.50),1.85,'pages',[1.02,.89,.67],[0,.42,0]);
  const cheer=kit.sign('ADD OIL!',1.06,.38,.16,.92,.075,{parent:crane,background:'#f6db9e',size:70});
  const curtainMotion=t=>smooth(5.08,7.20,t);
  const chainTap=kit.prop('chain','Pull the chains',kit.group(),.86,'drawer',[1.71,.98,1.22],[0,.05,0],curtainMotion);
  const entrance=new Three.Vector3(1.5,1.18,-2.35);
  return(t,fx)=>{
    const tug=fx('chain');
    const pull=Math.max(pulse(.50,1.4,4.63,6.3,t),tug,.39*fx('crane'));
    const open=fx('chain',curtainMotion(t));
    bob.position.z=.46+.52*pull;
    bob.rotation.set(-.10*pull,0,.054*beat(t,.85,5.00,4)+.09*tug);
    bob.updateMatrix();
    chains.forEach(chain=>chain.follow(bob.matrix,pull));
    chainTap.position.copy(chains[1].holder.position).lerp(entrance,smooth(.7,1,open));
    crane.position.set(-2.22+1.79*smooth(2.24,4.76,t)+.3*fx('crane'),1.83+.92*Math.max(pulse(2.23,3.35,4.61,5.1,t),fx('crane')),-1.51);
    crane.rotation.z=.35*beat(t,2.15,5.1,2.25)-.37*fx('crane');
    cheer.visible=pulse(2.63,2.94,4.12,4.81,t)>.12 || fx('crane')>.07;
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
  kit.prop('book','Open the book and see the poster',book,.54,'pages',[1.13,.46,.76],[0,.12,0],t=>fan(t)*.69);
  const sun=new Three.PointLight(0xffb56d,19,11,2);sun.position.set(-1.21,3.35,-2.66);kit.root.add(sun);
  const shade=kit.group(0,3.05,-3.35);
  for (let i=0;i<6;i++)kit.block(3.28,.12,.19,0,-.18*i,0,kit.surface(0xc4b194,'linen'),shade,.016);
  const scale=kit.group(2.64,1.68,-2.92);
  kit.round(.101,1.13,0,.04,0,kit.surface(0xe3ccac),scale,.09);
  kit.round(.031,.86,0,-.01,.092,kit.surface(0x6f5444),scale,.032);
  const column=kit.round(.033,.79,0,-.38,.12,kit.surface(0xad664f),scale,.034);
  kit.ball(.112,.11,.096,0,-.48,.095,kit.surface(0xb56544),scale);
  kit.prop('thermometer','Read the Heat & Health study',scale,.6,'pages',[.68,1.3,.45],[.06,0,0]);
  const bob=kit.sprite('p52',2.56,-1.0,FLOOR,.74);
  return(t,fx)=>{
    const hot=pulse(.9,3.75,5.31,7.47,t);
    const fanning=fx('book',-1)<0 ? fan(t) : 0;
    sun.position.x=-1.27+2.67*smooth(.40,5.5,t);
    sun.intensity=16+hot*32;
    shade.scale.y=.18+.57*smooth(6.2,7.78,t);
    column.scale.y=.25+.75*hot;column.position.y=-.38+.31*hot;
    bob.rotation.z=-.11*hot+.09*beat(t,4.7,8.25,2.3);
    cover.rotation.z=2.99*fx('book',.69*fanning);
    book.rotation.set(.83*fanning+.19*fanning*Math.sin(t*10),.22*fanning,-.13*fanning);
    book.position.y=.99+fanning*.70;
    book.position.x=.41-fanning*.76;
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
  const brand=kit.prop('bob','See the meditation photo',kit.sprite('p85',1.66,0,.77,.02),1.38,'spark',[.93,1.41,.52],[0,.71,0]);
  const dog=kit.sprite('duoji',.79,.73,.82,-2.1);
  const aureole=kit.group(0,1.83,-.57);
  const mats=[0xdab271,0xcd8c87,0x9481ac].map(color=>new Three.MeshStandardMaterial({color,emissive:color,emissiveIntensity:.68,roughness:.87}));
  for(let i=0;i<3;i++)kit.ring(.69+i*.21,.025,0,0,-.015*i,mats[i],aureole);
  return(t,fx)=>{
    const lift=Math.max(pulse(1.05,3.65,4.6,6.59,t),.66*fx('bob'));
    aureole.visible=lift>.03;
    aureole.scale.setScalar(.47+lift*.63);
    aureole.rotation.y=.37*Math.sin(t*.81);
    brand.position.y=.77+.57*lift;
    const pass=fx('doorway',openDoor(t));
    panels.forEach((door,i)=>door.position.x=(i?1:-1)*(.83+1.33*pass));
    banners.forEach((banner,i)=>banner.rotation.z=.017*Math.sin(t*2.32+i)+.056*beat(t,2.32,6.23,2.5));
    dog.visible=pass>.34;
    dog.position.set(.88+.66*pass,.35+.15*Math.abs(Math.sin(pass*8.2))*(1-pass),-2.45+3.57*pass);
  };
}
