import { Three } from './kit.mjs';

function foldedLobe(kit, parent, material, {x, y, z, width, height, depth, phase}) {
  const geometry = new Three.SphereGeometry(1, 72, 48);
  const position = geometry.attributes.position;
  const colors = new Float32Array(position.count * 3);
  const ridge = new Three.Color(0xe4a49b);
  const fold = new Three.Color(0xa75e67);
  const point = new Three.Vector3(), color = new Three.Color();
  for (let i=0; i<position.count; i++) {
    point.fromBufferAttribute(position,i);
    const {x:u, y:v, z:w} = point;
    // A narrow groove follows each irregular fold across the dome.
    const furrow = 23*w + 9*v + 4*Math.sin(u*4.6 + v*3.1 + phase)
      + 1.75*Math.sin(v*7.8 - w*4 + phase);
    const branching = 14*u - 9*v + 1.7*Math.sin(w*7.2 + phase);
    const crease = Math.pow(.5+.5*Math.cos(furrow),9);
    const branch = Math.pow(.5+.5*Math.cos(branching),11) * (.38+.62*Math.sin(w*8)**2);
    const groove = Math.max(crease,branch*.72);
    const skin = 1-.118*groove + .027*Math.sin(u*7+phase)*Math.cos(w*8+v*6);
    const midline = .026-Math.abs(x);
    const lobeX = Math.sign(x)*Math.max(midline,Math.sign(x)*u*width*skin);
    position.setXYZ(i,lobeX,v*height*skin,w*depth*skin);
    color.copy(ridge).lerp(fold,groove*.68).toArray(colors,i*3);
  }
  geometry.setAttribute('color', new Three.BufferAttribute(colors,3));
  geometry.computeVertexNormals();
  return kit.mesh(geometry,material,x,y,z,parent);
}

export function buildBrain(kit, x, y, z, parent) {
  const support = kit.group(x,y,z,parent);
  const walnut = kit.surface(0x835b4a,'walnut'), brass = kit.surface(0xbc9867,'',.43);
  kit.round(.62,.096,0,.05,0,walnut,support,.59,36);
  kit.round(.56,.055,0,.12,0,brass,support,.52,36);
  kit.round(.105,.35,0,.255,0,brass,support,.063,20);
  const brain = kit.group(0,.73,.025,support);
  const tissue = new Three.MeshStandardMaterial({vertexColors:true,map:kit.grain,roughness:.89});
  for (const side of [-1,1]) {
    foldedLobe(kit,brain,tissue,{x:side*.35,y:.05,z:.042,width:.425,height:.487,depth:.692,phase:side*.79});
    foldedLobe(kit,brain,tissue,{x:side*.211,y:-.305,z:-.285,width:.217,height:.247,depth:.286,phase:side*1.7});
  }
  kit.barrel([[0,-.29,-.27],[0,-.40,-.205],[0,-.53,-.15]],.102,kit.surface(0xc78c80),brain);
  return {support,brain};
}
