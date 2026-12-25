// Standalone cosine-weighted visibility sampler. The output contains scalar
// illumination only. The temporary meshes, BVH and normals stay offline.
#include <cstdint>
#include <algorithm>
#include <cmath>
#include <fstream>
#include <vector>
#include <atomic>
#include <thread>
#include <string>
#include <iostream>
using namespace std;
struct Vec {
 float x,y,z;
 float axis(int i) const {return i==0?x:i==1?y:z;}
 Vec operator+(Vec a)const{return {x+a.x,y+a.y,z+a.z};}
 Vec operator-(Vec a)const{return {x-a.x,y-a.y,z-a.z};}
 Vec operator*(float s)const{return {x*s,y*s,z*s};}
 Vec operator*(Vec v)const{return {x*v.x,y*v.y,z*v.z};}
 Vec cross(Vec v)const{return {y*v.z-z*v.y,z*v.x-x*v.z,x*v.y-y*v.x};}
 float dot(Vec v)const{return x*v.x+y*v.y+z*v.z;}
 Vec normal()const{return *this*(1.f/sqrtf(max(1.e-30f,dot(*this))));}
 Vec inverse()const{return {1.f/x,1.f/y,1.f/z};}
};
Vec lower(Vec a, Vec b){return {min(a.x,b.x),min(a.y,b.y),min(a.z,b.z)};}
Vec upper(Vec a, Vec b){return {max(a.x,b.x),max(a.y,b.y),max(a.z,b.z)};}
struct Point {Vec p,n;};
struct Triangle {Vec v,e,f,center;};
struct Box {
 Vec a={1e8f,1e8f,1e8f},b={-1e8f,-1e8f,-1e8f};
 void add(Vec v){a=lower(a,v);b=upper(b,v);}
 bool hit(Vec o,Vec inv,float dist)const{
   Vec u=(a-o)*inv,v=(b-o)*inv,m=lower(u,v),n=upper(u,v);
   return max(max(0.f,m.z),max(m.x,m.y))<=min(min(n.z,dist),min(n.x,n.y));
 }
};
struct Node {Box box;int start,end,l=-1,r=-1;};
vector<Triangle> triangles;
vector<Node> nodes;
int build(int start,int end){
  int i=int(nodes.size());
  Node node;node.start=start;node.end=end;
  Box centers;
  for(int j=start;j<end;j++){
    auto &t=triangles[j];
    node.box.add(t.v);node.box.add(t.v+t.e);node.box.add(t.v+t.f);centers.add(t.center);
  }
  nodes.push_back(node);
  if(end-start>6){
    Vec range=centers.b-centers.a;
    int k=range.x>range.y?0:1;
    if(range.z>range.axis(k))k=2;
    int mid=(start+end)/2;
    nth_element(triangles.begin()+start,triangles.begin()+mid,triangles.begin()+end,[k](const auto &a,const auto &b){return a.center.axis(k)<b.center.axis(k);});
    int left=build(start,mid),right=build(mid,end);
    nodes[i].l=left;nodes[i].r=right;
  }
  return i;
}
float trace(Vec o,Vec d){
  Vec inv=d.inverse();
  float distance=.36f;
  int stack[64]={0},top=1;
  while(top){
    const Node &node=nodes[stack[--top]];
    if(!node.box.hit(o,inv,distance))continue;
    if(node.l>=0){
      stack[top++]=node.l;stack[top++]=node.r;
      continue;
    }
    for(int j=node.start;j<node.end;j++){
      const Triangle &tri=triangles[j];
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
void bake(const vector<int> &parts,const vector<int> &receivers,bool fixedOnly,int samples){
  triangles.clear();nodes.clear();meshes.clear();
  for(int id:parts)load(id);
  for(auto &m:meshes){
    if(fixedOnly && m.joint)continue;
    for(int i=0;i<m.indices.size();i+=3){
      Vec a=m.vertices[m.indices[i]].p,b=m.vertices[m.indices[i+1]].p,c=m.vertices[m.indices[i+2]].p;
      triangles.push_back({a,b-a,c-a,(a+b+c)*(1.f/3)});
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
    for(auto &m:meshes)if(m.id==id)points.insert(points.end(),m.vertices.begin(),m.vertices.end());
    vector<uint8_t> data(points.size());
    atomic<int> cursor=0;
    auto work=[&](){
      for(;;){
        int next=cursor.fetch_add(48);if(next>=points.size())return;
        for(int i=next;i<points.size() && i<next+48;i++){
          Vec n=points[i].n.normal(),o=points[i].p+n*.00052f;
          Vec t=n.cross(abs(n.y)<.98f?Vec{0,1,0}:Vec{1,0,0}).normal(),b=n.cross(t);
          float occlusion=0;
          for(Vec light:directions)occlusion+=trace(o,t*light.x+b*light.y+n*light.z);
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
  bake({5,6,11,23},{5,6,11},true,n);
  bake({5,7,10,23},{7,10},true,n);
  for(int id:{23,26,12,21,22})bake({id},{id},false,n);
  for(int id:{27,28,29,30,32,33,34,35,36})bake({5,id},{id},false,n);
  bake({12,31},{31},false,n);
  for(int id:{38,39,40,41})bake({id},{id},false,n);
  bake({5,11,23,42,43,44},{42,43,44},true,n);
}
