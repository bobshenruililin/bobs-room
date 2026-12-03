(() => {
  const base=document.currentScript.src;
  const building=document.querySelector('#b');
  if(!building)return;
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const lit=['cabin','train','library'];
  const names={cabin:'Carryistic',train:'Crossing Lives',library:'Heat & Health'};
  const cast=[
    {room:'reading',file:'reader-goat'},
    {room:'kitchen',file:'kitchen-duck'},
    {room:'gallery',file:'museum-statue'},
    {room:'gym',file:'paper-crane'},
  ];
  const pairs={
    pip:{target:'library',label:'Pip',message:'Pip cools the room. Two projects about health.'},
    ray:{target:'darkroom',label:'Carryistic ray',message:'Carry’s colour reaches the darkroom.'},
    parcel:{target:'kitchen',label:'Parcel',message:'Something’s on its way.'},
  };
  const roomArt=(file)=>new URL('theatre/art/'+file+'.webp',base).href;
  const root=(path)=>new URL('../'+path,base).href;
  const reduced=()=>motion.matches;
  const read=(key)=>{
    try{return JSON.parse(sessionStorage.getItem(key))||[];}catch{return [];}
  };
  const save=(key,set)=>{
    try{sessionStorage.setItem(key,JSON.stringify([...set]));}catch{}
  };
  const turns=new Set(read('bob-turns-seen').filter(id=>lit.includes(id)));
  const visits=new Set(read('bob-rooms-seen'));
  const discoveries=new Set(read('bob-room-pairs').filter(id=>Object.hasOwn(pairs,id)));
  const delivered = new Map();
  let links, carry, returnTone, notice, stamp, line, drawThread=false, riding=false, roofAnimation, facadeAnimation;
  let clock, scoreTimer, hoverStep=0;
  const buses=new Set();
  const query=new URLSearchParams(location.search);
  const night=()=>query.get('light')==='night' || (query.get('light')!=='day' && (new Date().getHours()>=19 || new Date().getHours()<6));
  const isWindow=id=>building.querySelector('[data-room-id="'+id+'"]');
  const waltz=[65,69,72,74,72,69,67,70,74,72,70,67,65,69,72,77,76,72,65,67,70,69,65,60];
  const motifs={cabin:[65,72,69],train:[67,74,72],library:[70,72,77],finish:[72,76,79],
    gym:[53,60,62],stage:[69,72,76],darkroom:[62,69,76],reading:[62,65,69],meditation:[57,62,67],
    gallery:[57,62,65],kitchen:[65,69,72],balcony:[69,67,64],roof:[62,65,72]};
  const beat=.5;

  function element(tag,className,copy) {
    const node=document.createElement(tag);
    if(className)node.className=className;
    if(copy)node.textContent=copy;
    return node;
  }
  function img(file,cls) {
    const node=element('img',cls);
    node.src=roomArt(file);
    node.alt='';
    node.decoding='async';
    return node;
  }
  function button(label,handler,cls) {
    const control=element('button',cls,label);
    control.type='button';
    control.onclick=handler;
    return control;
  }
  function box(node){return node?.getBoundingClientRect();}
  function middle(node) {
    const r=box(node);
    return r?{x:r.left+r.width/2,y:r.top+r.height/2}:null;
  }
  function audioContext() {
    if (!window.BobScore?.isEnabled() || document.hidden || !window.AudioContext)return;
    try{
      clock ||= new AudioContext();
      if(clock.state!=='running')clock.resume().catch(()=>{});
      return clock;
    }catch{return undefined;}
  }
  function note(midi,at,level=.032,duration=.5,wave='sine') {
    if(!clock || clock.state!=='running' || !window.BobScore?.isEnabled())return;
    const voice=clock.createOscillator(), gain=clock.createGain();
    const start=Math.max(clock.currentTime,at);
    voice.type=wave;
    voice.frequency.value=440*2**((midi-69)/12);
    gain.gain.setValueAtTime(.0001,start);
    gain.gain.exponentialRampToValueAtTime(level,start+.022);
    gain.gain.exponentialRampToValueAtTime(.0001,start+duration);
    voice.connect(gain);
    gain.connect(clock.destination);
    voice.start(start);
    voice.stop(start+duration+.026);
    buses.add(voice);
    voice.onended=()=>{buses.delete(voice);voice.disconnect();gain.disconnect();};
  }
  function stopMusic(){
    clearInterval(scoreTimer);scoreTimer=null;
    for(const voice of buses)try{voice.stop();}catch{}
  }
  function startBed() {
    if(!visits.size || !audioContext() || links?.active() || scoreTimer)return;
    let measure=0;
    const play=()=>{
      if(links?.active() || document.hidden || !window.BobScore?.isEnabled()){stopMusic();return;}
      const time=clock.currentTime+.038;
      const root=[53,58,55,60,53,62,58,60][measure%8];
      note(root-12,time,.018,1.42);
      note(root+7,time+.5,.012,.71,'triangle');
      note(waltz[measure*3%waltz.length],time+.98,.014,.59);
      const palette=[...visits].filter(id=>motifs[id]);
      const factor=1/Math.sqrt(Math.max(1,palette.length));
      palette.forEach((id,i)=>{
        const at=time+.24+i%6*.21;
        const layer=lit.includes(id)?.019:.012;
        note(motifs[id][measure%3],at,layer*factor,night()?.39:.57,i%3?'sine':'triangle');
      });
      measure++;
    };
    play();scoreTimer=setInterval(play,3*beat*1000);
  }
  function pluck(node) {
    if(!audioContext() || night() && visits.size===0)return;
    const i=[...building.querySelectorAll('.cell')].indexOf(node);
    const at=Math.ceil((clock.currentTime+.04)/(beat/4))*(beat/4);
    note(waltz[(Math.max(0,i)+hoverStep++)%waltz.length],at,.03,.42,'triangle');
  }

  function showMessage(text) {
    if(!notice)return;
    notice.textContent=text;
    clearTimeout(returnTone);
    returnTone=setTimeout(()=>{if(notice)notice.textContent='';},3800);
  }
  function refreshStamp() {
    if(!stamp)return;
    const badge=stamp.querySelector('button');
    stamp.hidden=!carry && discoveries.size===0;
    badge.textContent=carry?carry.label+' · choose a window':discoveries.size+' of 3 pairs';
    badge.draggable=!!carry;
    badge.disabled=!carry;
  }
  function tint(id,color) {
    const tile=isWindow(id);
    if(!tile || reduced())return;
    tile.dataset.reaction=color;
    setTimeout(()=>{if(tile.dataset.reaction===color)delete tile.dataset.reaction;},1150);
  }
  function matched(id) {
    if(!carry)return false;
    const piece=carry;
    carry=null;
    refreshStamp();
    const info=pairs[piece.id];
    if(!info || info.target!==id){
      showMessage(piece.label+' went back to its room.');
      return true;
    }
    discoveries.add(piece.id);
    save('bob-room-pairs',discoveries);
    delivered.set(id,{...piece,message:info.message});
    refreshStamp();
    showMessage(info.message);
    tint(id,piece.id);
    links?.open(id);
    return true;
  }

  function bring(){
    const dialog=document.querySelector('#bring-dialog');
    if(dialog?.showModal && !dialog.open)dialog.showModal();
  }

  function comparison(){
    const dialog=document.querySelector('#thread-comparison');
    if(dialog?.showModal && !dialog.open)dialog.showModal();
  }

  function paths() {
    line?.remove();
    if(turns.size<2 || !isWindow('cabin'))return;
    const origin=box(building);
    const points=lit.map(id=>box(isWindow(id))).map((r,i)=>[
      r.left-origin.left+r.width*(i===0?.71:.24),r.top-origin.top+r.height*.23,
    ]);
    const overlay=element('div','building-thread');
    const place=points[1];
    const buttonNode=button('What the first view hid',comparison,'thread-button');
    buttonNode.style.left=Math.min(origin.width-84,Math.max(84,place[0]))+'px';
    buttonNode.style.top=place[1]+'px';
    overlay.append(buttonNode);
    const ns='http://www.w3.org/2000/svg';
    const svg=document.createElementNS(ns,'svg');
    svg.setAttribute('viewBox','0 0 '+origin.width+' '+origin.height);
    svg.setAttribute('aria-hidden','true');
    const thread=document.createElementNS(ns,'path');
    const pathString='M'+points.map(([x,y],i)=>i?'Q'+((points[i-1][0]+x)/2)+','+(Math.min(points[i-1][1],y)-24)+' '+x+','+y:x+','+y).join(' ');
    thread.setAttribute('d',pathString);
    svg.append(thread);
    overlay.prepend(svg);
    building.append(overlay);
    line=overlay;
    if(drawThread && !reduced()){
      const length=thread.getTotalLength();
      thread.style.strokeDasharray=length;
      thread.animate([{strokeDashoffset:length},{strokeDashoffset:0}],{duration:1420,easing:'linear',fill:'both'});
      const crane=img('paper-crane','thread-crane');
      crane.style.offsetPath='path("'+pathString+'")';
      overlay.append(crane);
      crane.animate([{offsetDistance:'0%'},{offsetDistance:'100%'}],{duration:1420,easing:'linear',fill:'both'}).finished.then(()=>crane.remove(),()=>{});
      for(const id of lit)if(!turns.has(id))tint(id,'lamp');
    }
    drawThread=false;
  }

  function adorn() {
    const previous=building.querySelector('.building-tools');
    previous?.remove();
    const panel=element('nav','building-tools');
    panel.setAttribute('aria-label','Building tour');
    panel.append(button('3 rooms · 90 s',()=>ride('cabin','roof')));
    const making=element('a','','Making of ↗');
    making.href=new URL('work/making-of.html',base).href;
    panel.append(making);
    building.append(panel);
    const old=building.querySelector('.building-carry');
    old?.remove();
    stamp=element('div','building-carry');
    stamp.append(button('',()=>{
      if(!carry)return;
      showMessage(carry.label+' went back to its room.');
      carry=null;
      refreshStamp();
    }));
    stamp.querySelector('button').ondragstart=event=>{
      if(carry)event.dataTransfer.setData('text/plain',carry.id);
    };
    building.append(stamp);
    refreshStamp();
    notice=building.querySelector('.building-notice')||element('p','building-notice');
    notice.setAttribute('role','status');
    building.append(notice);
  }

  function nightStory(){
    building.dataset.night=String(night());
    building.querySelectorAll('.night-actor').forEach(node=>node.remove());
    if(!night())return;
    for(const [id,file,label] of [
      ['cabin','reader-goat','Goat sleeps by the cabin fire'],
      ['roof','museum-statue','Statue watches the moon from the roof'],
      ['kitchen','kitchen-duck','Duck cracks the fridge open for light'],
    ]){
      const tile=isWindow(id);
      if(!tile)continue;
      const cutout=img(file,'night-actor');
      cutout.alt=label;
      tile.append(cutout);
      if(id==='roof')tile.append(element('span','night-moon'));
    }
  }

  function render() {
    for(const tile of building.querySelectorAll('.cell')){
      const id=tile.dataset.roomId;
      if(lit.includes(id))tile.dataset.lit='';
      if(visits.has(id))tile.dataset.visited='';
      tile.onpointerenter=event=>{if(event.pointerType==='mouse')pluck(tile);};
      tile.ondragover=event=>{if(carry)event.preventDefault();};
      tile.ondrop=event=>{if(carry){event.preventDefault();matched(id);}};
    }
    building.querySelector('.night-moon')?.remove();
    nightStory();
    adorn();
    paths();
  }
  function ready() {
    if(links?.active())return;
    render();
    startBed();
  }

  function ride(id,from) {
    if(riding || !isWindow(id) || !links)return;
    riding=true;
    const arrive=()=>{riding=false;links.open(id);};
    const board=()=>{
      const fromPoint=middle(isWindow(from)), to=middle(isWindow(id));
      if(!fromPoint||!to||reduced()){arrive();return;}
      const lift=element('span','paper-lift',names[id]||'Lift');
      lift.setAttribute('aria-hidden','true');
      building.append(lift);
      const dx=to.x-fromPoint.x,dy=to.y-fromPoint.y;
      lift.style.left=fromPoint.x+'px';lift.style.top=fromPoint.y+'px';
      if(audioContext())note(77,clock.currentTime+.03,.032,.64);
      lift.animate([
        {transform:'translate(-50%,-50%) scale(.72)',opacity:0},
        {transform:'translate(calc(-50% + '+dx*.13+'px),calc(-50% + '+dy*.13+'px))',opacity:1,offset:.16},
        {transform:'translate(calc(-50% + '+dx+'px),calc(-50% + '+dy+'px))',opacity:1,offset:.88},
        {transform:'translate(calc(-50% + '+dx+'px),calc(-50% + '+dy+'px)) scale(.94)',opacity:0},
      ],{duration:700,easing:'ease-in-out',fill:'both'}).finished.then(()=>{
        lift.remove();arrive();
      },()=>{lift.remove();riding=false;});
    };
    if(links.active())links.close(board);
    else board();
  }

  function answer(){
    if(reduced())return;
    const theatre=document.getElementById('theatre-view');
    if(!theatre?.open || theatre.dataset.room!=='gym')return;
    const to=middle(isWindow('gym'));
    if(!to)return;
    facadeAnimation?.abort();
    facadeAnimation=new AbortController();
    const signal=facadeAnimation.signal;
    theatre.dataset.facade='';
    const road=element('div','facade-cast');
    road.setAttribute('aria-hidden','true');
    theatre.append(road);
    const clocks=cast.map(({room,file},i)=>{
      const from=middle(isWindow(room))||to;
      if(room==='gym'){from.y-=94;from.x+=17;}
      const runner=img(file,'facade-runner');
      runner.style.left=from.x+'px';runner.style.top=from.y+'px';
      road.append(runner);
      const dx=to.x-from.x,dy=to.y-from.y;
      const hop=(fraction,rise,rot)=>({transform:
        'translate(calc(-50% + '+(dx*fraction)+'px),calc(-66% + '+(dy*fraction-rise)+'px)) rotate('+rot+'deg)'});
      return runner.animate([{...hop(0,0,0),opacity:0},{...hop(.10,17,-7),opacity:1,offset:.17},
        {...hop(.34,10,5),opacity:1},{...hop(.62,22,-9),opacity:1},
        {...hop(.86,15,7),opacity:1},{...hop(1,0,0),opacity:0}],
      {duration:1120,delay:i*87,fill:'both',easing:'linear'});
    });
    const finish=()=>{
      road.remove();
      delete theatre.dataset.facade;
    };
    signal.addEventListener('abort',()=>{clocks.forEach(clock=>clock.cancel());finish();},{once:true});
    Promise.allSettled(clocks.map(clock=>clock.finished)).then(()=>{if(!signal.aborted)finish();});
  }

  function react(id){
    if(reduced() || !isWindow(id))return;
    const first=box(isWindow(id));
    const adjacent=[...building.querySelectorAll('.cell')].filter(node=>{
      if(node.dataset.roomId===id)return false;
      const r=box(node);
      const overlapX=Math.min(r.right,first.right)-Math.max(r.left,first.left);
      const overlapY=Math.min(r.bottom,first.bottom)-Math.max(r.top,first.top);
      if(id==='cabin')return overlapX>10 && Math.abs(first.top-r.bottom)<15;
      if(id==='finish')return overlapX>10 && Math.abs(r.top-first.bottom)<15;
      if(id==='library')return overlapY>10 && Math.abs(r.left-first.right)<15;
      return overlapX>10 && (Math.abs(r.bottom-first.top)<15 || Math.abs(r.top-first.bottom)<15)
        || overlapY>10 && (Math.abs(r.right-first.left)<15 || Math.abs(r.left-first.right)<15);
    });
    for(const tile of adjacent)tint(tile.dataset.roomId,id);
  }

  function tileFlight(){
    if(reduced())return;
    const theatre=document.getElementById('theatre-view');
    const there=middle(isWindow('meditation'));
    if(!there||!theatre?.open)return;
    const tile=element('img','meditation-flight');
    tile.src=root('assets/art/room-v4.webp');
    tile.alt='';
    theatre.append(tile);
    tile.animate([{transform:'translate(-50%,-50%) rotate(-7deg) scale(1)',opacity:1},
      {transform:'translate(calc(-50% + '+(there.x-innerWidth/2)+'px),calc(-50% + '+(there.y-innerHeight*.33)+'px)) rotate(0deg) scale(.33)',opacity:0}],
      {duration:820,delay:2940,easing:'cubic-bezier(.4,.01,.5,1)',fill:'forwards'}).finished.then(()=>tile.remove(),()=>{});
  }

  function stopRoof(){
    roofAnimation?.abort();
    roofAnimation=null;
  }

  function roof(finish){
    stopRoof();
    const stage=document.querySelector('#roof-paper-turn');
    if(!stage || reduced() || navigator.connection?.saveData){finish();return;}
    const controller=new AbortController();
    roofAnimation=controller;
    const {signal}=controller;
    const props=stage.querySelector('.roof-parts');
    const title=stage.querySelector('strong');
    const caption=stage.querySelector('[data-roof-caption]');
    const skip=stage.querySelector('button');
    const timers=[];
    const after=(ms,action)=>timers.push(setTimeout(()=>{if(!signal.aborted)action();},ms));
    const complete=()=>{
      stopRoof();
      phase('roof','use');
      finish();
    };
    signal.addEventListener('abort',()=>{
      timers.forEach(clearTimeout);
      props.replaceChildren();
      stage.hidden=true;
    },{once:true});
    stage.dataset.roofStep='intro';
    title.textContent='Bob Shen · Global health student';
    caption.textContent='Introducing Bob.';
    skip.onclick=complete;
    stage.hidden=false;
    after(360,()=>{
      stage.dataset.roofStep='props';
      caption.textContent='The rooms send a few things up.';
      const papers=[['ray','#db7c58'],['parcel','#be916b'],['thermometer','#f16b58'],['pip','#8fbfc5'],['plane','#eed7a8'],['chain','#8f7189']];
      papers.forEach(([kind,color],i)=>{
        const piece=kind==='pip'?img('crochet-pip','roof-part pip'):element('span','roof-part '+kind);
        piece.style.setProperty('--ink',color);
        piece.style.setProperty('--x',(17+i*12.4)+'%');
        props.append(piece);
        piece.animate([{translate:'0 -42dvh',rotate:(i%2?1:-1)*55+'deg',opacity:0},
          {translate:'0 6vh',rotate:(i%2?-1:1)*18+'deg',opacity:1,offset:.72},
          {translate:'0 1vh',rotate:(i%2?1:-1)*10+'deg',opacity:1}],
        {duration:740,delay:i*142,fill:'both',easing:'cubic-bezier(.27,.56,.68,1)'});
        after(440+i*142,()=>{if(audioContext())note(waltz[i*2],clock.currentTime+.025,.032,.59,'triangle');});
      });
    });
    after(1750,()=>{
      stage.dataset.roofStep='build';
      title.textContent='I turn research and ideas into things people can explore.';
      caption.textContent='The name card was the building.';
      for(const [i,piece] of [...props.children].entries()){
        piece.animate([{transform:'scale(1)'},{transform:'translateX('+((2.5-i)*23)+'px) translateY(40px) scale(.18)',opacity:0}],
          {duration:510,fill:'both',easing:'ease-in-out'});
      }
    });
    after(3390,complete);
  }

  function phase(id,phase,previous){
    if(phase==='draft' && !previous)stopMusic();
    if(phase==='throw'){
      react(id);
      if(id==='meditation')tileFlight();
    }
    if(phase==='use'){
      visits.add(id);
      save('bob-rooms-seen',visits);
      if(lit.includes(id)){
        const was=turns.size;
        turns.add(id);
        drawThread ||= was<2 && turns.size===2;
        save('bob-turns-seen',turns);
      }
    }
  }
  window.addEventListener('bob-sound-change',()=>{if(window.BobScore?.isEnabled())startBed();else stopMusic();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stopMusic();else startBed();});
  document.addEventListener('keydown',event=>{
    if(event.altKey || event.ctrlKey || event.metaKey || document.querySelector('dialog[open]') || links?.active())return;
    if(event.target instanceof HTMLElement && event.target.closest('input,textarea,select,[contenteditable]'))return;
    if(event.key.toLowerCase()==='t')ride('cabin','roof');
    if(event.key.toLowerCase()==='h')links?.open('roof');
    if(event.key.toLowerCase()==='c')bring();
  });

  window.BobBuilding={
    configure(config){links=config;},
    render,ready,phase,answer,bring,stopMusic,roof,stopRoof,
    nextFor(id){return lit.includes(id)?lit[lit.indexOf(id)+1]:undefined;},
    clearStage(){
      facadeAnimation?.abort();
      document.querySelector('.meditation-flight')?.remove();
    },
    next(id){const next=lit.indexOf(id)+1;if(lit.includes(id) && lit[next])ride(lit[next],id);},
    carry(value){
      const entry=pairs[value.id];
      if(!entry)return;
      carry={...value,label:entry.label};
      refreshStamp();
      showMessage('Tap a window to deliver '+entry.label+'.');
    },
    drop:matched,
    delivery(id){
      const item=delivered.get(id);
      delivered.delete(id);
      return item;
    },
    cue(id,index=0){if(audioContext())note(waltz[index%waltz.length],clock.currentTime+.03,.029,.52,'triangle');},
  };
})();
