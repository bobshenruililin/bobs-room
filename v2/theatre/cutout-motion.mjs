import { Three } from './kit.mjs';

// The top half of the video holds colour. Its lower half is the alpha matte.
// H.264 travels through the same mobile video decoder as the existing room films.
export function cutoutMotion(kit, actor, file, start, end) {
  const video=document.createElement('video');
  video.className='theatre-motion';
  video.playsInline=true;
  video.muted=true;
  video.hidden=true;
  video.preload='auto';
  video.src=new URL('art/'+file,import.meta.url);
  document.getElementById('theatre-view').append(video);

  const tex=new Three.VideoTexture(video);
  tex.minFilter=tex.magFilter=Three.LinearFilter;
  const material=new Three.ShaderMaterial({
    transparent:true,
    side:Three.DoubleSide,
    toneMapped:false,
    uniforms:{tape:{value:tex}},
    vertexShader:`
      varying vec2 film;
      void main() {
        film = uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      uniform sampler2D tape;
      varying vec2 film;
      void main() {
        vec2 uv = clamp(film, vec2(.002), vec2(.998));
        float alpha=smoothstep(.28,.61,texture2D(tape,vec2(uv.x,uv.y*.5)).r);
        if (alpha<.06) discard;
        vec3 colour=texture2D(tape,vec2(uv.x,.5+uv.y*.5)).rgb;
        gl_FragColor=vec4(pow(colour,vec3(2.2)),alpha);
        #include <colorspace_fragment>
      }`
  });
  const original=actor.children[0];
  const layer=kit.surfacePlane(2.52,3.10,0,1.38,.035,material,actor);
  layer.castShadow=layer.receiveShadow=false;
  layer.visible=false;
  let active=false, disabled=false;
  const refresh=()=>kit.invalidate();
  video.addEventListener('loadeddata',refresh);
  video.addEventListener('seeked',refresh);

  kit.cleanups.push(()=>{
    video.pause();
    video.removeAttribute('src');
    video.load();
    video.remove();
    tex.dispose();
  });

  return (time, quiet)=>{
    if(disabled) return false;
    const run=time>=start && time<end && !quiet;
    if(run!==active) {
      active=run;
      if(active){
        if(video.readyState>=1) video.currentTime=Math.max(0,time-start);
        video.play().catch(()=>{
          if(!active) return;
          disabled=true;
          original.material.colorWrite=original.material.depthWrite=true;
          layer.visible=false;
          refresh();
        });
      } else video.pause();
    }
    if (active && video.readyState>=2 && !video.seeking && Math.abs(video.currentTime-(time-start))>.5) {
      video.currentTime=Math.max(0,time-start);
    }
    layer.visible=active&&video.readyState>=2;
    original.material.colorWrite=original.material.depthWrite=!layer.visible;
    return layer.visible;
  };
}
