(() => {
  const base = document.currentScript.src;
  const view = document.getElementById('theatre-view');
  if (!view?.showModal) return;
  const field = view.querySelector('.theatre-world');
  const space = view.querySelector('.theatre-centre');
  const markers = view.querySelector('.theatre-markers');
  const close = view.querySelector('.theatre-close');
  const caption = view.querySelector('.theatre-caption');
  const workLink = view.querySelector('a.theatre-destination');
  const workReveal = view.querySelector('[data-open-reveal]');
  const pending = view.querySelector('.theatre-pending');
  const note = view.querySelector('.theatre-note');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let engine, reveals, visit, audio;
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
    for(const voice of record.voices) {
      try{voice.stop();}catch{}
    }
  }

  function clear(record) {
    if(!record) return;
    clearTimeout(record.linkTimer);
    pending.textContent='';
    record.game?.destroy();
    record.ghost?.remove();
    stopVoices(record);
    document.querySelectorAll('#b .drawer-source').forEach(node=>node.classList.remove('drawer-source'));
  }

  function followingLink(record) {
    window.BobScore.stop();
    if(!record) return;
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
    if (action.type==='link' || (action.type==='door' && trigger.dataset.enter==='true')) {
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
    view.removeAttribute('data-has-note');
    note.hidden=true;
    note.replaceChildren();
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
    visit=record;
    markers.replaceChildren();
    delete view.dataset.playedProp;
    caption.textContent='';
    view.querySelector('h2').textContent=work.title;
    view.querySelector('.theatre-bridge').textContent=work.bridge;
    view.querySelector('.theatre-credit').textContent=work.credit || '';
    const template=work.note && document.getElementById('note-'+work.note);
    note.replaceChildren(...(template ? [template.content.cloneNode(true)] : []));
    note.hidden=!template;
    view.toggleAttribute('data-has-note',Boolean(template));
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
    close.focus({preventScroll:true});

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
    const face = imageOfTile(tile,previousRect);
    tile?.classList.add('drawer-source');
    if(!fromURL){
      unlockSound();
      if(!reduced.matches) sound(record,'drawer',.63);
    }

    function fallback() {
      if(visit!==record || record.closing) return;
      record.game?.destroy();
      record.game=null;
      record.ghost?.remove();
      view.dataset.phase='still';
      markers.replaceChildren();
      const slide = space.querySelector('img');
      slide.src=new URL('../../docs/redesign/ideation/round7/'+(id==='gallery'?'gallery':'doors/'+id)+'/wide.jpg',base);
      slide.alt='Illustration from the '+work.title+' room';
      slide.hidden=false;
    }

    Promise.all([prepare(),face]).then(([module,front])=>{
      if(visit!==record || record.closing) return;
      const description=module.plays[id];
      if(!description){fallback();return;}
      view.style.setProperty('--room-accent',description.accent);
      view.style.setProperty('--room-backdrop',description.backdrop);
      record.description=description;
      workReveal.disabled=false;
      record.game = module.makeWorld({
        id,host:field,stage:space,source:()=>normalized(source()?.getBoundingClientRect()),face:front,
        still:reduced.matches,
        onState(phase){
          if (visit!==record) return;
          view.dataset.phase=phase;
        },
        onLine(text){ if (visit===record) caption.textContent=text; },
        onSound(name,amount){sound(record,name,amount);},
        onActivate(name){activate(record,name,record.hotspots.get(name));},
        onMarkers(name,x,y,visible,ready){
          const pin=record.hotspots.get(name);
          if(!pin) return;
          pin.hidden=!visible;
          pin.style.transform='translate('+x+'px,'+y+'px) translate(-50%, -50%)';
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
        pin.hidden=true;
        if(['print','album','atlas'].includes(action.type)){
          pin.setAttribute('aria-controls','theatre-reveal');
          pin.setAttribute('aria-expanded','false');
        }
        pin.onclick=()=>activate(record,prop.id,pin);
        record.hotspots.set(prop.id,pin);
        markers.append(pin);
      }
      requestAnimationFrame(()=>record.ghost?.remove());
    }).catch(fallback);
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
    else if(event.key==='Enter'||event.key===' ') firstGesture();
  });
  view.addEventListener('click',event=>{if(event.target!==close) firstGesture();},true);
  window.addEventListener('bob-sound-change',()=>{
    if (!visit) return;
    if (window.BobScore.isEnabled()) unlockSound();
    else stopVoices(visit);
  });
  workLink.addEventListener('click',event=>{
    if(event.ctrlKey||event.metaKey||event.altKey||event.shiftKey)return;
    followingLink(visit);
  });
  note.addEventListener('click',event=>{
    const button=event.target.closest('[data-note-choice]');
    if(!button) return;
    const choice=button.dataset.noteChoice;
    for(const option of note.querySelectorAll('[data-note-choice]')) {
      option.setAttribute('aria-pressed',String(option===button));
    }
    for(const panel of note.querySelectorAll('[data-note-panel]')) {
      panel.hidden=panel.dataset.notePanel!==choice;
    }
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
