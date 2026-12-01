'use strict';
window.BobFilms=(()=>{
  const base='../round4/';
  const settings={
    Roof:['roof','play'], Gallery:['gallery','play','Tap for a slower second take'], Darkroom:['darkroom','rock','Rock left and right to develop'],
    Kitchen:['kitchen','play'], Train:['train','scrub','Drag sideways to travel'], Stage:['stage','rhythm','Tap along to the music'],
    Gym:['gym','pull','Pull down on the chains'], Library:['library','hold','Hold to turn up the heat'],
    'Reading room':['reading','lens','Move to magnify the glow'], Balcony:['balcony','catch','Tap the map to catch it'],
    'Finish line':['finish','scrub','Drag sideways to run'], 'Log cabin':['cabin','log','Drag the log toward the hearth'],
    Meditation:['meditation','hold','Hold to meditate']
  };
  const examples=new Set(['kitchen','finish','meditation']);
  const available=fetch(base+'films/availability.json').then(r=>r.ok?r.json():{}).catch(()=>({}));
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const el=id=>document.getElementById(id);
  const format=()=>innerWidth<innerHeight?'phone':'wide';
  const clamp=(x,min,max)=>Math.max(min,Math.min(max,x));
  function details(name,assets,take){
    if(!settings[name])return null;
    const [id,mode,hint]=settings[name];
    const formats={...assets[id]};
    if(examples.has(id))formats.wide=[...new Set(['a',...(formats.wide||[])])];
    const shape=formats[format()]?format():Object.keys(formats)[0];
    if(!shape)return null;
    const choices=formats[shape];
    const active=choices.includes(take)?take:choices[0];
    const exemplar=examples.has(id)&&shape==='wide'&&active==='a';
    const folder=base+'films/'+id+'/';
    const src=exemplar?base+'exemplars/'+id:folder+shape+'-'+active;
    return {id,mode,hint,choices,active,shape,src,poster:src+(exemplar?'-start.jpg':'.jpg')};
  }
  const codec=video=>video.canPlayType('video/mp4; codecs="avc1.42E01E"')?'mp4':'webm';
  let warmTimer=0,warmer=null,warmName=null;
  function clearWarm(){
    clearTimeout(warmTimer);
    warmName=null;
    if(warmer){warmer.removeAttribute('src');warmer.load();warmer=null;}
  }
  function warm(name){
    if(motion.matches||warmName===name||navigator.connection?.saveData)return;
    clearWarm();warmName=name;
    warmTimer=setTimeout(async()=>{
      const info=details(name,await available,'a');
      if(!info||warmName!==name)return;
      warmer=document.createElement('video');warmer.muted=true;warmer.preload='metadata';warmer.src=info.src+'.'+codec(warmer);
    },160);
  }
  function play(cfg,done,resume=null){
    const video=el('fv'), surface=el('fpaper'),hint=el('fh'),action=el('fplay'), skip=el('fskip'), sound=el('fsnd');
    const controller=new AbortController();
    const options={signal:controller.signal};
    let finished=false, frame=0, pointer=null, at=0, lastX=0, travelled=0, lastBeat=0;
    let held=false, playRequested=false, objectURL=null, sprite=null, caught=false, lensPoint=null;
    const lens=el('flens'),capture=el('fcapture');
    function hideLens(){
      lensPoint=null;lens.hidden=true;
      if(cfg.mode==='lens')cancelAnimationFrame(frame);
    }
    // Sample the one decoding film, mapping the cover-cropped pixels back to its natural size.
    function paintLens(){
      if(!lensPoint||!video.videoWidth||finished)return;
      const scale=Math.max(surface.clientWidth/video.videoWidth,surface.clientHeight/video.videoHeight);
      const x=(lensPoint.x+(video.videoWidth*scale-surface.clientWidth)/2)/scale;
      const y=(lensPoint.y+(video.videoHeight*scale-surface.clientHeight)/2)/scale;
      const side=lens.width/(1.85*scale);
      lens.getContext('2d').drawImage(video,x-side/2,y-side/2,side,side,0,0,lens.width,lens.height);
      frame=requestAnimationFrame(paintLens);
    }
    function showLens(e){
      if(!video.videoWidth)return;
      const box=surface.getBoundingClientRect();
      lensPoint={x:e.clientX-box.left,y:e.clientY-box.top};
      lens.hidden=false;
      const w=lens.offsetWidth;
      if(lens.width!==w)lens.width=lens.height=w;
      lens.style.left=(lensPoint.x-w/2)+'px';lens.style.top=(lensPoint.y-w/2)+'px';
      cancelAnimationFrame(frame);paintLens();
    }
    const listen=(target,event,fn)=>target.addEventListener(event,fn,options);
    function hintText(text){
      hint.textContent=text||'';
      hint.hidden=!text;
    }
    function finish(){
      if(finished||controller.signal.aborted)return;
      finished=true;surface.removeAttribute('tabindex');surface.removeAttribute('role');surface.removeAttribute('aria-label');hideLens();capture.hidden=true;sprite?.pause();
      cancelAnimationFrame(frame);
      video.pause();
      skip.hidden=true;
      action.hidden=true;
      surface.style.cursor='';
      hintText('');
      done();
    }
    function start(){
      if(finished||controller.signal.aborted)return;
      playRequested=true;
      video.play().catch(()=>{
        if(!finished&&!controller.signal.aborted&&playRequested){
          hintText('Press Play film to start');
          action.hidden=false;
        }
      });
    }
    function seek(fraction){
      if(!Number.isFinite(video.duration)||video.duration<=0)return;
      video.currentTime=clamp(fraction,0,1)*Math.max(0,video.duration-.035);
    }
    function rewind(time){
      let prev=time;
      function step(now){
        if(held||finished||controller.signal.aborted||video.currentTime===0)return;
        video.currentTime=Math.max(0,video.currentTime-(now-prev)/1000*1.8);
        prev=now;frame=requestAnimationFrame(step);
      }
      frame=requestAnimationFrame(step);
    }
    function begin(e){
      if(pointer!==null||finished||e.button!==0)return;
      pointer=e.pointerId;held=true;
      at={x:e.clientX,y:e.clientY,t:video.currentTime};lastX=e.clientX;travelled=0;
      surface.setPointerCapture(pointer);
      cancelAnimationFrame(frame);
      if(cfg.id==='gallery'){
        const take=el('ftake');
        if(cfg.active==='a'&&cfg.choices.includes('b')){
          take.value='b';take.dispatchEvent(new Event('change'));return;
        }
        video.currentTime=0;video.playbackRate=.8;start();
      }
      if(cfg.id==='kitchen'&&!video.muted){
        sprite??=new Audio('kitchen-duck.mp3');sprite.currentTime=0;sprite.play().catch(()=>{});
      }
      if(cfg.mode==='hold')start();
      if(cfg.mode==='rhythm'){
        const gap=performance.now()-lastBeat;
        video.playbackRate=gap>240&&gap<850?1.4:1;
        lastBeat=performance.now();start();
      }
      if(['scrub','rock','pull'].includes(cfg.mode))video.pause();
    }
    function move(e){
      if(finished)return;
      if(cfg.mode==='lens')showLens(e);
      if(e.pointerId!==pointer||!Number.isFinite(video.duration))return;
      let delta=0;
      if(cfg.mode==='scrub') delta=(e.clientX-at.x)/innerWidth*1.6;
      if(cfg.mode==='pull') delta=(e.clientY-at.y)/innerHeight*2;
      if(cfg.mode==='rock'){
        travelled+=Math.abs(e.clientX-lastX);
        lastX=e.clientX;delta=travelled/innerWidth*1.4;
      }
      if(delta!==0)seek(at.t/video.duration+delta);
      if(cfg.mode==='log'){
        // The room plate places the log over Bob and the stone hearth to his right.
        const reach=(e.clientX-at.x)/surface.clientWidth;
        if(reach>.13&&e.clientX/surface.clientWidth>.68){hintText('');start();}
      }
    }
    function release(e){
      if(e.pointerId!==pointer)return;
      held=false;pointer=null;
      if(finished)return;
      if(cfg.mode==='lens'&&e.pointerType!=='mouse')hideLens();
      if(cfg.mode==='hold'){
        playRequested=false;video.pause();rewind(performance.now());
      } else if(['scrub','rock','pull'].includes(cfg.mode)&&video.currentTime>video.duration*.5)start();
    }
    function updateSound(){
      video.muted=sound.getAttribute('aria-pressed')!=='true';
      sound.textContent=video.muted?'Sound off':'Sound on';
      if(video.muted)sprite?.pause();
      if(cfg.id==='kitchen'&&!finished)hintText(video.muted?'':'Tap for another quack');
    }
    listen(sound,'click',()=>{
      sound.setAttribute('aria-pressed',String(video.muted)); updateSound();
    });
    listen(skip,'click',finish);
    function watchThrough(){caught=true;capture.hidden=true;hintText('');start();}
    listen(action,'click',watchThrough);
    listen(capture,'click',watchThrough);
    surface.tabIndex=0;
    surface.setAttribute('role','group');
    const keys=cfg.mode==='hold'?'Hold Space to play.':cfg.mode==='scrub'||cfg.mode==='rock'||cfg.mode==='pull'?'Use the arrow keys to move through the film.':cfg.mode==='lens'?'Use the arrows to move the magnifier.':'';
    surface.setAttribute('aria-label',[cfg.hint,keys,'Press Enter to play through.'].filter(Boolean).join(' '));
    listen(surface,'keydown',e=>{
      if(finished||e.target!==surface)return;
      if(e.key==='Enter'){e.preventDefault();watchThrough();return;}
      if(e.key===' '&&cfg.mode==='hold'){
        e.preventDefault();if(!e.repeat){held=true;cancelAnimationFrame(frame);start();}return;
      }
      const arrows={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
      const delta=arrows[e.key];if(!delta)return;
      if(['scrub','rock','pull'].includes(cfg.mode)){
        e.preventDefault();video.pause();seek(video.currentTime/video.duration+(delta[0]||-delta[1])*.1);
      }else if(cfg.mode==='lens'){
        e.preventDefault();
        const x=(lensPoint?.x??surface.clientWidth/2)+delta[0]*surface.clientWidth*.08;
        const y=(lensPoint?.y??surface.clientHeight/2)+delta[1]*surface.clientHeight*.08;
        showLens({clientX:clamp(x,0,surface.clientWidth),clientY:clamp(y,0,surface.clientHeight)});
      }
    });
    function releaseKey(){
      if(!held||pointer!==null||cfg.mode!=='hold'||finished)return;
      held=false;playRequested=false;video.pause();rewind(performance.now());
    }
    listen(surface,'keyup',e=>{if(e.key===' '){e.preventDefault();releaseKey();}});
    listen(surface,'blur',releaseKey);
    listen(surface,'pointerdown',begin);
    listen(surface,'pointermove',move);
    listen(surface,'pointerup',release);
    listen(surface,'pointercancel',release);
    listen(surface,'pointerleave',hideLens);
    if(cfg.mode==='catch')listen(video,'timeupdate',()=>{
      if(caught||finished||!capture.hidden||video.currentTime<2.65)return;
      video.pause();video.currentTime=2.7;action.hidden=false;
      // Each shot follows a different gust. These points sit on the map in the frame at 2.7 s.
      const positions=cfg.shape==='phone'?{a:[.70,.18],b:[.80,.36]}:{a:[.775,.13],b:[.48,.15]};
      const [x,y]=positions[cfg.active],scale=Math.max(surface.clientWidth/video.videoWidth,surface.clientHeight/video.videoHeight);
      const onScreen=(fraction,natural,display)=>clamp(display/2+(fraction-.5)*natural*scale,display*.08,display*.92)+'px';
      capture.style.left=onScreen(x,video.videoWidth,surface.clientWidth);capture.style.top=onScreen(y,video.videoHeight,surface.clientHeight);
      capture.hidden=false;hintText('Catch the map');
    });
    listen(video,'ended',finish);
    listen(video,'playing',()=>{if(!finished)action.hidden=true;});
    listen(motion,'change',()=>{if(motion.matches)finish();});
    video.hidden=false;
    video.style.display='block';
    video.poster=cfg.poster;
    video.playbackRate=cfg.id==='gallery'&&cfg.active==='b'?.8:1;
    video.style.transform='';
    surface.style.cursor=cfg.mode==='play'?'default':'grab';
    sound.hidden=false;skip.hidden=false;action.hidden=false;
    updateSound();hintText(cfg.hint);
    const extension=codec(video);
    const alternatives=[extension,extension==='mp4'?'webm':'mp4'];
    async function loadNext(){
      if(finished||controller.signal.aborted)return;
      const ext=alternatives.shift();
      if(!ext){video.hidden=true;video.style.display='none';finish();return;}
      const path=cfg.src+'.'+ext;
      if(['scrub','hold','rock','pull','catch'].includes(cfg.mode)||cfg.id==='gallery'){
        // A complete local Blob also supports reliable seeks on static servers
        // that omit Range support or serve video with a generic MIME type.
        try{
          const response=await fetch(path,{signal:controller.signal});
          if(!response.ok)throw Error('Video unavailable');
          const bytes=await response.arrayBuffer();
          if(finished||controller.signal.aborted)return;
          if(objectURL)URL.revokeObjectURL(objectURL);
          objectURL=URL.createObjectURL(new Blob([bytes],{type:'video/'+ext}));
          video.src=objectURL;
        }catch{
          if(!controller.signal.aborted)loadNext();
          return;
        }
      }else video.src=path;
      if((!resume&&['play','rhythm','lens','catch'].includes(cfg.mode))||playRequested)start();
    }
    if(resume){
      listen(video,'loadedmetadata',()=>{
        if(resume.fraction>0)seek(resume.fraction);
        if(cfg.mode==='catch'&&resume.fraction>.55)caught=true;
        if(resume.playing)start();
      });
    }
    listen(video,'error',loadNext);
    loadNext();
    return {
      stop(){
        controller.abort();finished=true;surface.removeAttribute('tabindex');surface.removeAttribute('role');surface.removeAttribute('aria-label');hideLens();capture.hidden=true;sprite?.pause();cancelAnimationFrame(frame);
        if(pointer!==null&&surface.hasPointerCapture(pointer))surface.releasePointerCapture(pointer);
        video.pause();video.removeAttribute('src');video.removeAttribute('poster');video.load();
        if(objectURL)URL.revokeObjectURL(objectURL);
        video.hidden=true;video.style.display='none';video.style.transform='';
        hintText('');action.hidden=true;skip.hidden=true;sound.hidden=true;surface.style.cursor='';
      }
    };
  }
  return {available,details,play,motion,format,warm,clearWarm,idFor:name=>settings[name]?.[0]};
})();
