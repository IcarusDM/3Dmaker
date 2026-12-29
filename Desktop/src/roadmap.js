// Seeded road map for the traffic scene. Pure data (no Three.js), so it can be tested on its own.
// Ground plane: +x is east, +z is south. The hero drives east on the highway, then turns north onto a gravel shortcut.
import {seed} from './scenery.js'

export const LANE=1.75, GAP=4.8, JUNCTION=.4   // JUNCTION = shot.at value where the hero leaves the highway

// Centripetal-ish Catmull-Rom through the points, returned as a dense polyline.
function spline(points,step=.5){
  const out=[points[0]]
  for(let i=0;i<points.length-1;i++){
    const p0=points[i-1]||points[i],p1=points[i],p2=points[i+1],p3=points[i+2]||p2
    const n=Math.max(2,Math.ceil(Math.hypot(p2[0]-p1[0],p2[1]-p1[1])/step))
    for(let j=1;j<=n;j++){
      const t=j/n,t2=t*t,t3=t2*t
      out.push([0,1].map(k=>.5*(2*p1[k]+(p2[k]-p0[k])*t+(2*p0[k]-5*p1[k]+4*p2[k]-p3[k])*t2+(3*p1[k]-p0[k]-3*p2[k]+p3[k])*t3)))
    }
  }
  return out
}
export function makePath(points){
  const length=[0]
  for(let i=1;i<points.length;i++)length.push(length[i-1]+Math.hypot(points[i][0]-points[i-1][0],points[i][1]-points[i-1][1]))
  return {points,length,total:length.at(-1)}
}
// Position and unit heading at distance s along a path. Beyond the ends it continues straight.
export function sample(path,s){
  const {points,length}=path
  let lo=0,hi=points.length-2
  while(lo<hi){const mid=(lo+hi+1)>>1;if(length[mid]<=s)lo=mid;else hi=mid-1}
  const a=points[lo],b=points[lo+1],d=length[lo+1]-length[lo]||1,u=(s-length[lo])/d
  return {x:a[0]+(b[0]-a[0])*u,z:a[1]+(b[1]-a[1])*u,dx:(b[0]-a[0])/d,dz:(b[1]-a[1])/d}
}

export function roadMap(mapSeed){
  const rand=seed((Math.imul(mapSeed>>>0,2654435761)+97)>>>0)
  const range=(a,b)=>a+rand()*(b-a)
  const bend=range(1.4,3),phase=range(0,6)
  const highwayZ=x=>17+bend*Math.sin(x/24+phase)
  const line=(from,to)=>{const p=[];for(let x=from;x<to;x+=2)p.push([x,highwayZ(x)]);p.push([to,highwayZ(to)]);return p}
  const jx=range(-13,-5),jz=highwayZ(jx)
  const east=range(36,42)
  const gate=[jx+range(23,28),range(-24,-19)]
  const track=[[jx,jz],[jx+1.2,jz-7],[jx+range(-6,-1),range(1,5)],[jx+range(6,12),range(-7,-3)],[jx+range(10,15),range(-17,-13)],gate]
  const longway=[[east-4,highwayZ(east-4)],[east,highwayZ(east)-5],[east+range(0,4),range(-4,4)],[east-2,range(-19,-14)],[east-9,gate[1]-range(3,7)],gate]
  const westRoad=[[jx-24,highwayZ(jx-24)],[jx-range(22,28),2],[jx-range(32,38),-14],[jx-range(24,30),-30],[jx-30,-55]]
  const house=[gate[0]+5.5,gate[1]-4]
  // The hero's lane: right-hand side of the highway, a rounded turn, then the middle of the track.
  const lane=line(-110,jx-8).map(([x,z])=>[x,z+LANE])
  const turn=spline([[jx-8,highwayZ(jx-8)+LANE],[jx-2.6,highwayZ(jx-2.6)+1.3],[jx+.5,jz-2.2],track[1],...track.slice(2)])
  const route=makePath([...lane.slice(0,-1),...turn])
  let turnAt=0
  for(let i=0,best=1e9;i<route.points.length;i++){
    const d=Math.hypot(route.points[i][0]-jx,route.points[i][1]-jz)
    if(d<best){best=d;turnAt=route.length[i]}
  }
  const highway=makePath(line(-130,130))
  const eastLane=makePath(line(-110,130).map(([x,z])=>[x,z+LANE]))
  const westLane=makePath(line(-130,130).reverse().map(([x,z])=>[x,z-LANE]))
  let atJunction=0
  while(atJunction<eastLane.total&&sample(eastLane,atJunction).x<jx)atJunction+=.5
  const roads=[
    {kind:'highway',width:7.4,path:highway},
    {kind:'track',width:3.3,path:makePath(spline(track))},
    {kind:'road',width:4.6,path:makePath(spline(longway))},
    {kind:'road',width:4,path:makePath(spline(westRoad))}
  ]
  // Metres along the route for a shot.at value; the junction stays at JUNCTION on every seed.
  const metres=at=>at<JUNCTION?turnAt-34*(1-at/JUNCTION):turnAt+(route.total-2.5-turnAt)*(at-JUNCTION)/(1-JUNCTION)
  const dense=roads.map(r=>({half:r.width/2,points:r.path.points.filter((_,i)=>i%3===0)}))
  const clearance=(x,z)=>{
    let best=1e9
    for(const {half,points} of dense)for(const p of points){
      const d=Math.hypot(p[0]-x,p[1]-z)-half
      if(d<best)best=d
    }
    return Math.min(best,Math.hypot(x-house[0],z-house[1])-10)
  }
  return {jx,jz,gate,house,village:[east+9,highwayZ(east)-12],highwayZ,roads,route,turnAt,metres,clearance,eastLane,westLane,atJunction,rand}
}
