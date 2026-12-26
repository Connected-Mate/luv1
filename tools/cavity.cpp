// Standalone cosine-weighted visibility sampler. The output contains scalar
// illumination only. The temporary meshes, BVH and normals stay offline.
#include "bvh.hpp"
float trace(Vec o,Vec d,uint32_t mask){
  Vec inv=d.inverse();
  float distance=.36f;
  int stack[64]={0},top=1;
  while(top){
    const Node &node=nodes[stack[--top]];
    if(!(node.groups&mask)||!node.box.hit(o,inv,distance))continue;
    if(node.l>=0){
      stack[top++]=node.l;stack[top++]=node.r;
      continue;
    }
    for(int j=node.start;j<node.end;j++){
      const Triangle &tri=triangles[j];
      if(!(tri.group&mask))continue;
      Vec p=d.cross(tri.f);float det=tri.e.dot(p);
      if(abs(det)<1.e-12f)continue;
      Vec t=o-tri.v;float u=t.dot(p)/det;
      if(u<0.f||u>1.f)continue;
      Vec q=t.cross(tri.e);float v=d.dot(q)/det;
      if(v<0.f||u+v>1.f)continue;
      float hit=tri.f.dot(q)/det;
      if(hit>.00037f&&hit<distance)distance=hit;
    }
  }
  float f=1-distance/.36f;
  return f*f;
}
struct Mesh {int id,joint;vector<Point> vertices;vector<uint32_t> indices;};
vector<Mesh> meshes;
void load(int id){
  ifstream f("in-"+to_string(id),ios::binary);
  if(!f)throw runtime_error(to_string(id));
  uint32_t h[4];
  while(f.read((char*)h,16)){
    Mesh m{id,int(h[2])};
    m.vertices.resize(h[0]);m.indices.resize(h[1]);
    f.read((char*)m.vertices.data(),h[0]*sizeof(Point));
    f.read((char*)m.indices.data(),h[1]*4);
    if(!f)throw runtime_error("truncated mesh");
    meshes.push_back(std::move(m));
  }
}
void bake(const vector<int> &parts,const vector<int> &receivers,int samples){
  triangles.clear();nodes.clear();meshes.clear();
  for(int id:parts)load(id);
  for(auto &m:meshes){
    for(int i=0;i<m.indices.size();i+=3){
      Vec a=m.vertices[m.indices[i]].p,b=m.vertices[m.indices[i+1]].p,c=m.vertices[m.indices[i+2]].p;
      triangles.push_back({a,b-a,c-a,(a+b+c)*(1.f/3),1u<<m.joint});
    }
  }
  build(0,int(triangles.size()));
  vector<Vec> directions;
  for(int i=0;i<samples;i++){
    float q=(i+.5f)/samples,a=float(i)*2.39996323f;
    directions.push_back({cosf(a)*sqrtf(q),sinf(a)*sqrtf(q),sqrtf(1-q)});
  }
  for(int id:receivers){
    vector<Point> points;
    vector<uint32_t> masks;
    for(auto &m:meshes)if(m.id==id){
      points.insert(points.end(),m.vertices.begin(),m.vertices.end());
      // The chassis sees both wheel envelopes. Each moving assembly
      // sees only its own permanently attached surfaces.
      uint32_t mask=m.joint ? 1u<<m.joint : 1u|(1u<<10)|(1u<<11);
      if(m.joint==17||m.joint==18)mask|=1u; // the socket below the cap or handle
      if(m.joint==22||m.joint==23)mask|=1u; // straps lie on the tray or around the load
      masks.insert(masks.end(),m.vertices.size(),mask);
    }
    vector<uint8_t> data(points.size());
    atomic<int> cursor=0;
    auto work=[&](){
      for(;;){
        int next=cursor.fetch_add(48);if(next>=points.size())return;
        for(int i=next;i<points.size() && i<next+48;i++){
          Vec n=points[i].n.normal(),o=points[i].p+n*.00052f;
          Vec t=n.cross(abs(n.y)<.98f?Vec{0,1,0}:Vec{1,0,0}).normal(),b=n.cross(t);
          float occlusion=0;
          for(Vec light:directions)occlusion+=trace(o,t*light.x+b*light.y+n*light.z,masks[i]);
          data[i]=uint8_t(roundf(occlusion*63.f/samples));
        }
      }
    };
    vector<thread> threads;
    int count=max(1,min(12,int(thread::hardware_concurrency())-1));
    for(int i=0;i<count;i++)threads.emplace_back(work);
    for(auto &t:threads)t.join();
    ofstream output("out-"+to_string(id),ios::binary);
    output.write((const char*)data.data(),data.size());
    cout<<id<<"  "<<data.size()<<" vertices"<<endl;
  }
}
int main(int argc,char **argv){
  int n=argc>1?stoi(argv[1]):96;
  bake({5,6,11,23},{5,6,11},n);
  bake({5,7,10,23},{7,10},n);
  for(int id:{23,26,12,21,22})bake({id},{id},n);
  for(int id:{27,28,29,30,32,33,34,36})bake({5,id},{id},n);
  bake({21,35},{35},n);
  bake({12,31},{31},n);
  for(int id:{38,40,41})bake({id},{id},n);
  bake({39,44},{39},n);
  bake({5,11,23,42},{42},n);
  for(int id:{43,44})bake({5,11,23,42,id},{id},n);
}
