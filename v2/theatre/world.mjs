import { Three, Kit, WIDTH, DEPTH, smooth, pulse } from './kit.mjs';
import { plays, turnPlays } from './plays.mjs';
import { castArt } from './art/cast.mjs';
import { buildDrawer } from './drawer-shell.mjs';
import { miniature } from './miniature.mjs';

const SCREEN_UNIT = 86;
const CAMERA_DEPTH = 36;
const OPEN_MS = 1160;
const CLOSE_MS = 680;
const clamp = Three.MathUtils.clamp;
const lerp = Three.MathUtils.lerp;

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

function visibleInScene(node) {
  for (let object=node; object; object=object.parent) {
    if (!object.visible) return false;
  }
  return true;
}

export function makeWorld({id, host, stage, source, face, delivery, still, turn:story, onState, onLine, onSound, onActivate, onHover, onMarkers, onLost}) {
  const play=(story && turnPlays[id]) || plays[id];
  const renderer = new Three.WebGLRenderer({alpha:true,antialias:true,powerPreference:'high-performance'});
  renderer.setClearColor(0x000000,0);
  const gl=renderer.getContext();
  const vendor=gl.getExtension('WEBGL_debug_renderer_info');
  const software=vendor && /swiftshader|llvmpipe|software/i.test(gl.getParameter(vendor.UNMASKED_RENDERER_WEBGL));
  const pixelCap=innerWidth<600?1.4:1.6;
  renderer.setPixelRatio(Math.min(devicePixelRatio,navigator.connection?.saveData?1:software?.90:pixelCap));
  renderer.outputColorSpace=Three.SRGBColorSpace;
  renderer.toneMapping=Three.ACESFilmicToneMapping;
  renderer.toneMappingExposure=story?1.14:1.25;
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=story?Three.PCFSoftShadowMap:Three.PCFShadowMap;
  renderer.shadowMap.autoUpdate=false;
  renderer.domElement.setAttribute('aria-hidden','true');
  const post=story&&!still&&!software&&innerWidth>=1200&&(navigator.deviceMemory??8)>4&&!navigator.connection?.saveData?miniature(renderer):null;

  const scene=new Three.Scene();
  const camera=new Three.PerspectiveCamera(35,1,.05,100);
  camera.position.set(0,0,CAMERA_DEPTH);
  const sceneFit=new Three.Box3(new Three.Vector3(-4.38,-1.96,-3.80),new Three.Vector3(4.38,story?2.60:2.1,3.80));
  const rotationMatrix=new Three.Matrix4();
  const area=new Three.Vector3();
  const baseline=new Three.Euler(story?.32:.35,story?-.29:-.375,.013,'XYZ');
  const openPose=new Three.Vector3(), homePose=new Three.Vector3(), pointer=new Three.Vector2();
  const rays=new Three.Raycaster();
  const target = new Three.Group(); scene.add(target);
  const marker = new Three.Vector3();
  let handle=0, dead=false, ready=false;
  const light=story?new Three.SpotLight(0xffd9ad,220,0,Math.PI/3,.59,2):new Three.DirectionalLight(0xffe1b8,2.48);
  light.position.set(-6,11,7);
  light.castShadow=true;
  const shadowSize=software||innerWidth<600?(story?512:640):1024;
  light.shadow.mapSize.set(shadowSize,shadowSize);
  light.shadow.radius=2;
  light.shadow.normalBias=.019;
  light.shadow.bias=-.00045;
  light.shadow.camera.left=light.shadow.camera.bottom=-9;
  light.shadow.camera.right=light.shadow.camera.top=9;
  light.shadow.camera.far=35;
  scene.add(light,new Three.HemisphereLight(story?0xe9e2ff:0xf8ebdc,story?0x583229:0x7f6a84,story?.94:2.06));
  const rim=new Three.DirectionalLight(0xd8d6ff,.62);
  rim.position.set(4,5,-6); scene.add(rim);
  const kit=new Kit(castArt,renderer.capabilities.getMaxAnisotropy(),refresh);
  kit.still=still;
  kit.story=story;
  kit.delivery=delivery;
  kit.roomEntrances=!still && !navigator.connection?.saveData
    && matchMedia('(min-width: 900px) and (min-aspect-ratio: 6/5)').matches;
  let animate;
  try { animate=play.make(kit); }
  catch(error){kit.dispose();post?.dispose();renderer.dispose();throw error;}
  const entrance=kit.entrance;
  const openDuration=entrance?.duration ?? (story?900:OPEN_MS);
  kit.root.position.y=-1.69;
  target.add(kit.root);
  const closedKit=new Kit({},renderer.capabilities.getMaxAnisotropy(),refresh);
  const startRect=source();
  const drawer=buildDrawer(closedKit,Math.max(.7,startRect.width/startRect.height),face,Boolean(story));
  target.add(closedKit.root);

  const props = [...kit.effects.values()].filter(effect=>play.actions[effect.id]);
  const hits = props.map(effect=>{
    if(effect.surface){effect.surface.userData.prop=effect.id;return effect.surface;}
    const box = new Three.Mesh(new Three.BoxGeometry(...effect.size),new Three.MeshBasicMaterial());
    box.visible=false;
    box.position.fromArray(effect.offset);
    effect.node.add(box);
    box.userData.prop=effect.id;
    return box;
  });
  const activeEffects=new Map();
  const switches=new Map();
  let begun=false, close=null;
  let openSince=null, playSince=null, playTime=still?play.duration:0;
  let closeSince=null, amount=0, selectedCue=-1, hover=null, playing=!still;
  let view, scaleTo, scaleFrom, scaleClosed, turns=0, tilt=0, lookX=0, lookY=0, shownYaw=0, shownPitch=0;
  let focus=0, elevation=0, reframing=0, magnification=1, cameraSettling=false, pullBackAt;
  let press=null, mutedVisually=false, drawNumber=0, entranceCue=false, entranceSettled=false;
  host.append(renderer.domElement);
  const c=renderer.domElement;
  const listeners=new AbortController();
  const listen=(element,type,listener)=>element.addEventListener(type,listener,{signal:listeners.signal});

  function resize() {
    view=viewport(host);
    renderer.setSize(view.width,view.height,false);
    post?.resize();
    camera.aspect=view.width/Math.max(1,view.height);
    camera.fov=2*Math.atan(view.height/(2*SCREEN_UNIT*CAMERA_DEPTH))*180/Math.PI;
    camera.updateProjectionMatrix();
    const region=stage.getBoundingClientRect();
    const dock=source();
    openPose.copy(screenToWorld(region,view));
    homePose.copy(screenToWorld(dock,view));
    rotationMatrix.makeRotationFromEuler(baseline);
    const framing=sceneFit.clone().applyMatrix4(rotationMatrix);
    framing.getSize(area);
    const reach=story?view.width<720?(play.mobileReach??1.32):1.09:1;
    scaleTo=Math.min(region.width*reach/area.x,region.height*reach/area.y)/SCREEN_UNIT*.948;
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
    if(ready && !dead && !handle) handle=requestAnimationFrame(frame);
  }

  function begin() {
    if(begun) return;
    begun=true;
    playSince=performance.now();
    onState('open');
  }

  function usable(id) {
    if(!story) return true;
    const action=play.actions[id];
    if(action.ray) return story.phase()==='use';
    if(action.choiceRequired && !story.context?.().choice?.advances)return false;
    if(action.phase) return story.phase()===action.phase;
    if(action.type==='read-note') return story.phase()==='note';
    if(action.type==='throw-log' || action.type==='make-turn' || action.type==='choice') return story.phase()==='read';
    return true;
  }

  function switchPosition(state, now) {
    const progress=still ? 1 : smooth(0,state.duration,now-state.started);
    return lerp(state.from,1,progress);
  }

  function frame(now) {
    handle=0;
    if(dead) return;
    if(closeSince===null){
      openSince??=now;
      amount=still?1:clamp((now-openSince)/openDuration,0,1);
      if(amount===1) begin();
    }else{
      amount=still?0:close.start*(1-clamp((now-closeSince)/CLOSE_MS,0,1));
      if(amount===0){ const done=close.done; destroy(); done(); return; }
    }

    const entranceInView=entrance && (!close || close.start<1) ? entrance : null;
    const pull=smooth(0,.28,amount);
    const carry=entranceInView ? smooth(...entranceInView.carry,amount) : smooth(.23,.75,amount);
    const turn=entranceInView ? smooth(.08,.60,amount) : smooth(.11,.73,amount);
    const fold=entranceInView ? smooth(...entranceInView.fold,amount) : smooth(.49,.995,amount);
    const lift=Math.sin(Math.PI*carry);
    const drift=closeSince===null&&begun&&!still;
    const nextYaw=drift ? clamp(turns+lookX,-.43,.34) : 0;
    const nextPitch=drift ? clamp(tilt+lookY,-.17,.19) : 0;
    shownYaw=lerp(shownYaw,nextYaw,.106);
    shownPitch=lerp(shownPitch,nextPitch,.108);

    // Anchor the painted front to the selected tile, then pull along the
    // viewing axis before carrying the case to the centre of the page.
    const dockDepth=-drawer.hingeDepth*scaleFrom;
    const reach=pull*(1-carry);
    const depth=dockDepth*(1-carry)+2.08*reach+1.2*lift;
    const anchorDepth=depth-dockDepth*(1-carry);
    target.position.copy(homePose).lerp(openPose,carry);
    if(story && (view.width<=790 || view.width<view.height)) {
      const phase=story.phase();
      const [desired=0, vertical=0, zoom=1, angle=0]=play.camera?.[phase] || [0,0,.96];
      focus=still?desired:lerp(focus,desired,.085);
      elevation=still?vertical:lerp(elevation,vertical,.085);
      reframing=still?angle:lerp(reframing,angle,.085);
      magnification=still?zoom:lerp(magnification,zoom,.09);
      cameraSettling=Math.abs(focus-desired)+Math.abs(elevation-vertical)+Math.abs(magnification-zoom)+Math.abs(reframing-angle)>.005;
      target.position.x+=focus*scaleTo*carry;
      target.position.y+=elevation*scaleTo*carry;
    }else{magnification=1;reframing=0;cameraSettling=false;}
    target.position.y+=scaleTo*.47*lift+.18*reach;
    target.position.multiplyScalar(1-anchorDepth/CAMERA_DEPTH);
    target.position.z=depth;
    const intermediateScale=Math.min(scaleTo,scaleClosed);
    const scale=lerp(scaleFrom,intermediateScale,carry)+(scaleTo-intermediateScale)*smooth(.45,.99,amount);
    const timeBack=pullBackAt===undefined?2:(now-pullBackAt)/1000;
    const distance=pulse(0,.34,.90,1.52,timeBack);
    target.scale.setScalar(scale*lerp(1,magnification,carry)*(1-distance*.25));
    target.rotation.set(
      (baseline.x+reframing)*turn+.14*reach+.055*lift+shownPitch,
      baseline.y*turn-.32*reach+shownYaw,
      baseline.z*turn+Math.sign(homePose.x)*.10*lift,
      'XYZ'
    );
    const floor=lerp(-drawer.height/2,-1.69,smooth(.05,.94,fold));
    drawer.fold(fold,floor);
    kit.root.position.y=floor;
    kit.root.visible=fold>(entranceInView ? .18 : .32);

    let hasEffects=false;
    const effectAmounts={};
    for(const [key, end] of activeEffects){
      const effect=kit.effects.get(key);
      const age=(now-end)/1000;
      if (age>=effect.duration) { activeEffects.delete(key); continue; }
      hasEffects=true;
      effectAmounts[key]=effect.sample?.(age) ?? (still?.73:pulse(0,.19,effect.duration*.32,effect.duration,age));
    }
    if(story){
      const sample=story.sample(now);
      playTime=sample.time;
      playing=begun&&closeSince===null&&sample.moving;
    } else if(begun&&playing){
      playTime=clamp((now-playSince)/1000,0,play.duration);
      if(playTime===play.duration) playing=false;
    }
    for(const [key,state] of switches){
      const value=switchPosition(state,now);
      effectAmounts[key]=value;
      hasEffects ||= value<1;
    }
    const context=story?.context?.();
    const sinceAction=context?.lastAction?(now-context.lastAction)/1000:Infinity;
    animate(playTime,(key,fallback=0)=>effectAmounts[key]??fallback,(story&&still)||mutedVisually||closeSince!==null,hover,
      context && {...context,sinceAction,phase:story.phase()});
    if(entranceInView && !begun) entranceInView.pose(amount);
    if(entrance && begun && !entranceSettled){
      entranceSettled=true;
      entrance.pose(1);
    }
    if(!entranceCue && entranceInView?.cue && closeSince===null && amount>=entranceInView.cue[0]){
      entranceCue=true;
      if (!mutedVisually) onSound(entranceInView.cue[1],.46);
    }
    const index=begun ? play.lines.findLastIndex(([time])=>time<=playTime) : -1;
    if(index!==selectedCue){
      const previous=selectedCue;
      selectedCue=index;
      const cue=play.lines[index];
      onLine(cue?.[1]??'');
      const foley=cue?.[2]??(index>=1?(index===2?'spark':'pages'):null);
      if(foley && index>previous && !still && !mutedVisually && closeSince===null) {
        onSound(foley,.39);
      }
    }
    renderer.shadowMap.needsUpdate=drawNumber++%3===0 || (!playing&&!hasEffects&&!press);
    if(post)post.render(scene,camera);
    else renderer.render(scene,camera);
    if(begun && closeSince===null && onMarkers) {
      for(const effect of props){
        const [x,y,z]=effect.offset;
        const anchor=effect.anchor ?? effect.node;
        if (effect.anchor) marker.set(0,0,0);
        else marker.set(x+effect.size[0]*.40,y+effect.size[1]*.27,z+.26);
        anchor.localToWorld(marker).project(camera);
        const value=effectAmounts[effect.id]??effect.baseline?.(playTime)??0;
        onMarkers(effect.id,(marker.x+1)*view.width/2,(1-marker.y)*view.height/2,usable(effect.id)&&visibleInScene(anchor),value>=.97);
      }
    }

    const settling=Math.abs(shownYaw-nextYaw)+Math.abs(shownPitch-nextPitch)>.0005;
    if(close || amount<1 || playing || hasEffects || settling || cameraSettling || press || (!still && (timeBack<1.54 || sinceAction<1.8))) refresh();
  }

  function hit(event) {
    if(!begun || closeSince!==null) return null;
    const bounds=c.getBoundingClientRect();
    pointer.set((event.clientX-bounds.left)/bounds.width*2-1,1-(event.clientY-bounds.top)/bounds.height*2);
    rays.setFromCamera(pointer,camera);
    return rays.intersectObjects(hits.filter(mesh=>usable(mesh.userData.prop)&&visibleInScene(mesh.parent)),false)[0]?.object?.userData?.prop??null;
  }

  function poke(name) {
    const effect=kit.effects.get(name);
    if(!effect || closeSince!==null || !begun) return;
    const now=performance.now();
    if(effect.baseline){
      const previous=switches.get(name);
      if(!previous) switches.set(name,{from:effect.baseline(playTime),started:now,duration:effect.duration*1000});
    }else activeEffects.set(name,now);
    onSound(effect.sound,.76);
    refresh();
  }

  listen(c,'pointerdown',event=>{
    if(!begun || closeSince!==null || !event.isPrimary || event.button!==0) return;
    const box=stage.getBoundingClientRect();
    if(event.clientX<box.left || event.clientX>box.right || event.clientY<box.top || event.clientY>box.bottom) return;
    press={x:event.clientX,y:event.clientY,turns,tilt,moved:false,prop:play.dragProp?hit(event):null};
    c.setPointerCapture(event.pointerId);
    refresh();
  });
  listen(c,'pointermove',event=>{
    if(!begun || closeSince!==null || !event.isPrimary) return;
    if(press && !still){
      const dx=event.clientX-press.x,dy=event.clientY-press.y;
      if(press.prop && press.prop===play.dragProp && Math.abs(dx)>18){
        const prop=press.prop;
        press.prop=null;
        press.moved=true;
        onActivate(prop);
        return;
      }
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
      if(hover!==next){
        hover=next;
        c.dataset.prop=next??'';
        onHover?.(next);
      }
    }
    refresh();
  });
  listen(c,'pointerleave',()=>{lookX=lookY=0;hover=null;delete c.dataset.prop;onHover?.(null);refresh();});
  listen(c,'pointerup',event=>{
    if(!press) return;
    const prop=press.moved?null:hit(event);
    press=null;
    c.style.cursor=prop?'pointer':still?'default':'grab';
    if(prop) onActivate(prop);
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
    post?.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    c.remove();
  }

  ready=true;
  resize();
  return {
    play,
    props:props.map(({id,label})=>({id,label})),
    poke,
    pullBack(){if(!still){pullBackAt=performance.now();refresh();}},
    hover(name){hover=name;refresh();},
    refresh,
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

export { plays, turnPlays };
