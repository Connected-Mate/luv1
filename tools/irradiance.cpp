// Static low-frequency incident light. Cosine-weighted sky and reflected
// sunlight at six axes per probe. Primary sunlight is resolved separately
// at runtime, otherwise a coarse probe would blur the cast shadows.
#include "bvh.hpp"
#include <array>
constexpr int layers=5;
constexpr float tau=6.28318530718f;
Vec sun;
array<float,layers> heights;
vector<Vec> colors;
array<Vec,512*128> sky;
const Vec warm={2.68f,2.246f,1.63f};
const Vec up={0,1,0};
const Vec axes[6]={{1,0,0},{-1,0,0},{0,1,0},{0,-1,0},{0,0,1},{0,0,-1}};

void load(){
  ifstream f("field",ios::binary);
  f.read((char*)&sun,sizeof(Vec));
  f.read((char*)heights.data(),layers*4);
  ifstream environment("sky",ios::binary);
  for(auto &c:sky){
    auto light=[&](){return exp2f(environment.get()*(6.31f/255))-1.f;};
    c={.288f*light(),.334f*light(),.418f*light()};
  }
  ifstream input("tris",ios::binary);
  Vec data[4];
  while(input.read((char*)data,4*sizeof(Vec))){
    colors.push_back(data[3]);
    triangles.push_back({data[0],data[1],data[2],data[0]+(data[1]+data[2])*(1.f/3),uint32_t(colors.size()-1)});
  }
  if(!f||!environment||triangles.empty())throw runtime_error("invalid input");
  build(0,int(triangles.size()));
}
struct Hit{int j=-1;float distance=168.f;};
Hit cast(Vec o,Vec d,bool any=false){
  Hit h;
  Vec inv=d.inverse();
  int stack[64]={0},top=1;
  while(top){
    const Node &node=nodes[stack[--top]];
    if(!node.box.hit(o,inv,h.distance))continue;
    if(node.l>=0){
      const auto &a=nodes[node.l].box,&b=nodes[node.r].box;
      float first=(a.a+a.b-b.a-b.b).dot(d);
      stack[top++]=first<0?node.r:node.l;
      stack[top++]=first<0?node.l:node.r;
      continue;
    }
    for(int j=node.start;j<node.end;j++){
      const Triangle &tri=triangles[j];
      Vec p=d.cross(tri.f);float det=tri.e.dot(p);
      if(abs(det)<1.e-10f)continue;
      Vec t=o-tri.v;float u=t.dot(p)/det;
      if(u<0.f||u>1.f)continue;
      Vec q=t.cross(tri.e);float v=d.dot(q)/det;
      if(v<0.f||u+v>1.f)continue;
      float s=tri.f.dot(q)/det;
      if(s>.001f&&s<h.distance){
        h={j,s};
        if(any)return h;
      }
    }
  }
  return h;
}

Vec environment(Vec r){
  if(r.y<.0f)return {.093f,.093f,.1f};
  int x=int((atan2f(r.z,r.x)/tau+.70197f)*512.f)%512;
  int y=max(0,min(127,127-int(asinf(min(r.y,1.f))*512/tau)));
  float w=min(1.f,r.y*5.2f);
  Vec base={.613f,.68f,.78f};
  return upper(lower(base*(1.f-w)+sky[y*512+x]*w,{1.71f,1.76f,1.87f}),{.0f,.0f,.0f});
}
struct Generator {
  uint32_t s;
  float unit(){
    s^=s<<13;s^=s>>17;s^=s<<5;
    return (s>>8)*(1.f/16777216);
  }
  Vec sample(Vec n){
    Vec u=n.cross(abs(n.y)>.95f?Vec{1,0,0}:up).normal();
    Vec v=n.cross(u);
    float t=unit(),a=tau*unit();
    return n*sqrtf(1-t)+(u*cosf(a)+v*sinf(a))*sqrtf(t);
  }
};
Vec radiance(Vec origin,Vec d,Generator &rand){
  Vec flux={},mass={1,1,1};
  for(int bounce=0;bounce<3;bounce++){
    Hit hit=cast(origin,d);
    float ground=-origin.y/d.y;
    bool road=d.y<0&&ground<hit.distance&&ground>.0f&&origin.z+ground*d.z>-6.9f;
    if(!road&&hit.j<0)return flux+mass*environment(d);
    Vec n;
    if(road){
      n=up;
      mass=mass*Vec{.092f,.086f,.078f};
      origin=origin+d*ground;
    }else{
      const Triangle &t=triangles[hit.j];
      n=t.e.cross(t.f).normal();if(n.dot(d)>0)n=n*(-1.f);
      mass=mass*colors[t.group]*.91f;
      origin=origin+d*hit.distance;
    }
    origin=origin+n*.009f;
    float angle=n.dot(sun);
    if(angle>0&&cast(origin,sun,true).j<0)flux=flux+warm*mass*angle;
    if(bounce==2||mass.y<.026f)return flux+mass*Vec{.18f,.186f,.203f};
    d=rand.sample(n);
  }
  return flux;
}

int main(int argc,char **argv){
  if(argc!=5)return 1;
  const int samples=stoi(argv[1]),w=stoi(argv[2]),h=stoi(argv[3]);
  const float step=stof(argv[4]);
  load();
  vector<uint8_t> good(w*h);
  ifstream valid("valid",ios::binary);valid.read((char*)good.data(),good.size());
  vector<array<uint8_t,3>> out(w*h*layers*6);
  vector<Vec> directions;
  Vec weight[6]={};
  for(int i=0;i<samples;i++){
    float q=2*(i+.5f)/samples-1,a=float(i)*2.39996323f,s=sqrtf(1-q*q);
    Vec d={s*cosf(a),q,s*sinf(a)};
    directions.push_back(d);
    for(int j=0;j<6;j++)weight[j].x+=max(.0f,axes[j].dot(d));
  }
  cout<<triangles.size()<<" triangles, "<<count(good.begin(),good.end(),1)*layers
      <<" probes x "<<samples<<" paths"<<endl;
  auto pixel=[&](int i,int j,int k,int side){return ((h*k+j)*6+side)*w+i;};
  atomic<int> cursor=0;
  auto work=[&](){
    for(;;){
      int row=cursor.fetch_add(1);if(row>=h*layers)return;
      int k=row/h,j=row%h;
      for(int i=0;i<w;i++){
        if(!good[j*w+i])continue;
        Vec origin={(i+.5f-w*.5f)*step,heights[k],(j+.5f-h*.5f)*step+44};
        Vec sums[6]={};
        Generator rand{(uint32_t(row*w+i)+7231)*32762879u};
        for(auto d:directions){
          Vec c=radiance(origin,d,rand);
          sums[d.x<0]=sums[d.x<0]+c*abs(d.x);
          sums[2+(d.y<0)]=sums[2+(d.y<0)]+c*abs(d.y);
          sums[4+(d.z<0)]=sums[4+(d.z<0)]+c*abs(d.z);
        }
        for(int b=0;b<6;b++){
          auto encode=[&](float x){return uint8_t(min(255.f,roundf(187*sqrtf(x/weight[b].x))));};
          out[pixel(i,j,k,b)]={encode(sums[b].x),encode(sums[b].y),encode(sums[b].z)};
        }
      }
    }
  };
  vector<thread> threads;
  int workers=max(1,min(12,int(thread::hardware_concurrency())-1));
  for(int i=0;i<workers;i++)threads.emplace_back(work);
  for(auto &t:threads)t.join();
  for(int j=0;j<h;j++)for(int i=0;i<w;i++){
    if(good[j*w+i])continue;
    int best=82,p=-1,q=-1;
    for(int v=max(j-9,0);v<min(j+10,h);v++)for(int u=max(i-9,0);u<min(i+10,w);u++){
      int r=(i-u)*(i-u)+(j-v)*(j-v);
      if(r<best&&good[v*w+u]){best=r;p=u;q=v;}
    }
    if(p>=0)for(int k=0;k<layers;k++)for(int b=0;b<6;b++)out[pixel(i,j,k,b)]=out[pixel(p,q,k,b)];
  }
  ofstream output("ambient",ios::binary);
  output.write((char*)out.data(),out.size()*3);
}
