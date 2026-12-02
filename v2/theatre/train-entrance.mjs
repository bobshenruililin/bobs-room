import { FLOOR, Three, pulse, smooth } from './kit.mjs';

export function trainEntrance(kit, interior) {
  const alloy=kit.surface(0xd3dbd9,'glaze',.32);
  const steel=kit.surface(0x9aa9ae,'glaze',.37);
  const graphite=kit.surface(0x4e595c,'',.24);
  const blue=kit.surface(0x396c84,'glaze',.19);
  const brakeRed=kit.surface(0xb55a49,'glaze',.17);
  const rubber=kit.surface(0x454749,'asphalt');
  const window=new Three.MeshPhysicalMaterial({color:0x527d87,metalness:.25,roughness:.19,clearcoat:.54});
  const lit=new Three.MeshBasicMaterial({color:0xffe4a4});
  const car=kit.group();
  const track=kit.group(0,-.43,-.02);
  const width=8.10, depth=4.92;
  const frontZ=depth*.5;
  const chassis=kit.group(0,0,0,car);
  kit.block(width,.32,depth+.14,0,.23,0,rubber,chassis,.06);
  kit.block(width+.04,.13,depth+.16,0,.41,0,steel,chassis,.025);
  for(const x of [-2.84,2.84]) {
    kit.block(1.51,.36,3.4,x,.14,0,graphite,chassis,.065);
    for(const wheelX of [x-.39,x+.39]) for(const z of [-1.52,1.52]){
      const wheel=kit.round(.29,.19,wheelX,-.013,z,rubber,chassis,.27,16);
      wheel.rotation.x=Math.PI/2;
      const hub=kit.round(.096,.06,wheelX,-.013,z+Math.sign(z)*.11,steel,chassis,.091,10);
      hub.rotation.x=Math.PI/2;
    }
  }
  for(const z of [-1.52,1.52]) {
    kit.block(11.4,.079,.117,.50,.12,z,steel,track,.022);
    kit.block(11.4,.031,.053,.50,.170,z,alloy,track,.006);
  }
  for(let i=0; i<19; i++) kit.block(.24,.073,3.68,-4.91+.60*i,0,0,rubber,track,.02);
  kit.join(track.children);

  function side(z) {
    const wall=kit.group(0,.34,z,car);
    const face=Math.sign(z);
    kit.block(width,.90,.197,0,.49,0,alloy,wall,.044);
    kit.block(width,.23,.122,0,.71,face*.125,blue,wall,.021);
    kit.block(width,.61,.19,0,2.72,0,steel,wall,.047);
    kit.block(width,.031,.105,0,2.49,face*.093,alloy,wall,.008);
    kit.block(width,.041,.048,0,2.575,face*.108,brakeRed,wall,.010);
    if(face>0) kit.sign('EAST RAIL',1.23,.23,-2.81,2.747,.108,
      {ink:'#f4dec2',background:'#3c6173',parent:wall,size:75});
    for (let i=0; i<8; i++) {
      const x=-3.55+i*1.015;
      kit.block(.91,1.49,.145,x,1.77,.012,alloy,wall,.034);
      kit.block(.70,.91,.101,x,1.83,face*.096,graphite,wall,.030);
      kit.block(.62,.81,.067,x,1.85,face*.141,window,wall,.022);
      kit.block(.62,.029,.039,x,2.12,face*.177,steel,wall,.008);
      if(i===3 || i===4){
        kit.block(.73,.54,.124,x,.52,face*.053,alloy,wall,.02);
        kit.block(.033,1.47,.035,x+(i===3?.49:-.49),1.62,face*.110,graphite,wall,.008);
        kit.block(.094,.030,.031,x+(i===3?.21:-.21),1.21,face*.148,graphite,wall,.005);
        kit.ball(.031,.031,.020,x,2.446,face*.109,lit,wall);
      }
    }
    kit.join(wall.children);
    return wall;
  }
  const near=side(frontZ), far=side(-frontZ);
  const cabs=[-1,1].map(direction=>{
    const cab=kit.group(direction*width/2,.42,0,car);
    cab.rotation.y=direction>0 ? Math.PI : 0;
    kit.block(.23,2.80,depth,.04,1.38,0,alloy,cab,.045);
    kit.block(.249,1.38,depth-.23,-.095,1.78,0,graphite,cab,.036);
    kit.block(.063,.212,depth-.24,-.239,.74,0,brakeRed,cab,.020);
    for(const z of [-.85,.85]){
      kit.block(.074,.91,1.43,-.237,1.92,z,window,cab,.028);
      kit.block(.093,.17,.49,-.24,.57,z*1.75,blue,cab,.034);
      const head=kit.round(.093,.088,-.326,.59,z*1.75,direction<0?lit:brakeRed,cab,.093,14);
      head.rotation.z=Math.PI/2;
    }
    kit.block(.062,.26,.721,-.269,2.63,0,graphite,cab,.013);
    kit.block(.013,.086,.42,-.306,2.639,0,lit,cab,.008);
    kit.barrel([[-.27,.20,-.56],[-.33,.13,-.30],[-.33,.13,.30],[-.27,.20,.56]],.042,rubber,cab);
    kit.join(cab.children);
    return cab;
  });

  const roof=kit.group(0,3.23,-frontZ,car);
  const lid=kit.group(0,0,depth*.51,roof);
  kit.block(width+.19,.16,depth*.52,0,.01,depth*.25,steel,roof,.043);
  kit.block(width+.19,.16,depth*.53,0,.01,depth*.25,alloy,lid,.043);
  for(const x of [-2.3,0,2.3]){
    kit.block(.74,.13,1.26,x,.147,depth*.30,graphite,roof,.04);
    for(let i=0;i<6;i++) kit.block(.51,.018,.032,x,.216,depth*.30-.47+i*.19,steel,roof,.005);
  }
  kit.join(roof.children);
  return {
    duration:1740,
    carry:[.13,.56],
    fold:[.085,.46],
    cue:[.25,'rails'],
    pose(amount) {
      const rollProgress=Three.MathUtils.clamp((amount-.23)/.50,0,1);
      const roll=1-Math.pow(1-rollProgress,2.36);
      const unfold=smooth(.64,.961,amount);
      const lower=smooth(.82,.983,amount);
      const flight=pulse(.23,.42,.51,.73,amount);
      const railFade=smooth(.78,.975,amount);
      car.visible=amount>=.235 && amount<.987;
      car.position.set((1-roll)*9.65,FLOOR*.10*Math.sin(roll*20)*flight,0);
      car.rotation.z=.023*Math.sin(roll*8)*flight;
      track.visible=car.visible && railFade<.995;
      track.position.y=-.39-.55*railFade;
      track.scale.y=1-.98*railFade;
      chassis.visible=lower<.99;
      chassis.scale.y=1-.94*lower;
      chassis.position.y=-.36*lower;
      interior.visible=amount>=.58;
      interior.position.x=car.position.x;
      near.rotation.x=1.55*unfold;
      near.position.y=.34-.66*lower;
      near.position.z=frontZ-.69*lower;
      near.scale.y=1-.90*lower;
      far.rotation.x=-1.22*unfold;
      far.position.y=.34-.55*lower;
      far.scale.y=1-.93*lower;
      cabs.forEach((cab,i)=>{
        cab.rotation.z=1.41*unfold;
        cab.scale.y=1-.95*lower;
        cab.position.x=(i===0?-1:1)*(width/2-.62*lower);
      });
      roof.rotation.x=-.95*unfold;
      lid.rotation.x=-2.13*unfold;
      roof.scale.z=1-.98*lower;
      roof.position.y=3.23-2.58*lower;
      roof.visible=lower<.985;
    }
  };
}
