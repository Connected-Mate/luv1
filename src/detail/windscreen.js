import {BufferGeometry,CatmullRomCurve3,Float32BufferAttribute,Matrix4,Vector3} from 'three';
import {Assembly,bolt} from './parts.js';

// The short and touring screens have different cambers. Work in the tilted
// plane of each blank (millimetres), with the origin just below the fixing
// triangle. The curves are the limits of the polished face, inside the roll.
const short={
  pitch:35,width:125,height:340,
  lower:[[0,-5.24],[43.8,-3.94],[59,-.84],[72.8,6.87],[84,19.36]],
  outer:[[84,19.36],[99.1,45.55],[111.64,72.7],[118.28,100.8],[118.63,116],
    [116.35,142.5],[106.25,201.6],[94.2,260.3],[81.72,306.65],[76.95,317.12]],
  upper:[[0,337.44],[34.2,336.46],[52.97,333.78],[66.12,328.55],[76.95,317.12]],
  bend:[.372,-3.532,-37.672,-28.557, -10.478,-6.674,61.749,
    5.692,7.002,6.264, 15.509,-11.569,-3.554,28.407, 1.901,-2.228,4.811,2.146],
};
const tall={
  pitch:32,width:165,height:560,
  lower:[[0,-5.2],[48.8,-4.05],[76,.2],[95.4,10.4],[109.6,25.89]],
  outer:[[109.6,25.89],[122.37,45.6],[142.4,88.36],[156.36,131.8],[162,178],
    [159.9,224.6],[148.31,323.4],[131.82,421.4],[112.76,505.7],[106.86,520.58]],
  upper:[[0,554.86],[44.2,553.03],[72.25,547.99],[92.67,537.88],[106.86,520.58]],
  bend:[11.588,-19.095,-22.063,-.164, -22.209,-3.181,-198.52,
    32.087,19.736,90.263, 4.608,.149,.034,1.948, 1.27,.238,-1.856,.442],
};

// A continuous fit to the positions AND normals of the supplied screens.
// A shallow crown blends into steeper wings. On the flat central section
// even a small discontinuity in slope splits a reflected strip of light.
function blank({width,height,bend:c,pitch}){
  const angle=pitch*Math.PI/180;
  const heightAt=(x,y)=>{
    const u=(x/width)**2,v=y/height-.5;
    const cubic=i=>c[i]+v*(c[i+1]+v*(c[i+2]+v*c[i+3]));
    const crown=c[4]+v*(c[5]+v*c[6]),wing=c[7]+v*(c[8]+v*c[9]);
    return cubic(0)-crown*u-wing*Math.log1p(Math.exp(u*cubic(10)-cubic(14)));
  };
  const transform=new Matrix4().makeBasis(new Vector3(0,0,1),
    new Vector3(Math.sin(angle),Math.cos(angle),0),new Vector3(-Math.cos(angle),Math.sin(angle),0))
    .setPosition(-903.305,1000.425,0);
  return (x,y)=>{
    const sx=(heightAt(x-.1,y)-heightAt(x+.1,y))*5,sy=(heightAt(x,y-.1)-heightAt(x,y+.1))*5;
    return {
      point:new Vector3(x,y,heightAt(x,y)).applyMatrix4(transform),
      normal:new Vector3(sx,sy,1).transformDirection(transform),
    };
  };
}

export function screenGeometry(profile){
  const spec=profile===9?tall:short,form=blank(spec);
  const half=23,rows=profile===9?58:42,cols=half*2;
  const sample=(points,n)=>new CatmullRomCurve3(points.map(([x,y])=>new Vector3(x,y,0))).getSpacedPoints(n);
  const lower=sample(spec.lower,half),upper=sample(spec.upper,half),edge=sample(spec.outer,rows);
  const positions=[],normals=[],bevel=[],triangles=[];
  const vertex=(p,n,f=0)=>{
    const index=positions.length/3;
    positions.push(.001*p.x,.001*p.y,.001*p.z);
    normals.push(n.x,n.y,n.z);
    bevel.push(f);
    return index;
  };
  const boundary=[];
  // A ruled grid that interpolates the four boundary curves. Offset along
  // true surface normals to maintain a 6 mm section on the steep flanks.
  for(let i=0;i<=rows;i++){
    const v=i/rows;
    const delta=edge[i].clone().sub(lower[half].clone().lerp(upper[half],v));
    for(let j=0;j<=cols;j++){
      const k=Math.abs(j-half);
      const q=lower[k].clone().lerp(upper[k],v).addScaledVector(delta,k/half);
      const {point,normal}=form(j<half?-q.x:q.x,q.y);
      const a=vertex(point.clone().addScaledVector(normal,3),normal);
      const b=vertex(point.clone().addScaledVector(normal,-3),normal.clone().negate());
      if(i&&j) {
        const row=2*(cols+1);
        triangles.push(a-row-2,a-row,a,a-row-2,a,a-2,b-row-2,b,b-row,b-row-2,b-2,b);
      }
      let order;
      if(!i)order=j;
      else if(j===cols)order=cols+i;
      else if(i===rows)order=2*cols+rows-j;
      else if(!j)order=2*(cols+rows)-i;
      else continue;
      boundary[order]={point,normal,a,b};
    }
  }
  const count=boundary.length;
  for(let i=0;i<count;i++){
    const side=boundary[(i+1)%count].point.clone().sub(boundary[(i+count-1)%count].point);
    boundary[i].side=side.cross(boundary[i].normal).normalize();
  }
  let previous=boundary.map(v=>v.a);
  const join=ring=>{
    for(let i=0;i<count;i++){
      const j=(i+1)%count;
      triangles.push(previous[i],ring[i],previous[j],previous[j],ring[i],ring[j]);
    }
    previous=ring;
  };
  // Two rolled lips with a straight, optically dense cut edge between them.
  for(const s of [1,-1])for(let i=1;i<=5;i++){
    const a=(s===1?i:6-i)*Math.PI/10,x=Math.sin(a),z=Math.cos(a)*s;
    join(boundary.map(({point,normal,side})=>vertex(
      point.clone().addScaledVector(normal,s*1.72+z*1.28).addScaledVector(side,x*1.28),
      normal.clone().multiplyScalar(z).addScaledVector(side,x),x)));
  }
  join(boundary.map(v=>v.b));
  const g=new BufferGeometry();
  g.setAttribute('position',new Float32BufferAttribute(positions,3));
  g.setAttribute('normal',new Float32BufferAttribute(normals,3));
  g.setAttribute('polishedEdge',new Float32BufferAttribute(bevel,1));
  g.setIndex(triangles);
  return g;
}

export function windscreen(group,id){
  let glass;
  group.traverse(o=>{if(o.material?.name==='PLEXI_TRANSPARENT')glass=o;});
  if(!glass)return [];
  glass.updateWorldMatrix(true,false);
  glass.geometry=screenGeometry(id).applyMatrix4(glass.matrixWorld.clone().invert());
  const form=blank(id===9?tall:short);
  const parts=new Assembly('Screen',{});
  for(const [x,y] of [[0,65.27],[-17.5,77.24],[17.5,77.24]]){
    const {point,normal}=form(x,y);
    point.x+=350.5;point.y+=1.125247;
    const socket=parts.at(point.x,point.y,point.z).sub(new Matrix4().lookAt(normal,new Vector3(),new Vector3(0,1,0)));
    socket.at(0,0,-6).disk('joint',6.27,3.14,.42,26);
    socket.at(0,0,2.94).disk('joint',6.69,.99,.33,32);
    socket.turnPart('gunmetal',[[3.85,4.41],[3.85,5.82],[4.07,6.07],[4.49,6.01],[4.72,5.65],[4.72,4.08]],32);
    bolt(socket.at(0,0,5.91).turn(0,0,x*2.7),4.21,'satin');
  }
  return parts.finish(group,id);
}

// Each viewing direction sees just the facing wall of the closed shell.
// Integrate both interfaces in one pass so changing the order of the
// triangles or moving around the screen never changes its density.
export function polishedScreen(mat) {
  mat.transparent=true;mat.depthWrite=false;mat.side=0;
  mat.metalness=.018;mat.roughness=.064;
  mat.userData.panels={value:true};
  mat.onBeforeCompile=shader=>{
    shader.uniforms.studioPanels=mat.userData.panels;
    // At a grazing angle the bevel can cover one MSAA sample without
    // covering the pixel centre. Never extrapolate a negative glass depth.
    const edge='centroid varying float glassBevel;\n';
    shader.vertexShader='attribute float polishedEdge;\n'+edge+shader.vertexShader
      .replace('#include <begin_vertex>','#include <begin_vertex>\nglassBevel=polishedEdge;');
    shader.fragmentShader=edge+'uniform bool studioPanels;\n'+shader.fragmentShader
      .replace('#include <opaque_fragment>',`
        float rim=saturate(glassBevel);
        vec3 viewDir=normalize(vViewPosition);
        float c=saturate(dot(viewDir,normal));
        float grazing=pow(1.-c,4.7);
        float fres=.039+.961*grazing;
        float smoke=smoothstep(.22,.52,diffuseColor.a);
        float transmit=mix(.961,.386,smoke);
        transmit=pow(transmit,inversesqrt(.55+.45*c*c)+rim*2.7)*(1.-.56*rim);
        float through=transmit*(1.-fres)*(1.-fres);
        vec3 highlight=reflectedLight.directSpecular+reflectedLight.indirectSpecular;
        if(studioPanels){
          vec3 ray=transformDirectionByInverseViewMatrix(reflect(-viewDir,normal),viewMatrix);
          vec3 point=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
          vec2 uv=point.xy+ray.xy*(1.60-sign(ray.z)*point.z)/max(.02,abs(ray.z));
          // Two side strips. A second, slightly displaced reflection
          // originates in the opposite wall of the sheet.
          float x=uv.x+.31*(uv.y-1.08);
          float width=clamp(.035+.72*fwidth(x),.044,.23);
          float falloff=1.-smoothstep(.82,1.,abs(uv.y-1.22));
          float strip=1.-smoothstep(.147-width,.147+width,abs(x+.93));
          strip+=.72*(1.-smoothstep(.073-width,.073+width,abs(x-1.33)));
          strip+=.32*(1.-smoothstep(.054-width,.054+width,abs(x+.51)));
          float ghost=1.-smoothstep(.19-width,.19+width,abs(x+.89));
          float cyc=1.-smoothstep(.34,.67,abs(ray.y-.61));
          highlight+=vec3(.85,.935,1.)*fres*(falloff*(strip*4.2+through*ghost*1.6)+.33*cyc);
        }
        float sparkle=smoothstep(.021,.34,dot(highlight,vec3(.299,.587,.114)));
        diffuseColor.a=1.-through*(1.-.74*sparkle);
        vec3 absorption=mix(vec3(.032,.068,.084),vec3(.008,.015,.022),smoke);
        vec3 internal=vec3(.057,.093,.099)*rim*rim*(1.-smoke*.77);
        outgoingLight=absorption+internal+highlight*(1.+through*.49)/max(.20,diffuseColor.a);
        #include <opaque_fragment>
      `);
  };
}
