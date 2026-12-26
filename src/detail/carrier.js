import {Group,Matrix4,Path,Shape} from 'three';
import {Assembly,bolt} from './parts.js';
import {form,ramp} from './fit.js';
import {stitch} from './seams.js';

// Both racks have a pair of 9 mm bores, 100 mm apart in a 5 mm
// flange. Their bottom faces share this one-degree mounting plane.
export const rearMount={x:835,y:769.325,slope:1};
const base=parts=>parts.at(rearMount.x,rearMount.y,0).turn(0,0,rearMount.slope);

function bracket(fix){
  const mount=base(fix);
  const shelf=new Shape();
  shelf.moveTo(-26,-62);shelf.lineTo(-16,-75);shelf.lineTo(22,-75);
  shelf.quadraticCurveTo(32,-75,32,-66);shelf.lineTo(32,66);
  shelf.quadraticCurveTo(32,75,22,75);shelf.lineTo(-16,75);
  shelf.lineTo(-26,62);shelf.closePath();
  for(const z of [-50,50]){
    shelf.holes.push(new Path().absarc(0,z,5.08,0,Math.PI*2,true));
  }
  mount.at(0,-7.11,0).turn(-90).cast('satin',shelf,5.67,.68);
  const web=new Shape();
  web.moveTo(-43.26,-25.5);web.lineTo(-16,-15.99);
  web.quadraticCurveTo(6.7,-10.51,19.5,-8.03);
  web.lineTo(-26,-8.03);web.lineTo(-26,7.88);
  web.lineTo(-30.8,7.88);web.closePath();
  mount.at(0,0,-34.54).cast('cast',web,69.08,1.05);
  const jaw=new Shape();
  jaw.moveTo(-30.67,13.07);jaw.quadraticCurveTo(-30.5,11.02,-28.61,11.02);
  jaw.lineTo(34,11.02);jaw.bezierCurveTo(42.4,11.02,49.94,19.86,53.42,28.601);
  jaw.lineTo(-18,20.56);jaw.lineTo(-30.67,15.13);jaw.closePath();
  mount.at(0,0,-73.39).cast('shell',jaw,146.78,1.04);
  mount.at(4,9.12,0).turn(-90).plate('joint',66,142,1.56,6,.45);
  mount.at(-28.5,-11,0).turn(-90).plate('satin',5.47,138,22,2.1,.71);
  // The inclined underside returns into the tail moulding. Machine
  // the sockets through the actual sloping surface, before the edge roll.
  const boot=new Shape();
  boot.moveTo(-26,-78.12);boot.lineTo(13,-78.12);
  boot.quadraticCurveTo(23.62,-78,23.62,-66);
  boot.lineTo(23.62,66);boot.quadraticCurveTo(23.62,78,13,78.12);
  boot.lineTo(-26,78.12);boot.closePath();
  for(const z of [-50,50])boot.holes.push(new Path().absarc(0,z,11.32,0,Math.PI*2,true));
  mount.turn(-90).cast('shell',boot,11,.83,pos=>{
    for(let i=0;i<pos.count;i++){
      const x=pos.getX(i),z=Math.abs(pos.getY(i));
      const y=-14.03+.231*x-.0037*Math.max(0,x-3)**2-.86*ramp(62,78,z);
      pos.setZ(i,y-(y+6.84)*pos.getZ(i)/11);
    }
  });
  for(const s of [-1,1]){
    const side=mount.scale(1,1,s);
    // Inclined internal stays run through the two slots of the rear
    // fairing to the forward pivots under the pillion.
    const tie=fix.scale(1,1,s).at(644.98,762.92,81.14).turn(-14.04,-.24);
    tie.at(77.39,0,-4.73).plate('satin',184.2,27.68,4.62,9,1.12);
    const gusset=new Shape();
    gusset.moveTo(-46.4,-28.8);gusset.lineTo(-12.15,-17.38);
    gusset.lineTo(18.9,-8.58);gusset.lineTo(-26.66,-8.03);
    gusset.lineTo(-26.8,9.23);gusset.lineTo(-34,9.16);gusset.closePath();
    side.at(0,0,65).cast('cast',gusset,10.73,1.01);
    const cheek=new Shape();
    cheek.moveTo(-28.3,-17.35);cheek.lineTo(12.04,-10.51);
    cheek.quadraticCurveTo(26.56,-8.13,32.14,-4.06);
    cheek.lineTo(41.38,11);cheek.lineTo(20.74,17.92);
    cheek.lineTo(-28.9,10.62);cheek.closePath();
    side.at(0,0,75.44).cast('joint',cheek,5.67,1.08,pos=>{
      for(let i=0;i<pos.count;i++)pos.setZ(i,pos.getZ(i)+.126*(5.3-pos.getY(i)));
    });
    const lug=side.at(.03,0,50).turn(-90);
    lug.at(0,0,-9.41).disk('recess',10.64,2.41,.2,32);
    lug.at(0,0,-10.32).disk('gunmetal',9.01,1.01,.18,28);
    lug.at(0,0,-9.86).disk('steel',3.1,20.34,.16,24);
    bolt(lug.at(0,0,-13.7).turn(180,0,-17*s),6.58,'gunmetal');
    lug.turnPart('gunmetal',[[-1.42,3.8],[-1.42,8.94],[-1.24,9.23],[-.38,9.23],[-.072,8.93],[-.072,3.8],[-1.42,3.8]]);
    lug.at(0,0,5.08).disk('gunmetal',7.68,1.34,.17,28);
    lug.at(0,0,6.34).disk('satin',7.23,4.42,.51,6);
  }
  const cap=mount.label('RailPlug');
  cap.at(3.84,-1.68,0).turn(-90).plate('joint',59.82,152.26,12.48,4,1.14);
  cap.at(33.53,3.57,0).turn(0,90).plate('rubber',146.91,8.28,1.23,3.74,.35);
  cap.at(34.52,3.57,0).turn(0,90).plate('joint',35,1.34,.43,.66,.14);
}

export function luggageCarrier(group,id){
  group.updateMatrixWorld(true);
  if(id===42){
    const handle=group.getObjectByName('Passenger_Handle_Satin_Dark_Metal');
    handle.userData.detail='GrabRail';
    stitch(handle.geometry,.00021);
    group.getObjectByName('Passenger_Handle_Matte_Dark_Metal')?.removeFromParent();
    const fix=new Assembly('Carrier');
    bracket(fix);
    return fix.finish(group,id);
  }
  const mesh=group.getObjectByName(id===43?'RearLuggage_Tray_S_Satin_Dark_Metal':'RearLuggage_Tray_L_Satin_Dark_Metal');
  if(id===44){
    // The large rack was exported 80 mm forward with respect to the
    // small one. Register the holes before positioning the baggage.
    form(mesh,p=>{p.x+=80;return p;});
  }
  return [];
}

// Coordinates for the luggage are local to the upper face of the rack.
// The shoe spacing follows the four 55 mm slots. The long version angles
// up with the chassis, while the short one has a raised, level platform.
export const bagScale=new Matrix4().makeScale(.001,.001,.001);
export function rackShoes(group,id,stock){
  const bases=[];
  for(const s of [-1,1]){
    const shoe=new Group();
    const fix=new Assembly((id===40?'Duffel':'Trunk')+'Mount'+(s<0?'Front':'Rear'),stock,bagScale);
    for(const z of [-43.83,43.83]){
      const part=fix.at(0,0,z).turn(-90);
      part.at(0,0,-6.8).plate('satin',7.75,38.94,8.52,2.4,.51);
      part.at(0,0,-9.41).plate('gunmetal',17.6,42.52,4.03,3.98,.67);
      part.at(0,0,.137).plate('joint',26.6,51,3.33,4.42,.84);
      part.at(0,0,3.1).plate('shell',31.23,57.4,5.48,5.67,1.19);
      for(const y of [-12.64,12.64])bolt(part.at(0,y,-10.07).turn(180,0,15*s),4.64,'satin');
    }
    fix.finish(shoe,id);
    group.add(shoe);bases.push(shoe);
  }
  group.mount=wide=>{
    const shift=wide?15.7:0;
    const offset=1040.95-835+shift;
    const angle=wide?Math.PI/180:0;
    const x=wide?835+offset*Math.cos(angle):1031.36;
    const y=wide?774.325+offset*Math.sin(angle):868.366;
    group.position.set((x-350.5)/1000,(y-1.125247)/1000,0);
    group.rotation.z=angle;
    const half=wide?93.75:80.35;
    bases[0].position.x=(-half-shift)*.001;
    bases[1].position.x=(half-shift)*.001;
  };
}
