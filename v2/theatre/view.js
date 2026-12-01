(() => {
  const base = document.currentScript.src;
  const view = document.getElementById('theatre-view');
  if (!view?.showModal) return;
  const field = view.querySelector('.theatre-world');
  const space = view.querySelector('.theatre-centre');
  const markers = view.querySelector('.theatre-markers');
  const close = view.querySelector('.theatre-close');
  const actions = view.querySelector('.theatre-actions');
  const caption = view.querySelector('.theatre-caption');
  const workLink = view.querySelector('.theatre-destination');
  const discovery = view.querySelector('.theatre-discovery');
  const discoveryTitle = discovery.querySelector('h3');
  const discoveryLink = discovery.querySelector('a');
  const discoveryImage = discovery.querySelector('img');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const narrow = matchMedia('(max-width: 790px), (max-aspect-ratio: 1/1)');
  let engine, visit, audio;
  const soundFiles = new Map();

  function prepare() {
    if (!engine) engine=import(new URL('world.mjs',base)).catch(error=>{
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
    for(const name of ['drawer','pages','duck','spark']) getSound(name);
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

  function clear(record) {
    if(!record) return;
    record.game?.destroy();
    record.ghost?.remove();
    for(const voice of record.voices) {
      try{voice.stop();}catch{}
    }
    document.querySelectorAll('#b .drawer-source').forEach(node=>node.classList.remove('drawer-source'));
  }

  function hideDiscovery(restoreFocus = false) {
    if (discovery.hidden) return;
    discovery.hidden=true;
    const button=visit?.discoveryButton;
    button?.setAttribute('aria-expanded','false');
    if (restoreFocus) button?.focus({preventScroll:!narrow.matches});
  }

  function revealDiscovery(record, opened) {
    const detail=record.discovery;
    const button=record.discoveryButton;
    if(detail.closeLabel){
      const label=opened ? detail.closeLabel : button.dataset.openLabel;
      button.textContent=label;
      record.hotspots.get(detail.prop).title=label;
    }
    if(opened===false){hideDiscovery();return;}
    if(!discovery.hidden) return;
    discovery.querySelector('.theatre-discovery-label').textContent=detail.label;
    discoveryTitle.textContent=detail.title;
    discovery.querySelector('.theatre-discovery-copy').textContent=detail.text;
    discoveryLink.href=detail.href;
    discoveryLink.querySelector('span').textContent=detail.action+' ↗';
    discoveryImage.hidden=!detail.image;
    if(detail.image){
      discoveryImage.src=detail.image;
      discoveryImage.alt=detail.alt;
    }else discoveryImage.removeAttribute('src');
    discovery.hidden=false;
    button.setAttribute('aria-expanded','true');
    discoveryTitle.focus({preventScroll:true});
    if(narrow.matches) discovery.scrollIntoView({block:'nearest',behavior:reduced.matches?'instant':'smooth'});
  }

  function unmount() {
    hideDiscovery();
    clear(visit);
    visit=null;
    if(view.open) view.close();
    view.removeAttribute('data-phase');
    field.replaceChildren();
    actions.replaceChildren();
    markers.replaceChildren();
  }

  function normalized(rect) {
    return rect && rect.width && rect.height ? rect : space.getBoundingClientRect();
  }

  function show({id,room,link,work,fromURL,requestClose}) {
    hideDiscovery();
    clear(visit);
    const source=()=>[...document.querySelectorAll('#b [data-room]')].find(el=>el.dataset.room===room);
    const tile=source();
    const previousRect=normalized(tile?.getBoundingClientRect());
    const record={id,source,voices:new Set(),hotspots:new Map(),requestClose,fromURL,started:false,closing:false};
    visit=record;
    actions.replaceChildren();
    markers.replaceChildren();
    caption.textContent='';
    view.querySelector('h2').textContent=work.title;
    view.querySelector('.theatre-bridge').textContent=work.bridge;
    view.querySelector('.theatre-credit').textContent=work.credit;
    workLink.textContent=work.action+' ↗';
    workLink.href=link;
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
      actions.replaceChildren();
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
      view.querySelector('.theatre-bridge').textContent=description.bridge;
      view.querySelector('.theatre-credit').textContent=description.credit || work.credit;
      record.discovery=description.discovery;
      record.game = module.makeWorld({
        id,host:field,stage:space,source:()=>normalized(source()?.getBoundingClientRect()),face:front,
        still:reduced.matches,
        onState(phase){
          if (visit!==record) return;
          view.dataset.phase=phase;
          for(const button of actions.children) button.disabled=false;
        },
        onLine(text){ if (visit===record) caption.textContent=text; },
        onSound(name,amount){sound(record,name,amount);},
        onPoke(name,opened){
          view.dataset.playedProp=name;
          if(visit===record && name===record.discovery?.prop) revealDiscovery(record,opened);
        },
        onMarkers(name,x,y,visible){
          const pin=record.hotspots.get(name);
          if(!pin) return;
          pin.hidden=!visible;
          pin.style.transform='translate('+x+'px,'+y+'px) translate(-50%, -50%)';
        },
        onLost:fallback
      });
      for (const prop of record.game.props) {
        const button=document.createElement('button');
        button.type='button';button.textContent=prop.label;button.dataset.poke=prop.id;
        button.disabled=true;
        if(prop.id===record.discovery?.prop){
          button.setAttribute('aria-controls',discovery.id);
          button.setAttribute('aria-expanded','false');
          button.dataset.openLabel=prop.label;
          record.discoveryButton=button;
        }
        button.onclick=()=>{unlockSound();record.game?.poke(prop.id);};
        actions.append(button);
        const pin=document.createElement('button');
        pin.className='theatre-pin';pin.type='button';pin.tabIndex=-1;
        pin.title=prop.label;pin.hidden=true;
        pin.onclick=button.onclick;
        record.hotspots.set(prop.id,pin);
        markers.append(pin);
      }
      if(!reduced.matches) {
        const replay=document.createElement('button');
        replay.type='button';replay.textContent='Replay';replay.disabled=true;
        replay.onclick=()=>{
          hideDiscovery();
          if(record.discovery?.closeLabel){
            const button=record.discoveryButton;
            button.textContent=button.dataset.openLabel;
            record.hotspots.get(record.discovery.prop).title=button.dataset.openLabel;
          }
          window.BobScore.select(id);
          unlockSound();
          record.game?.replay();
        };
        actions.append(replay);
      }
      requestAnimationFrame(()=>record.ghost?.remove());
    }).catch(fallback);
  }

  function hide(done) {
    const record=visit;
    if(!record){done();return;}
    if(record.closing) return;
    record.closing=true;
    view.dataset.phase='closing';
    for(const voice of record.voices) {
      try{voice.stop();}catch{}
    }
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
    const score=document.getElementById('room-waltz');
    if(score.paused && score.currentTime < .01) window.BobScore.select(visit.id);
    unlockSound();
  }
  close.onclick=()=>visit?.requestClose();
  discovery.querySelector('button').onclick=()=>hideDiscovery(true);
  view.addEventListener('cancel',event=>{event.preventDefault();visit?.requestClose();});
  view.addEventListener('keydown',event=>{
    if(event.key==='Escape') event.stopPropagation();
    else if(event.key==='Enter'||event.key===' ') firstGesture();
  });
  view.addEventListener('pointerdown',event=>{if(event.target!==close) firstGesture();});
  workLink.addEventListener('click',event=>{
    if(event.ctrlKey||event.metaKey||event.altKey||event.shiftKey)return;
    window.BobScore.stop();
    if(!workLink.href.startsWith('mailto:')||!window.BobContact) return;
    event.preventDefault();
    window.BobContact.open({title:'Try Eating Simulator',href:workLink.href,returnFocus:workLink});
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
