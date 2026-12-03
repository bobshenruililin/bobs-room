import { DEPTH, Three, WIDTH, smooth } from './kit.mjs';

export function buildDrawer(kit, aspect, image, paper = false) {
  const height=WIDTH/aspect;
  const wood=paper?kit.surface(0xa26247):kit.surface(0xa4886a,'walnut');
  const edge=paper?kit.surface(0xf1ddba):kit.surface(0xc7a47d,'plywood');
  const brass=kit.surface(0xbfa479,'',.36);
  const runner=kit.surface(0x746d61,'',.45);
  const base=kit.group();
  const bottom=-height/2;
  kit.block(WIDTH,.14,DEPTH,0,bottom+.07,0,wood,base,.028);

  // The vertical rows of the painting share one texture and fold at the seams.
  const hingeDepth=DEPTH/2+.034;
  const front=kit.group(0,bottom,hingeDepth,base);
  const strips=[front];
  const stripHeight=height/3;
  strips.push(kit.group(0,stripHeight,0,front));
  strips.push(kit.group(0,stripHeight,0,strips[1]));
  const texture=image ? new Three.CanvasTexture(image) : null;
  if(texture) texture.colorSpace=Three.SRGBColorSpace;
  const printed=texture && new Three.MeshBasicMaterial({map:texture,toneMapped:false,side:Three.DoubleSide});
  strips.forEach((hinge,index)=>{
    kit.block(WIDTH,stripHeight,.105,0,stripHeight/2,-.056,edge,hinge,.021);
    if(printed){
      const paper=kit.surfacePlane(WIDTH,stripHeight,0,stripHeight/2,.002,printed,hinge);
      const uv=paper.geometry.attributes.uv;
      for(let vertex=0;vertex<uv.count;vertex++) uv.setY(vertex,(uv.getY(vertex)+index)/3);
    }
  });

  const sides=[-1,1].map(side=>{
    const panel=kit.group(side*(WIDTH/2-.072),bottom+.11,0,base);
    kit.block(.128,height-.22,DEPTH-.12,0,(height-.22)/2,0,wood,panel,.026);
    kit.block(.155,.14,DEPTH-.08,0,height-.24,0,edge,panel,.024);
    for (const y of [.34,.56]){
      kit.block(.044,.117,DEPTH-.58,side*.075,y,.03,runner,panel,.018);
      kit.block(.057,.037,DEPTH-.80,side*.081,y+.029,.02,brass,panel,.007);
    }
    for (const z of [-2.82,2.69]){
      kit.ball(.047,.048,.048,side*.103,.45,z,brass,panel);
    }
    return panel;
  });

  const back=kit.group(0,bottom+.12,-DEPTH/2+.065,base);
  kit.block(WIDTH-.20,height-.22,.115,0,(height-.22)/2,0,wood,back,.023);
  const lid=kit.group(0,height-.12,0,back);
  kit.block(WIDTH,.104,DEPTH/2,0,0,DEPTH/4,edge,lid,.03);
  const leaf=kit.group(0,0,DEPTH/2-.03,lid);
  kit.block(WIDTH,.104,DEPTH/2,0,0,DEPTH/4,wood,leaf,.03);
  for(const x of [-WIDTH*.35,WIDTH*.35]) kit.block(.29,.082,.18,x,.035,.09,brass,leaf,.016);

  return {
    height, hingeDepth,
    fold(value, elevation) {
      base.visible=value<.98;
      const stowed=smooth(.70,1,value);
      base.scale.y=1-.98*stowed;
      base.position.y=elevation-bottom*base.scale.y-.15*stowed;
      front.rotation.x=1.45*smooth(.02,.70,value)+1.06*stowed;
      strips[1].rotation.x=-2.83*smooth(.12,.93,value);
      strips[2].rotation.x=2.60*smooth(.18,.98,value);
      sides.forEach((panel,index)=>{panel.rotation.z=(index?1:-1)*1.54*smooth(.25,.97,value);});
      back.rotation.x=-1.53*smooth(.49,.97,value);
      lid.rotation.x=-1.68*smooth(0,.58,value);
      leaf.rotation.x=2.75*smooth(.08,.80,value);
    }
  };
}
