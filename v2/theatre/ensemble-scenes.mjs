import { FLOOR, Three, beat, pulse, smooth } from './kit.mjs';
import { cardStand, contactShadow, practical, randomFrom, texture } from './miniature-craft.mjs';

export const actors = {
  goat:{asset:'reader-goat',home:'reading',label:'Goat'},
  duck:{asset:'kitchen-duck',home:'kitchen',label:'Duck'},
  statue:{asset:'museum-statue',home:'gallery',label:'Statue'},
  crane:{asset:'paper-crane',home:'gym',label:'Paper crane'},
};

const ink = kit => kit.surface(0x55403b);
const paper = kit => kit.surface(0xedd6ad);
const brass = kit => kit.surface(0xbb8d57);

export function actor(kit,id,height,x,y,z,{stand=false,flip=false}={}) {
  const character=kit.sprite(actors[id].asset,height,x,y,z,{flip});
  if(stand)cardStand(kit,character,Math.min(.34,height*.25),height*.19);
  return character;
}

export function gymStory(kit,{bob,chains,curtains,crane,cheer,chainTap,entrance}) {
  const floor=kit.surface(0x8e7161);
  const chalk=paper(kit), iron=ink(kit);
  const random=randomFrom(54186);
  const crew=[
    actor(kit,'goat',1.13,-2.85,FLOOR,.84,{stand:true}),
    actor(kit,'duck',.81,-1.91,FLOOR,1.30,{stand:true}),
    actor(kit,'statue',1.59,2.20,FLOOR,.75,{stand:true,flip:true}),
    crane,
  ];
  cardStand(kit,crane,.34,.27);
  const prompt=kit.group(.06,2.81,.13);
  kit.prop('choices','Hear the choices',prompt,.5,'pages',[1.78,.50,.27],[0,0,0]);
  kit.block(1.58,.40,.066,0,0,0,chalk,prompt,.027);
  kit.sign('What now?',1.40,.33,0,0,.049,{parent:prompt,size:74,background:'#f1dfb9'});
  const cleat=kit.group(1.58,1.39,-2.01);
  kit.prop('curtain','Raise the curtain',cleat,.72,'drawer',[1.40,1.1,.60],[0,0,0]);
  const rings=[-1,1].map(sign=>{
    const loop=kit.ring(.168,.036,1.52+sign*1.19,2.20,-2.22,brass(kit));
    loop.rotation.y=Math.PI*.24;
    return loop;
  });
  const rope=[-1,1].map(sign=>kit.group(1.49+sign*1.18,2.15,-2.24));
  for(const r of rope)for(let i=0;i<8;i++){
    const link=kit.ring(.109,.033,0,-i*.15,0,iron,r);
    link.scale.y=1.21;link.rotation.y=i%2?Math.PI/2:0;
  }
  const light=practical(kit.group(1.49,1.08,-2.18),0xffaf56,5.3,1.00);
  const chalkBox=kit.round(.16,.25,-3.22,FLOOR+.125,1.72,kit.surface(0xaab2ad),undefined,.18,12);
  chalkBox.rotation.z=.071;
  kit.round(.136,.029,-3.22,FLOOR+.257,1.72,chalk);
  const bench=kit.group(-2.83,FLOOR,-2.02);
  bench.rotation.y=Math.PI*.48;
  kit.block(1.51,.081,.38,0,.48,0,floor,bench,.025);
  for(const x of [-.56,.56]){
    kit.block(.081,.46,.30,x,.245,0,iron,bench);
    kit.block(.12,.035,.356,x,.03,0,iron,bench);
  }
  kit.block(.34,.058,.29,.48,.549,0,kit.surface(0xc69b87),bench,.013).rotation.y=.22;
  kit.block(.31,.054,.24,.48,.60,0,kit.surface(0x9a6d68),bench,.013).rotation.y=.18;
  for(let i=0;i<5;i++){
    const x=-3.42+i*.232, y=FLOOR+.096;
    kit.ball(.088+random()*.041,.102,.088,x,y,-.54,iron);
    kit.ring(.064,.019,x,y+.092,-.54,brass(kit),undefined,Math.PI*.99);
  }
  for(let i=0;i<4;i++)kit.block(.406,.071,.029,3.63,.57+i*.377,-2.71,brass(kit)).rotation.y=.94;
  kit.barrel([[2.64,.29,2.05],[2.78,.29,2.47],[3.25,.29,2.42],[3.31,.30,2.05],[2.95,.30,1.97]],.017,kit.surface(0x945e58));
  for(let i=0;i<6;i++){
    const x=.82+i*.27;
    kit.block(.05,.013,.153,x,.33,2.81,kit.surface(i%3?0xd6c695:0x6f7874)).rotation.y=.23*(i%2);
  }
  contactShadow(kit,{x:-3.06,y:FLOOR,z:1.81,rx:.46,rz:.43,parent:kit.root});
  return(t,still,{choice,sinceAction,phase}={})=>{
    const help=choice?.id==='help' || t>=10;
    const arrive=help?(still?1:smooth(.50,1.48,Number.isFinite(sinceAction)?sinceAction:2)):0;
    const slip=choice?.id==='pull'?(1-smooth(.14,1.62,sinceAction))*.32:0;
    const drop=choice?.id==='drop'?pulse(0,.24,.78,1.6,sinceAction):0;
    const pull=pulse(.31,1.17,3.71,5.95,t);
    const lift=smooth(10.24,13.15,t);
    bob.position.set(-.05-.40*slip,FLOOR+.08-.091*slip-.21*drop,.47+pull*.38+.34*drop);
    bob.rotation.set(-.12*pull-.32*drop,-.19*drop,.065*beat(t,.72,5.5,3.4)-.47*drop-.095*slip);
    bob.updateMatrix();
    chains.forEach((chain,i)=>{
      chain.follow(bob.matrix,.32+.66*arrive+pull*.40,new Three.Vector3((i?1:-1)*lift*.04,lift*.47,-lift*.18));
    });
    prompt.visible=phase==='note';
    prompt.rotation.z=.044;
    cheer.visible=!help && t>2.4 && t<5.35;
    crew.forEach((member,i)=>{
      member.visible=i===3 || help && arrive>.04;
      const x=[-2.86,-1.83,1.96,2.73][i], z=[.82,1.16,.68,1.24][i];
      const journey=arrive>0 && arrive<1 && !still ? Math.abs(Math.sin(arrive*Math.PI*7+i))*.14 : 0;
      member.position.set(x+(1-arrive)*(i<2?-2.8:2.5),FLOOR+journey+(i===3?.10+.64*(1-arrive):0),z+.45*(1-arrive));
      member.rotation.z=(i<2?-1:1)*(.13*arrive+.09*journey);
      if(i===3 && !help){member.position.set(-2.96,1.70,-1.44);member.rotation.z=.17*beat(t,1.5,5.6,2.4);}
    });
    curtains.forEach((curtain,i)=>{
      curtain.position.set((i?1:-1)*(.71+lift*.30),1.04+lift*.92,.12);
      curtain.scale.y=1-.55*lift;
    });
    rope.forEach((segment,i)=>{segment.visible=lift>.01;segment.scale.y=lift*.78;segment.rotation.z=(i?1:-1)*lift*.23;});
    rings.forEach((ring,i)=>{ring.rotation.z=(i?1:-1)*lift*1.5;});
    chainTap.position.copy(entrance);
    light(5+26*lift,t,still);
  };
}

function backdrop(index) {
  return texture(384,294,(p,w,h)=>{
    p.fillStyle=['#7e9db4','#687d84','#b77a65'][index];p.fillRect(0,0,w,h);
    for(let i=0;i<800;i++){
      p.strokeStyle=i%3?'#f5dfa54b':'#311f3f23';p.lineWidth=1;
      const x=(i*81)%w,y=(i*117)%h;p.beginPath();p.moveTo(x,y);p.lineTo(x+23,y-7);p.stroke();
    }
    p.fillStyle='#ead2a1';p.fillRect(0,h-52,w,52);
    if(index===0){
      p.fillStyle='#b56954';p.fillRect(69,103,247,143);p.fillRect(158,61,69,184);
      p.beginPath();p.moveTo(144,72);p.lineTo(192,32);p.lineTo(240,72);p.fill();
      for(let y=128;y<205;y+=42)for(let x=84;x<308;x+=40){
        p.fillStyle='#e7cfa1';p.fillRect(x,y,17,23);
        p.fillStyle='#574052';p.fillRect(x+4,y+4,9,16);
      }
    }else if(index===1){
      p.save();p.translate(171,141);p.rotate(-.17);p.fillStyle='#eee0b6';p.fillRect(-63,-88,121,176);
      p.strokeStyle='#607180';p.lineWidth=3;
      for(let y=-57;y<66;y+=22){p.beginPath();p.moveTo(-45,y);p.lineTo(44,y);p.stroke();}
      p.restore();p.strokeStyle='#554047';p.lineWidth=12;p.beginPath();p.arc(251,115,43,0,Math.PI*2);p.stroke();
      p.beginPath();p.moveTo(277,153);p.lineTo(311,198);p.stroke();
    }else{
      p.fillStyle='#edd9b3';p.fillRect(99,116,184,81);
      p.beginPath();p.ellipse(97,156,16,44,0,0,Math.PI*2);p.ellipse(286,156,15,44,0,0,Math.PI*2);p.fill();
      p.fillStyle='#b94f51';p.beginPath();p.arc(202,145,22,0,Math.PI*2);p.fill();
      p.fillRect(198,149,9,57);
    }
  });
}

export function interviewStory(kit,{bob,duck,goat,statue,score,duckScore,sheet,papers,quip}) {
  const fly=kit.group(0,0,-2.85);
  const cream=paper(kit), timber=ink(kit);
  const flats=[-2.40,0,2.40].map((x,i)=>{
    const frame=kit.group(x,2.04,0,fly);
    kit.block(2.25,1.62,.041,0,0,0,cream,frame,.016);
    kit.surfacePlane(2.12,1.50,0,0,.026,new Three.MeshStandardMaterial({map:backdrop(i),roughness:.93}),frame);
    for(const a of [-.70,.70]) {
      kit.block(.030,1.07,.031,a,1.21,-.004,timber,frame);
      kit.round(.061,.03,a,.82,.02,brass(kit),frame,.058,10).rotation.z=Math.PI/2;
    }
    return frame;
  });
  const staging=kit.group(0,FLOOR+.09,1.93);
  const foot=kit.surface(0x664740);
  for(let i=0;i<7;i++){
    const x=-2.85+i*.90;
    kit.block(.268,.112,.27,x,.067,0,foot,staging,.026);
    kit.ball(.090,.044,.086,x,.137,.021,new Three.MeshStandardMaterial({color:0xecc18b,emissive:0xe9a265,emissiveIntensity:.52}),staging);
  }
  const lamp=practical(kit.group(-.49,1.30,1.92),0xffbf8d,7.8,1.9);
  kit.prop('interview','Begin the interview',kit.group(.25,2.1,-.80),.5,'pages',[.86,.64,.34],[0,0,0]);
  kit.prop('question','Ask the next question',kit.group(1.52,2.23,-.63),.6,'pages',[1.45,.78,.49],[0,0,0]);
  const book=kit.group(-3.2,FLOOR+.09,1.36);
  kit.block(.58,.27,.46,0,0,0,timber,book,.036);
  kit.block(.49,.021,.364,-.02,.142,.015,cream,book).rotation.x=-.22;
  for(let i=0;i<7;i++)kit.block(.58,.052,.03,3.31,.53+i*.30,-1.70,brass(kit)).rotation.y=.66;
  for(let i=0;i<6;i++){
    const x=-.98+i*.15;
    kit.barrel([[x,.33,1.86],[x+.12,.38,1.97],[x+.18,.39,2.09]],.014,kit.surface(0x7e8a63));
    kit.ball(.061,.040,.075,x+.18,.43,2.09,kit.surface(i%2?0xa95359:0xe0a86f));
  }
  const sand=kit.ball(.153,.218,.12,3.47,1.32,-2.34,kit.surface(0xc5a184));
  kit.block(.024,1.47,.024,3.47,2.18,-2.34,timber);
  for(const x of [-.42,.74,1.90])kit.block(.033,.029,.235,x,1.32,.06,brass(kit)).rotation.x=1.12;
  const stolen=kit.group();
  kit.block(.39,.48,.028,0,0,0,cream,stolen,.01);
  const judgeMove=(time,index,step)=>index===step-1 ? pulse(0,.25,.73,1.40,time) : 0;

  return(t,still,{step=0,sinceAction=3,phase}={})=>{
    const ending=smooth(11.07,13.58,t);
    const finished=t>=10;
    const reveal=finished?3:step;
    flats.forEach((frame,i)=>{
      frame.visible=i<reveal;
      const lower=finished?smooth(10.05+i*.19,11.0+i*.25,t)
        : still || i+1<step?1:smooth(0,.87,sinceAction);
      frame.position.y=2.09+1.93*(1-lower);
      frame.rotation.z=(i-1)*.038+.03*Math.sin(lower*Math.PI);
    });
    quip.visible=phase==='note';
    quip.position.set(.10,2.13,-.60);
    bob.position.set(-1.49+.67*ending,FLOOR+.20,.35);
    bob.rotation.set(.32*pulse(11.92,12.22,12.77,13.54,t),-.10+.31*ending,.024*beat(t,.5,4.5,2.2));
    duck.rotation.z=-.25*judgeMove(sinceAction,0,step);
    goat.rotation.z=-.24*judgeMove(sinceAction,1,step)+.21*pulse(11.20,11.52,12.15,12.63,t);
    statue.rotation.y=-.25*judgeMove(sinceAction,2,step);
    const mark=smooth(11.17,11.93,t);
    score.visible=t>=11.18;
    score.position.set(2.48,1.78+mark*.95,-.56);
    duckScore.visible=t>=11.10;
    duckScore.position.y=1.52+.86*mark;
    sheet.visible=ending>.6;
    sheet.position.set(1.46,.423+(.84+.6*Math.sin(Math.PI*ending))*(1-ending),1.55);
    sheet.rotation.set(-Math.PI*.42*ending,.05,-.14*ending);
    stolen.visible=t>=10.55 && t<=12.15;
    stolen.position.set(1.36,1.56+.82*pulse(10.6,11.33,11.68,12.07,t),-.52);
    stolen.rotation.z=-.34*Math.sin(t*7);
    for(const item of papers)item.visible=false;
    sand.position.y=1.32+.23*reveal;
    lamp(4+7*ending,t,still);
  };
}
