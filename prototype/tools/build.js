// Packs nodes.js into a fixed honeycomb and writes ../flavor-map.json. Run: node build.js
const fs = require("fs"), path = require("path");
const raw = require("./nodes.js");
const wheelSrc = process.argv[2] && fs.existsSync(process.argv[2]) ? fs.readFileSync(process.argv[2],"utf8") : "";
const wheelColor = {}; for(const m of wheelSrc.matchAll(/name:"([^"]+)",color:"(#[0-9a-f]{6})"/g)) wheelColor[m[1]] = m[2];
const alias = {"flowers":"floral","greens":"green/vegetative","brown roast":"brown, roast","musty / dusty":"musty/dusty","musty / earthy":"musty/earthy","moldy / damp":"moldy/damp",
  "sour / fermented":"sour/fermented","alcohol / fermented":"alcohol/fermented","nutty / cocoa":"nutty/cocoa","green / vegetative":"green/vegetative","papery / musty":"papery/musty"};
const prev = fs.existsSync(path.join(__dirname,"../flavor-map.json")) ? JSON.parse(fs.readFileSync(path.join(__dirname,"../flavor-map.json"))) : null;
const prevColor = prev ? Object.fromEntries(prev.nodes.map(n=>[n.name,n.color])) : {};
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const nodes = raw.map(([name,kind,parent,x,y,color])=>{
  const house = name.endsWith("*"); name = name.replace("*","");
  const k = name.toLowerCase(); const wc = wheelColor[alias[k]||k] || prevColor[name];
  return {id:slug(name), name, kind, parent, house, tx:x, ty:y, color: color || wc || null};
});
const byName = Object.fromEntries(nodes.map(n=>[n.name,n]));
for(const n of nodes){            // resolve the category (territory) each node belongs to
  let p = n, guard = 0; while(p.parent && byName[p.parent] && guard++<5) p = byName[p.parent];
  n.cat = "CTX".includes(p.kind) && p!==n ? p.id : (("CTX".includes(n.kind)) ? n.id : (n.kind==="x" ? "roast-fault" : null));
  n.parentId = n.parent && byName[n.parent] ? byName[n.parent].id : null;
  if(n.kind==="x"||n.kind==="X"){ n.group = n.kind==="X" ? "roast" : ({"Roast fault":"roast","Age":"age","Green taint":"green"}[n.parent]); n.cat = "fault"; }
  if(n.kind==="t"||n.kind==="T") n.cat = "mouthfeel";
  if(!n.color) n.color = n.cat==="fault" ? "#2a2d34" : n.cat==="mouthfeel" ? "#ffffff" : "#888888";
}
const miss = nodes.filter(n=>"CFf".includes(n.kind) && n.color==="#888888").map(n=>n.name); if(miss.length) console.log("NO COLOR:", miss.join(", "));
// honeycomb cells: the N cells nearest the origin under an elliptical norm
const N = nodes.length, DY = Math.sqrt(3)/2;
const xs = nodes.map(n=>n.tx), ys = nodes.map(n=>n.ty);
const cx0 = (Math.min(...xs)+Math.max(...xs))/2, cy0 = (Math.min(...ys)+Math.max(...ys))/2;
const spanX = Math.max(...xs)-Math.min(...xs), spanY = Math.max(...ys)-Math.min(...ys), aspect = spanX/spanY;
let cells = [];
for(let r=-14;r<=14;r++) for(let c=-14;c<=14;c++){ const x = c + (r&1 ? 0.5 : 0), y = r*DY; cells.push({c,r,x,y,d:Math.hypot(x/aspect,y)}); }
cells.sort((a,b)=>a.d-b.d || a.y-b.y || a.x-b.x); cells = cells.slice(0,N);
const cw = Math.max(...cells.map(c=>c.x))-Math.min(...cells.map(c=>c.x)), ch = Math.max(...cells.map(c=>c.y))-Math.min(...cells.map(c=>c.y));
const T = nodes.map(n=>[(n.tx-cx0)/spanX*cw, (n.ty-cy0)/spanY*ch]);
// optimal assignment (Hungarian), cost = squared distance from target to cell; hubs weigh more so they keep their place
const cost = nodes.map((n,i)=>cells.map(c=>{ const w = "CTX".includes(n.kind) ? 3 : n.kind==="F" ? 2 : 1; return w*((T[i][0]-c.x)**2 + (T[i][1]-c.y)**2); }));
function hungarian(a){ const n=a.length,u=Array(n+1).fill(0),v=Array(n+1).fill(0),p=Array(n+1).fill(0),way=Array(n+1).fill(0);
  for(let i=1;i<=n;i++){ p[0]=i; let j0=0; const minv=Array(n+1).fill(Infinity), used=Array(n+1).fill(false);
    do{ used[j0]=true; const i0=p[j0]; let delta=Infinity,j1=0;
      for(let j=1;j<=n;j++) if(!used[j]){ const cur=a[i0-1][j-1]-u[i0]-v[j]; if(cur<minv[j]){minv[j]=cur;way[j]=j0;} if(minv[j]<delta){delta=minv[j];j1=j;} }
      for(let j=0;j<=n;j++) if(used[j]){u[p[j]]+=delta;v[j]-=delta;} else minv[j]-=delta;
      j0=j1; }while(p[j0]!==0);
    do{ const j1=way[j0]; p[j0]=p[j1]; j0=j1; }while(j0); }
  const res=Array(n); for(let j=1;j<=n;j++) res[p[j]-1]=j-1; return res; }
const asg = hungarian(cost);
const minC = Math.min(...cells.map(c=>c.c)), minR = Math.min(...cells.map(c=>c.r));
const out = nodes.map((n,i)=>{ const c = cells[asg[i]]; return {id:n.id,name:n.name,kind:n.kind,cat:n.cat,parent:n.parentId,house:n.house||undefined,group:n.group,color:n.color,x:+c.x.toFixed(2),y:+c.y.toFixed(3)}; });
// report: how far each node sits from its parent, to catch strays
const pos = Object.fromEntries(out.map(n=>[n.id,n]));
const stray = out.filter(n=>n.parent && pos[n.parent]).map(n=>[n.name, Math.hypot(n.x-pos[n.parent].x, n.y-pos[n.parent].y)]).filter(s=>s[1]>2.3).sort((a,b)=>b[1]-a[1]);
console.log(N+" nodes. Far from parent:", stray.map(s=>s[0]+" "+s[1].toFixed(1)).join(", ")||"none");
fs.writeFileSync(path.join(__dirname,"../flavor-map.json"), JSON.stringify({version:1, note:"Positions are fixed. Add new notes only in free cells at the rim; never move an existing one.", unit:"cell pitch; multiply x and y by the bubble pitch", nodes:out}, null, 0).replace(/\},\{/g,"},\n{"));
