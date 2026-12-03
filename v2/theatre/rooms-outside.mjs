import { Three, FLOOR, smooth, pulse, beat } from './kit.mjs';
import { shell, rail, chair, table } from './scenery.mjs';
import { finishStory } from './story-acts.mjs';
import { balconyStory } from './prop-scenes.mjs';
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
  const bob=kit.sprite('balcony-bob',1.62,-1.73,.34,.07);
  kit.photo(couch,'See the deckchair photograph',[1.55,.92,1.45],[-.74,.54,.30]);
  const tableHeight=.80;
  const mapLanding=FLOOR+tableHeight+.07+.105;
  table(kit,{x:1.76,z:.11,width:2.43,depth:1.41,height:tableHeight,wood});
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
  const playTurn=kit.story?balconyStory(kit,{map,bob}):null;
  return(t,fx,still)=>{
    if(playTurn){playTurn(t,still);return;}
    const chase=smooth(1.87,4.69,t);
    const land=smooth(4.55,6.12,t);
    map.position.set(-1.57+chase*3.33,1.69+Math.sin(chase*Math.PI)*1.31-land*(1.69-mapLanding)+.19*fx('map'),
      .70-.59*chase+Math.sin(chase*Math.PI)*.86);
    map.rotation.set(-.59*(1-land)+.67*Math.sin(chase*Math.PI)-.10*land-.22*fx('map'),.22*chase,.16*Math.sin(chase*6.28));
    bob.rotation.z=.11*beat(t,1.96,5.64,1.8);
  };
}

function sprinter(kit, colors) {
  const [jersey,shorts,skin,shoe]=colors.map(color=>kit.surface(color,'linen'));
  const bib=kit.surface(0xe2d6ab,'plywood'), hair=kit.surface(0x53453a,'linen');
  const actor=kit.group();
  actor.rotation.y=Math.PI/2;
  const lap=kit.group(0,.76,0,actor);
  kit.block(.30,.37,.19,0,.18,0,jersey,lap,.045);
  kit.block(.182,.158,.022,0,.17,.108,bib,lap,.013);
  kit.block(.32,.157,.212,0,-.025,0,shorts,lap,.039);
  kit.round(.055,.095,0,.39,0,skin,lap,.049,12);
  kit.ball(.115,.129,.101,0,.48,.024,skin,lap);
  kit.ball(.121,.082,.106,0,.545,.005,hair,lap);
  const legs=[], arms=[];
  for(const side of [-1,1]){
    const thigh=kit.group(side*.096,.721,0,actor);
    const shin=kit.group(0,-.327,0,thigh);
    kit.block(.118,.350,.128,0,-.16,0,shorts,thigh,.021);
    kit.block(.088,.296,.088,0,-.128,0,skin,shin,.018);
    kit.block(.113,.081,.21,0,-.296,.046,shoe,shin,.021);
    kit.block(.107,.025,.206,0,-.340,.046,bib,shin,.007);
    legs.push({thigh,shin});
    const shoulder=kit.group(side*.19,.29,0,lap);
    const elbow=kit.group(0,-.195,0,shoulder);
    kit.block(.085,.195,.088,0,-.088,0,jersey,shoulder,.018);
    kit.block(.068,.165,.075,0,-.075,0,skin,elbow,.015);
    kit.ball(.043,.052,.052,0,-.171,.004,skin,elbow);
    arms.push({shoulder,elbow});
  }
  return (progress,lane,offset)=>{
    actor.visible=progress>0 && progress<1;
    const step=progress*23.5+offset;
    actor.position.set(-7.7+14.8*progress,FLOOR-.034+.078*Math.abs(Math.sin(step)),lane);
    lap.rotation.x=.18+.056*Math.sin(step*2);
    legs.forEach(({thigh,shin},i)=>{
      const swing=Math.sin(step+i*Math.PI);
      thigh.rotation.x=.74*swing-.10;
      shin.rotation.x=.11+.99*Math.max(0,-swing);
      arms[i].shoulder.rotation.x=-.57*swing+.13;
      arms[i].elbow.rotation.x=-.89-.19*swing;
    });
  };
}

export function finish(kit) {
  const rubber=kit.surface(0xa46551,'asphalt'), side=kit.surface(0x6e8781,'cork'), line=kit.surface(0xebe1bc);
  shell(kit,{floor:side,trim:kit.surface(0x575f62,'asphalt'),open:true});
  horizon(kit,'finish-sky',0xd5d7cb);
  const track=kit.group();
  kit.block(5.88,.04,7.25,-.68,.28,0,rubber,track);
  for(let i=0;i<4;i++)kit.block(.040,.014,7.25,-3.55+i*1.91,.309,0,line,track);
  for(let z=0;z<8;z++) kit.block(.23,.009,.27,-2.76,.315,-3.27+z*.89,line,track);
  kit.join(track.children);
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
  const cloud=kit.sprite('rain-cloud',1.11,1.29,2.6,-1.30);
  kit.photo(cloud,'See the finish-line photograph',[1.13,.90,.43],[0,.46,0]);
  const droplets=Array.from({length:17},(_,i)=>kit.ball(.042,.17,.045,0,0,0,kit.surface([0xb1cad0,0xbacdcc,0xdcc087][i%3])));
  table(kit,{x:3.45,z:1.18,width:.98,depth:.90,height:.58,wood:baseWood(kit)});
  for(const z of [.95,1.42]){
    const cup=kit.round(.14,.25,3.44,FLOOR+.75,z,kit.surface(0xcab48a),undefined,.185);
    kit.ring(.165,.018,3.44,FLOOR+.874,z,kit.surface(0xd9c6a0)).rotation.x=-Math.PI/2;
    cup.rotation.y=z;
  }
  const playTurn=kit.story?finishStory(kit,{runner,heart,pip,track,tapes,droplets,cloud}):null;
  if(kit.roomEntrances){
    const fast=sprinter(kit,[0xc46356,0x54465d,0xb78265,0xeee2c5]);
    const next=sprinter(kit,[0x5d908e,0x454754,0xbb8d65,0xeee1bd]);
    kit.entrance={
      duration:1560, carry:[.15,.62], fold:[.13,.51], cue:[.38,'pages'],
      pose(amount){
        const clamp=Three.MathUtils.clamp;
        const turf=smooth(.41,.83,amount);
        const arrive=smooth(.62,1,amount);
        track.scale.z=.68+.32*turf;
        track.position.z=1.08*(1-turf);
        runner.position.z=2.46+1.41*(1-arrive);
        runner.position.x=-.65-3.12*(1-arrive);
        runner.position.y=FLOOR+.043+.26*pulse(.64,.76,.83,1,amount);
        runner.rotation.z=-.19*pulse(.57,.74,.86,.994,amount);
        fast(clamp((amount-.29)/.43,0,1),3.45,.42);
        next(clamp((amount-.40)/.43,0,1),2.53,2.18);
      }
    };
  }
  return (t,fx,still)=>{
    if(playTurn){playTurn(t,still);return;}
    const finish=smooth(.16,3.55,t);
    const splash=pulse(2.95,3.33,5.68,6.65,t);
    runner.visible=t<3.83;heart.visible=t>=3.83;
    runner.position.set(-.65+.39*finish,FLOOR+.043+.18*Math.abs(beat(t,.32,3.59,7)),2.46-3.25*finish);
    runner.rotation.z=.075*beat(t,.32,3.62,5);
    tapes.forEach((tape,i)=>tape.rotation.y=(i?1:-1)*1.43*smooth(2.87,3.61,t));
    pip.visible=t>4.76;
    pip.position.y=FLOOR+.20+1.65*(1-smooth(4.76,5.55,t))+.27*Math.abs(beat(t,5.54,6.65,4.6));
    cloud.position.y=2.27+.4*splash;
    droplets.forEach((drop,i)=>{
      drop.visible=splash>.12;
      drop.position.set(1.4+Math.sin(i*2.4)*1.8,2.76-((t*2+i*.31)%2.19),-1.06+Math.cos(i*5.2)*1.08);
    });
  };
}

export function cabin(kit) {
  const walnut=baseWood(kit), stone=kit.surface(0x9a8175,'travertine');
  const charcoal=kit.surface(0x4e392e,'asphalt'), logMat=kit.surface(0x8b5d3e,'walnut');
  const walls=shell(kit,{wall:kit.surface(0xb08258,'walnut'),floor:walnut,trim:kit.surface(0x72503c,'walnut'),
    window:true,planks:true,movingWalls:kit.roomEntrances});
  const sky=horizon(kit,'cabin-sky',0xf0cbac);
  if(walls) walls.rear.add(sky);
  const endStock=kit.surface(0xbc8f65,'walnut');
  const wallLogs=Array.from({length:10},(_,i)=>{
    const beam=kit.group(-4.03,.41+i*.31,-1.39);
    kit.round(.142,3.91,0,0,0,logMat,beam,.14,14).rotation.x=Math.PI/2;
    if(walls){
      kit.round(.122,.017,0,0,1.96,endStock,beam,.117,14).rotation.x=Math.PI/2;
      const annual=kit.ring(.077,.0045,0,0,1.971,walnut,beam);
      annual.scale.x=.84;
    }
    return beam;
  });
  const hearth=kit.group(.71,FLOOR,-1.32);
  kit.block(3.71,.23,2.47,0,.11,0,stone,hearth,.07);
  kit.block(3.24,2.34,.46,0,1.44,-.96,charcoal,hearth,.035);
  for(const side of [-1,1])for(let i=0;i<5;i++) {
    kit.block(.61,.385,1.10,side*1.36,.41+i*.392,-.18+i%2*.06,stone,hearth,.13);
  }
  kit.block(3.41,.22,1.36,0,2.27,-.16,walnut,hearth,.06);
  kit.block(2.11,.78,.55,0,2.76,-.44,stone,hearth,.074);
  const log=kit.group(-2.21,2.99,.97);
  const body=kit.round(.20,1.52,0,0,0,logMat,log,.181,23);
  body.rotation.z=Math.PI/2;
  const growthRing=kit.surface(0xa5764f), bark=kit.surface(0x634329,'walnut');
  for(const side of [-1,1]){
    const x=side*.769;
    const cap=kit.round(.17,.018,x,0,0,kit.surface(0xd5ac7e),log,.168,25);
    cap.rotation.z=Math.PI/2;
    for(const radius of [.050,.096,.135]){
      const ring=kit.ring(radius,.006,x+side*.012,.013,-.02,growthRing,log);
      ring.rotation.y=Math.PI/2;
      ring.scale.y=.89;
    }
  }
  for(let i=0;i<7;i++){
    const angle=i*Math.PI*2/7;
    kit.barrel([[-.75,Math.cos(angle)*.192,Math.sin(angle)*.192],
      [-.15,Math.cos(angle+.05)*.192,Math.sin(angle+.05)*.192],
      [.75,Math.cos(angle+.14)*.177,Math.sin(angle+.14)*.177]],.013,bark,log);
  }
  const bob=kit.sprite('cabin-bob',2.68,-2.21,FLOOR,.73);
  const photoSpot=kit.group(-.79,1.62,.27,bob);
  kit.photo(photoSpot,'See the original sunset photograph',[.38,.50,.46],[-.08,-.05,0]);
  const grip=new Three.Vector3(), release=new Three.Vector3(-2.21,2.99,.97);
  const coals=new Three.Vector3(.69,.659,-1.36);
  const flareMotion=t=>smooth(4.06,6.41,t);
  const fireTap=kit.prop('fire','Fan the fire into rays',kit.group(.75,1.24,-1.26),.75,'spark',[3.05,2.48,1.25],[-.44,.29,.12],flareMotion);
  const flame=kit.group(.75,.68,-1.26);
  const spark=new Three.PointLight(0xff9860,8,5.2,2);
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
  const tongues = [0xe57240,0xf5a450,0xe48642,0xffc975,0xffdb8c].map((color,i)=>{
    const curl=i%2===0 ? 1 : -1;
    const width=.50-i*.054, height=1.05+i%3*.28;
    const outline=new Three.Shape();
    outline.moveTo(-width*.32,0);
    outline.bezierCurveTo(-width*.93,height*.33,-width*.35,height*.66,curl*width*.30,height);
    outline.bezierCurveTo(curl*width*.12,height*.63,width*.65,height*.32,width*.54,height*.13);
    outline.bezierCurveTo(width*.38,-height*.015,-width*.11,-height*.013,-width*.32,0);
    const stock=new Three.ExtrudeGeometry(outline,{depth:.041,bevelEnabled:true,bevelThickness:.012,bevelSize:.012,bevelSegments:1,curveSegments:10});
    const paper=new Three.MeshStandardMaterial({color,map:kit.grain,emissive:color,emissiveIntensity:.58,roughness:.97});
    const tongue=kit.mesh(stock,paper,-.46+i*.205,0,.037+i*.087,flame);
    tongue.rotation.y=.21*curl;
    return tongue;
  });
  const embers=Array.from({length:11},(_,i)=>kit.ball(.032,.048,.031,0,0,0,new Three.MeshBasicMaterial({
    color:i%3===0?0xffa366:0xf6c773
  }),flame));
  if(walls) kit.entrance={
    duration:1650, carry:[.14,.60], fold:[.11,.51], cue:[.68,'drawer'],
    pose(amount) {
      const lift=smooth(.56,.95,amount), caught=smooth(.43,.93,amount);
      const slide=1-smooth(.43,.92,amount);
      walls.rear.position.set(0,-1.37*slide,-.75*slide);
      walls.left.position.set(-.19*slide,-1.71*slide,0);
      walls.right.position.x=1.15*slide;
      wallLogs.forEach((beam,i)=>{
        const roll=smooth(.32+i*.023,.68+i*.026,amount);
        const hung=1-roll;
        beam.visible=amount>.33+i*.017;
        beam.position.set(-4.03+(2.76+(i%3)*.29)*hung,
          .41+i*.31+(.16+(i%2)*.1)*Math.sin(roll*Math.PI)+.35*hung,
          -1.39-hung*(1.23+(i%2)*.34));
        beam.rotation.set(-.22*hung,(i%2===0?1:-1)*(.92+.066*i)*hung,3.6*hung);
      });
      hearth.position.set(.71,FLOOR-1.11*(1-lift),-1.32-.64*(1-lift));
      hearth.rotation.x=-.17*(1-lift);
      const heft=pulse(.71,.84,.89,1,amount);
      bob.position.y=FLOOR-.12*heft;
      bob.rotation.z=-.083*heft;
      bob.updateMatrix();
      grip.set(0,2.73,.24).applyMatrix4(bob.matrix);
      log.position.copy(grip);
      log.position.x+=3.92*(1-caught);
      log.position.y+=.68*Math.sin(Math.PI*caught)+.62*(1-caught);
      log.position.z+=1.62*(1-caught);
      log.rotation.set(.28*(1-caught),-.69*(1-caught),1.21*(1-caught)+bob.rotation.z);
    }
  };
  return(t,fx)=>{
    const released=Math.min(1,Math.max(0,(t-1.16)/1.36));
    const windup=pulse(.23,.77,.87,1.16,t);
    const follow=pulse(1.16,1.47,1.68,2.19,t);
    const impact=pulse(2.49,2.57,2.76,3.5,t);
    const ignite=Math.max(smooth(2.44,3.73,t),fx('fire'));
    const flare=fx('fire',flareMotion(t));
    fireTap.position.y=1.24+.57*flare;
    fireTap.position.z=-1.35+.43*flare;
    bob.rotation.z=.085*windup-.16*follow;
    bob.position.y=FLOOR-.12*windup+.095*follow;
    bob.updateMatrix();
    grip.set(0,2.73,.24).applyMatrix4(bob.matrix);
    log.position.copy(grip).lerp(release,Math.min(1,released*8)).lerp(coals,released);
    log.position.y+=4*released*(1-released)*1.02+.076*pulse(2.52,2.60,2.61,2.72,t);
    log.rotation.set(.23*Math.sin(released*Math.PI),.90*released,
      bob.rotation.z*(1-released)+.46*Math.sin(released*Math.PI));
    spark.intensity=2+ignite*8*(1+.10*Math.sin(t*8))+3*impact;
    embers.forEach((ember,i)=>{
      const flight=Math.max(0,(t-2.5-i*.018)*1.45);
      ember.visible=flight>0 && flight<1;
      const arc=4*flight*(1-flight);
      ember.position.set(Math.cos(i*2.4)*flight*.84,.12+arc*(.48+i*.076),Math.sin(i*2.4)*flight*.63);
      ember.scale.setScalar((1-flight*.8)*.99);
    });
    tongues.forEach((tongue,i)=>{
      tongue.visible=ignite>.06;
      tongue.rotation.z=Math.sin(t*6.7+i)*(.19+.17*fx('fire'))-.09;
      tongue.position.y=.010+.029*beat(t+i*.045,2.35,8.6,3.1);
      tongue.scale.y=(.68-(i%2)*.11+.12*beat(t+i*.054,2.4,8.6,4.2))*(.28+ignite*.72);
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
