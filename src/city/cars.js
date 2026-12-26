import {parking} from './footways.js';

// Local x goes from hatch to nose. The belt and cant rail are separate
// curves so each body can have its own rake, waist and glasshouse.
export const bodies={
  hatch:{
    length:4.021,width:1.734,height:1.471,wheels:[.699,3.201],radius:.311,
    base:[.132,2.964],roof:[.57,2.104],ends:[.333,.428],glass:[.307,1.53],
    rail:[.606,.599],ridge:.031,arches:.042,
    shoulder:[[0,.885],[.61,.959],[1.371,.934],[2.752,.884],[3.376,.842],[4.021,.739]],
  },
  mini:{
    length:3.553,width:1.617,height:1.496,wheels:[.603,2.899],radius:.289,
    base:[.143,2.684],roof:[.616,2.074],ends:[.278,.311],glass:[.217,1.193],
    rail:[.577,.573],ridge:.027,arches:.046,
    shoulder:[[0,.797],[.59,.904],[1.632,.89],[2.429,.865],[2.97,.816],[3.553,.652]],
  },
  estate:{
    length:4.422,width:1.772,height:1.517,wheels:[.901,3.553],radius:.318,
    base:[.125,3.217],roof:[.552,2.383],ends:[.349,.41],glass:[.241,1.817],
    rail:[.657,.608],ridge:.043,arches:.039,
    shoulder:[[0,.921],[.846,.962],[1.769,.951],[3.008,.879],[3.828,.837],[4.422,.712]],
  },
  van:{
    length:4.293,width:1.797,height:1.818,wheels:[.69,3.414],radius:.321,
    base:[.123,3.224],roof:[.234,2.421],ends:[.251,.412],glass:[.229,1.79],
    rail:[.771,.696],ridge:.018,arches:.051,
    shoulder:[[0,.863],[.794,.888],[1.861,.886],[3.091,.867],[3.564,.812],[4.293,.686]],
  },
};
const paint={silver:0xaeb4b6,cream:0xe4ddca,coal:0x44484e,oyster:0xbdb7aa,navy:0x2d414f,
  black:0x252326,blue:0x647d89,red:0x8e3431,wine:0x663739,white:0xd9d8d2,green:0x2b4a49};
export const cars=[];
function bay(id,slot,model,colour,shift=0,tilt=0,clear=.131){
  const {side:s,direction,from}=parking.find(p=>p.side.id===id);
  const c=bodies[model],x=from+5*slot+2.5+shift;
  const [u,v]=s.at(x,s.width+c.width*.5+clear);
  cars.push({x:u,z:v,model,paint:paint[colour],angle:s.angle+(direction<0?Math.PI:0)+tilt});
}
bay(21,1,'mini','cream',-.162,-.019);
bay(21,2,'hatch','navy',.154,.013);
bay(21,4,'hatch','silver',-.055,.021);
bay(37,0,'hatch','oyster',-.176,.018);
bay(37,1,'mini','red',.063,-.034);
bay(49,0,'hatch','coal',.118,.01);
bay(49,1,'van','white',-.063,-.022);
bay(49,3,'mini','green',.059,.029);
bay(147,0,'hatch','blue',-.214,-.017);
bay(147,1,'estate','coal',.158,.02);
bay(164,1,'mini','white',-.193,-.028);
bay(164,2,'hatch','navy',.127,.011);
bay(32,0,'estate','oyster');
bay(32,1,'mini','red');
bay(32,3,'van','navy');
bay(32,6,'hatch','white');
bay(83,0,'mini','blue');
bay(83,2,'hatch','red');
bay(83,3,'estate','black');
bay(83,4,'hatch','cream');
bay(131,1,'van','silver');
bay(131,2,'hatch','wine');
bay(131,4,'estate','white');
