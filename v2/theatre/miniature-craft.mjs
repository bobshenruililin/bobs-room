import { Three } from './kit.mjs';

export function randomFrom(seed) {
  return () => (seed = seed * 16807 % 2147483647) / 2147483647;
}

export function jitter(random, value, amount = .08) {
  return value * (1 + (random() * 2 - 1) * amount);
}

export function texture(width, height, paint) {
  const canvas = Object.assign(document.createElement('canvas'), { width, height });
  const map = new Three.CanvasTexture(canvas);
  paint(canvas.getContext('2d'), width, height);
  map.colorSpace = Three.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

export function crayon(kind = 'card') {
  const random = randomFrom(19621);
  return texture(384, 384, (p, w, h) => {
    p.fillStyle = kind === 'stone' ? '#dad2cc' : '#ecdfcc';
    p.fillRect(0, 0, w, h);
    if (kind === 'stone') {
      for (let i = 0; i < 780; i++) {
        p.fillStyle = ['#80675922', '#fff2dd45', '#57484e24'][i % 3];
        p.beginPath();
        p.ellipse(random()*w, random()*h, 2+random()*26, 1+random()*12, random()*3, 0, Math.PI*2);
        p.fill();
      }
    }
    const long = kind === 'bark' || kind === 'wood';
    for (let i = 0; i < (long ? 680 : 5900); i++) {
      const x = random()*w, y = random()*h;
      const d = long ? 14+random()*64 : .6+random()*9;
      p.strokeStyle = i%5===0 ? '#fff8ea8a' : i%3===0 ? '#4d282555' : '#a579605d';
      p.lineWidth = long ? 1+random()*3 : .4+random()*.8;
      p.beginPath();
      p.moveTo(x,y);
      if(kind==='bark')p.quadraticCurveTo(x+(random()-.5)*8,y+d*.52,x+(random()-.5)*9,y+d);
      else if(kind==='fabric')p.lineTo(x+(i%2 ? d : 0),y+(i%2 ? 0 : d));
      else p.lineTo(x+d,y-d*(long?.036:.29));
      p.stroke();
    }
    for (let i=0; i<950; i++){
      p.fillStyle=i%3?'#fff9ea88':'#51433a4d';
      p.fillRect(random()*w,random()*h,1+random(),1+random());
    }
    if(long){
      for (let i=0; i<6; i++){
        const x = random()*w, y = random()*h;
        for(let j=1;j<5;j++){
          p.strokeStyle='#63453362';p.lineWidth=1;
          p.beginPath();p.ellipse(x,y,kind==='bark'?j*1.7:j*6,kind==='bark'?j*6:j*1.7,0,0,Math.PI*2);p.stroke();
        }
      }
    }
  });
}

export function endGrain() {
  const random = randomFrom(179);
  return texture(192,192,(p,w,h)=>{
    p.fillStyle='#ffedcb';p.fillRect(0,0,w,h);
    p.fillStyle='#dca471';p.beginPath();p.arc(96,96,90,0,Math.PI*2);p.fill();
    p.fillStyle='#e9bd8b';p.beginPath();p.arc(96,96,83,0,Math.PI*2);p.fill();
    for(let ring=1;ring<10;ring++){
      p.strokeStyle=ring%2?'#8b573dba':'#9e6b4dab';
      p.lineWidth=ring%3===0?2.8:1.45;
      p.beginPath();
      for(let i=0;i<=56;i++){
        const angle=i*Math.PI/28;
        const radius=ring*8.3+1.7*Math.sin(angle*3+ring)+Math.sin(angle*7-ring*.4);
        const x=91+radius*Math.cos(angle), y=100+.91*radius*Math.sin(angle);
        if(i===0)p.moveTo(x,y);else p.lineTo(x,y);
      }
      p.stroke();
    }
    p.strokeStyle='#8d50398a';p.lineWidth=2.4;p.beginPath();
    p.moveTo(161,41);p.lineTo(143,60);p.lineTo(131,63);p.lineTo(125,76);p.stroke();
    for (let i=0;i<2100;i++){
      p.fillStyle=i%4?'#fff7d462':'#5a332150';
      p.fillRect(random()*192,random()*192,1.5,.9);
    }
  });
}

export function stock(map, color, extra = {}) {
  return new Three.MeshStandardMaterial({map,color,roughness:.93,...extra});
}

export function instances(geometry, material, parent, placements) {
  const mesh = new Three.InstancedMesh(geometry, material, placements.length);
  const object = new Three.Object3D();
  placements.forEach(({position, scale = [1,1,1], rotation = [0,0,0], quaternion, color}, i) => {
    object.position.fromArray(position);
    object.scale.fromArray(scale);
    if(quaternion)object.quaternion.copy(quaternion);
    else object.rotation.fromArray(rotation);
    object.updateMatrix();
    mesh.setMatrixAt(i,object.matrix);
    if(color!==undefined) mesh.setColorAt(i,new Three.Color(color));
  });
  mesh.castShadow = mesh.receiveShadow = true;
  mesh.computeBoundingSphere();
  parent.add(mesh);
  return mesh;
}

const up = new Three.Vector3(0,1,0);
const front = new Three.Vector3(0,0,1);

function timberParts({length,radius,positions,axis,random}) {
  const direction = new Three.Vector3(...axis).normalize();
  const cylinder = [], ends = [];
  for(const position of positions){
    const size=jitter(random,radius,.083);
    const width=jitter(random,length,.022);
    const center=new Three.Vector3(...position);
    const twist=new Three.Quaternion().setFromAxisAngle(up,random()*Math.PI*2);
    const quaternion=new Three.Quaternion().setFromUnitVectors(up,direction).multiply(twist);
    cylinder.push({position,quaternion,scale:[size,width,size],color:new Three.Color().setScalar(jitter(random,.91,.055))});
    for(const side of [-1,1]){
      const normal=direction.clone().multiplyScalar(side);
      const q=new Three.Quaternion().setFromUnitVectors(front,normal);
      q.multiply(new Three.Quaternion().setFromAxisAngle(front,random()*Math.PI*2));
      const edge=size*(side===1?.96:1);
      ends.push({position:center.clone().addScaledVector(normal,width/2+.006).toArray(),quaternion:q,scale:[edge,edge,1]});
    }
  }
  return { cylinder, ends };
}

function timberGeometry(bend=0) {
  const shape = new Three.CylinderGeometry(.96,1,1,18,6,true);
  const points=shape.attributes.position;
  for(let i=0;i<points.count;i++){
    const y=points.getY(i), taper=1+Math.sin(y*20)*.022;
    points.setXYZ(i,points.getX(i)*taper+(1-4*y*y)*bend,y,points.getZ(i)*taper);
  }
  shape.computeVertexNormals();
  return shape;
}

export function logWall(kit, {length, courses, radius=.22, overhang=.28, origin, axis, random, bark, rings, chinking, parent}) {
  const positions = Array.from({length:courses}, (_,i)=>[
    origin[0]+(random()-.5)*.12,origin[1]+i*radius*1.55,origin[2]+(random()-.5)*.034,
  ]);
  const parts=timberParts({length:length+overhang*2,radius,positions,axis,random});
  instances(timberGeometry(),bark,parent,parts.cylinder);
  instances(new Three.CircleGeometry(1,22),rings,parent,parts.ends);
  for(const [i,position] of positions.entries()){
    if(i===positions.length-1)break;
    const height=position[1]+radius*.78;
    kit.block(axis[0]?length:.23,.034,axis[0]?.23:length,position[0],height,position[2],chinking,parent,.01);
  }
}

export function timber({length,radius,random,bark,rings,parent,axis=[1,0,0],bend=0}) {
  const parts=timberParts({length,radius,positions:[[0,0,0]],axis,random});
  instances(timberGeometry(bend),bark,parent,parts.cylinder);
  instances(new Three.CircleGeometry(1,24),rings,parent,parts.ends);
}

export function stoneCourse({pieces, material, parent, random}) {
  // Round the corners toward a smaller core, keeping planar faces.
  const bevel = new Three.BoxGeometry(1,1,1,4,4,4);
  const position=bevel.attributes.position;
  const from=new Three.Vector3(), to=new Three.Vector3();
  for(let i=0;i<position.count;i++){
    from.fromBufferAttribute(position,i);
    to.copy(from).clampScalar(-.37,.37);
    from.sub(to).normalize().multiplyScalar(.13).add(to);
    position.setXYZ(i,from.x,from.y,from.z);
  }
  bevel.computeVertexNormals();
  instances(bevel,material,parent,pieces.map(({x,y,z,w,h,d,angle=0})=>({
    position:[x,y,z],scale:[jitter(random,w),jitter(random,h),jitter(random,d)],
    rotation:[(random()-.5)*.047,(random()-.5)*.044,angle+(random()-.5)*.07],
    color:new Three.Color().setHSL(.07+random()*.14,.05+random()*.11,.67+random()*.24),
  })));
}

export function books(kit, {count,length,x,y,z,random,parent}) {
  const palettes = [0xb9664a,0xc19b62,0x658a8d,0x526987,0x956071,0x726e43,0xc2af8b];
  const laid = [];
  const bindings = [], pages = [], bands = [];
  const step = length/count;
  for(let i=0;i<count;i++){
    const height=jitter(random,.49,.35), width=jitter(random,step*.81,.16);
    const lean=(random()-.5)*.17;
    const place=[x-length/2+step*(i+.5),y+height/2,z+(random()-.5)*.041];
    const color=palettes[Math.floor(random()*palettes.length)];
    const rotation=[0,0,lean];
    const book={position:place,scale:[width,height,.31],rotation,color};
    if(i%11===7){laid.push({position:[place[0],y+.052,z-.04],scale:[step*1.66,.092,.31],rotation:[0,0,0],color});continue;}
    bindings.push(book);
    pages.push({position:[place[0]+width*.075,place[1],place[2]-.015],scale:[width*.75,height*.94,.31],rotation,color:0xe2cfa9});
    bands.push({position:[place[0],place[1]+height*.18,place[2]+.161],scale:[width*.75,.018,.008],rotation,color:0xf8dbad});
  }
  const material=stock(kit.grain,0xffffff);
  for(const list of [bindings.concat(laid),pages,bands]) instances(new Three.BoxGeometry(),material,parent,list);
}

export function cardStand(kit, parent, width=.45, height=.53) {
  const shape=new Three.Shape();
  shape.moveTo(0,0);shape.lineTo(.39,0);shape.lineTo(.043,height);shape.closePath();
  const geometry=new Three.ExtrudeGeometry(shape,{depth:width,bevelEnabled:false});
  const side=kit.mesh(geometry,kit.surface(0xd3b38c),width/2,.011,-.035,parent);
  side.rotation.y=-Math.PI/2;
  return side;
}

export function cardCutout(kit,map,width,height,parent) {
  const face=new Three.MeshStandardMaterial({map,alphaTest:.45,side:Three.DoubleSide,roughness:.96,emissive:0xffe4be,emissiveMap:map,emissiveIntensity:.09});
  const edge=face.clone();
  edge.emissiveIntensity=0;
  edge.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.rgb=vec3(0.91,0.80,0.65);');
  };
  kit.surfacePlane(width,height,0,height/2,-.021,edge,parent);
  return kit.surfacePlane(width,height,0,height/2,.008,face,parent);
}

export function practical(parent, color, distance, y) {
  const light=new Three.PointLight(color,0,distance,2);
  light.position.y=y;
  parent.add(light);
  return (strength, time, still = false) => {
    light.intensity=strength*(still?1:1+.11*Math.sin(time*57)+.04*Math.sin(time*69.1));
  };
}

export function contactShadow(kit,{x,y,z,rx,rz,parent}) {
  const key='miniature-contact-shadow';
  if(!kit.maps.has(key))kit.maps.set(key,texture(64,64,(p,w,h)=>{
    const ink=p.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);
    ink.addColorStop(0,'#241820a0');ink.addColorStop(.5,'#2418205e');ink.addColorStop(1,'#24182000');
    p.fillStyle=ink;p.fillRect(0,0,w,h);
  }));
  const map=kit.maps.get(key);
  const material=new Three.MeshBasicMaterial({map,transparent:true,depthWrite:false,opacity:.7});
  const stamp=kit.surfacePlane(rx*2,rz*2,x,y+.013,z,material,parent);
  stamp.rotation.x=-Math.PI/2;
  stamp.castShadow=false;
  return stamp;
}

export function clutter(placements, area, random) {
  const [left,right,back,frontEdge]=area;
  const picked=[];
  for(const {radius, make} of placements){
    for(let attempt=0;attempt<24;attempt++){
      const x=left+(right-left)*random(), z=back+(frontEdge-back)*random();
      if(!picked.every(other=>Math.hypot(x-other.x,z-other.z)>radius+other.radius))continue;
      picked.push({x,z,radius});
      make(x,z,random()*Math.PI*2);
      break;
    }
  }
  return picked.length;
}
