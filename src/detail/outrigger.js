import {Group,MeshPhysicalMaterial,MeshStandardMaterial,PlaneGeometry,Vector3} from 'three';
import {Assembly,bolt} from './parts.js';
import {metric} from './fit.js';
import {hoop,linked,cradle,panelSpace,retainingTape} from './deck.js';
import {cargoSheet,eyes} from './perforated.js';
import {indexedPart} from './steering.js';
import {ink} from './softgoods.js';
import {prepareSurface} from '../surface.js';

// Keep the manufacturer's two handed metal badges, including the small
// counters in the letters. The newly pressed skins are fractionally thicker.
function emblem(leaf,mesh,sign){
  const g=mesh.geometry,p=g.attributes.position,m=metric.clone().invert().multiply(mesh.matrixWorld);
  const a=new Vector3(),indices=[];
  for(let i=0;i<g.index.count;i+=3){
    if(a.fromBufferAttribute(p,g.index.getX(i)).applyMatrix4(m).z*sign<=0)continue;
    indices.push(g.index.getX(i),g.index.getX(i+1),g.index.getX(i+2));
  }
  const geo=indexedPart(g,indices).applyMatrix4(m).translate(0,0,-277.54*sign)
    .scale(1,1,2.035).translate(0,0,277.95*sign);
  leaf.scale(1,1,sign).emit('mark',geo);
}

function fasteners(leaf){
  // Four small saddles are welded to the inside of the hoop. A socket
  // screw and washer sit on either side of each 5.6 mm drilling.
  const land=[[-377.51,462.5],[-356.34,733.14],[-122.52,759.43],[104.2,491.67]];
  eyes.forEach(([x,y],i)=>{
    const point=leaf.at(x,y,0);
    const [u,v]=land[i],l=Math.hypot(u-x,v-y);
    const tab=point.turn(0,0,Math.atan2(v-y,u-x)*180/Math.PI);
    tab.at((l-6.8)*.5,0,259.14).plate('tube',l+6.04,18.42,5.63,9.21,1.29);
    point.at(0,0,263.56).disk('tube',8.12,10.76,.64);
    point.at(0,0,274.03).disk('joint',7.23,1.04,.19);
    point.at(0,0,256.93).disk('gunmetal',2.4,22.58,.22);
    point.at(0,0,254.41).disk('steel',4.72,4.7,.61,6);
    point.at(0,0,278.11).disk('gunmetal',6.32,.93,.21);
    bolt(point.at(0,0,278.95).turn(0,0,57*i),4.8,'steel');
  });
}

function print(leaf,s){
  const label=leaf.at(19.2,431.33,278.25).scale(s,1,1);
  const text=new PlaneGeometry(80.17,16.58);
  const uv=text.attributes.uv;
  for(let i=0;i<uv.count;i++)uv.setY(i,1-uv.getY(i));
  label.emit('print',text);
  for(const [x,y,a] of [[-347,634,-147],[44.63,520.44,135]]){
    leaf.at(x,y,278.25).turn(0,0,a).emit('index',new PlaneGeometry(10.47,11.42));
  }
}

export function cargoPanels(group){
  group.updateMatrixWorld(true);
  const mark=group.getObjectByName('ThrowInPanels007');
  const scene=new Group(),stock={},joints=[];
  stock.tube=new MeshPhysicalMaterial({name:'Metal_Black · powder tube',color:0x282b2e,
    metalness:.49,roughness:.36,clearcoat:.22,clearcoatRoughness:.35});
  stock.body=new MeshPhysicalMaterial({name:'Throw_In_Panels_v_1',roughness:.403,
    metalness:.27,clearcoat:.137,clearcoatRoughness:.42});
  stock.ribbon=new MeshStandardMaterial({name:'Ribbons',roughness:.69});
  stock.mark=new MeshStandardMaterial({name:'Logo',roughness:.42});
  for(const m of Object.values(stock))prepareSurface(m);
  stock.print=ink(512,108,g=>{
    g.fillStyle='white';g.font='600 74px Arial';g.textAlign='center';g.fillText('Tie down',256,83);
    for(const s of [-1,1]){
      g.beginPath();g.moveTo(256+s*201,26);g.lineTo(256+s*201,84);
      g.lineTo(256+s*245,55);g.closePath();g.fill();
    }
  });
  stock.index=ink(80,80,g=>{
    g.fillStyle='white';g.beginPath();g.moveTo(40,1);g.lineTo(79,79);g.lineTo(1,79);g.closePath();g.fill();
  });
  const base=new Assembly('DeckBase',stock);
  cradle(base);
  base.finish(scene,21);
  const skin=cargoSheet();
  for(const side of [1,-1]){
    const leaf=new Assembly(side===1?'DeckLeft':'DeckRight',stock,panelSpace(side));
    hoop(leaf);
    leaf.emit('body',skin.clone());
    fasteners(leaf);
    emblem(leaf,mark,side);
    print(leaf,side);
    leaf.finish(linked(scene,joints,side),21);
    retainingTape(scene,stock,side,joints);
  }
  skin.dispose();
  return {scene,materials:Object.values(stock),joints,animations:[]};
}
