import { Three, FLOOR, smooth, pulse, beat } from './kit.mjs';
import { shell, lamp, table, shelves, seatBack } from './scenery.mjs';

const metal = kit => kit.surface(0xa78a6a,'',.42);
const timber = kit => kit.surface(0x9c7858,'walnut');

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
  const fruit=kit.prop('apple','Roll the apple back',kit.group(-.65,1.60,.92),1.55,'pages',[.79,.77,.72],[0,0,0]);
  kit.ball(.16,.156,.15,0,0,0,kit.surface(0xb8674d),fruit);
  kit.barrel([[0,.11,0],[.013,.19,0],[.032,.208,0]],.017,metal(kit),fruit);
  const umbrella=kit.group(2.91,.28,.46);
  kit.barrel([[0,.05,0],[.11,.01,0],[.17,.12,0],[.15,1.33,0]],.031,red,umbrella);
  const silk = kit.round(.46,.22,.15,1.32,0,kit.surface(0x66778a,'linen'),umbrella,.012,12);
  kit.prop('umbrella','Open the umbrella',umbrella,1.9,'drawer',[1.4,1.65,.75],[.09,.82,0]);
  return(t,fx)=>{
    const roll=smooth(2.47,5.24,t), returnApple=smooth(5.47,6.75,t);
    const open=smooth(5.93,7.53,t);
    sky.position.x=Math.sin(t*.29)*.14;
    bob.rotation.z=-.061*beat(t,.39,7.8,1.4);
    fruit.position.set(-.64+2.75*(roll-returnApple)+fx('apple')*.99,
      2.16-1.79*(roll-returnApple)+fx('apple')*.33,.91+1.34*(roll-returnApple));
    fruit.rotation.set(7*roll,9*roll,-10*roll+7*returnApple);
    doors.forEach((door,i)=>door.position.x=(i?1:-1)*(1.04+1.75*open));
    silk.scale.set(.22+.78*fx('umbrella'),1.43-.48*fx('umbrella'),.19+.81*fx('umbrella'));
    umbrella.rotation.z=.31*fx('umbrella')+.08*beat(t,5.93,7.66,2.4);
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
  const chains=[-1,1].map(side=>{
    const node=kit.group(side*3.23,1.82,-1.07);
    for(let i=0;i<10;i++){
      const piece=kit.ring(.16,.037,-side*i*.235,-.18-.27*Math.sin(i/9*Math.PI),i*.168,gold,node);
      piece.scale.x=1.25;piece.rotation.x=i%2?1.12:.26;
    }
    return node;
  });
  const bob=kit.sprite('gym-bob',2.24,0,FLOOR+.08,.46);
  const stage=kit.group(1.5,.35,-2.60);
  kit.block(2.98,.22,1.40,0,.14,0,wood,stage,.051);
  kit.block(2.71,1.57,.13,0,1.03,-.61,kit.surface(0x4e4356,'velour'),stage);
  kit.block(2.83,.13,.22,0,1.86,-.02,gold,stage,.03);
  const curtains=[-1,1].map(side=>kit.block(1.38,1.52,.103,side*.71,1.035,.12,kit.surface(0x9b5955,'velour'),stage,.04));
  kit.sign('ASTERWIND',1.23,.29,0,1.11,-.31,{parent:stage,size:60});
  const crane=kit.prop('crane','Wake the paper crane',kit.sprite('paper-crane',.75,-2.18,1.80,-1.50),1.55,'pages',[1.23,.89,.67],[0,.42,0]);
  kit.prop('chain','Tug the chains',chains[1],2.1,'drawer',[1.92,.86,.93],[-.82,-.3,.69]);
  return(t,fx)=>{
    const pull=pulse(.50,1.4,4.63,6.3,t)+.55*fx('chain');
    const open=Math.max(smooth(5.08,7.56,t),.63*fx('chain'));
    chains.forEach((node,i)=>{
      node.rotation.set(.16*pull,(i?1:-1)*-.095*pull,(i?1:-1)*.16*pull);
    });
    bob.rotation.z=.054*beat(t,.85,5.00,4)+.09*fx('chain');
    crane.position.set(-2.22+1.79*smooth(2.24,4.76,t)+.3*fx('crane'),1.83+.92*Math.max(pulse(2.23,3.35,4.61,5.1,t),fx('crane')),-1.51);
    crane.rotation.z=.35*beat(t,2.15,5.1,2.25)-.37*fx('crane');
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
  const book=kit.prop('book','Fan Bob with the book',kit.group(.41,1.30,.20,desk),1.7,'pages',[.91,1.00,.65],[0,.18,0]);
  kit.block(.85,.085,.54,-.025,0,0,inks[1],book,.025);
  kit.block(.74,.065,.47,0,.054,0,kit.surface(0xdcc9a2),book,.012);
  const sun=new Three.PointLight(0xffb56d,19,11,2);sun.position.set(-1.21,3.35,-2.66);kit.root.add(sun);
  const shade=kit.prop('shade','Lower the window blind',kit.group(0,3.05,-3.35),2.0,'drawer',[3.41,1.48,.45],[0,-.59,0]);
  for (let i=0;i<6;i++)kit.block(3.28,.12,.19,0,-.18*i,0,kit.surface(0xc4b194,'linen'),shade,.016);
  const scale=kit.group(2.64,1.68,-2.92);
  kit.round(.101,1.13,0,.04,0,kit.surface(0xe3ccac),scale,.09);
  kit.round(.031,.86,0,-.01,.092,kit.surface(0x6f5444),scale,.032);
  const column=kit.round(.033,.79,0,-.38,.12,kit.surface(0xad664f),scale,.034);
  kit.ball(.112,.11,.096,0,-.48,.095,kit.surface(0xb56544),scale);
  const bob=kit.sprite('p52',2.56,-1.0,FLOOR,.74);
  return(t,fx)=>{
    const hot=pulse(.9,3.75,5.31,7.47,t), fanning=Math.max(pulse(5.10,5.72,7.38,8.46,t),fx('book'));
    sun.position.x=-1.27+2.67*smooth(.40,5.5,t);
    sun.intensity=(16+hot*32)*(1-.78*fx('shade'));
    shade.scale.y=.18+.82*fx('shade');
    column.scale.y=.25+.75*hot;column.position.y=-.38+.31*hot;
    bob.rotation.z=-.11*hot+.09*beat(t,4.7,8.25,2.3);
    book.rotation.set(.18+.92*fanning+.20*fanning*Math.sin(t*10),.28*fanning,-.15);
    book.position.y=1.08+fanning*.70;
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
  kit.surfacePlane(3.25,1.93,0,1.76,-3.33,new Three.MeshBasicMaterial({map:kit.texture(windowBack),toneMapped:false}));
  const panels=[-1,1].map(side=>{
    const door=kit.group(side*.83,.84,-2.98);
    kit.block(1.64,1.95,.13,0,.97,0,kit.surface(0xbb9c87,'linen'),door,.025);
    for(let i=0;i<4;i++)kit.block(1.65,.043,.073,0,.15+i*.57,.068,ink,door);
    for(const x of [-.74,-.26,.26,.74])kit.block(.044,1.93,.078,x,.98,.076,ink,door);
    return door;
  });
  const banners=['META','MSFT','NVIDIA'].map((label,i)=>{
    const x=-2.75+i*2.75;
    kit.barrel([[x-.54,3.34,-2.83],[x+.54,3.34,-2.83]],.039,gold);
    return kit.sign(label,.91,1.03,x,2.93,-2.82,{background:['#a78b5e','#685d80','#567670'][i],ink:'#eee5c4',size:48});
  });
  const brand=kit.sprite('p85',1.66,0,.77,.02);
  const cat=kit.prop('cat','Call the pixel cat',kit.sprite('pixel-cat',.80,.83,.37,1.29),1.44,'spark',[1.00,.9,.62],[0,.44,0]);
  const incense=kit.group(-2.91,FLOOR,.34);
  kit.round(.22,.23,0,.16,0,gold,incense,.31);
  for(let i=0;i<3;i++) {
    kit.barrel([[0,.26,0],[.07*(i-1),.77,-.07*i]],.019,ink,incense);
  }
  const motes=Array.from({length:8},(_,i)=>kit.ball(.032,.04,.036,.04,.81,0,kit.surface(i%2?0xd9c384:0xd7bbbd),incense));
  kit.prop('incense','Stir the incense',incense,1.75,'pages',[1.11,1.05,1],[0,.62,0]);
  const aureole=kit.group(0,1.83,-.57);
  const mats=[0xdab271,0xcd8c87,0x9481ac].map(color=>new Three.MeshStandardMaterial({color,emissive:color,emissiveIntensity:.68,roughness:.87}));
  for(let i=0;i<3;i++)kit.ring(.69+i*.21,.025,0,0,-.015*i,mats[i],aureole);
  return(t,fx)=>{
    const lift=pulse(1.05,3.65,4.6,6.59,t);
    aureole.visible=lift>.03;
    aureole.scale.setScalar(.47+lift*.63);
    aureole.rotation.y=.37*Math.sin(t*.81);
    brand.position.y=.77+.57*lift;
    const pass=smooth(4.67,7.29,t);
    panels.forEach((door,i)=>door.position.x=(i?1:-1)*(.83+1.33*pass));
    banners.forEach((banner,i)=>banner.rotation.z=.017*Math.sin(t*2.32+i)+.056*beat(t,2.32,6.23,2.5));
    cat.position.set(.65+pass*.86+.49*fx('cat'),.28+.22*fx('cat'),-2.57+3.86*Math.max(pass,fx('cat')*.58));
    cat.scale.set(1,1-.08*fx('cat'),1);
    motes.forEach((mote,i)=>{
      const drift=(i*.179+t*.65)%1;
      mote.position.set(.37*drift*Math.sin(i*.9+t),.68+drift*(1.07+fx('incense')*.41),.14+Math.cos(i*2.44)*.21*drift);
      mote.scale.setScalar(.35+Math.sin(drift*Math.PI)*.6);
    });
  };
}
