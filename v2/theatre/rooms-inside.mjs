import { Three, FLOOR, smooth, pulse, beat } from './kit.mjs';
import { shell, table, chair, lamp, shelves } from './scenery.mjs';
import { cutoutMotion } from './cutout-motion.mjs';

const wood = kit => kit.surface(0xb78a61,'walnut');
const brass = kit => kit.surface(0xc38e53,'',.37);

export function interview(kit) {
  const walnut = wood(kit), gold = brass(kit);
  const red = kit.surface(0x864454,'velour'), wall = kit.surface(0x5e3d59,'velour');
  shell(kit,{wall,floor:walnut,trim:kit.surface(0x594234,'walnut'),planks:true});
  kit.block(6.3,.18,3.95,-.32,FLOOR+.09,-.80,kit.surface(0xca9c71,'walnut'),undefined,.085);
  for(let row=0;row<3;row++) {
    kit.block(1.28,.105*(row+1),.33,-2.34,FLOOR+.052*(row+1),1.60-row*.32,walnut,undefined,.035);
  }
  const curtain=kit.group(0,3.44,-3.12);
  for(let i=0;i<12;i++) {
    const edge = i<6 ? -3.71+i*.20 : 2.71+(i-6)*.20;
    kit.round(.19,3.0,edge,-1.33,-.030*(i%3),red,curtain,.14,10);
  }
  kit.block(7.95,.15,.20,0,3.50,-3.16,gold,undefined,.041);
  for(let i=0;i<3;i++) {
    const row = kit.group(-3.65,.30,2.63-i*.67);
    kit.block(.40,.12,.37,0,.15,0,gold,row,.03);
    kit.ball(.09,.092,.074,0,.25,0,kit.surface(0xffbf6e),row);
  }
  const desk=table(kit,{x:1.37,z:-.48,width:3.68,depth:1.13,height:1.0,wood:walnut,y:FLOOR+.19});
  kit.block(3.50,.61,.12,0,.61,.48,red,desk,.06);
  kit.block(3.4,.04,.040,0,.78,.55,gold,desk);
  for(const x of [-1.14,0,1.14]) {
    kit.block(.62,.025,.41,x,1.091,.04,kit.surface(0xecdab8),desk,.012);
  }
  lamp(kit,2.73,1.54,-.63,gold,kit.surface(0xd7a274),{height:.66});
  const bob=kit.sprite('interview-bob',2.58,-1.89,FLOOR+.19,.35);
  const danceClip=kit.still ? () => false : cutoutMotion(kit,bob,'interview-dance.mp4',2.95,7.13);
  const duck=kit.sprite('panel-duck',1.05,.12,1.03,-1.08);
  const goat=kit.prop('goat','Make the goat chew',kit.sprite('panel-goat',1.26,1.34,1.05,-1.08),1.2,'pages',[1.12,1.26,.5],[0,.68,.02]);
  const statue=kit.sprite('panel-statue',1.34,2.48,1.08,-1.27);
  const score=kit.group(2.50,2.45,-.57);
  kit.prop('statue','Turn over the scorecard',score,.62,'spark',[.98,.68,.41],[0,0,0],()=>0);
  kit.block(.73,.50,.028,0,0,0,kit.surface(0xdbc195),score,.02);
  kit.sign('10',.67,.46,0,0,.017,{ink:'#5b353e',size:96,parent:score});
  const award=kit.sign('AWARD',.67,.46,0,0,-.017,{ink:'#5b353e',background:'#f6d299',size:70,parent:score});
  award.rotation.y=Math.PI;
  const sheet=kit.sign('CV',.53,.61,1.36,1.85,-.59,{ink:'#593b47'});
  const papers=Array.from({length:11},(_,i)=>kit.block(.32+(i%3)*.09,.29,.019,0,0,0,kit.surface(i%3===0?0xc5a67e:0xe8d4ac),undefined,.01));
  const quip=kit.sign('?',.27,.3,.02,2.20,-.80,{size:115});
  return (time,fx,quiet) => {
    const hasClip=danceClip(time,quiet);
    const dance = pulse(2.7,3.35,5.95,6.8,time);
    const feet = beat(time,3,6.8,5.2);
    bob.position.set(-1.93+.81*dance+(hasClip?0:.21*feet),.45+(hasClip?0:.22*Math.abs(feet)),.42+.43*dance);
    bob.rotation.set(hasClip?0:.04*feet,.22-.57*dance,hasClip?0:.12*feet);
    duck.rotation.z=-.17*pulse(.38,.84,2.25,2.91,time);
    const bite = smooth(6.65,7.45,time);
    goat.rotation.z=-.17*bite+.11*Math.sin(fx('goat')*32)*fx('goat');
    goat.position.y=1.04-.08*bite+.065*Math.sin(fx('goat')*30)*fx('goat');
    const flip=fx('statue');
    const raise=Math.max(smooth(6.13,7.1,time),flip);
    statue.rotation.y=-.19*raise;
    score.position.y=1.77+.93*raise;
    score.rotation.y=Math.PI*flip;
    score.rotation.z=.15-.12*flip;
    sheet.visible=time>5.85;
    sheet.position.y=1.56+.24*bite;
    sheet.scale.set(1,1-.72*smooth(7.44,8.38,time)+.18*fx('goat'),1);
    sheet.rotation.z=-.39-.2*bite;
    quip.visible=time>.32&&time<2.45;
    quip.position.y=2.23+.22*smooth(.35,.91,time);
    for(let i=0;i<papers.length;i++){
      const p=papers[i], move=smooth(3.1+i*.12,5.8+i*.11,time);
      p.visible=time>3.1+i*.12;
      p.position.set(-1.15+Math.sin(i*3)*(.25+2.85*move),.51+(2.1+Math.cos(i)*.56)*(1-move),-.8+2.75*move+Math.sin(i*2)*.77);
      p.rotation.set(.1+i*.2+move*2.4,Math.cos(i)+move*3.7,i+move*2.8);
    }
  };
}

export function gallery(kit) {
  const limestone = kit.surface(0xd5c2aa,'travertine');
  const cork=kit.surface(0x938165,'plaster');
  const black=kit.surface(0x52483c,'walnut');
  shell(kit,{wall:kit.surface(0xc4ab91,'plaster'),floor:limestone,trim:cork,tile:true});
  for(const x of [-3.04,3.04]) {
    kit.round(.31,.17,x,.35,-2.52,cork,undefined,.34);
    kit.round(.205,2.55,x,1.67,-2.52,limestone,undefined,.18);
    kit.round(.29,.17,x,2.98,-2.52,cork);
    kit.block(.68,.15,.60,x,3.12,-2.52,limestone,undefined,.038);
    for(let j=0;j<8;j++){
      const az=j*Math.PI*.25;
      kit.round(.019,2.46,x+Math.cos(az)*.192,1.66,-2.52+Math.sin(az)*.192,limestone);
    }
  }
  const arch=kit.ring(1.37,.146,0,2.34,-3.38,limestone,undefined,Math.PI);
  arch.scale.x=1.56;
  for(const x of [-2.12,2.12]) kit.block(.23,1.80,.2,x,1.44,-3.33,limestone,undefined,.023);
  for(let i=0;i<3;i++) kit.block(2.25-i*.24,.23,1.11-i*.12,.10,.35+i*.21,-1.66,cork,undefined,.045);
  const statue=kit.prop('statue','Ask the statue to pose',kit.sprite('museum-statue',2.27,.06,.91,-1.72),1.6,'pages',[1.55,2.25,.50],[0,1.12,0]);
  const bob=kit.sprite('p03b',2.52,-1.28,FLOOR,.86,{flip:true});
  const cone=kit.prop('guard','Call the museum guard',kit.group(2.75,FLOOR,1.95),1.2,'spark',[.81,1.58,.61],[0,.79,0]);
  kit.round(.43,1.01,0,.51,0,kit.surface(0xa05c40),cone,.14);
  for(const x of [-.105,.105]) kit.ball(.042,.044,.029,x,.73,.245,black,cone);
  railRopes(kit,black,kit.surface(0x8c4c4d));
  return (t,fx)=>{
    const answer=pulse(.65,1.44,4.9,7.7,t);
    const exchange=beat(t,2.55,6.05,3.15)+beat(t,.6,2.8,1.4)*.34;
    bob.rotation.z=-.26*exchange-.13*answer;
    bob.rotation.y=.26*answer;
    statue.rotation.z=.23*exchange-.13*smooth(5.95,6.56,t)+.26*fx('statue');
    statue.rotation.y=.19*answer+.35*fx('statue');
    cone.position.x=2.89-smooth(5.78,6.88,t)*.69-.51*fx('guard');
    cone.rotation.z=.07*beat(t,5.85,7.3,6)+.25*fx('guard');
  };
}

function railRopes(kit, black, cloth){
  for(const x of [-2.82,2.82]){
    kit.round(.19,.075,x,FLOOR+.04,-.08,black);
    kit.round(.045,.76,x,FLOOR+.43,-.08,brass(kit));
  }
  kit.barrel([[-2.82,.99,-.08],[-2,.65,-.06],[0,.52,-.06],[2,.65,-.06],[2.82,.99,-.08]],.045,cloth);
}

export function darkroom(kit) {
  const timber=kit.surface(0x74533c,'walnut'), red=kit.surface(0x95534e,'linen');
  shell(kit,{wall:kit.surface(0x714251,'linen'),floor:kit.surface(0x875d50,'asphalt'),trim:timber,planks:true});
  const bench=table(kit,{x:.33,z:-1.83,width:5.42,depth:1.31,height:.99,wood:timber});
  kit.block(5.23,.08,.41,0,.20,0,timber,bench);
  const steel=kit.surface(0xa78c7f,'',.59);
  kit.block(2.60,.16,1.01,.40,1.17,0,steel,bench,.04);
  kit.block(2.33,.03,.78,.40,1.259,0,kit.surface(0x6d514a,'',.42),bench,.01);
  for(const x of [-.79,1.59]) kit.block(.091,.08,1.02,x,1.258,0,red,bench);
  kit.barrel([[1.36,1.22,-.25],[1.36,1.62,-.25],[1.54,1.65,-.22],[1.70,1.54,-.15]],.045,steel,bench);
  const safelight=kit.prop('light','Switch the safe light',lamp(kit,-2.72,FLOOR,-1.37,steel,red,{height:2.60}),1.7,'spark',[1.0,1.02,.80],[.31,2.09,0]);
  const glow = new Three.PointLight(0xf75146,7.8,6.5,2);
  glow.position.set(-2.37,2.58,-1.24);kit.root.add(glow);
  kit.barrel([[-3.88,3.02,-2.46],[-2.19,2.78,-1.31],[-.39,2.69,-.11],[1.67,2.98,1.46]],.017,steel);
  const paper=kit.group(.88,2.1,-.06);
  kit.prop('prints','Flutter the drying prints',paper,1.75,'pages',[2.45,1.18,2.0],[-.55,.28,0]);
  const photos=Array.from({length:6},(_,i)=>{
    const sheet=kit.group(-2.97+i*.72,.39,-2.0+i*.59,paper);
    kit.block(.43,.62,.023,0,0,0,kit.surface(i%2?0xe8baa3:0xd69884),sheet);
    kit.block(.36,.36,.032,0,.057,0,kit.surface(i%2?0xa06763:0xb77872),sheet);
    kit.block(.064,.17,.062,0,.36,0,timber,sheet);
    return sheet;
  });
  const bob=kit.sprite('p34',2.58,-1.78,FLOOR,.05);
  return (t,fx)=>{
    const charge=smooth(5.0,7.96,t);
    glow.intensity=7.6+2.1*Math.sin(t*.7)+14*fx('light');
    safelight.rotation.y=.32*fx('light');
    bob.rotation.z=-.17*pulse(.38,1.22,2.25,3.67,t)+.17*charge;
    photos.forEach((print,i)=>{
      const fly=smooth(5.05+i*.12,8.3+i*.11,t);
      const flutter=beat(t,2.14+i*.15,5.86,4.1)+Math.sin(fx('prints')*23+i)*fx('prints');
      print.position.y=.38- i*.023+.48*fly+.093*flutter;
      print.position.z=-2.0+i*.59+fly*(1.22+(i%2)*.32);
      print.position.x=-2.97+i*.72+(i-2.5)*.25*fly;
      print.rotation.set(.28*flutter-.73*fly,.28*i+1.84*fly,.21*flutter+.47*fly);
    });
  };
}

export function kitchen(kit) {
  const timber=wood(kit), tile=kit.surface(0x9aba9e,'glaze');
  const cream=kit.surface(0xd9d0b4,'plaster'), steel=kit.surface(0x998f79,'',.42);
  shell(kit,{wall:tile,floor:kit.surface(0xbfb098,'travertine'),trim:kit.surface(0x5b7b6f,'cork'),tile:true});
  const counter=kit.group(-1.78,FLOOR,-2.48);
  kit.block(4.72,.89,1.14,0,.44,0,kit.surface(0x539087,'glaze'),counter,.065);
  kit.block(4.82,.12,1.26,0,.91,0,timber,counter,.08);
  for(let i=0;i<4;i++){
    kit.block(1.06,.66,.068,-1.74+i*1.16,.41,.595,tile,counter,.035);
    kit.block(.035,.29,.073,-1.36+i*1.16,.45,.652,steel,counter,.015);
  }
  kit.round(.44,.045,-1.0,1.0,0,steel,counter,.49);
  kit.round(.35,.02,-1.0,1.032,0,kit.surface(0x695c52,'',.31),counter);
  kit.barrel([[-1.03,1.01,-.39],[-1.03,1.37,-.37],[-1.04,1.40,-.15],[-1.04,1.3,.02]],.043,steel,counter);
  for(const x of [.54,1.24]){
    const plate=kit.round(.266,.043,x,1.0,.02,kit.surface(0xd2c5aa),counter);
    plate.rotation.y=x;
  }
  kit.block(4.23,.14,.29,-1.8,2.42,-3.21,timber,undefined,.035);
  for(let i=0;i<6;i++) kit.round(.13+(i%2)*.028,.26+i*.021,-3.61+.37*i,2.62,-3.16,kit.surface([0xbd7658,0x738c82,0xd0bda1][i%3]),undefined,.12);
  const fridge=kit.group(2.56,FLOOR,-1.9);
  // Separate cavity panels and hinged door leave the shelves visible during the gag.
  kit.block(1.53,.16,1.28,0,.11,0,cream,fridge,.06);
  kit.block(1.53,.15,1.29,0,2.63,0,cream,fridge,.045);
  kit.block(1.48,2.46,.12,0,1.40,-.6,cream,fridge);
  for(const x of [-.697,.697]) kit.block(.16,2.48,1.24,x,1.39,0,cream,fridge,.037);
  for(const y of [.58,1.22,1.9]) kit.block(1.25,.062,1.0,0,y,0,steel,fridge,.015);
  for(let i=0;i<4;i++) kit.round(.10,.21+i*.042,-.46+.25*i,.75,-.24,kit.surface(0xc58b58),fridge,.1);
  const door=kit.group(.76,.07,.65,fridge);
  kit.block(1.56,2.65,.13,-.76,1.32,0,cream,door,.062);
  kit.block(1.44,.014,.15,-.77,1.19,.026,steel,door);
  kit.block(.058,.46,.09,-1.29,1.58,.10,steel,door,.02);
  kit.prop('fridge','Open the fridge',door,2.2,'drawer',[1.48,2.56,.58],[-.76,1.3,.07]);
  const duck=kit.prop('duck','Make the duck quack',kit.sprite('kitchen-duck',.87,2.47,1.05,-1.73),1.15,'duck',[.94,.92,.58],[0,.48,.04]);
  const bob=kit.sprite('p26b',2.64,-.91,FLOOR,.76);
  const menu=kit.sign('MENU',.64,.47,-1.44,1.88,.99);
  return (t,fx)=>{
    const open=Math.max(pulse(.9,2.06,4.35,5.95,t),fx('fridge'));
    const jump=smooth(2.05,5.39,t);
    door.rotation.y=open*1.49;
    duck.position.set(2.46-3.36*jump,1.07+(FLOOR+2.32-1.07)*jump+Math.sin(jump*Math.PI)*.91+fx('duck')*.27,-1.74+2.57*jump);
    duck.rotation.z=.28*beat(t,2.12,5.76,3.15)+.29*fx('duck');
    bob.rotation.z=.16*beat(t,2.2,5.96,2);
    bob.rotation.y=-.22*smooth(2.04,2.61,t);
    menu.visible=t>=5.12;
    menu.rotation.z=-.20*smooth(5.12,5.8,t);
  };
}

export function reading(kit) {
  const dark=kit.surface(0x775742,'walnut'), plush=kit.surface(0x775369,'velour'), gold=brass(kit);
  shell(kit,{wall:kit.surface(0x785777,'linen'),floor:wood(kit),trim:dark,planks:true});
  shelves(kit,-2.55,-3.02,2.75,3,dark,[kit.surface(0x95845c,'linen'),kit.surface(0x606e64,'linen'),kit.surface(0xa56a5c,'linen')]);
  chair(kit,-.97,-.74,-.38,plush,dark,{width:1.6,depth:1.20});
  const side=table(kit,{x:2.7,z:-.56,width:1.2,depth:1.07,height:.67,wood:dark});
  kit.block(.51,.13,.27,0,.77,.12,kit.surface(0xad6755,'linen'),side,.014);
  const lampNode=kit.prop('lamp','Switch on the branching lamp',lamp(kit,2.52,FLOOR,-1.76,gold,kit.surface(0xd5a04e),{height:2.42}),2.1,'spark',[.9,1.3,1],[.27,1.93,0]);
  const bulb=new Three.PointLight(0xf8a05c,9.5,5.2,2);
  bulb.position.set(2.82,2.42,-1.73);kit.root.add(bulb);
  const bob=kit.sprite('p67b',2.58,-1.50,FLOOR,.67);
  const goat=kit.prop('goat','Feed the goat a page',kit.sprite('reader-goat',1.16,1.0,.40,-.12),1.55,'pages',[1.28,1.16,.65],[0,.63,.15]);
  const page=kit.sign('A B C',.48,.36,.95,1.53,.14,{size:53,parent:kit.root});
  const lines=[];
  for(const [origin,color] of [[2.08,0xe9a766],[.16,0x9fb5cf]]) {
    const branch=kit.group(origin,1.78,-3.27);
    for(let i=0;i<3;i++){
      const y=(i-1)*.62;
      const mat=new Three.MeshStandardMaterial({color,emissive:color,emissiveIntensity:.24,roughness:.74});
      kit.barrel([[0,-1.08,0],[.0,-.46,.009],[.48,y*.6,.018],[.84,y,.028],[1.0,y+.15,.028]],.035,mat,branch);
      kit.ball(.085,.085,.04,1.00,y+.15,.028,mat,branch);
    }
    lines.push(branch);
  }
  return(t,fx)=>{
    const read=pulse(.52,1.13,2.48,3.2,t);
    const eat=smooth(2.52,3.92,t);
    const light=Math.max(pulse(4.08,5.35,7.20,8.14,t),fx('lamp'));
    bob.rotation.z=-.12*read+.16*eat;
    goat.rotation.z=-.19*eat+.14*Math.sin(fx('goat')*26)*fx('goat');
    goat.position.y=.52+.12*fx('goat');
    page.visible=t>1.02;
    page.scale.y=1-.72*eat+.22*fx('goat');
    page.rotation.z=.44*eat;
    lampNode.rotation.y=.27*fx('lamp');
    bulb.intensity=8+15*light;
    lines.forEach((line,i)=>{
      const amount=i===0?Math.max(light,.54*smooth(5.25,6.65,t)):light;
      line.visible=amount>.02;
      line.scale.setScalar(.40+amount*.60);
    });
  };
}
