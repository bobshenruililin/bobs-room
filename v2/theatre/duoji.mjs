import { Three } from './kit.mjs';

const original = new URL('../../assets/art/shiba.webp', import.meta.url);

export function buildDuoji(kit) {
  const canvas=Object.assign(document.createElement('canvas'),{width:54,height:46});
  const ctx=canvas.getContext('2d',{willReadFrequently:true});
  const crop=Object.assign(document.createElement('canvas'),{width:30,height:40});
  const small=crop.getContext('2d');
  const map=new Three.CanvasTexture(canvas);
  map.colorSpace=Three.SRGBColorSpace;
  map.magFilter=map.minFilter=Three.NearestFilter;
  map.generateMipmaps=false;
  const dog=kit.group();
  const body=kit.surfacePlane(1.13,.97,0,.423,0,new Three.MeshStandardMaterial({
    map, alphaTest:.5, side:Three.DoubleSide, roughness:1,
    emissiveMap:map, emissive:0xffffff, emissiveIntensity:.35
  }),dog);
  const source=new Image();
  source.src=original.href;
  let ready=false, frame=-2;
  source.decode().then(()=>{
    if(kit.disposed) return;
    small.imageSmoothingEnabled=false;
    // This is the same crop defined in assets/art/frames.json for the original room.
    small.drawImage(source,275,160,699,938,0,0,30,40);
    ready=true;
    paint(-1);
    kit.invalidate();
  }).catch(()=>{});
  ctx.imageSmoothingEnabled=false;

  function shape(color, points) {
    ctx.fillStyle=color;
    ctx.beginPath();
    points.forEach(([x,y],i)=>{if(i) ctx.lineTo(x,y);else ctx.moveTo(x,y);});
    ctx.closePath();
    ctx.fill();
  }

  function paws(left, front, rear, lift, muted) {
    const outline=muted ? '#252025' : '#211b1e';
    const tan=muted ? '#9d6844' : '#c58a51';
    const cream=muted ? '#bb905d' : '#f0cc8d';
    for(const [hip,x,high] of [[left,rear,lift],[left+17,front,!lift]]){
      const y=high?35:43;
      const kneeX=Math.round((hip+x)/2)+(high?-3:0);
      shape(outline,[[hip-2,26],[hip+3,27],[kneeX+3,y-7],[x+4,y-3],[x+5,y],
        [x-3,y],[x-4,y-3],[kneeX-2,y-5]]);
      shape(tan,[[hip-1,28],[hip+2,29],[kneeX+1,y-6],[x+2,y-3],[x+3,y-2],
        [x-2,y-2],[kneeX-1,y-5]]);
      ctx.fillStyle=cream;ctx.fillRect(x-2,y-3,5,2);
    }
  }

  function paint(next) {
    if(!ready || frame===next) return;
    frame=next;
    ctx.clearRect(0,0,54,46);
    if(next<0){
      ctx.drawImage(crop,12,3);
    }else{
      const step=[[30,12],[37,20],[43,15],[35,9],[29,17],[40,13]][next];
      const bounce=next===2||next===5?2:0;
      paws(14,step[0]-2,step[1]+3,next<3,true);
      shape('#1f1c1d',[[6,25],[2,24+bounce],[1,20+bounce],[2,14+bounce],[6,10+bounce],[12,11+bounce],
        [15,15+bounce],[13,19+bounce],[9,20+bounce],[9,18+bounce],[11,15+bounce],[8,14+bounce],[6,16+bounce],[7,20],[14,21]]);
      shape('#c18b55',[[3,17+bounce],[4,14+bounce],[7,12+bounce],[11,12+bounce],[12,15+bounce],[10,14+bounce],
        [7,14+bounce],[5,18+bounce],[5,21+bounce],[4,20+bounce]]);
      shape('#211e20',[[7,21],[17,18],[28,19],[34,17],[43,24],[43,29],[35,34],[20,33],[9,32],[6,27]]);
      shape('#423735',[[9,22],[18,20],[31,21],[38,21],[41,25],[32,26],[19,24],[9,25]]);
      shape('#bd875b',[[15,26],[24,27],[34,25],[42,24],[41,31],[32,32],[24,30],[15,30]]);
      shape('#e4b77d',[[26,28],[36,26],[40,28],[36,31],[29,31]]);
      paws(14,step[0],step[1],next>=3,false);
      ctx.drawImage(crop,8,0,22,23,28,5-bounce,22,23);
      ctx.fillStyle='#8b7145';ctx.fillRect(32,26-bounce,12,2);
      ctx.fillStyle='#ddb565';ctx.fillRect(38,28-bounce,3,3);
    }
    map.needsUpdate=true;
  }

  return {
    dog,
    pose(time, direction, running) {
      paint(running ? Math.floor(time*12)%6 : -1);
      body.scale.x=direction;
    }
  };
}
