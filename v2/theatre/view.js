(() => {
  const base = document.currentScript.src;
  const view = document.getElementById('theatre-view');
  if (!view?.showModal) return;
  const field = view.querySelector('.theatre-world');
  const space = view.querySelector('.theatre-centre');
  const markers = view.querySelector('.theatre-markers');
  const close = view.querySelector('.theatre-close');
  const next = view.querySelector('.theatre-next');
  const caption = view.querySelector('.theatre-room-caption');
  const workLink = view.querySelector('a.theatre-destination');
  const workReveal = view.querySelector('[data-open-reveal]');
  const pending = view.querySelector('.theatre-pending');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let engine, turnModule, reveals, visit, audio, rayTrack;
  const soundFiles = new Map();

  function prepare() {
    if (!engine) engine=Promise.all(['world.mjs','reveals.mjs'].map(file=>import(new URL(file,base))))
      .then(([world,panel])=>{
        reveals ||= panel.mountReveals(view);
        return world;
      }).catch(error=>{
        engine=null;
        throw error;
      });
    return engine;
  }

  function getSound(name) {
    if (!soundFiles.has(name)) {
      const load = fetch(new URL('fx/'+name+'.mp3',base)).then(response=>{
        if(!response.ok) throw new Error('Foley unavailable');
        return response.arrayBuffer();
      }).then(data=>audio.decodeAudioData(data)).catch(()=>null);
      soundFiles.set(name,load);
    }
    return soundFiles.get(name);
  }

  function unlockSound() {
    if (!window.BobScore?.isEnabled() || !window.AudioContext) return;
    try {
      audio ||= new AudioContext();
      if(audio.state!=='running') audio.resume().catch(()=>{});
    } catch { return; }
    for(const name of ['drawer','pages','spark']) getSound(name);
    if(visit?.id==='cabin') for(const name of ['tally','cabin-note','throw','turn']) getSound(name);
  }

  function sound(record, name, level=.65) {
    if (!audio || !window.BobScore.isEnabled() || document.hidden) return;
    getSound(name).then(buffer=>{
      if(visit!==record || record.closing || !buffer || audio.state!=='running' || !window.BobScore.isEnabled()) return;
      const voice = audio.createBufferSource();
      const gain = audio.createGain();
      gain.gain.value = .24 * level;
      voice.buffer=buffer;
      voice.connect(gain);
      gain.connect(audio.destination);
      record.voices.add(voice);
      voice.onended=()=>{record.voices.delete(voice);voice.disconnect();gain.disconnect();};
      voice.start();
    });
  }

  function raySound(record, index) {
    if (index < 0 || !audio || audio.state !== 'running' || !window.BobScore.isEnabled() || document.hidden) return;
    const voice=audio.createOscillator();
    const gain=audio.createGain();
    const pitch=[0,2,3,5,7,8,10][index%7]+Math.floor(index/7)*12;
    const now=audio.currentTime;
    const shimmer=audio.createOscillator();
    const shimmerGain=audio.createGain();
    voice.type='sine';
    shimmer.type='triangle';
    voice.frequency.value=261.63*2**(pitch/12);
    shimmer.frequency.value=voice.frequency.value*2;
    shimmerGain.gain.value=.22;
    voice.connect(gain);
    shimmer.connect(shimmerGain);
    shimmerGain.connect(gain);
    gain.connect(audio.destination);
    gain.gain.setValueAtTime(.0001,now);
    gain.gain.exponentialRampToValueAtTime(.075,now+.012);
    gain.gain.exponentialRampToValueAtTime(.0001,now+.9);
    record.voices.add(voice);
    voice.onended=()=>{record.voices.delete(voice);voice.disconnect();shimmer.disconnect();shimmerGain.disconnect();gain.disconnect();};
    voice.start(now);
    shimmer.start(now);
    voice.stop(now+.92);
    shimmer.stop(now+.92);
  }

  function stopRay() {
    if (!rayTrack) return;
    clearTimeout(rayTrack.timer);
    rayTrack.player?.pause();
    rayTrack = null;
  }

  // Every ray answers at once with its note. Resting on a ray for a moment
  // lets Carry's real track for that work fade in underneath.
  function previewRay(record, id, index) {
    stopRay();
    if (!id) return;
    unlockSound();
    raySound(record,index);
    if (!window.BobScore.isEnabled() || document.hidden) return;
    const track = {player:null, timer:setTimeout(()=>{
      if (rayTrack!==track || visit!==record) return;
      const player = new Audio('https://carryistic.vercel.app/sound/track-'+id+'.mp3');
      player.volume = 0;
      track.player = player;
      player.play().then(()=>{
        const begin=performance.now();
        const fade=()=>{
          if(rayTrack!==track) return;
          player.volume=Math.min(.2,(performance.now()-begin)/1800*.2);
          if(player.volume<.2) requestAnimationFrame(fade);
        };
        fade();
        track.timer=setTimeout(stopRay,4200);
      }).catch(()=>{});
    },700)};
    rayTrack = track;
  }

  function imageOfTile(tile, rect) {
    if (!tile) return Promise.resolve(null);
    const art=tile.querySelector('.room-art') || tile;
    const style=getComputedStyle(art);
    const href=style.backgroundImage.match(/^url\(["']?(.*?)["']?\)$/)?.[1];
    if(!href) return Promise.resolve(null);
    const [width,height]=style.backgroundSize.split(' ').map(parseFloat);
    const [x,y]=style.backgroundPosition.split(' ').map(parseFloat);
    if (!Number.isFinite(width+height+x+y)) return Promise.resolve(null);
    const preview = new Image();
    preview.src=href;
    const figures = [...art.querySelectorAll('img.fig')].map(image=>{
      const left=parseFloat(image.style.left), top=parseFloat(image.style.top), width=parseFloat(image.style.width);
      return {image,left,top,width,flip:image.style.transform==='scaleX(-1)'};
    });
    const label=tile.querySelector('.nm, .roof-invite');
    return Promise.all([preview.decode(),...figures.map(({image})=>image.decode().catch(()=>{}))]).then(()=>{
      const ratio=Math.min(2,1024/rect.width);
      const canvas=Object.assign(document.createElement('canvas'),{
        width:Math.max(1,Math.round(rect.width*ratio)), height:Math.max(1,Math.round(rect.height*ratio))
      });
      const ctx=canvas.getContext('2d');
      ctx.scale(ratio,ratio);
      ctx.fillStyle='#d5bc96';ctx.fillRect(0,0,rect.width,rect.height);
      ctx.drawImage(preview,x,y,width,height);
      for(const {image,left,top,width,flip} of figures) {
        if(!image.naturalWidth) continue;
        ctx.save();
        ctx.translate(left+(flip?width:0),top);
        ctx.scale(flip?-1:1,1);
        ctx.shadowColor='#2c191558';
        ctx.shadowOffsetX=2;ctx.shadowOffsetY=2;ctx.shadowBlur=3;
        ctx.drawImage(image,0,0,width,width*image.naturalHeight/image.naturalWidth);
        ctx.restore();
      }
      if(label){
        ctx.font='700 '+Math.min(14,rect.width/10)+'px Inter, sans-serif';
        ctx.textBaseline='middle';
        const text=label.textContent.trim();
        const width=Math.min(rect.width-10,ctx.measureText(text).width+10);
        const left=tile.classList.contains('roof')?rect.width-width-7:5;
        const top=rect.height-23;
        ctx.fillStyle='#fff1cf';ctx.fillRect(left,top,width,19);
        ctx.fillStyle='#352a23';ctx.fillText(text,left+5,top+10,width-8);
      }
      return canvas;
    }).catch(()=>null);
  }

  function stopVoices(record) {
    stopRay();
    for(const voice of record.voices) {
      try{voice.stop();}catch{}
    }
  }

  function clear(record) {
    if(!record) return;
    window.BobBuilding?.clearStage();
    clearTimeout(record.linkTimer);
    pending.textContent='';
    record.turn?.destroy();
    record.game?.destroy();
    record.ghost?.remove();
    stopVoices(record);
    document.querySelectorAll('#b .drawer-source').forEach(node=>node.classList.remove('drawer-source'));
  }

  function followingLink(record) {
    window.BobScore.stop();
    if(!record) return;
    record.trackTurn?.('work_open');
    clearTimeout(record.linkTimer);
    pending.textContent='Opening project…';
    record.linkTimer=setTimeout(()=>{
      if(visit===record) pending.textContent='';
    },5000);
  }

  function activate(record, name, trigger) {
    const action = record.description?.actions[name];
    if (visit!==record || record.closing || !action) return;
    view.dataset.playedProp=name;
    if (action.ray && trigger?.dataset.touch==='true' && record.inspected!==name) {
      // On a phone the first tap plays the ray; the second opens the work.
      record.inspect(name,trigger.title,true);
      record.game?.hover(name);
      return;
    }
    if (action.type==='close-room') { record.requestClose(); return; }
    if (action.type==='read-note') { record.turn?.read(); return; }
    if (action.type==='throw-log' || action.type==='make-turn') { record.turn?.advance(); return; }
    if (action.type==='choice') { record.turn?.choose(action.index); return; }
    if (action.type==='lens' && record.openPhoto) { record.openPhoto(trigger); return; }
    if (action.type==='link' || (action.type==='door' && trigger?.dataset.enter==='true')) {
      followingLink(record);
      location.assign(action.href || record.link);
      return;
    }
    unlockSound();
    record.game?.poke(name);
    if (action.type!=='door' && action.type!=='performance') reveals.show(action,trigger,record.link);
  }

  function unmount() {
    reveals?.hide(false);
    clear(visit);
    visit=null;
    if(view.open) view.close();
    view.removeAttribute('data-phase');
    field.replaceChildren();
    markers.replaceChildren();
  }

  function normalized(rect) {
    return rect && rect.width && rect.height ? rect : space.getBoundingClientRect();
  }

  function show({id,room,link,work,fromURL,requestClose}) {
    reveals?.hide(false);
    clear(visit);
    const source=()=>[...document.querySelectorAll('#b [data-room]')].find(el=>el.dataset.room===room);
    const tile=source();
    const previousRect=normalized(tile?.getBoundingClientRect());
    const record={id,source,link,voices:new Set(),hotspots:new Map(),requestClose,fromURL,started:false,closing:false};
    record.delivery=window.BobBuilding?.delivery(id);
    visit=record;
    view.dataset.room=id;
    next.hidden=!window.BobBuilding?.nextFor(id);
    next.onclick=()=>window.BobBuilding?.next(id);
    markers.replaceChildren();
    delete view.dataset.playedProp;
    caption.textContent='';
    const title=view.querySelector('h2');
    title.textContent=work.title;
    view.querySelector('.theatre-bridge').textContent=work.why || work.bridge;
    view.querySelector('.theatre-connection').textContent=record.delivery?.message || '';
    view.querySelector('.theatre-credit').textContent=work.credit || '';
    workLink.textContent=work.action+' ↗';
    workLink.href=link;
    workLink.hidden=Boolean(work.reveal);
    workReveal.hidden=!work.reveal;
    workReveal.disabled=true;
    workReveal.textContent=work.action;
    workReveal.setAttribute('aria-controls','theatre-reveal');
    workReveal.setAttribute('aria-expanded','false');
    workReveal.onclick=()=>activate(record,work.reveal,workReveal);
    view.style.setProperty('--room-accent','#f6d59f');
    view.style.setProperty('--room-backdrop','#2b2229');
    view.dataset.phase='opening';
    space.querySelector('img').hidden=true;
    field.replaceChildren();
    if(!view.open) view.showModal();
    view.scrollTop=0;
    if(work.turn){
      title.tabIndex=-1;
      title.focus({preventScroll:true});
    }else close.focus({preventScroll:true});

    if(tile && !reduced.matches && !fromURL) {
      const rider = document.createElement('div');
      rider.className='theatre-rider '+(tile.classList.contains('roof')?'roof':'cell');
      rider.setAttribute('aria-hidden','true');
      rider.style.cssText=tile.style.cssText;
      Object.assign(rider.style,{left:previousRect.x+'px',top:previousRect.y+'px',width:previousRect.width+'px',height:previousRect.height+'px'});
      rider.append(...[...tile.childNodes].map(node=>node.cloneNode(true)));
      rider.querySelectorAll('h1').forEach(node=>node.remove());
      view.append(rider);
      record.ghost=rider;
    }
    const face = !reduced.matches && imageOfTile(tile,previousRect);
    tile?.classList.add('drawer-source');
    if(!fromURL){
      unlockSound();
      if(!reduced.matches) sound(record,'drawer',.63);
    }

    const turnReady = work.turn ? (turnModule ||= import(new URL('turn-view.mjs',base))).then(module=>{
      if(visit!==record || record.closing) return;
      record.trackTurn=name=>module.trackTurn(name,id);
      const tip=document.createElement('span');
      tip.className='turn-tip';
      tip.hidden=true;
      tip.setAttribute('aria-hidden','true');
      markers.append(tip);
      record.tip=tip;
      record.inspect=(name,title,fromStage=false)=>{
        if (record.inspected===name) return;
        record.hotspots.get(record.inspected)?.removeAttribute('data-inspecting');
        record.inspected=name;
        record.hotspots.get(name)?.setAttribute('data-inspecting','');
        tip.hidden=!name || !fromStage;
        tip.textContent=title || '';
        record.turn.highlight(name?.slice(4),true);
        if(fromStage) record.game?.hover(name);
        const id=name?.startsWith('ray-')?name.slice(4):null;
        previewRay(record,id,module.turnNoteIndex(id));
      };
      record.openPhoto=trigger=>import(new URL('reveals.mjs',base)).then(panel=>{
        if(visit!==record || record.closing) return;
        reveals ||= panel.mountReveals(view);
        const photo=id==='cabin'?{
          type:'lens',
          src:new URL('../../docs/redesign/ideation/round3/frames/76.jpg', base).href,
          paper:new URL('../../docs/redesign/ideation/round3/figures/p76.webp', base).href,
          alt:'At sunset, Bob lifts a log over his head.',
        }:record.description?.actions.photo;
        if(photo)reveals.show(photo,trigger,link);
      }).catch(()=>{});
      record.turn=module.mountTurn(view,work,{
        id,
        still:reduced.matches,
        atEnd:reduced.matches || new URLSearchParams(location.search).get('act')==='use',
        onChange:()=>record.game?.refresh(),
        onPhoto:record.openPhoto,
        onPhase:(phase,previous)=>window.BobBuilding?.phase(id,phase,previous),
        onChoice:choice=>{
          if(id==='gym' && choice?.id==='help'){
            record.game?.pullBack();
            window.BobBuilding?.answer();
          }
        },
        onUse(kind,value,trigger){
          if(kind==='carry'){
            window.BobBuilding?.carry(value);
            record.requestClose();
            return;
          }
          if(id==='gallery'){
            const selected=record.turn.story.context().choice?.photo;
            reveals?.show({type:'album',selected},trigger);
            return;
          }
          if(id==='balcony'){
            reveals?.show({type:'atlas'},trigger);
            return;
          }
          if(id==='kitchen'){
            location.href='mailto:bobshenruililin@gmail.com?subject=Save%20me%20a%20taste';
            return;
          }
          followingLink(record);
          location.assign(link);
        },
        onRay(id,replay){
          if(replay && record.inspected==='ray-'+id){previewRay(record,id,module.turnNoteIndex(id));return;}
          record.inspect(id?'ray-'+id:null);
          record.game?.hover(id?'ray-'+id:null);
        },
        onLink(event){
          if(event.ctrlKey||event.metaKey||event.altKey||event.shiftKey) return;
          followingLink(record);
        },
      });
    }).catch(()=>{turnModule=null;}) : Promise.resolve();

    function fallback() {
      if(visit!==record || record.closing) return;
      record.game?.destroy();
      record.game=null;
      record.ghost?.remove();
      view.dataset.phase='still';
      markers.replaceChildren();
      const slide = space.querySelector('img');
      const plate=record.turn && id==='cabin'?'round10/board/proposed-paper-cabin.webp':'round7/'+(id==='gallery'?'gallery':'doors/'+id)+'/wide.jpg';
      slide.src=new URL('../../docs/redesign/ideation/'+plate,base);
      slide.alt='Illustration from the '+work.title+' room';
      slide.hidden=false;
      record.turn?.start();
    }

    Promise.all([prepare(),face,turnReady]).then(([module,front])=>{
      if(visit!==record || record.closing) return;
      const description=(record.turn && module.turnPlays[id]) || module.plays[id];
      if(!description){fallback();return;}
      view.style.setProperty('--room-accent',description.accent);
      view.style.setProperty('--room-backdrop',description.backdrop);
      record.description=description;
      workReveal.disabled=false;
      record.game = module.makeWorld({
        id,host:field,stage:space,source:()=>normalized(source()?.getBoundingClientRect()),face:front,delivery:record.delivery,
        still:reduced.matches,
        turn:record.turn?.story,
        onState(phase){
          if (visit!==record) return;
          view.dataset.phase=phase;
          if (phase==='open') record.turn?.start();
        },
        onLine(text){
          if (visit!==record) return;
          if (record.turn) record.turn.line(text);
          else if(caption.textContent!==text) caption.textContent=text;
        },
        onSound(name,amount){sound(record,name,amount);},
        onActivate(name){activate(record,name,record.hotspots.get(name));},
        onHover(name){
          const action=description.actions[name];
          record.inspect?.(action?.ray?name:null,action?.ray?record.hotspots.get(name)?.title:null,true);
        },
        onMarkers(name,x,y,visible,ready){
          const pin=record.hotspots.get(name);
          if(!pin) return;
          pin.hidden=!visible;
          pin.style.transform='translate('+x+'px,'+y+'px) translate(-50%, -50%)';
          if(record.inspected===name && !record.tip.hidden){
            record.tip.style.left=Math.min(Math.max(7,x-48),field.clientWidth-record.tip.offsetWidth-12)+'px';
            record.tip.style.top=Math.max(46,y-44)+'px';
          }
          const action=description.actions[name];
          if(action.type!=='door' || pin.dataset.enter===String(ready)) return;
          pin.dataset.enter=String(ready);
          const label=ready ? action.enter : pin.dataset.label;
          pin.title=label;
          pin.setAttribute('aria-label',label);
        },
        onLost:fallback
      });
      for (const prop of record.game.props) {
        const action=description.actions[prop.id];
        const pin=document.createElement('button');
        pin.className='theatre-pin';
        pin.type='button';
        pin.dataset.prop=prop.id;
        pin.dataset.label=prop.label;
        pin.title=prop.label;
        pin.setAttribute('aria-label',prop.label);
        if(action.type==='link') pin.dataset.enter='true';
        if(action.ray){
          pin.dataset.ray='';
          pin.tabIndex=-1;
          pin.onpointerdown=event=>{pin.dataset.touch=String(event.pointerType==='touch');};
          pin.onpointerenter=event=>{if(event.pointerType!=='touch')record.inspect(prop.id,prop.label,true);};
          pin.onpointerleave=event=>{if(event.pointerType!=='touch')record.inspect(null,null,true);};
        }
        pin.hidden=true;
        if(['print','album','atlas','lens'].includes(action.type)){
          pin.setAttribute('aria-controls','theatre-reveal');
          pin.setAttribute('aria-expanded','false');
        }
        pin.onclick=()=>activate(record,prop.id,pin);
        record.hotspots.set(prop.id,pin);
        markers.append(pin);
      }
      requestAnimationFrame(()=>record.ghost?.remove());
    }).catch(()=>turnReady.then(fallback));
  }

  function hide(done) {
    const record=visit;
    if(!record){done();return;}
    if(record.closing) return;
    record.closing=true;
    reveals?.hide(false);
    view.dataset.phase='closing';
    stopVoices(record);
    const end=()=>{
      if(visit!==record) return;
      unmount();
      done();
    };
    if(record.game) record.game.close(end);
    else end();
  }
  function firstGesture() {
    if(!visit || !visit.fromURL || visit.started) return;
    visit.started=true;
    if(BobScore.gesture()) BobScore.select(visit.id);
    unlockSound();
  }
  close.onclick=()=>visit?.requestClose();
  view.addEventListener('cancel',event=>{event.preventDefault();visit?.requestClose();});
  view.addEventListener('keydown',event=>{
    if(event.key==='Escape'){
      event.stopPropagation();
      if(reveals?.open()){
        event.preventDefault();
        reveals.hide();
      }
    }
  });
  view.addEventListener('click',event=>{
    if(event.isTrusted && event.target.closest('button,a') && !event.target.closest('.theatre-close,[data-sound]')) firstGesture();
  },true);
  window.addEventListener('bob-sound-change',()=>{
    if (!visit) return;
    if (window.BobScore.isEnabled()) unlockSound();
    else stopVoices(visit);
  });
  workLink.addEventListener('click',event=>{
    if(event.ctrlKey||event.metaKey||event.altKey||event.shiftKey)return;
    followingLink(visit);
  });
  addEventListener('pageshow',()=>{
    if(visit) clearTimeout(visit.linkTimer);
    pending.textContent='';
  });

  addEventListener('resize',()=>{
    if(!visit || visit.closing) return;
    requestAnimationFrame(()=>visit?.source()?.classList.add('drawer-source'));
  });

  window.BobTheatre={
    show,hide,unmount,
    open(){return view.open;},
    warm(){if(!navigator.connection?.saveData) prepare().catch(()=>{});}
  };
})();
