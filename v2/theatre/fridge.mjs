import { FLOOR, Three } from './kit.mjs';

// A separate case, interior, and hinged enamel door. All three are editable
// meshes, and the same door is articulated in the WebGL play and the GLB.
export function buildFridge(kit, {x=0,y=FLOOR,z=0}={}) {
  const cabinet=kit.group(x,y,z);
  cabinet.name='Museum fridge';
  const width=1.86, height=2.91, depth=1.45;
  const enamel=kit.surface(0xd8d3c3,'glaze');
  const liner=kit.surface(0xe4dbc9,'glaze');
  const shadow=kit.surface(0x777b71,'',.16);
  const alloy=kit.surface(0xb7b6ab,'',.55);
  const ivory=kit.surface(0xf0ded4,'');
  const seal=kit.surface(0x68776e,'');
  const milk=kit.surface(0xe6d6a6);
  const glass=new Three.MeshStandardMaterial({color:0xa7c1ae,roughness:.23,transparent:true,opacity:.47,side:Three.DoubleSide});

  const shell=kit.group(0,0,0,cabinet);
  shell.name='Enamel case';
  kit.block(width,.16,depth,0,height-.08,0,enamel,shell,.055);
  kit.block(width,.20,depth,0,.12,0,enamel,shell,.055);
  kit.block(width-.05,height-.16,.13,0,height/2,-depth/2+.052,enamel,shell,.024);
  for(const side of [-1,1]){
    kit.block(.151,height-.12,depth,side*(width/2-.075),height/2,0,enamel,shell,.043);
    kit.block(.064,height-.35,.09,side*(width/2-.139),height/2,depth/2-.056,alloy,shell,.015);
    kit.block(.26,.118,.34,side*.66,.051,.43,shadow,shell,.027);
    for(const level of [.60,1.27,2.03]){
      kit.block(.062,.042,1.01,side*.79,level,-.04,liner,shell);
    }
  }
  kit.join(shell.children);

  const interior=kit.group(0,0,0,cabinet);
  interior.name='Interior shelves';
  kit.block(width-.29,height-.30,.05,0,height/2,-.594,liner,interior,.014);
  for(const level of [.66,1.31,2.08]){
    const plate=kit.block(1.52,.043,1.14,0,level,-.008,glass,interior,.008);
    plate.castShadow=false;
    kit.block(1.59,.083,.085,0,level,.566,ivory,interior,.012);
    kit.block(1.51,.014,.035,0,level+.019,.614,alloy,interior);
  }
  kit.block(1.42,.29,.77,0,.42,.187,kit.surface(0xb5c4b3,'glaze'),interior,.047);
  kit.block(1.28,.063,.034,0,.51,.588,ivory,interior,.006);
  for(let i=0;i<8;i++){
    kit.block(.052,.165,.019,-.29+i*.081,2.51,-.556,shadow,interior,.004);
  }
  kit.block(.84,.070,.31,0,2.69,-.25,ivory,interior,.016);
  const foleyGlow=new Three.PointLight(0xffe9c6,0,3.1,1.8);
  foleyGlow.position.set(0,2.48,.27);
  cabinet.add(foleyGlow);

  const coloured=[0xc4a980,0x6c8a76,0xb77962,0xc6bd9b];
  for(let i=0;i<4;i++){
    const pos=-.52+i*.29;
    kit.round(.088,.24,pos,.805,-.02,kit.surface(coloured[i],'glaze'),interior,.081,12);
    kit.round(.084,.039,pos,.946,-.02,ivory,interior,.087,12);
  }
  for(const [x,z,tint] of [[-.57,-.30,0xb8ad91],[.42,-.20,0xa97759],[.66,-.28,0xadb18e]]){
    kit.block(.24,.32,.24,x,1.515,z,kit.surface(tint,'plywood'),interior,.016);
    kit.block(.181,.102,.013,x,1.563,z+.126,milk,interior,.006);
    kit.block(.125,.019,.017,x,1.58,z+.135,shadow,interior);
  }
  kit.join(interior.children.filter(child=>child.material!==glass));

  const door=kit.group(width/2-.073,.126,depth/2+.017,cabinet);
  door.name='Fridge door hinge';
  const center=-(width-.146)/2, doorHeight=height-.16;
  kit.block(width-.031,doorHeight,.146,center,doorHeight/2,0,enamel,door,.052);
  kit.block(width-.17,doorHeight-.14,.086,center,doorHeight/2,-.098,seal,door,.024);
  kit.block(width-.245,doorHeight-.22,.078,center,doorHeight/2,-.154,liner,door,.018);
  kit.block(width-.19,.028,.053,center,1.99,.089,alloy,door,.010);
  kit.block(.23,.075,.03,center+.31,2.48,.086,alloy,door,.009);
  kit.barrel([[-1.47,1.16,.08],[-1.47,1.21,.159],[-1.47,1.71,.159],[-1.47,1.77,.08]],.038,alloy,door);
  for(const h of [.54,1.17,1.75]){
    kit.block(1.43,.08,.29,center,h,-.28,ivory,door,.017);
    kit.block(1.34,.12,.041,center,h+.132,-.403,alloy,door,.009);
    for (const shift of [-.71,.71]) kit.block(.055,.207,.29,center+shift,h+.088,-.276,ivory,door,.011);
  }
  for(const [shift,level,tint] of [[-.44,.54,0xb9825c],[-.08,.54,0x8b976d],[.35,.54,0xc3b884],[.37,1.17,0x7b8a77]]){
    const x=center+shift;
    kit.round(.087,.279,x,level+.193,-.302,kit.surface(tint,'glaze'),door,.068,12);
    kit.round(.058,.046,x,level+.353,-.302,ivory,door,.056,12);
  }
  kit.join(door.children);
  return {cabinet,door,light:foleyGlow};
}
