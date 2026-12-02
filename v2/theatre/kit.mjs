import * as Three from './vendor/three.module.mjs';
import { mergeGeometries } from './vendor/BufferGeometryUtils.mjs';
export { Three };

export const WIDTH = 8.6;
export const DEPTH = 7.4;
export const FLOOR = .26;

const white = new Three.Color(0xffffff);
const materials = new URL('art/', import.meta.url);
const paper = new URL('../../docs/redesign/ideation/round3/figures/', import.meta.url);
const clamped = Three.MathUtils.clamp;

export function smooth(low, high, t) {
  const p = clamped((t - low) / (high - low), 0, 1);
  return p * p * (3 - 2 * p);
}

export function pulse(start, peak, hold, finish, t) {
  return smooth(start, peak, t) * (1 - smooth(hold, finish, t));
}

export function beat(t, from, to, rate = 3) {
  return Math.sin(Math.max(0, t - from) * Math.PI * rate) * pulse(from, from + .17, to - .35, to, t);
}

function canvasTexture(width, height, draw) {
  const canvas = Object.assign(document.createElement('canvas'), {width, height});
  draw(canvas.getContext('2d'), width, height);
  const texture = new Three.CanvasTexture(canvas);
  texture.colorSpace = Three.SRGBColorSpace;
  return texture;
}

function grain() {
  let seed = 48271;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  return canvasTexture(256, 192, (ctx, w, h) => {
    ctx.fillStyle = '#ece6dd';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 5400; i++) {
      ctx.fillStyle = i % 3 ? '#8c776731' : '#ffffffa8';
      ctx.fillRect(random() * w, random() * h, .8 + random() * 10, .6 + random() * 1.6);
    }
  });
}

export class Kit {
  constructor(art, webglMaxAnisotropy, changed) {
    this.root = new Three.Group();
    this.cast = [];
    this.effects = new Map();
    this.cleanups = [];
    this.maps = new Map();
    this.surfaces = new Map();
    this.loader = new Three.TextureLoader();
    this.maxAnisotropy = Math.min(4, webglMaxAnisotropy);
    this.invalidate = changed;
    this.grain = grain();
    this.art = art;
    this.disposed = false;
  }

  texture(url) {
    const href = url.href ?? url;
    if (!this.maps.has(href)) {
      const texture = this.loader.load(href, value => {
        if (!this.disposed) {
          value.colorSpace = Three.SRGBColorSpace;
          value.anisotropy = this.maxAnisotropy;
          this.invalidate();
        }
      });
      this.maps.set(href, texture);
    }
    return this.maps.get(href);
  }

  surface(color, stock = '', metalness = 0) {
    const key = [color, stock, metalness].join('/');
    if (!this.surfaces.has(key)) {
      const material = new Three.MeshStandardMaterial({color, roughness:.86 - metalness * .55, metalness});
      if (stock) {
        const map = this.texture(new URL(stock + '.webp', materials));
        material.map = map;
        material.bumpMap = map;
        material.bumpScale = .038;
      } else if (!metalness) material.map = this.grain;
      this.surfaces.set(key, material);
    }
    return this.surfaces.get(key);
  }

  group(x = 0, y = 0, z = 0, parent = this.root) {
    const result = new Three.Group();
    result.position.set(x,y,z);
    parent.add(result);
    return result;
  }

  mesh(geometry, material, x, y, z, parent = this.root) {
    const mesh = new Three.Mesh(geometry, material);
    mesh.position.set(x,y,z);
    mesh.castShadow = mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }

  block(w, h, d, x, y, z, material, parent, radius = 0) {
    if (!radius) return this.mesh(new Three.BoxGeometry(w,h,d), material,x,y,z,parent);
    const r = Math.min(radius,w*.22,h*.22,d*.22);
    const s = new Three.Shape();
    const hw=w/2-r, hh=h/2-r;
    s.moveTo(-hw,-hh); s.lineTo(hw,-hh); s.lineTo(hw,hh); s.lineTo(-hw,hh); s.closePath();
    const geometry = new Three.ExtrudeGeometry(s,{depth:d-2*r,bevelEnabled:true,bevelSize:r,bevelThickness:r,bevelSegments:2,steps:1});
    geometry.translate(0,0,-d/2 + r);
    return this.mesh(geometry,material,x,y,z,parent);
  }

  round(radius, height, x, y, z, material, parent, upper = radius, segments = 20) {
    return this.mesh(new Three.CylinderGeometry(upper,radius,height,segments),material,x,y,z,parent);
  }

  ball(rx, ry, rz, x, y, z, material, parent) {
    const mesh = this.mesh(new Three.SphereGeometry(1,16,10),material,x,y,z,parent);
    mesh.scale.set(rx,ry,rz);
    return mesh;
  }

  ring(radius, thickness, x, y, z, material, parent, arc = Math.PI*2) {
    return this.mesh(new Three.TorusGeometry(radius,thickness,8,Math.ceil(arc*7),arc),material,x,y,z,parent);
  }

  barrel(points, radius, material, parent) {
    const curve = new Three.CatmullRomCurve3(points.map(p => new Three.Vector3(...p)));
    return this.mesh(new Three.TubeGeometry(curve,Math.max(6,points.length*5),radius,8,false),material,0,0,0,parent);
  }

  surfacePlane(w, h, x, y, z, material, parent) {
    return this.mesh(new Three.PlaneGeometry(w,h),material,x,y,z,parent);
  }

  sprite(name, height, x, y, z, {parent, flip = false} = {}) {
    const asset = this.art[name];
    const url = asset?.url ?? new URL(name + '.webp', asset?.local ? materials : paper);
    const map = this.texture(url);
    const material = new Three.MeshStandardMaterial({
      map, roughness:.98, transparent:true, alphaTest:.43, side:Three.DoubleSide, depthWrite:true,
      emissive: white, emissiveMap:map, emissiveIntensity:.15
    });
    const group = this.group(x,y,z,parent);
    const body = this.surfacePlane(height*(asset?.aspect ?? .52),height,0,height/2,0,material,group);
    if (flip) body.scale.x = -1;
    this.cast.push(group);
    return group;
  }

  sign(text, width, height, x, y, z, {ink='#322527',background='#ead8ac',parent,size=81} = {}) {
    const map = canvasTexture(320, 140, (ctx,w,h) => {
      ctx.fillStyle=background; ctx.fillRect(0,0,w,h);
      ctx.fillStyle=ink; ctx.textAlign='center'; ctx.textBaseline='middle';
      ctx.font='700 '+size+'px Georgia'; ctx.fillText(text,w/2,h/2+3,w-20);
    });
    const mat = new Three.MeshStandardMaterial({map,roughness:1,side:Three.DoubleSide});
    return this.surfacePlane(width,height,x,y,z,mat,parent);
  }

  prop(id, label, node, duration, sound, size = [1,1,1], offset = [0,.55,0], baseline) {
    this.effects.set(id, {id,label,node,duration,sound,size,offset,baseline});
    return node;
  }

  photo(actor, side = 1, {target, size = [.40,.46,.38], offset = [0,0,0], duration = .65} = {}) {
    const {width,height} = actor.children[0].geometry.parameters;
    const anchor = this.group(side*(width*.5+.19),height*.61,.32,actor);
    this.prop('photo','See the original photograph',target ?? anchor,duration,'pages',size,offset);
    this.effects.get('photo').anchor = anchor;
  }

  // Bake nearby solid scenery by material. Moving props keep their own meshes.
  join(meshes) {
    const groups = new Map();
    for (const mesh of meshes) {
      if (!mesh.isMesh || Array.isArray(mesh.material) || mesh.material.transparent) continue;
      const group = groups.get(mesh.material) ?? [];
      group.push(mesh);
      groups.set(mesh.material, group);
    }
    for (const [material, parts] of groups) {
      if (parts.length < 3) continue;
      const parent = parts[0].parent;
      const geometry = parts.map(mesh => {
        mesh.updateMatrix();
        const g = mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry.clone();
        return g.applyMatrix4(mesh.matrix);
      });
      const fused = mergeGeometries(geometry);
      for (const g of geometry) g.dispose();
      if (!fused) continue;
      for (const mesh of parts) {
        mesh.removeFromParent();
        mesh.geometry.dispose();
      }
      this.mesh(fused, material, 0, 0, 0, parent);
    }
  }

  dispose() {
    this.disposed=true;
    for (const cleanup of this.cleanups) cleanup();
    const dispose = new Set([this.grain,...this.maps.values(),...this.surfaces.values()]);
    this.root.traverse(object => {
      if (object.geometry) dispose.add(object.geometry);
      if (!object.material) return;
      const list=Array.isArray(object.material)?object.material:[object.material];
      for (const material of list) {
        dispose.add(material);
        for (const value of Object.values(material)) if (value?.isTexture) dispose.add(value);
      }
    });
    for (const object of dispose) object.dispose();
  }
}
