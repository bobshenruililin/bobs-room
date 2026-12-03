import { Three } from './kit.mjs';

// Five taps per axis keep the focus on the cut-out while softening the near and far paper.
export function miniature(renderer) {
  const type=renderer.extensions.has('EXT_color_buffer_float') ? Three.HalfFloatType : Three.UnsignedByteType;
  const source=new Three.WebGLRenderTarget(1,1,{type});
  const horizontal=new Three.WebGLRenderTarget(1,1,{type,depthBuffer:false});
  const size=new Three.Vector2();
  const scene=new Three.Scene(), camera=new Three.Camera();
  const geometry=new Three.PlaneGeometry(2,2);
  const material=new Three.ShaderMaterial({
    depthTest:false, depthWrite:false,
    uniforms:{
      image:{value:source.texture},
      stepSize:{value:new Three.Vector2()},
      finish:{value:false},
    },
    vertexShader:`
      varying vec2 field;
      void main() { field=uv; gl_Position=vec4(position.xy,0.0,1.0); }
    `,
    fragmentShader:`
      varying vec2 field;
      uniform sampler2D image;
      uniform vec2 stepSize;
      uniform bool finish;
      void main() {
        float outOfFocus=smoothstep(0.115,0.32,abs(field.y-0.52));
        vec2 d=stepSize*outOfFocus*2.8;
        vec4 colour=texture2D(image,field)*0.4026;
        colour+=(texture2D(image,field+d)+texture2D(image,field-d))*0.2442;
        colour+=(texture2D(image,field+2.0*d)+texture2D(image,field-2.0*d))*0.0545;
        if(finish){
          float grain=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-0.5)*0.026;
          float edge=smoothstep(0.22,0.76,length(field-vec2(0.5)));
          colour.rgb=max(colour.rgb/max(colour.a,0.0001)*(1.0-0.14*edge)+grain,vec3(0.0));
          gl_FragColor=colour;
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          gl_FragColor.rgb*=colour.a;
        } else {
          gl_FragColor=colour;
        }
      }
    `,
  });
  scene.add(new Three.Mesh(geometry,material));
  return {
    resize(){
      renderer.getDrawingBufferSize(size);
      source.setSize(size.x,size.y);
      horizontal.setSize(size.x,size.y);
    },
    render(stage, view){
      renderer.setRenderTarget(source);
      renderer.render(stage,view);
      material.uniforms.image.value=source.texture;
      material.uniforms.finish.value=false;
      material.uniforms.stepSize.value.set(1/size.x,0);
      renderer.setRenderTarget(horizontal);
      renderer.render(scene,camera);
      material.uniforms.image.value=horizontal.texture;
      material.uniforms.finish.value=true;
      material.uniforms.stepSize.value.set(0,1/size.y);
      renderer.setRenderTarget(null);
      renderer.render(scene,camera);
    },
    dispose(){source.dispose();horizontal.dispose();geometry.dispose();material.dispose();},
  };
}
