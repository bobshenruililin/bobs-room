import { Three } from './kit.mjs';

function glassStudy() {
  const canvas=Object.assign(document.createElement('canvas'),{width:480,height:480});
  const ctx=canvas.getContext('2d');
  const glass=ctx.createRadialGradient(170,135,28,242,258,268);
  glass.addColorStop(0,'#527b79');
  glass.addColorStop(.58,'#324c56');
  glass.addColorStop(1,'#283043');
  ctx.fillStyle=glass;
  ctx.fillRect(0,0,480,480);

  ctx.strokeStyle='#a4c2b32a';
  ctx.lineWidth=1;
  for(let i=30;i<480;i+=30){
    ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i,480);ctx.stroke();
    ctx.beginPath();ctx.moveTo(0,i);ctx.lineTo(480,i);ctx.stroke();
  }

  // A hand-inked side view shows through the aperture like an illuminated slide.
  const outline=new Path2D('M 97 255 C 76 237 84 205 101 191 C 92 174 110 148 137 148 C 141 124 171 109 197 117 C 220 97 251 102 269 115 C 289 104 319 115 333 134 C 358 132 382 152 380 180 C 400 198 402 227 381 247 C 373 272 343 287 312 279 C 294 296 272 305 250 295 C 232 295 225 290 212 280 C 190 295 166 289 151 274 C 126 285 103 273 97 255 Z');
  const ink=ctx.createLinearGradient(95,115,365,290);
  ink.addColorStop(0,'#f7d1b0');
  ink.addColorStop(1,'#ba777e');
  const stem=new Path2D('M 237 274 C 248 294 254 306 252 332 L 271 343 C 280 327 271 315 276 297 L 290 280 Z');
  ctx.fillStyle='#c78785';
  ctx.fill(stem);
  ctx.fillStyle='#bb7479';
  ctx.fill(new Path2D('M 276 260 C 309 241 348 251 356 275 C 368 307 324 324 295 312 C 277 307 270 285 276 260 Z'));
  ctx.strokeStyle='#784d68';ctx.lineWidth=5;
  for(const path of ['M 295 302 Q 315 289 350 287','M 290 288 Q 316 272 350 271','M 304 313 Q 329 304 343 302']){
    ctx.stroke(new Path2D(path));
  }
  ctx.fillStyle=ink;
  ctx.fill(outline);
  ctx.strokeStyle='#70475d';
  ctx.lineWidth=6;
  ctx.lineCap='round';
  ctx.lineJoin='round';
  const folds=[
    'M 117 246 Q 117 225 138 216 T 148 184 Q 147 175 160 166',
    'M 127 193 Q 142 200 147 213 Q 178 220 171 246 Q 166 258 185 275',
    'M 166 142 Q 195 133 195 151 Q 186 168 205 182 Q 221 192 210 210',
    'M 198 244 Q 214 225 236 225 Q 252 220 245 203 Q 237 190 252 173',
    'M 225 134 Q 252 128 261 140 Q 266 151 280 149 Q 296 147 302 157',
    'M 237 265 Q 255 270 263 250 Q 272 227 292 235 Q 309 241 315 227',
    'M 271 168 Q 277 187 301 184 Q 324 179 327 204',
    'M 326 153 Q 344 150 346 174 Q 346 187 365 192',
    'M 280 265 Q 301 276 318 260 Q 333 244 355 247',
    'M 349 213 Q 362 204 377 212'
  ];
  for(const fold of folds) ctx.stroke(new Path2D(fold));

  ctx.strokeStyle='#fbdfae99';
  ctx.lineWidth=2.4;
  ctx.stroke(new Path2D('M 250 253 Q 229 295 212 327 L 173 355 M 212 327 L 232 372 M 212 327 L 191 324'));
  for(const [x,y] of [[173,355],[232,372],[191,324]]){
    ctx.beginPath();ctx.arc(x,y,4.5,0,Math.PI*2);ctx.fillStyle='#ffe1ab';ctx.fill();
  }
  ctx.lineWidth=8;
  ctx.strokeStyle='#e8f7de44';
  ctx.stroke(new Path2D('M 55 172 Q 81 112 140 77 M 81 180 Q 103 132 129 119'));
  const map=new Three.CanvasTexture(canvas);
  map.colorSpace=Three.SRGBColorSpace;
  return map;
}

export function buildMagnifier(kit, parent) {
  const holder=kit.group(-.19,1.28,.04,parent);
  const rim=kit.surface(0xd1a36d,'',.43);
  const rimShade=kit.surface(0x7e6250,'',.31);
  const grip=kit.surface(0x7e5846,'walnut');
  kit.ring(.610,.066,0,0,.026,rim,holder);
  kit.ring(.603,.028,0,0,-.033,rimShade,holder);
  kit.ring(.544,.018,0,0,.046,rimShade,holder);
  const study=new Three.MeshBasicMaterial({map:glassStudy(),toneMapped:false});
  kit.mesh(new Three.CircleGeometry(.598,56),study,0,0,.029,holder).castShadow=false;
  const handle=kit.group(.483,-.419,0,holder);
  handle.rotation.z=.854;
  kit.round(.096,.22,0,-.095,0,rim,handle,.073);
  kit.round(.127,.48,0,-.407,0,grip,handle,.102,24);
  kit.round(.113,.043,0,-.666,0,rim,handle,.125);
  return holder;
}
