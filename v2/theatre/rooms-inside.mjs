import { Three, FLOOR, smooth, pulse, beat } from './kit.mjs';
import { shell, table, chair, lamp, shelves, hingedBook } from './scenery.mjs';
import { cutoutMotion } from './cutout-motion.mjs';
import { buildFridge } from './fridge.mjs';
import { museum } from './museum.mjs';
import { buildMagnifier } from './magnifier.mjs';
import { actor, interviewStory } from './ensemble-scenes.mjs';
import { darkroomStory, galleryStory, kitchenStory, readingStory } from './prop-scenes.mjs';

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
  const danceClip=kit.still || kit.story ? () => false : cutoutMotion(kit,bob,'interview-dance.mp4',2.95,7.13);
  const duck=actor(kit,'duck',1.05,.12,1.03,-1.08,{stand:true});
  const goat=actor(kit,'goat',1.26,1.34,1.05,-1.08,{stand:true});
  const statue=actor(kit,'statue',1.34,2.48,1.08,-1.27,{stand:true});
  const score=kit.group(2.50,2.45,-.57);
  kit.photo(score,'See the real award photo',[.91,.68,.41],[.08,.03,0],1.1);
  kit.block(.73,.50,.028,0,0,0,kit.surface(0xdbc195),score,.02);
  kit.sign('10',.67,.46,0,0,.017,{ink:'#5b353e',size:96,parent:score});
  const duckScore=kit.sign('10',.58,.42,.12,1.70,-.56,{ink:'#5b353e',size:96});
  const cvMotion=t=>smooth(7.0,7.87,t);
  const sheet=kit.prop('cv',kit.story?'Download the CV':'Have the goat raise the CV',kit.group(1.33,1.60,-.49),.64,'pages',[.72,.85,.45],[0,.02,0],cvMotion);
  kit.block(.63,.79,.028,0,0,0,kit.surface(0xe8d8b6),sheet,.02);
  kit.sign('CV',.51,.29,0,.18,.018,{ink:'#593b47',background:'#e8d8b6',size:74,parent:sheet});
  for(let i=0;i<4;i++)kit.block(.36-i*.027,.013,.014,-.02,-.044-.092*i,.02,kit.surface(0xa18376),sheet);
  const papers=Array.from({length:11},(_,i)=>kit.block(.32+(i%3)*.09,.29,.019,0,0,0,kit.surface(i%3===0?0xc5a67e:0xe8d4ac),undefined,.01));
  const quip=kit.sign('?',.27,.3,.02,2.20,-.80,{size:115});
  const playTurn=kit.story?interviewStory(kit,{bob,duck,goat,statue,score,duckScore,sheet,papers,quip}):null;
  return (time,fx,quiet,hover,context) => {
    if(playTurn){playTurn(time,quiet,context);return;}
    const hasClip=danceClip(time,quiet);
    const dance = pulse(2.7,3.35,5.95,6.8,time);
    const feet = beat(time,3,6.8,5.2);
    bob.position.set(-1.93+.81*dance+(hasClip?0:.21*feet),.45+(hasClip?0:.22*Math.abs(feet)),.42+.43*dance);
    bob.rotation.set(hasClip?0:.04*feet,.22-.57*dance,hasClip?0:.12*feet);
    duck.rotation.z=-.17*pulse(.38,.84,2.25,2.91,time);
    const showCV=fx('cv',cvMotion(time));
    goat.rotation.z=-.12*showCV;
    goat.position.y=1.04+.08*showCV;
    const raise=Math.max(smooth(6.13,7.1,time),.82*fx('photo'));
    statue.rotation.y=-.19*raise;
    score.position.y=1.66+1.01*raise+.14*fx('photo');
    score.rotation.z=.15-.20*fx('photo');
    duckScore.position.y=1.47+1.07*raise;
    duckScore.rotation.z=-.09*raise;
    sheet.position.set(1.37,1.46+1.06*showCV,-.42+.26*showCV);
    sheet.rotation.set(-1.13*(1-showCV),.13*showCV,-.09*showCV);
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

function mountedPrint(kit, card, source, width, height, backing) {
  const canvas=document.createElement('canvas');
  canvas.height=480;
  canvas.width=Math.round(480*width/height);
  const ctx=canvas.getContext('2d');
  ctx.fillStyle='#efdbb6';
  ctx.fillRect(0,0,canvas.width,canvas.height);
  const map=new Three.CanvasTexture(canvas);
  map.colorSpace=Three.SRGBColorSpace;
  map.anisotropy=kit.maxAnisotropy;
  const face=new Three.MeshBasicMaterial({map,toneMapped:false});
  kit.mesh(new Three.BoxGeometry(width,height,.039),
    [backing,backing,backing,backing,face,backing],0,0,0,card);
  const image=new Image();
  image.src=source.href;
  image.decode().then(()=>{
    if(kit.disposed) return;
    const edge=Math.round(canvas.height*.057);
    const w=canvas.width-edge*2, h=canvas.height-edge*2.52;
    const scale=Math.max(w/image.naturalWidth,h/image.naturalHeight);
    const cropWidth=w/scale, cropHeight=h/scale;
    ctx.drawImage(image,(image.naturalWidth-cropWidth)/2,(image.naturalHeight-cropHeight)/2,
      cropWidth,cropHeight,edge,edge,w,h);
    map.needsUpdate=true;
    kit.invalidate();
  }).catch(()=>{});
}

export function gallery(kit) {
  const limestone = kit.surface(0xd5c2aa,'travertine');
  const cork=kit.surface(0x938165,'plaster');
  const black=kit.surface(0x52483c,'walnut');
  shell(kit,{wall:kit.surface(0xc4ab91,'plaster'),floor:limestone,trim:cork,tile:true});
  const columns=[-3.04,3.04].map(x=>{
    const column=kit.group(x,0,-2.52);
    kit.round(.31,.17,0,.35,0,cork,column,.34);
    kit.round(.205,2.55,0,1.67,0,limestone,column,.18);
    kit.round(.29,.17,0,2.98,0,cork,column);
    kit.block(.68,.15,.60,0,3.12,0,limestone,column,.038);
    for(let j=0;j<8;j++){
      const az=j*Math.PI*.25;
      kit.round(.019,2.46,Math.cos(az)*.192,1.66,Math.sin(az)*.192,limestone,column);
    }
    kit.join(column.children);
    return column;
  });
  const portal=kit.group();
  const arch=kit.ring(1.37,.146,0,2.34,-3.38,limestone,portal,Math.PI);
  arch.scale.x=1.56;
  for(const x of [-2.12,2.12]) kit.block(.23,1.80,.2,x,1.44,-3.33,limestone,portal,.023);
  const pedestal=kit.group();
  for(let i=0;i<3;i++) kit.block(2.25-i*.24,.23,1.11-i*.12,.10,.35+i*.21,-1.66,cork,pedestal,.045);
  const statue=kit.sprite('museum-statue',2.27,.06,.91,-1.72,{parent:pedestal});
  const bob=kit.sprite('p03b',2.32,-1.52,FLOOR,1.37,{flip:true});
  const taps=kit.prop('statue','Look through the museum prints',kit.group(.22,.94,-1.40),.95,'pages',[1.48,2.02,.54],[.08,1.16,0]);
  railRopes(kit,black,kit.surface(0x8c4c4d));
  const lamp=new Three.PointLight(0xffdec2,12,7,1.8);
  lamp.position.set(.86,3.30,.22);
  kit.root.add(lamp);
  const framePaper=kit.surface(0xf4ddba,'plywood');
  const cards=museum.map(([,url],i)=>{
    const card=kit.group(.16,2,-1.63);
    const landscape=i===5, w=landscape ? 1.09 : .82, h=landscape ? .84 : 1.12;
    mountedPrint(kit,card,url,w+.12,h+.17,framePaper);
    return card;
  });
  const firstPrint=kit.group(0,0,0,cards[0]);
  kit.photo(firstPrint,'See the original Open Palms photograph',[.92,1.25,.16],[-.03,.18,0]);
  if(kit.roomEntrances) {
    const spot=new Three.SpotLight(0xffdfb9,0,10,.32,.46,1.62);
    spot.position.set(-1.7,5.30,1.3);
    spot.target.position.set(-2.5,.35,.35);
    kit.root.add(spot,spot.target);
    kit.entrance={
      duration:1500, carry:[.16,.62], fold:[.12,.53], cue:[.38,'pages'],
      pose(amount) {
        const rise=smooth(.43,.89,amount);
        const gaze=smooth(.40,.90,amount);
        pedestal.position.y=-2.55*(1-rise);
        portal.position.y=-1.18*(1-smooth(.37,.83,amount));
        columns.forEach((column,i)=>{column.position.y=-2.98*(1-smooth(.34+i*.055,.82+i*.08,amount));});
        bob.position.x=-1.52-.86*(1-smooth(.45,.90,amount));
        const reveal=pulse(.33,.59,.84,1,amount);
        spot.target.position.set(-2.72+2.79*gaze,.26+1.64*gaze,1.42-3.03*gaze);
        spot.intensity=47*reveal;
        lamp.intensity=3+8*smooth(.63,1,amount);
      }
    };
  }
  const playTurn=kit.story?galleryStory(kit,{bob,statue,cards,taps}):null;
  return (t,fx,still,hover,context)=>{
    // Bob poses, waits, and hears the sculpture answer with the same motion.
    const invite=pulse(.36,1.29,1.87,2.82,t);
    const answer=pulse(1.77,2.49,3.03,4.18,t);
    const surprise=pulse(2.51,2.71,3.02,3.57,t);
    const agreement=smooth(3.28,4.29,t);
    bob.position.set(-1.52+.38*invite-.42*surprise,FLOOR+.075*surprise,1.37-.42*invite);
    bob.rotation.set(-.18*invite+.10*surprise,.41*invite-.20*surprise+.15*agreement,.19*invite-.23*surprise-.053*agreement);
    statue.rotation.set(-.11*answer,.48*answer+.12*agreement,.26*answer-.055*agreement);
    statue.position.y=.91+.09*answer;
    lamp.intensity=11+8*answer+8*agreement;

    const turn=1.19+2.58*smooth(3.72,8.5,t);
    cards.forEach((card,i)=>{
      const release=smooth(3.24+i*.17,4.70+i*.14,t);
      const a=turn+i*Math.PI*2/cards.length;
      const ripple=Math.sin(release*Math.PI);
      const stack=i-(cards.length-1)/2;
      card.visible=release>.02;
      card.position.set(
        .08+Math.cos(a)*2.67*release+.069*stack*(1-release),
        1.78+release*(.99-Math.sin(a)*.52)+.39*ripple+.030*stack*(1-release),
        -1.63+Math.sin(a)*1.55*release+.082*stack*(1-release)
      );
      if(i===0) firstPrint.visible=release>.68;
      card.rotation.set(.08+.12*Math.cos(a),.31*Math.cos(a)+.40*ripple,-.095*Math.sin(a)-.21*ripple);
      card.scale.setScalar(.18+.82*release+.06*fx('statue'));
    });
    taps.visible=t>=6.05;
    if(playTurn){firstPrint.visible=false;playTurn(t,still,context);}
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
  lamp(kit,-2.72,FLOOR,-1.37,steel,red,{height:2.60});
  const glow = new Three.PointLight(0xf75146,7.8,6.5,2);
  glow.position.set(-2.37,2.58,-1.24);kit.root.add(glow);
  kit.barrel([[-3.88,3.02,-2.46],[-2.19,2.78,-1.31],[-.39,2.69,-.11],[1.67,2.98,1.46]],.017,steel);
  const paper=kit.group(.88,2.1,-.06);
  const photos=Array.from({length:6},(_,i)=>{
    const sheet=kit.group(-2.97+i*.72,.39,-2.0+i*.59,paper);
    kit.block(.43,.62,.023,0,0,0,kit.surface(i%2?0xe8baa3:0xd69884),sheet);
    kit.block(.36,.36,.032,0,.057,0,kit.surface(i%2?0xa06763:0xb77872),sheet);
    kit.block(.064,.17,.062,0,.36,0,timber,sheet);
    return sheet;
  });
  const writingDesk=table(kit,{x:2.57,z:1.43,width:1.92,depth:1.25,height:.75,wood:timber});
  const {book,cover}=hingedBook(kit,{parent:writingDesk,x:.09,y:.838,z:0,cloth:kit.surface(0x723d4d,'linen'),
    coverLabel:'YAN’S NOTEBOOK',leftLabel:'SIX FLIGHTS',rightLabel:'MONDAY'});
  const pencil=kit.round(.027,.51,.58,.853,.29,kit.surface(0xb2a074),writingDesk,.025);
  pencil.rotation.z=Math.PI/2;
  const openNotebook=t=>smooth(7.34,8.78,t);
  kit.prop('notebook','Open Yan’s notebook',book,.66,'pages',[1.63,.89,.94],[-.30,.25,.08],openNotebook);
  const bob=kit.sprite('p34',2.58,-1.78,FLOOR,.05);
  kit.photo(paper,'See the original darkroom photograph',[2.45,1.18,2.0],[-1.64,.12,0],.95);
  const playTurn=kit.story?darkroomStory(kit,{book,cover,paper,photos,bob,glow}):null;
  return (t,fx,still)=>{
    if(playTurn){playTurn(t,still);return;}
    const charge=smooth(5.0,7.96,t);
    glow.intensity=7.6+2.1*Math.sin(t*.7);
    cover.rotation.z=2.99*fx('notebook',openNotebook(t));
    bob.rotation.z=-.17*pulse(.38,1.22,2.25,3.67,t)+.17*charge;
    photos.forEach((print,i)=>{
      const fly=smooth(5.05+i*.12,8.3+i*.11,t);
      const flutter=beat(t,2.14+i*.15,5.86,4.1)+Math.sin(fx('photo')*23+i)*fx('photo');
      print.position.y=.38- i*.023+.48*fly+.093*flutter;
      print.position.z=-2.0+i*.59+fly*(1.22+(i%2)*.32);
      print.position.x=-2.97+i*.72+(i-2.5)*.25*fly;
      print.rotation.set(.28*flutter-.73*fly,.28*i+1.84*fly,.21*flutter+.47*fly);
    });
  };
}

export function kitchen(kit) {
  const timber=wood(kit), tile=kit.surface(0x9aba9e,'glaze');
  const steel=kit.surface(0x998f79,'',.42);
  const walls=shell(kit,{wall:tile,floor:kit.surface(0xbfb098,'travertine'),
    trim:kit.surface(0x5b7b6f,'cork'),tile:true,movingWalls:kit.roomEntrances});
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
  kit.block(4.23,.14,.29,-1.8,2.42,-3.21,timber,walls?.rear,.035);
  for(let i=0;i<6;i++) kit.round(.13+(i%2)*.028,.26+i*.021,-3.61+.37*i,2.62,-3.16,kit.surface([0xbd7658,0x738c82,0xd0bda1][i%3]),walls?.rear,.12);
  const {cabinet,door,light}=buildFridge(kit,{x:2.51,z:-1.79});
  const cabinetTap=kit.group(2.52,FLOOR,-1.24);
  const duck=kit.sprite('kitchen-duck',.66,2.46,1.56,-1.53);
  const bob=kit.sprite('p26b',2.64,-1.09,FLOOR,.96);
  kit.photo(cabinetTap,'See the real fridge photograph',[1.89,2.71,.94],[-.17,1.39,.12]);
  // The open palm and lowest toe span are measured on their respective cutouts.
  const bobSize=bob.children[0].geometry.parameters;
  const duckSize=duck.children[0].geometry.parameters;
  const palm=new Three.Vector3((.165-.5)*bobSize.width,.731*bobSize.height,.075);
  const toes=new Three.Vector3((.465-.5)*duckSize.width,.066*duckSize.height,0);
  const hand=new Three.Vector3(), foot=new Three.Vector3(), shelf=new Three.Vector3();
  if(walls){
    const trolley=kit.group();
    const enamel=kit.surface(0xa88b5e,'walnut');
    const wheelStock=kit.surface(0x5b5c52,'asphalt');
    kit.block(1.95,.105,1.57,0,.17,0,enamel,trolley,.028);
    for(const x of [-.69,.69]) for(const z of [-.57,.57]){
      kit.block(.108,.11,.11,x,.091,z,steel,trolley,.010);
      const wheel=kit.round(.108,.075,x,.044,z,wheelStock,trolley,.102,14);
      wheel.rotation.z=Math.PI/2;
    }
    kit.entrance={
      duration:1580, carry:[.15,.63], fold:[.11,.51], cue:[.63,'drawer'],
      pose(amount) {
        const roll=smooth(.33,.91,amount);
        const lock=smooth(.71,.98,amount);
        const rollBump=pulse(.53,.68,.78,.97,amount);
        const clue=pulse(.71,.83,.86,.997,amount);
        const counterSlide=smooth(.48,.96,amount);
        const roomIn=1-smooth(.44,.93,amount);
        walls.rear.position.set(0,-1.78*roomIn,-.24*roomIn);
        walls.left.position.x=-1.11*roomIn;
        walls.right.position.x=1.11*roomIn;
        counter.position.x=-1.78-2.32*(1-counterSlide);
        cabinet.position.set(.69+1.82*roll,FLOOR+.198*(1-lock)+.065*rollBump,3.12-4.91*roll);
        cabinet.rotation.set(.065*rollBump,-.65*(1-roll),-.046*rollBump);
        door.rotation.y=.115*clue;
        light.intensity=9*clue;
        bob.position.x=-1.09-1.44*roomIn;
        trolley.visible=amount>.20 && lock<.992;
        trolley.position.set(cabinet.position.x,FLOOR-.03-.29*lock,cabinet.position.z);
        trolley.rotation.y=cabinet.rotation.y;
        trolley.scale.y=1-.96*lock;
      }
    };
  }
  const playTurn=kit.story?kitchenStory(kit,{counter,duck,door,light}):null;
  return (t,fx,still)=>{
    // Three knocks. A light inside answers, then the duck steals Bob's pose.
    const knock=.05*(pulse(.53,.62,.69,.78,t)+pulse(.86,.96,1.02,1.13,t)+pulse(1.19,1.31,1.38,1.49,t));
    const crack=smooth(1.28,1.75,t);
    const open=.13*crack+.87*smooth(2.00,3.10,t);
    const lean=pulse(1.12,1.82,2.58,3.22,t);
    const jump=smooth(3.22,4.65,t);
    const landing=pulse(4.56,4.69,4.75,5.12,t);
    const shiver=.023*beat(t,4.68,5.17,4.6);
    bob.position.set(-1.09+.49*lean,FLOOR+.036*landing,.96+.21*lean);
    bob.rotation.set(.09*lean,.36*lean-.24*jump,-.18*lean+.064*landing+shiver);
    bob.updateMatrix();
    hand.copy(palm).applyMatrix4(bob.matrix);
    door.rotation.y=open*1.60+knock;
    light.intensity=crack*9+open*5;
    duck.visible=t>=1.48;
    const hop=Math.sin(jump*Math.PI);
    shelf.set(2.45+.12*lean,1.60,-1.53+.43*lean);
    duck.position.copy(shelf).lerp(hand,jump);
    duck.position.y+=.72*hop;
    duck.position.z+=.49*hop;
    duck.rotation.set(-.13*lean,.53*lean+.13*jump,.18*hop-.08*landing);
    duck.scale.set(1+.08*landing,1-.18*landing,1);
    foot.copy(toes).multiply(duck.scale).applyQuaternion(duck.quaternion);
    duck.position.sub(foot);
    cabinetTap.visible=t>=3.05;
    playTurn?.(t,still);
  };
}

export function reading(kit) {
  const dark=kit.surface(0x775742,'walnut'), plush=kit.surface(0x775369,'velour'), gold=brass(kit);
  shell(kit,{wall:kit.surface(0x785777,'linen'),floor:wood(kit),trim:dark,planks:true});
  shelves(kit,-2.55,-3.02,2.75,3,dark,[kit.surface(0x95845c,'linen'),kit.surface(0x606e64,'linen'),kit.surface(0xa56a5c,'linen')]);
  chair(kit,-.97,-.74,-.38,plush,dark,{width:1.6,depth:1.20});
  const side=table(kit,{x:2.18,z:.12,width:1.67,depth:1.43,height:.80,wood:dark});
  const paper=kit.surface(0xe6cfa6,'linen');
  kit.block(1.16,.06,.68,-.21,.907,.025,kit.surface(0x8c5967,'velour'),side,.018);
  for(const x of [-.48,.057]) {
    kit.block(.515,.045,.63,x,.945,.025,paper,side,.018).rotation.z=x<0 ? .04 : -.04;
  }
  lamp(kit,2.82,FLOOR,-1.62,gold,kit.surface(0xd5a04e),{height:2.42});
  const bulb=new Three.PointLight(0xf8a05c,7,5.2,2);
  bulb.position.set(2.65,2.76,-1.13);kit.root.add(bulb);
  const bob=kit.sprite('p67b',2.58,-1.50,FLOOR,.67);
  const goat=kit.sprite('reader-goat',1.27,.45,FLOOR+.33,-.05);
  kit.photo(goat,'See the original photograph with the goat',[.88,.96,.50],[-.58,.26,0]);
  const lens=buildMagnifier(kit,side);
  const lensAction=kit.group(0,0,0,lens);
  kit.prop('magnifier','Look through the magnifier at Glutamate Atlas',lensAction,.65,'pages',
    [1.42,1.37,.40],[.03,-.11,0]);
  const playTurn=kit.story?readingStory(kit,{bob,goat,bulb,lens,lensAction}):null;
  return (t,fx,still)=>{
    if(playTurn){playTurn(t,still);return;}
    const read=pulse(.52,1.13,2.48,3.2,t);
    const notice=smooth(3.10,4.56,t);
    const reveal=smooth(3.62,5.97,t);
    bob.rotation.z=-.12*read+.048*notice;
    goat.rotation.set(-.12*read,.34*notice,.12*read-.075*notice);
    goat.position.y=FLOOR+.33+.10*pulse(3.37,4.28,4.64,5.72,t);
    lens.position.y=1.026+.66*reveal;
    lens.position.z=.04+.27*reveal;
    lens.rotation.set(-1.52+1.45*reveal,.36+(.13-.36)*reveal,-.18+.24*reveal);
    lensAction.visible=reveal>.66;
    bulb.intensity=6+15*notice;
  };
}
