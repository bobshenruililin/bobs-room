import { WIDTH, DEPTH, FLOOR } from './kit.mjs';

export function shell(kit, {
  wall, floor, trim, sky, open = false, window = false, planks = false, tile = false, movingWalls = false
}) {
  const first = kit.root.children.length;
  kit.block(WIDTH,.48,DEPTH,0,0,0,trim,undefined,.085);
  kit.block(WIDTH-.10,.044,DEPTH-.09,0,FLOOR-.022,0,floor);
  if (planks || tile) {
    const lines = kit.surface(tile ? 0x785f50 : 0x805438);
    for (let i=-5;i<=5;i++) kit.block(.017,.005,DEPTH-.13,i*.73,FLOOR+.002,0,lines);
    for (let i=-4;i<=4;i++) kit.block(WIDTH-.16,.005,.013,0,FLOOR+.003,i*.77,lines);
  }

  const rear = -DEPTH/2 + .12, left = -WIDTH/2 + .13, right = WIDTH/2 - .13;
  const walls = movingWalls ? {rear:kit.group(),left:kit.group(),right:kit.group()} : null;
  if (sky) {
    kit.block(WIDTH-.12,2.9,.055,0,1.8,rear-.22,sky,walls?.rear);
  }
  if (!open) {
    if (window) {
      kit.block(2.65,3.43,.21,-2.94,1.97,rear,wall,walls?.rear);
      kit.block(2.65,3.43,.21,2.94,1.97,rear,wall,walls?.rear);
      kit.block(3.37,.83,.21,0,.68,rear,wall,walls?.rear);
      kit.block(3.37,.63,.21,0,3.38,rear,wall,walls?.rear);
      kit.block(3.38,.11,.32,0,1.14,rear+.07,trim,walls?.rear);
      kit.block(.12,1.94,.16,0,2.1,rear+.05,trim,walls?.rear);
    } else {
      kit.block(WIDTH-.11,3.43,.24,0,1.97,rear,wall,walls?.rear,.025);
    }
    kit.block(.20,2.95,4.55,left,1.73,-1.28,wall,walls?.left,.035);
    kit.block(.21,2.38,1.92,right,1.45,-2.63,wall,walls?.right,.035);
    kit.block(.21,.27,2.10,right,.39,-.42,trim,walls?.right,.031);
    kit.block(.19,.16,3.8,left+.09,.39,-1.36,trim,walls?.left);
    kit.block(WIDTH-.26,.16,.16,0,.38,rear+.12,trim,walls?.rear);
  }
  kit.block(1.00,.033,.036,0,.070,DEPTH/2+.026,kit.surface(0xceb08b));
  kit.barrel([[-.47,.094,DEPTH/2+.04],[-.36,-.005,DEPTH/2+.17],[0,-.055,DEPTH/2+.21],[.36,-.005,DEPTH/2+.17],[.47,.094,DEPTH/2+.04]],.043,kit.surface(0xc69555,'',.48));
  kit.join(kit.root.children.slice(first));
  if (walls) Object.values(walls).forEach(wall=>kit.join(wall.children));
  return walls;
}

export function rail(kit, {x=0, z=-2.6, width=7.4, angle=0, material=kit.surface(0xb58855,'',.25)} = {}) {
  const group=kit.group(x,FLOOR,z);
  group.rotation.y=angle;
  for (let i=0;i<=6;i++) {
    kit.round(.047,.88,-width/2+i*width/6,.44,0,material,group);
  }
  for (const y of [.35,.82]) {
    const pipe=kit.round(.045,width,0,y,0,material,group);
    pipe.rotation.z=Math.PI/2;
  }
  kit.join(group.children);
  return group;
}

export function table(kit, {x=0,z=0,width=2,depth=1,height=1.0,wood=kit.surface(0x76503b,'walnut'),y=FLOOR}={}) {
  const group=kit.group(x,y,z);
  kit.block(width,.14,depth,0,height,0,wood,group,.06);
  for (const sx of [-1,1]) for (const sz of [-1,1]) {
    kit.block(.105,height,.105,sx*(width/2-.16),height/2,sz*(depth/2-.12),wood,group,.019);
  }
  kit.block(width-.24,.19,depth-.18,0,height-.14,0,wood,group);
  kit.join(group.children);
  return group;
}

export function chair(kit, x, z, facing, cloth, wood, {width=1.05, depth=.92, height=1.12}={}) {
  const group = kit.group(x,FLOOR,z);
  group.rotation.y=facing;
  kit.block(width,.25,depth,0,.48,0,cloth,group,.19);
  kit.block(width,.73,.20,0,.85,-depth/2+.12,cloth,group,.09).rotation.x=-.10;
  for (const sx of [-1,1]) for (const sz of [-1,1]) {
    kit.block(.10,.42,.12,sx*(width/2-.12),.21,sz*(depth/2-.12),wood,group,.025);
  }
  kit.join(group.children);
  return group;
}

export function lamp(kit, x,y,z, metal, shade, {height=1.36, parent}={}) {
  const group=kit.group(x,y,z,parent);
  kit.round(.23,.08,0,.04,0,metal,group);
  kit.barrel([[0,.06,0],[0,height*.58,0],[.05,height-.12,0],[.23,height,0]],.035,metal,group);
  kit.round(.32,.34,.35,height-.09,0,shade,group,.17).rotation.z=.17;
  kit.ball(.13,.052,.13,.35,height-.26,0,kit.surface(0xffd38c),group);
  return group;
}

export function hingedBook(kit, {parent, x, y, z, cloth, coverLabel, leftLabel, rightLabel}) {
  const book=kit.group(x,y,z,parent);
  const cover=kit.group(-.55,.147,0,book);
  kit.block(1.14,.047,.78,0,.006,0,cloth,book,.018);
  kit.block(1.04,.11,.71,.018,.070,0,kit.surface(0xe5d3ad),book,.015);
  kit.block(.061,.158,.777,-.542,.066,0,cloth,book,.019);
  kit.block(1.14,.046,.78,.55,.014,0,cloth,cover,.016);
  const front=kit.sign(coverLabel,.80,.435,.55,.041,0,{parent:cover,background:'#e0bf91',size:62});
  const left=kit.sign(leftLabel,.94,.64,.55,-.012,0,{parent:cover,background:'#efe1c2',size:51});
  const right=kit.sign(rightLabel,.99,.64,.021,.129,0,{parent:book,background:'#efe1c2',size:49});
  front.rotation.x=right.rotation.x=-Math.PI/2;
  left.rotation.x=Math.PI/2;
  left.rotation.z=Math.PI;
  return {book, cover};
}

export function shelves(kit, x,z, width, levels, wood, colors, facing = 0) {
  const group=kit.group(x,FLOOR,z);
  group.rotation.y=facing;
  const height=.79*levels+.17;
  for (const edge of [-width/2,width/2]) kit.block(.12,height,.43,edge,height/2,0,wood,group,.018);
  kit.block(width,height,.055,0,height/2,-.20,wood,group);
  for (let level=0;level<=levels;level++) {
    const y=level*.79+.08;
    kit.block(width+.13,.08,.48,0,y,0,wood,group,.015);
    if (level===levels) break;
    for (let i=0;i<Math.floor(width/.22);i++) {
      if ((i+2*level)%9===7) continue;
      const spine=.17+((i*3+level)%4)*.012;
      const bookHeight=.41+((i*7+level)%5)*.040;
      const book=kit.block(spine,bookHeight,.26,-width/2+.16+i*.218,y+.04+bookHeight/2,.015,colors[(i+level*2)%colors.length],group,.013);
      if ((i+level)%7===2) book.rotation.z=.095;
    }
  }
  kit.join(group.children);
  return group;
}

export function seatBack(kit, x, z, width, cloth, rim, facing=0) {
  const group = chair(kit,x,z,facing,cloth,rim,{width,depth:1.02});
  for (let i=1;i<Math.floor(width/.69);i++) {
    kit.block(.026,.79,.07,-width/2+i*.69,.88,-.27,rim,group,.010);
  }
  for (const side of [-1,1]) {
    const a=side*(width/2-.08);
    kit.barrel([[a,.84,-.36],[a,.79,.38],[a,.44,.42]],.047,rim,group);
  }
  return group;
}
