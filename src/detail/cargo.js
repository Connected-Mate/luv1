import {BufferGeometry,Float32BufferAttribute,MeshStandardMaterial} from 'three';
import {Assembly,bolt} from './parts.js';
import {ramp} from './fit.js';
import {prepareSurface} from '../surface.js';

// Service cover in the front wall. The lining curves quite sharply
// above the shelf slots, so a planar rectangle leaves the corners floating.
function servicePanel(parts){
  const front=y=>{
    const t=(y-658)/64;
    return -399.899+t*(6.812+t*(9.088+t*(4.026-t*(1.224+t*1.131))));
  };
  const h=64,w=76,r=10,steps=24;
  const p=[],ix=[],uv=[];
  const station=(u,v,d)=>{
    const y=658+v;
    p.push(front(y)+d-.007*Math.abs(u)*ramp(616,691,y),y,-u);
    uv.push(.5+.5*u/w,.5-.5*v/h);
  };
  // Each cross section has its own tangent where it joins the
  // rounded-over edge. The first and last rings sit within the liner.
  const ys=[-h,-63.72,-63,-61.1,-58,-54,-44,-32,-21,-10,0,9,19,30,40,47,54,58,61.1,63,63.72,h];
  const angles=[-Math.PI/2,-1.23,-.83,-.4,0,.4,.83,1.23,Math.PI/2];
  const n=2*angles.length;
  for(const [j,v] of ys.entries()){
    const dy=Math.max(0,Math.abs(v)-h+r);
    const half=w-r+Math.sqrt(Math.max(0,r*r-dy*dy));
    const fall=Math.min(1,(h-Math.abs(v))/1.61);
    for(let i=0;i<n;i++){
      const left=i<angles.length;
      const theta=angles[left?i:n-1-i];
      const u=(left?-1:1)*(half-(1+Math.sin(theta))*1.13);
      const b=(.5+.5*Math.sin(theta))*fall;
      const z=2.58-2.27*(1-Math.sqrt(Math.max(0,2*b-b*b)))-.94*(1-b)**6;
      station(u,v,z);
      const k=j*n+i;
      if(j&&i)ix.push(k-n-1,k-n,k,k-n-1,k,k-1);
    }
  }
  const geo=new BufferGeometry();
  geo.setAttribute('position',new Float32BufferAttribute(p,3));
  geo.setAttribute('uv',new Float32BufferAttribute(uv,2));
  geo.setIndex(ix);geo.computeVertexNormals();
  parts.emit('liner',geo);
  for(const v of [-52,52]){
    const y=658+v,lean=-Math.atan((front(y+1)-front(y-1))*.5)*180/Math.PI;
    for(const z of [-65,65]){
      const head=parts.at(front(y)+(v>0?1.87:2.36),y,z).turn(0,0,lean).turn(0,90);
      head.disk('satin',3.31,.7,.14,steps);
      bolt(head.at(0,0,.93).turn(0,0,z),2.72,'gunmetal','cross');
    }
  }

  // Folded, flattened D ring and two stops on its swivel.
  const clip=parts.at(-365.2,759,0).turn(0,0,-27.1).turn(0,90);
  clip.at(0,0,-3.6).plate('joint',42,54,5.47,19.5,1.03,8);
  clip.at(0,0,1.31).plate('satin',38.3,50.2,4.27,18.3,1.68,8);
  clip.at(0,0,4.9).plate('lever',13.5,34.2,8.17,5.6,1.67,6);
  const pivot=clip.at(0,0,11.44).turn(0,0,11);
  for(const sign of [-1,1]){
    const eye=pivot.scale(1,sign,1);
    eye.at(0,8.74,0).turn(-90).disk('gunmetal',4.4,6.51,.58,20);
    eye.at(0,15,0).turn(-90).disk('satin',4.57,2.1,.42,20);
  }
  pivot.turn(0,21).hose('lever',[
    [0,10,0],[0,16.3,0],[0,20.2,2.8],[0,20.9,9.3],[0,21,19],[0,17.1,28.5],
    [0,8.7,34.7],[0,0,36.3],[0,-8.7,34.7],[0,-17.1,28.5],[0,-21,19],
    [0,-20.9,9.3],[0,-20.2,2.8],[0,-16.3,0],[0,-10,0],
  ],3.34,48,12);
}

// Lamps, recessed round sockets and the pair of catches. The cast
// catches align with the raised lands on the inner skins of both doors.
function consoleBlock(parts){
  const bay=parts.at(118.64,741,0).turn(0,0,38.85).turn(0,-90);
  bay.at(0,10,-3.02).plate('joint',139.2,91.7,7.23,12,1.44,7);
  bay.at(0,10,2.1).plate('shell',136.7,89.3,4.75,10.6,1.48,7);
  for(const s of [-1,1]){
    const side=bay.scale(s,1,1);
    const socket=side.at(25,-8.45,6.81);
    socket.turnPart('satin',[[0,0],[0,18.67],[.42,19.13],[2.94,18.89],[3.86,17.82],[3.96,15.4],[2.2,14.4],[.88,14.4],[.88,0]],44);
    socket.at(0,0,.82).disk('recess',14.58,.37,.11,40);
    socket.at(0,0,1).disk('joint',12.46,1.47,.73,40);
    socket.at(0,-18.7,0).plate('rubber',21,7.67,2.48,2.9,.51);
    socket.at(0,0,2.44).disk('lever',9.41,.2,.06,36);

    const pod=side.at(25,31.7,6.43);
    pod.turnPart('lever',[[0,0],[0,12.42],[.55,13.7],[2.71,13.44],[4.63,11.93],
      [4.78,10.18],[4.23,9.2],[2.44,8.45],[2.44,0]],40);
    pod.at(0,0,2.1).disk('gunmetal',9.33,1.74,.33,34);
    pod.turnPart('light',[[3.48,0],[3.48,8.6],[4.32,8.6],[5.16,8.16],[5.63,6.3],[5.83,0]],40);
    for(const [x,y] of [[49.2,-19.1],[52.4,36]]){
      const fix=side.at(x,y,6.54);
      fix.disk('joint',3.18,.92,.19);
      bolt(fix.at(0,0,.84).turn(0,0,y),2.6,'gunmetal');
    }
    const base=side.at(81.4,32.51,-3.7);
    base.plate('shell',45.32,53.42,15.38,4.64,1.41);
    base.at(4,.3,14.83).plate('satin',37.1,46.6,6.92,4.4,1.29);
    for(const y of [-12.6,12.6]){
      base.at(.6,y,20.13).plate('lever',32.01,19.25,9.98,3.8,1.67);
      bolt(base.at(-9.85,y,30.23),3.12,'gunmetal');
    }
    base.at(10.43,0,20.11).plate('recess',22.1,6.51,3.85,1.63,.88);
    base.at(2.94,0,23.31).turn(0,0,7).plate('gunmetal',12.5,3.25,4.33,1.33,.81);
    base.at(15.15,0,26.42).plate('lever',5.7,32.24,5.67,1.49,1.12);
  }
}

export function cargo(group){
  const light=new MeshStandardMaterial({
    name:'Cargo LED',color:0xe1e0db,roughness:.27,metalness:.1,
    emissive:0xfff9f0,emissiveIntensity:0,
  });
  const liner=new MeshStandardMaterial({name:'InnerFrame_v_1'});
  prepareSurface(liner);
  const parts=new Assembly('Cargo',{light,liner});
  servicePanel(parts);
  consoleBlock(parts);
  return parts.finish(group);
}

const direct=`
  if(bayPower>0.) {
    // Work in vehicle coordinates: the pool of light follows the
    // chassis on the stand, on a photo and under a tracked AR anchor.
    mat4 bay=viewMatrix*bayMatrix;
    mat3 axes=mat3(bay);
    vec3 p=(-vViewPosition-bay[3].xyz)*axes/max(.000001,dot(axes[0],axes[0]))+vec3(.3505,.001125247,0.);
    vec3 n=normalize(normal*axes),v=normalize(vViewPosition*axes);
    float gate=bayPower*(1.-smoothstep(.21,.32,abs(p.z)));
    if(bayShelf)gate*=mix(.052,1.,smoothstep(.536,.572,p.y));
    for(int k=0;k<2;k++){
      vec3 l=vec3(.0892,.7581,k==0?.025:-.025)-p;
      float d2=max(dot(l,l),.000001);
      l*=inversesqrt(d2);
      float beam=smoothstep(.12,.99,dot(l,vec3(.845,.535,0.)));
      float power=gate*(.22+.78*beam)*max(0.,dot(l,vec3(.779,.627,0.)))*.157/(.021+d2);
      float nl=max(0.,dot(n,l));
      float shape=1./(.004+roughnessFactor*roughnessFactor+.00057/(.004+d2));
      float nh=clamp(dot(n,normalize(l+v)),0.,1.);
      float spec=.007*shape*pow(nh,2.7*shape);
      reflectedLight.directDiffuse+=power*nl*diffuseColor.rgb*vec3(1.,.959,.91);
      reflectedLight.directSpecular+=power*nl*spec*vec3(1.,.965,.92);
    }
  }
`;

export const lampLevel=({left=0,right=0,lid=0})=>ramp(0,12,Math.max(left,right,lid));
export function bayLight(root){
  const uniforms={bayMatrix:{value:root.matrixWorld},bayPower:{value:0},bayShelf:{value:false}};
  const installed=new WeakSet();
  let bulb;
  return {
    fit(parts,state){
      uniforms.bayShelf.value=!!state.shelf;
      for(const {id,materials} of parts)for(const m of materials){
        if(m.name==='Cargo LED')bulb=m;
        if(installed.has(m)||m.transparent)continue;
        if(!(id>=27&&id<=36)&&!['InnerFrame_v_1','door_left','door_right'].includes(m.name))continue;
        installed.add(m);
        const before=m.onBeforeCompile,key=m.customProgramCacheKey();
        m.customProgramCacheKey=()=>key+'-cabin';
        m.onBeforeCompile=(shader,renderer)=>{
          before.call(m,shader,renderer);
          if(shader.trail)return;
          Object.assign(shader.uniforms,uniforms);
          shader.fragmentShader='uniform mat4 bayMatrix; uniform float bayPower; uniform bool bayShelf;\n'+
            shader.fragmentShader.replace('#include <aomap_fragment>',direct+'\n#include <aomap_fragment>');
        };
      }
    },
    set(values){
      const amount=lampLevel(values);
      uniforms.bayPower.value=amount;
      if(bulb)bulb.emissiveIntensity=amount*6.2;
    },
  };
}
