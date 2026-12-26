// Common vector and triangle hierarchy for the offline illumination tools.
#pragma once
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
struct Triangle {Vec v,e,f,center;uint32_t group;};
struct Box {
 Vec a={1e8f,1e8f,1e8f},b={-1e8f,-1e8f,-1e8f};
 void add(Vec v){a=lower(a,v);b=upper(b,v);}
 bool hit(Vec o,Vec inv,float dist)const{
   Vec u=(a-o)*inv,v=(b-o)*inv,m=lower(u,v),n=upper(u,v);
   return max(max(0.f,m.z),max(m.x,m.y))<=min(min(n.z,dist),min(n.x,n.y));
 }
};
struct Node {Box box;int start,end,l=-1,r=-1;uint32_t groups=0;};
vector<Triangle> triangles;
vector<Node> nodes;
int build(int start,int end){
  int i=int(nodes.size());
  Node node;node.start=start;node.end=end;
  Box centers;
  for(int j=start;j<end;j++){
    auto &t=triangles[j];
    node.groups|=t.group;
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
