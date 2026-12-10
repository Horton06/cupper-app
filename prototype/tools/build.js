// Packs nodes.js into a fixed honeycomb and writes ../flavor-map.json. Run: node build.js
// Two steps: 1) put every node on the free cell nearest its target (optimal assignment),
//            2) swap cells to pull each family, and each category, into one tight clump (annealing, fixed seed).
const fs = require("fs"), path = require("path");
const raw = require("./nodes.js");
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const GROUP = {Faded:"age",Baggy:"age",Potato:"green","Over-fermented":"green"};
const nodes = raw.map(([name,kind,parent,x,y])=>{ const house=name.endsWith("*"); name=name.replace("*","");
  if(y>3.9) y-=1.4;                                  // close the gap the mouthfeel words left
  return {id:slug(name),name,kind,parentName:parent,house,tx:x,ty:y}; });
const byName = Object.fromEntries(nodes.map(n=>[n.name,n]));
const hasKids = new Set(nodes.map(n=>n.parentName).filter(Boolean));
for(const n of nodes){
  n.parent = n.parentName&&byName[n.parentName] ? byName[n.parentName].id : null;
  let p=n; while(p.parentName&&byName[p.parentName]) p=byName[p.parentName];
  n.cat = n.kind==="x"||n.kind==="X" ? "fault" : p.id;
  n.role = n.kind==="C"||n.kind==="X"||(n.kind==="F"&&hasKids.has(n.name)) ? "label" : "bubble";   // labels name a territory; bubbles are things you can taste
  if(n.kind==="x") n.group = GROUP[n.name]||"roast";
  // clumps: fam = the family this node must stay with, zone = the category territory
  const par = n.parentName&&byName[n.parentName];
  n.fam = n.kind==="F"&&n.role==="label" ? n.id : par&&par.kind==="F" ? par.id : n.kind==="X" ? n.id : n.kind==="x"&&par ? par.id : null;
  n.zone = n.kind==="x"&&!par ? null : n.cat;
}
const N=nodes.length, DY=Math.sqrt(3)/2;
const xs=nodes.map(n=>n.tx), ys=nodes.map(n=>n.ty);
const cx0=(Math.min(...xs)+Math.max(...xs))/2, cy0=(Math.min(...ys)+Math.max(...ys))/2, spanX=Math.max(...xs)-Math.min(...xs), spanY=Math.max(...ys)-Math.min(...ys);
const ASPECT=0.95;                                    // slightly taller than wide, to suit a phone held upright
let cells=[]; for(let r=-14;r<=14;r++) for(let c=-14;c<=14;c++){ const x=c+(r&1?0.5:0), y=r*DY; cells.push({x,y,d:Math.hypot(x/ASPECT,y)}); }
cells.sort((a,b)=>a.d-b.d||a.y-b.y||a.x-b.x); cells=cells.slice(0,N);
const cw=Math.max(...cells.map(c=>c.x))-Math.min(...cells.map(c=>c.x)), ch=Math.max(...cells.map(c=>c.y))-Math.min(...cells.map(c=>c.y));
const T=nodes.map(n=>[(n.tx-cx0)/spanX*cw,(n.ty-cy0)/spanY*ch]);
function hungarian(a){ const n=a.length,u=Array(n+1).fill(0),v=Array(n+1).fill(0),p=Array(n+1).fill(0),way=Array(n+1).fill(0);
  for(let i=1;i<=n;i++){ p[0]=i; let j0=0; const minv=Array(n+1).fill(Infinity), used=Array(n+1).fill(false);
    do{ used[j0]=true; const i0=p[j0]; let delta=Infinity,j1=0;
      for(let j=1;j<=n;j++) if(!used[j]){ const cur=a[i0-1][j-1]-u[i0]-v[j]; if(cur<minv[j]){minv[j]=cur;way[j]=j0;} if(minv[j]<delta){delta=minv[j];j1=j;} }
      for(let j=0;j<=n;j++) if(used[j]){u[p[j]]+=delta;v[j]-=delta;} else minv[j]-=delta;
      j0=j1; }while(p[j0]!==0);
    do{ const j1=way[j0]; p[j0]=p[j1]; j0=j1; }while(j0); }
  const res=Array(n); for(let j=1;j<=n;j++) res[p[j]-1]=j-1; return res; }
const asg=hungarian(nodes.map((n,i)=>cells.map(c=>(T[i][0]-c.x)**2+(T[i][1]-c.y)**2)));
// ---- annealing
const groups={}; nodes.forEach((n,i)=>{ if(n.fam)(groups["f:"+n.fam]=groups["f:"+n.fam]||{w:5,m:[]}).m.push(i); if(n.zone)(groups["z:"+n.zone]=groups["z:"+n.zone]||{w:1.6,m:[]}).m.push(i); });
const G=Object.values(groups), WT=0.55, WHUB=7;
const hubOf=nodes.map((n,i)=>n.role==="label" ? G.indexOf(groups[(n.kind==="C"?"z:":"f:")+(n.kind==="C"?n.id:n.fam)]) : -1);
function energy(){ let e=0; const cen=G.map(g=>{ let x=0,y=0; for(const i of g.m){x+=cells[asg[i]].x;y+=cells[asg[i]].y;} return [x/g.m.length,y/g.m.length]; });
  G.forEach((g,k)=>{ for(const i of g.m){ const c=cells[asg[i]]; e+=g.w*((c.x-cen[k][0])**2+(c.y-cen[k][1])**2); } });
  for(let i=0;i<N;i++){ const c=cells[asg[i]]; e+=WT*((c.x-T[i][0])**2+(c.y-T[i][1])**2); if(hubOf[i]>=0){ const k=hubOf[i]; e+=WHUB*((c.x-cen[k][0])**2+(c.y-cen[k][1])**2); } }
  return e; }
let seed=20261204; const rnd=()=>{ seed=(seed*1664525+1013904223)>>>0; return seed/4294967296; };
let E=energy(); const IT=260000;
for(let it=0;it<IT;it++){ const a=Math.floor(rnd()*N); let b=Math.floor(rnd()*N); if(a===b) continue; const t=asg[a]; asg[a]=asg[b]; asg[b]=t;
  const E2=energy(), temp=1.2*(1-it/IT)**2+0.002; if(E2<E||rnd()<Math.exp((E-E2)/temp)) E=E2; else { asg[b]=asg[a]; asg[a]=t; } }
// ---- report: is every family in one piece?
const pos=nodes.map((n,i)=>cells[asg[i]]);
function pieces(m){ const seen=new Set(); let k=0; for(const s of m){ if(seen.has(s)) continue; k++; const q=[s]; seen.add(s); while(q.length){ const a=q.pop(); for(const b of m) if(!seen.has(b)&&Math.hypot(pos[a].x-pos[b].x,pos[a].y-pos[b].y)<1.1){ seen.add(b); q.push(b); } } } return k; }
const split=Object.entries(groups).map(([k,g])=>[k,pieces(g.m)]).filter(x=>x[1]>1);
console.log(N+" cells, "+nodes.filter(n=>n.role==="bubble").length+" bubbles, "+nodes.filter(n=>n.role==="label").length+" labels. Split clumps:", split.map(x=>x.join(" x")).join(", ")||"none");
const out=nodes.map((n,i)=>({id:n.id,name:n.name,role:n.role,kind:n.kind,cat:n.cat,parent:n.parent,house:n.house||undefined,group:n.group,x:+pos[i].x.toFixed(2),y:+pos[i].y.toFixed(3)}));
fs.writeFileSync(path.join(__dirname,"../flavor-map.json"),JSON.stringify({version:2,note:"Positions are fixed. Add new notes only in free cells at the rim; never move an existing one.",unit:"cell pitch",nodes:out}).replace(/\},\{/g,"},\n{"));
