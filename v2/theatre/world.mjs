import { Three, Kit, WIDTH, DEPTH, smooth, pulse } from './kit.mjs';
import { plays } from './plays.mjs';
import { castArt } from './art/cast.mjs';

const SCREEN_UNIT = 86;
const OPEN_MS = 1120;
const CLOSE_MS = 580;
const clamp = Three.MathUtils.clamp;
const lerp = Three.MathUtils.lerp;

function makeDrawer(kit, aspect, image) {
  const height=WIDTH/aspect;
  const wood=kit.surface(0xa68869,'walnut');
  const base=kit.group(0,0,0);
  const door=kit.group(0,-height/2,DEPTH/2+.022,base);
  kit.block(WIDTH,.13,DEPTH,0,-height/2+.065,0,wood,base,.034);
  kit.block(WIDTH,height,.095,0,height/2,-.052,wood,door,.031);
  let front;
  if(image){
    const map=new Three.CanvasTexture(image);
    map.colorSpace=Three.SRGBColorSpace;
    front=kit.surfacePlane(WIDTH,height,0,height/2,.005,new Three.MeshBasicMaterial({map,toneMapped:false}),door);
  }
  for (const edge of [-WIDTH/2+.05,WIDTH/2-.05]) {
    kit.block(.10,height-.06,DEPTH-.13,edge,0,0,wood,base,.031);
  }
  kit.block(WIDTH-.08,height-.06,.12,0,0,-DEPTH/2,wood,base,.035);
  const lid=kit.group(0,height/2,-DEPTH/2,base);
  kit.block(WIDTH,.102,DEPTH/2,0,.05,DEPTH/4,wood,lid,.035);
  const leaf=kit.group(0,.02,DEPTH/2,lid);
  kit.block(WIDTH,.102,DEPTH/2,0,.032,DEPTH/4,wood,leaf,.035);
  for (const x of [-WIDTH*.38,WIDTH*.38]){
    kit.block(.27,.033,.22,x,.052,.18,kit.surface(0xae9368,'',.34),lid,.018);
  }
  return {base,door,lid,leaf,height,front};
}

function viewport(host) {
  const rect=host.getBoundingClientRect();
  return {width:rect.width,height:rect.height,x:rect.x,y:rect.y};
}
function screenToWorld(rect, view) {
  return new Three.Vector3(
    (rect.left+rect.width/2-view.x-view.width/2)/SCREEN_UNIT,
    (view.y+view.height/2-rect.top-rect.height/2)/SCREEN_UNIT,0
  );
}

export function makeWorld({id, host, stage, source, face, still, onState, onLine, onSound, onPoke, onMarkers, onLost}) {
  const play=plays[id];
  const renderer = new Three.WebGLRenderer({alpha:true,antialias:true,powerPreference:'high-performance'});
  renderer.setClearColor(0x000000,0);
  const gl=renderer.getContext();
  const vendor=gl.getExtension('WEBGL_debug_renderer_info');
  const software=vendor && /swiftshader|llvmpipe|software/i.test(gl.getParameter(vendor.UNMASKED_RENDERER_WEBGL));
  const pixelCap=innerWidth<600?1.4:1.6;
  renderer.setPixelRatio(Math.min(devicePixelRatio,navigator.connection?.saveData?1:software?.90:pixelCap));
  renderer.outputColorSpace=Three.SRGBColorSpace;
  renderer.toneMapping=Three.ACESFilmicToneMapping;
  renderer.toneMappingExposure=1.25;
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=Three.PCFShadowMap;
  renderer.shadowMap.autoUpdate=false;
  renderer.domElement.setAttribute('aria-hidden','true');

  const scene=new Three.Scene();
  const camera=new Three.OrthographicCamera(-10,10,6,-6,.05,80);
  camera.position.set(0,0,28);
  const sceneFit=new Three.Box3(new Three.Vector3(-4.38,-1.96,-3.80),new Three.Vector3(4.38,2.1,3.80));
  const rotationMatrix=new Three.Matrix4();
  const area=new Three.Vector3();
  const baseline=new Three.Euler(.35,-.375,.013,'XYZ');
  const openPose=new Three.Vector3(), homePose=new Three.Vector3(), pointer=new Three.Vector2();
  const rays=new Three.Raycaster();
  const target = new Three.Group(); scene.add(target);
  const marker = new Three.Vector3();
  const light=new Three.DirectionalLight(0xffe1b8,2.48);
  light.position.set(-6,11,7);
  light.castShadow=true;
  const shadowSize=software||innerWidth<600?640:1024;
  light.shadow.mapSize.set(shadowSize,shadowSize);
  light.shadow.radius=2;
  light.shadow.normalBias=.019;
  light.shadow.bias=-.00045;
  light.shadow.camera.left=light.shadow.camera.bottom=-9;
  light.shadow.camera.right=light.shadow.camera.top=9;
  light.shadow.camera.far=35;
  scene.add(light,new Three.HemisphereLight(0xf8ebdc,0x7f6a84,2.06));
  const rim=new Three.DirectionalLight(0xd8d6ff,.62);
  rim.position.set(4,5,-6); scene.add(rim);
  const kit=new Kit(castArt,renderer.capabilities.getMaxAnisotropy(),refresh);
  kit.still=still;
  const animate=play.make(kit);
  kit.root.position.y=-1.69;
  target.add(kit.root);
  const closedKit=new Kit({},renderer.capabilities.getMaxAnisotropy(),refresh);
  const startRect=source();
  const drawer=makeDrawer(closedKit,Math.max(.7,startRect.width/startRect.height),face);
  target.add(closedKit.root);

  const hits = [...kit.effects.values()].map(effect=>{
    const box = new Three.Mesh(new Three.BoxGeometry(...effect.size),new Three.MeshBasicMaterial());
    box.visible=false;
    box.position.fromArray(effect.offset);
    effect.node.add(box);
    box.userData.prop=effect.id;
    return box;
  });
  const activeEffects=new Map();
  const switches=new Map();
  let handle=0, dead=false, begun=false, close=null;
  let openSince=performance.now(), playSince=null, playTime=still?play.duration:0;
  let closeSince=null, amount=0, selectedCue=-1, hover=null, playing=!still;
  let view, scaleTo, scaleFrom, scaleClosed, turns=0, tilt=0, lookX=0, lookY=0, shownYaw=0, shownPitch=0;
  let press=null, mutedVisually=false, drawNumber=0;
  host.append(renderer.domElement);
  const c=renderer.domElement;
  const listeners=new AbortController();
  const listen=(element,type,listener)=>element.addEventListener(type,listener,{signal:listeners.signal});

  function resize() {
    view=viewport(host);
    renderer.setSize(view.width,view.height,false);
    camera.left=-view.width/2/SCREEN_UNIT;
    camera.right=-camera.left;
    camera.top=view.height/2/SCREEN_UNIT;
    camera.bottom=-camera.top;
    camera.updateProjectionMatrix();
    const region=stage.getBoundingClientRect();
    const dock=source();
    openPose.copy(screenToWorld(region,view));
    homePose.copy(screenToWorld(dock,view));
    rotationMatrix.makeRotationFromEuler(baseline);
    const framing=sceneFit.clone().applyMatrix4(rotationMatrix);
    framing.getSize(area);
    scaleTo=Math.min(region.width/area.x,region.height/area.y)/SCREEN_UNIT*.948;
    const centre=framing.getCenter(new Three.Vector3());
    openPose.addScaledVector(centre,-scaleTo);
    scaleFrom=dock.width/WIDTH/SCREEN_UNIT;
    new Three.Box3(
      new Three.Vector3(-WIDTH/2,-drawer.height/2,-DEPTH/2),
      new Three.Vector3(WIDTH/2,drawer.height/2+1.5,DEPTH/2)
    ).applyMatrix4(rotationMatrix).getSize(area);
    scaleClosed=Math.min(region.width/area.x,region.height/area.y)/SCREEN_UNIT*.86;
    refresh();
  }

  function refresh() {
    if(!dead && !handle) handle=requestAnimationFrame(frame);
  }

  function begin() {
    if(begun) return;
    begun=true;
    playSince=performance.now();
    onState('open');
  }

  function switchPosition(state, now) {
    const progress=still ? 1 : smooth(0,state.duration,now-state.started);
    return lerp(state.from,state.to,progress);
  }

  function frame(now) {
    handle=0;
    if(dead) return;
    if(closeSince===null){
      amount=still?1:clamp((now-openSince)/OPEN_MS,0,1);
      if(amount===1) begin();
    }else{
      amount=still?0:close.start*(1-clamp((now-closeSince)/CLOSE_MS,0,1));
      if(amount===0){ const done=close.done; destroy(); done(); return; }
    }

    const pull=smooth(0,.69,amount), fold=smooth(.53,.98,amount);
    const pivot=smooth(.06,.83,amount);
    const drift=closeSince===null&&begun&&!still;
    const nextYaw=drift ? clamp(turns+lookX,-.43,.34) : 0;
    const nextPitch=drift ? clamp(tilt+lookY,-.17,.19) : 0;
    shownYaw=lerp(shownYaw,nextYaw,.106);
    shownPitch=lerp(shownPitch,nextPitch,.108);

    target.position.copy(homePose).lerp(openPose,pull);
    target.position.y += scaleTo*.22*Math.sin(Math.PI*pivot);
    target.position.z = 2.4*Math.sin(Math.PI*pull);
    const unfoldedScale=lerp(Math.min(scaleTo,scaleClosed),scaleTo,smooth(.54,.99,amount));
    target.scale.setScalar(lerp(scaleFrom,unfoldedScale,pull)*(1+.055*Math.sin(Math.PI*pull)));
    target.rotation.set(
      baseline.x*pivot+shownPitch,
      baseline.y*pivot+shownYaw,
      baseline.z*pivot,
      'XYZ'
    );
    drawer.base.visible=amount<.88;
    drawer.lid.rotation.x=-fold*1.13;
    drawer.leaf.rotation.x=fold*2.46;
    drawer.door.rotation.x=fold*1.52;
    drawer.base.position.y=-.21*fold;
    if(drawer.front) drawer.front.visible=amount<.81;
    kit.root.visible=amount>.59;

    let hasEffects=false;
    const effectAmounts={};
    for(const [key, end] of activeEffects){
      const effect=kit.effects.get(key);
      const age=(now-end)/1000;
      if (age>=effect.duration) { activeEffects.delete(key); continue; }
      hasEffects=true;
      effectAmounts[key]=still?.73:pulse(0,.19,effect.duration*.32,effect.duration,age);
    }
    if(begun&&playing){
      playTime=clamp((now-playSince)/1000,0,play.duration);
      if(playTime===play.duration) playing=false;
    }
    for(const [key,state] of switches){
      const value=switchPosition(state,now);
      effectAmounts[key]=value;
      hasEffects ||= value!==state.to;
    }
    animate(playTime,(key,fallback=0)=>effectAmounts[key]??fallback,mutedVisually || closeSince!==null);
    const index=play.lines.findLastIndex(([time])=>time<=playTime);
    if(index!==selectedCue){
      const previous=selectedCue;
      selectedCue=index;
      onLine(play.lines[index]?.[1]??'');
      if(index>previous && index>=1 && !still && !mutedVisually && closeSince===null) {
        onSound(index===2?'spark':'pages',.39);
      }
    }
    renderer.shadowMap.needsUpdate=drawNumber++%3===0 || (!playing&&!hasEffects&&!press);
    renderer.render(scene,camera);
    if(begun && closeSince===null && onMarkers) {
      for(const effect of kit.effects.values()){
        const [x,y,z]=effect.offset;
        marker.set(x+effect.size[0]*.40,y+effect.size[1]*.27,z+.26);
        effect.node.localToWorld(marker).project(camera);
        onMarkers(effect.id,(marker.x+1)*view.width/2,(1-marker.y)*view.height/2,effect.node.visible);
      }
    }

    const settling=Math.abs(shownYaw-nextYaw)+Math.abs(shownPitch-nextPitch)>.0005;
    if(amount<1 || playing || hasEffects || settling || press) refresh();
  }

  function hit(event) {
    if(!begun || closeSince!==null) return null;
    const bounds=c.getBoundingClientRect();
    pointer.set((event.clientX-bounds.left)/bounds.width*2-1,1-(event.clientY-bounds.top)/bounds.height*2);
    rays.setFromCamera(pointer,camera);
    return rays.intersectObjects(hits.filter(mesh=>mesh.parent.visible),false)[0]?.object?.userData?.prop??null;
  }

  function poke(name) {
    const effect=kit.effects.get(name);
    if(!effect || closeSince!==null || !begun) return;
    const now=performance.now();
    let opened;
    if(effect.baseline){
      const previous=switches.get(name);
      const from=previous ? switchPosition(previous,now) : effect.baseline(playTime);
      opened=previous?.to!==1;
      switches.set(name,{from,to:Number(opened),started:now,duration:effect.duration*1000});
    }else activeEffects.set(name,now);
    onPoke(name,opened);
    onSound(effect.sound,.76);
    refresh();
  }

  listen(c,'pointerdown',event=>{
    if(!begun || closeSince!==null || !event.isPrimary || event.button!==0) return;
    const box=stage.getBoundingClientRect();
    if(event.clientX<box.left || event.clientX>box.right || event.clientY<box.top || event.clientY>box.bottom) return;
    press={x:event.clientX,y:event.clientY,turns,tilt,moved:false};
    c.setPointerCapture(event.pointerId);
    refresh();
  });
  listen(c,'pointermove',event=>{
    if(!begun || closeSince!==null || !event.isPrimary) return;
    if(press && !still){
      const dx=event.clientX-press.x,dy=event.clientY-press.y;
      if(Math.hypot(dx,dy)>5) press.moved=true;
      if(press.moved){
        turns=clamp(press.turns+dx*.0023,-.36,.30);
        tilt=clamp(press.tilt-dy*.0017,-.11,.17);
        c.style.cursor='grabbing';
      }
    }else{
      const box=stage.getBoundingClientRect();
      const inStage=event.clientX>=box.left&&event.clientX<=box.right&&event.clientY>=box.top&&event.clientY<=box.bottom;
      lookX=inStage?clamp((event.clientX-box.left)/box.width-.5,-.5,.5)*.13:0;
      lookY=inStage?clamp(.5-(event.clientY-box.top)/box.height,-.5,.5)*.09:0;
      const next=inStage?hit(event):null;
      c.style.cursor=next?'pointer':inStage&&!still?'grab':'default';
      if(hover!==next){hover=next; c.dataset.prop=next??'';}
    }
    refresh();
  });
  listen(c,'pointerleave',()=>{lookX=lookY=0;hover=null;delete c.dataset.prop;refresh();});
  listen(c,'pointerup',event=>{
    if(!press) return;
    const prop=press.moved?null:hit(event);
    press=null;
    c.style.cursor=prop?'pointer':still?'default':'grab';
    if(prop) poke(prop);
    refresh();
  });
  listen(c,'pointercancel',()=>{press=null;refresh();});
  listen(c,'webglcontextlost',event=>{event.preventDefault();onLost();});
  listen(window,'resize',resize);
  listen(document,'visibilitychange',()=>{
    mutedVisually=document.hidden;
    if(!document.hidden) refresh();
  });

  function destroy() {
    if(dead) return;
    dead=true;
    listeners.abort();
    if(handle) cancelAnimationFrame(handle);
    kit.dispose();
    closedKit.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    c.remove();
  }

  resize();
  return {
    play,
    props:[...kit.effects.values()].map(({id,label})=>({id,label})),
    poke,
    refresh,
    replay() {
      if(dead||closeSince!==null||!begun) return;
      if(still){animate(play.duration,()=>0);refresh();return;}
      activeEffects.clear();
      switches.clear();
      selectedCue=-1;
      playSince=performance.now();
      playTime=0;
      playing=true;
      refresh();
    },
    close(done) {
      if(close || dead) return;
      close={start:amount,done};
      closeSince=performance.now();
      press=null;
      refresh();
    },
    destroy
  };
}

export { plays };
