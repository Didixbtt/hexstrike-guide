const CLIENTS = [
  {id:"claude", n:"Claude Desktop", s:"MCP client", ic:"C"},
  {id:"cursor", n:"Cursor", s:"MCP client", ic:"Cu"},
  {id:"copilot", n:"VS Code Copilot", s:"MCP client", ic:"Co"},
  {id:"gpt", n:"GPT / Roo Code", s:"MCP client", ic:"G"},
];
const ENGINE = [
  {id:"ide", n:"Intelligent Decision Engine", s:"Tool selection AI"},
  {id:"vis", n:"Modern Visual Engine", s:"Dashboards, progress, cards"},
  {id:"proc", n:"Process Management", s:"Caching, recovery, resources"},
];
const AGENTS = [
  ["IntelligentDecisionEngine","Tool selection and parameter optimization"],
  ["BugBountyWorkflowManager","Bug bounty hunting workflows"],
  ["CTFWorkflowManager","CTF challenge solving"],
  ["CVEIntelligenceManager","Vulnerability intelligence"],
  ["AIExploitGenerator","Automated exploit development"],
  ["VulnerabilityCorrelator","Attack chain discovery"],
  ["TechnologyDetector","Technology stack identification"],
  ["RateLimitDetector","Rate limiting detection"],
  ["FailureRecoverySystem","Error handling and recovery"],
  ["PerformanceMonitor","System optimization"],
  ["ParameterOptimizer","Context-aware optimization"],
  ["GracefulDegradation","Fault-tolerant operation"],
].map((a,i)=>({id:"a"+i, n:a[0], s:a[1]}));
const CATS = [
  {id:"net", n:"Network Recon & Scanning", c:"25+", col:"#c8f542", tools:["Nmap","Rustscan","Masscan","AutoRecon","Amass","Subfinder","Fierce","DNSEnum","TheHarvester","ARP-Scan","Enum4linux-ng","NetExec"]},
  {id:"web", n:"Web Application Security", c:"40+", col:"#5ee0b5", tools:["Gobuster","Feroxbuster","ffuf","Dirsearch","HTTPx","Katana","Nuclei","Nikto","WPScan","Arjun","Dalfox","Wafw00f","WhatWeb","SQLMap"]},
  {id:"auth", n:"Auth & Password Security", c:"12+", col:"#ffb547", tools:["Hydra","John the Ripper","Hashcat","Medusa","Patator","Evil-WinRM","HashID"]},
  {id:"bin", n:"Binary Analysis & Reverse Engineering", c:"25+", col:"#7cc4ff", tools:["GDB","Radare2","Binwalk","Checksec","Strings","Objdump","Pwntools","Angr"]},
  {id:"cloud", n:"Cloud & Container Security", c:"20+", col:"#b9a6ff", tools:["Prowler","Scout Suite","Trivy","Kube-Hunter","Kube-Bench","Checkov","Falco"]},
  {id:"ctf", n:"CTF & Forensics", c:"20+", col:"#ff9f6e", tools:["Volatility3","Foremost","Steghide","ExifTool","Zsteg","CyberChef"]},
  {id:"osint", n:"Bug Bounty & OSINT", c:"20+", col:"#f28ad0", tools:["Amass","Subfinder","HTTPx","Hakrawler","Subjack","Sherlock","SpiderFoot","TruffleHog"]},
];
const AGENT_CATS = {
  IntelligentDecisionEngine:["net","web","auth","bin","cloud","ctf","osint"],
  BugBountyWorkflowManager:["osint","web","net"],
  CTFWorkflowManager:["ctf","bin","web"],
  CVEIntelligenceManager:["web","cloud","net"],
  AIExploitGenerator:["bin","web"],
  VulnerabilityCorrelator:["web","net","cloud"],
  TechnologyDetector:["web","net"],
  RateLimitDetector:["web","auth"],
  FailureRecoverySystem:["net","web","auth","bin","cloud","ctf","osint"],
  PerformanceMonitor:["net","web"],
  ParameterOptimizer:["net","web","auth"],
  GracefulDegradation:["net","web","auth","bin","cloud","ctf","osint"],
};
const AGENT_TOOLS = {
  BugBountyWorkflowManager:["Amass","Subfinder","HTTPx","Katana","ffuf","Nuclei","Nmap"],
  TechnologyDetector:["HTTPx","WhatWeb","Nmap","Wafw00f"],
  CVEIntelligenceManager:["Nuclei","WPScan","Trivy"],
  CTFWorkflowManager:["Volatility3","Steghide","Binwalk","John the Ripper"],
  ParameterOptimizer:["Nmap","ffuf","Gobuster"],
  AIExploitGenerator:["Pwntools","SQLMap"],
  VulnerabilityCorrelator:["Nuclei","Nmap","HTTPx"],
  RateLimitDetector:["ffuf","HTTPx","Hydra"],
  IntelligentDecisionEngine:["Nmap","HTTPx","ffuf","Nuclei","Katana"],
  FailureRecoverySystem:["Nmap","ffuf","HTTPx"],
  PerformanceMonitor:["Nmap","Masscan","HTTPx"],
  GracefulDegradation:["Nmap","HTTPx","ffuf"],
};
const PORTS = [
  {p:"2121", s:"vsftpd 3.0.3", st:"ftp", k:"ok"},
  {p:"2222", s:"OpenSSH 7.6p1", st:"ssh", k:"ok"},
  {p:"6379", s:"Redis NOAUTH", st:"", k:"warn"},
  {p:"8081", s:"Werkzeug 2.0", st:"http", k:"ok"},
  {p:"8088", s:"PHP 7.4.3", st:"http", k:"ok"},
  {p:"9090", s:"Grafana", st:"http", k:"ok"},
];
const TECH = [
  {p:":8088", s:"Northwind Staff Portal · nginx 1.18.0 · PHP 7.4.3", st:"200", k:"ok"},
  {p:":8081", s:"Northwind Metrics · Werkzeug 2.0.1 · Flask 2.0.1", st:"200", k:"ok"},
  {p:":9090", s:"Northwind Dashboards · Grafana", st:"200", k:"ok"},
];
const PATHS = [
  [".git/","301",1],[".git/config","200",1],[".git/HEAD","200",1],[".env","200",1],["config.php.bak","200",1],
  ["backup/","301",1],["admin/","301",1],["phpinfo.php","200",1],["server-status","200",1],[".DS_Store","200",1],
  ["swagger.json","200",0],["staging/","301",0],["uploads/","301",0],["api/","301",0],["docs/","301",0],
  ["test/","301",0],["login.html","200",0],["robots.txt","200",0],["static/","301",0],["index.html","200",0],
];
const HEADS = [
  ["CSP","missing"],["HSTS","missing"],["X-Frame-Options","missing"],
  ["X-Content-Type","missing"],["Referrer-Policy","missing"],["X-Powered-By","exposed"],
];
const $ = (s, r=document) => r.querySelector(s);
const nodes = $("#nodes");
function el(cls, html, x, y, id){ const d=document.createElement("div"); d.className="node "+cls; d.innerHTML=html; d.style.left=x+"px"; d.style.top=y+"px"; if(id){d.dataset.id=id;} nodes.appendChild(d); return d; }
CLIENTS.forEach((c,i)=>{ el("client", `<div class="ic">${c.ic}</div><div><b>${c.n}</b><small>${c.s}</small></div>`, 48, 150 + i*86, c.id); });
el("hub", `<div class="pulse"></div><div class="k">MCP · FASTMCP</div><h2>HexStrike<br>MCP Server</h2><p>Routes the AI client's request to the decision engine, the agents and 150+ tools.</p><div class="row"><span>API</span><b>Flask · :8888</b></div><div class="row"><span>Bridge</span><b>hexstrike_mcp.py</b></div><div class="row"><span>Version</span><b>v6.0</b></div>`, 312, 118, "hub");
ENGINE.forEach((e,i)=>{ el("engine", `<span class="tag">CORE</span><b>${e.n}</b><small>${e.s}</small>`, 312, 440 + i*78, e.id); });
el("engine", `<span class="tag">WEB</span><b>Browser Agent</b><small>Headless Chrome, header analysis</small>`, 312, 440 + 3*78, "browser");
AGENTS.forEach((a,i)=>{ const d=el("agent", `<span class="n">${String(i+1).padStart(2,"0")}</span><div><b>${a.n}</b><small>${a.s}</small></div><span class="dot"></span>`, 640, 62 + i*76, a.id); d.setAttribute("role","button"); d.tabIndex=0; });
let cy = 62;
CATS.forEach(c=>{
  const per = 5;
  const rows = Math.ceil(c.tools.length / per);
  const d=el("cat", `<div class="h"><span class="sq"></span><b>${c.n}</b><em>${c.c} tools</em></div><div class="chips">${c.tools.map(t=>`<span class="chip" data-t="${t}">${t}</span>`).join("")}</div>`, 1006, cy, c.id);
  d.style.setProperty("--c", c.col);
  d.querySelectorAll(".chip").forEach(ch=>ch.style.setProperty("--c", c.col));
  cy += 10; // placeholder, height measured below
  c.el = d;
});
// measure and stack categories to fill the column
{
  let y = 62;
  const avail = 922 - 62;
  const hs = CATS.map(c => c.el.offsetHeight);
  const gap = (avail - hs.reduce((a,b)=>a+b,0)) / (CATS.length - 1);
  CATS.forEach((c,i)=>{ c.el.style.top = y + "px"; c.y = y; y += hs[i] + Math.max(10, gap); });
}
function rect(id){ const d = document.querySelector(`#nodes [data-id="${id}"]`); return {x:d.offsetLeft, y:d.offsetTop, w:d.offsetWidth, h:d.offsetHeight}; }
const find = $("#find");
find.innerHTML = `
  <div class="ph"><b>Recon findings</b><span class="lab">LAB REPLAY</span></div>
  <div class="sub"><span>127.0.0.1 · local practice lab</span><span id="fstate">idle</span></div>
  <button class="replay" id="replay"><div class="fill"></div><span>▶ Replay lab recon</span></button>
  <div class="fscroll" id="fscroll">
    <div class="fgroup"><h4><span>Open ports · nmap -sV · all open</span><b id="cP">0/6</b></h4><div class="pgrid">${PORTS.map((p,i)=>`<div class="frow" data-g="p" data-i="${i}"><span class="p">${p.p}</span><span class="s">${p.s}</span>${p.st?`<span class="st ${p.k}">${p.st}</span>`:""}</div>`).join("")}</div></div>
    <div class="fgroup"><h4><span>Tech fingerprint · httpx</span><b id="cT">0/3</b></h4>${TECH.map((p,i)=>`<div class="frow" data-g="t" data-i="${i}"><span class="p">${p.p}</span><span class="s">${p.s}</span><span class="st ${p.k}">${p.st}</span></div>`).join("")}</div>
    <div class="fgroup"><h4><span>Discovered paths · ffuf</span><b id="cD">0/20</b></h4><div class="paths">${PATHS.map((p,i)=>`<div class="frow ${p[2]?"hot":""}" data-g="d" data-i="${i}"><span class="p">${p[0]}</span><span class="st ${p[1]==="200"?"ok":"rd"}">${p[1]}</span></div>`).join("")}</div></div>
    <div class="fgroup"><h4><span>Security headers · :8088 response</span><b id="cH">0/6</b></h4><div class="hgrid">${HEADS.map((p,i)=>`<div class="frow" data-g="h" data-i="${i}"><span class="s" style="color:#dbe7df">${p[0]}</span><span class="st ${p[1]==="missing"?"bad":"warn"}">${p[1]}</span></div>`).join("")}</div>
  </div>
  <div class="counters"><div><b id="k1">0</b><span>open ports</span></div><div><b id="k2">0</b><span>paths found</span></div><div><b id="k3">0</b><span>header issues</span></div></div>`;
const wires = $("#wires");
const W = [];
function bez(x1,y1,x2,y2){ const dx = Math.max(36, (x2-x1)*0.5); return `M${x1},${y1} C${x1+dx},${y1} ${x2-dx},${y2} ${x2},${y2}`; }
function addWire(a, b, kind, key){
  const mk = ()=>{ const p = document.createElementNS("http://www.w3.org/2000/svg","path"); p.setAttribute("d", bez(a.x, a.y, b.x, b.y)); p.setAttribute("fill","none"); wires.appendChild(p); return p; };
  const p = mk(); p.setAttribute("stroke", "#2a3d32"); p.setAttribute("stroke-width","1.3");
  const f = mk(); f.setAttribute("stroke", "#c8f542"); f.setAttribute("stroke-width","2.2"); f.setAttribute("stroke-linecap","round");
  const dot = document.createElementNS("http://www.w3.org/2000/svg","circle");
  dot.setAttribute("r","3.2"); dot.setAttribute("fill","#eaffb0"); wires.appendChild(dot);
  const w = {p, f, dot, kind, key, len: f.getTotalLength(), on:false, phase: Math.random()};
  f.style.strokeDasharray = `26 ${w.len}`;
  W.push(w); return w;
}
function buildWires(){
  const hubR = rect("hub");
  CLIENTS.forEach((c,i)=>{ const r=rect(c.id); addWire({x:r.x+r.w, y:r.y+r.h/2}, {x:hubR.x, y:hubR.y+60+i*44}, "client", c.id); });
  ENGINE.concat([{id:"browser"}]).forEach((e,i)=>{ const r=rect(e.id); addWire({x:hubR.x+hubR.w/2, y:hubR.y+hubR.h}, {x:r.x, y:r.y+r.h/2}, "engine", e.id); });
  AGENTS.forEach((a,i)=>{ const r=rect(a.id); addWire({x:hubR.x+hubR.w, y:hubR.y+30+i*17}, {x:r.x, y:r.y+r.h/2}, "agent", a.id); });
  AGENTS.forEach(a=>{ const r=rect(a.id); (AGENT_CATS[a.n]||[]).forEach(cid=>{ const c=rect(cid); addWire({x:r.x+r.w, y:r.y+r.h/2}, {x:c.x, y:c.y+c.h/2}, "agentcat", a.id+"|"+cid); }); });
  CATS.forEach((c,i)=>{ const r=rect(c.id); addWire({x:r.x+r.w, y:r.y+r.h/2}, {x:1486, y:120 + i*30}, "catfind", c.id); });
}
buildWires();
let VT = 0;
function drawWires(){
  for (const w of W){
    const t = ((VT*0.22) + w.phase) % 1;
    const ambient = w.kind!=="agentcat";
    if (w.on || ambient){
      w.f.style.opacity = w.on ? "0.95" : "0.30";
      w.f.style.strokeDashoffset = String(w.len - t*(w.len+26) + 26);
      const pt = w.f.getPointAtLength(Math.min(w.len, t*w.len));
      w.dot.setAttribute("cx", pt.x); w.dot.setAttribute("cy", pt.y);
      w.dot.style.opacity = w.on ? "0.9" : "0.35";
    } else { w.f.style.opacity = "0"; w.dot.style.opacity = "0"; }
  }
  const pulse = document.querySelector(".hub .pulse");
  const k = (VT*0.6)%1;
  pulse.style.opacity = String(0.55*(1-k));
  pulse.style.transform = `scale(${1 + k*0.06})`;
}
let last = performance.now();
function loop(now){ VT += (now-last)/1000; last = now; if (!window.__MANUAL__) drawWires(); requestAnimationFrame(loop); }
requestAnimationFrame(loop);
let selected = null;
const detail = $("#detail");
const agentByName = n => AGENTS.find(a=>a.n===n);
function selectAgent(name, showDetail=true){
  selected = name;
  const aid = agentByName(name).id;
  document.querySelectorAll("#nodes .agent").forEach(d=>d.classList.toggle("sel", d.dataset.id===aid));
  const cats = AGENT_CATS[name]||[];
  document.querySelectorAll("#nodes .cat").forEach(d=>{ d.classList.toggle("dim", !cats.includes(d.dataset.id)); d.classList.remove("sel"); });
  document.querySelectorAll("#nodes .agent").forEach(d=>{ d.classList.toggle("dim", d.dataset.id!==aid); });
  const tools = AGENT_TOOLS[name]||[];
  document.querySelectorAll("#nodes .chip").forEach(ch=>ch.classList.toggle("lit", tools.includes(ch.dataset.t)));
  W.forEach(w=>{
    if (w.kind==="agent") w.on = w.key===aid;
    if (w.kind==="agentcat") w.on = w.key.startsWith(aid+"|");
    if (w.kind==="catfind") w.on = cats.includes(w.key);
    if (w.kind==="client"||w.kind==="engine") w.on = true;
    w.p.style.opacity = (w.kind==="agentcat" && !w.on) ? "0.3" : "1";
  });
  if (showDetail){
    const a = agentByName(name); const r = rect(a.id);
    detail.innerHTML = `<div class="k">AGENT ${String(AGENTS.indexOf(a)+1).padStart(2,"0")} / 12</div><h3>${a.n}</h3><p>${a.s}.</p><div class="lbl">TOOL CATEGORIES</div><div class="chips">${cats.map(c=>{const cc=CATS.find(x=>x.id===c);return `<span class="chip lit" style="--c:${cc.col}">${cc.n}</span>`}).join("")}</div><div class="lbl">EXAMPLE TOOLS</div><div class="chips">${tools.map(t=>`<span class="chip">${t}</span>`).join("")}</div><div class="lbl" style="margin-top:10px">GROUPED FOR THIS GUIDE</div>`;
    detail.style.left = "566px";
    detail.style.top = Math.min(Math.max(r.y + 66, 60), 690) + "px";
    detail.style.transformOrigin = "10% 0%";
    detail.classList.add("on");
  } else detail.classList.remove("on");
  drawWires();
}
function clearSel(){ selected=null; document.querySelectorAll("#nodes .node").forEach(d=>d.classList.remove("sel","dim")); document.querySelectorAll("#nodes .chip").forEach(c=>c.classList.remove("lit")); detail.classList.remove("on"); W.forEach(w=>{w.on=false; w.p.style.opacity="1";}); }
function hideDetail(){ detail.classList.remove("on"); }
document.querySelectorAll("#nodes .agent").forEach(d=>{
  const n = AGENTS.find(a=>a.id===d.dataset.id).n;
  d.addEventListener("click", ()=>{ if (selected===n) clearSel(); else selectAgent(n); });
});
document.querySelectorAll("#nodes .cat").forEach(d=>{
  d.addEventListener("click", ()=>{
    const id=d.dataset.id;
    document.querySelectorAll("#nodes .cat").forEach(x=>{ x.classList.toggle("sel", x===d); x.classList.toggle("dim", x!==d); });
    document.querySelectorAll("#nodes .chip").forEach(c=>c.classList.remove("lit"));
    d.querySelectorAll(".chip").forEach(c=>c.classList.add("lit"));
    W.forEach(w=>{ if (w.kind==="catfind") w.on = w.key===id; });
  });
});
function setReplay(p, t, d, h){
  const fs = $("#fscroll"); const ov = fs.scrollHeight - fs.clientHeight;
  fs.scrollTop = 0;
  const set=(g,n)=>document.querySelectorAll(`#find .frow[data-g="${g}"]`).forEach((r,i)=>r.classList.toggle("on", i<n));
  set("p",p); set("t",t); set("d",d); set("h",h);
  $("#cP").textContent = `${p}/6`; $("#cT").textContent = `${t}/3`; $("#cD").textContent = `${d}/20`; $("#cH").textContent = `${h}/6`;
  $("#k1").textContent = p; $("#k2").textContent = d; $("#k3").textContent = h;
  $("#fstate").textContent = (p+t+d+h)===0 ? "idle" : ((p+t+d+h)>=35 ? "complete" : "running");
  const used = [];
  if (p>0) used.push("Nmap"); if (t>0) used.push("HTTPx"); if (d>0) used.push("ffuf","Katana");
  document.querySelectorAll("#nodes .chip").forEach(ch=>ch.classList.toggle("used", used.includes(ch.dataset.t)));
}
let replayRAF = null;
function runReplay(){
  const start = performance.now(); const dur = 5600;
  const btn = $("#replay"); btn.querySelector("span").textContent = "Replaying…";
  cancelAnimationFrame(replayRAF);
  const cnt = (k, a, b, n) => k<=a ? 0 : Math.min(n, Math.ceil((k-a)/(b-a)*n));
  const step = (now)=>{
    const k = Math.min(1, (now-start)/dur);
    btn.querySelector(".fill").style.transform = `scaleX(${k})`;
    setReplay(cnt(k,0,0.25,6), cnt(k,0.25,0.42,3), cnt(k,0.42,0.82,20), cnt(k,0.82,1,6));
    if (k<1) replayRAF = requestAnimationFrame(step); else { btn.querySelector("span").textContent = "↻ Replay again"; }
  };
  replayRAF = requestAnimationFrame(step);
}
$("#replay").addEventListener("click", runReplay);
const tabs = $("#tabs"); const pill = $(".pill", tabs);
function movePill(b){ pill.style.width = b.offsetWidth+"px"; pill.style.transform = `translateX(${b.offsetLeft}px)`; }
function showView(v){
  document.querySelectorAll(".tabs button").forEach(b=>b.classList.toggle("on", b.dataset.v===v));
  movePill(tabs.querySelector(`button[data-v="${v}"]`));
  const flow = v==="flow" || v==="lab";
  $("#v-flow").classList.toggle("off", !flow);
  $("#v-setup").classList.toggle("off", v!=="setup");
  $("#v-about").classList.toggle("off", v!=="about");
}
tabs.querySelectorAll("button").forEach(b=>b.addEventListener("click", ()=>showView(b.dataset.v)));
movePill(tabs.querySelector("button.on"));
document.querySelectorAll(".copy").forEach(b=>b.addEventListener("click", async ()=>{
  const txt = b.parentElement.innerText.replace(/^copy\s*/, "");
  try { await navigator.clipboard.writeText(txt); } catch {}
  b.textContent = "copied ✓"; b.classList.add("done");
  setTimeout(()=>{ b.textContent="copy"; b.classList.remove("done"); }, 1400);
}));
const cam = $("#cam");
let CAM = {s:1, x:0, y:0};
function setCam(s, x, y){ CAM={s,x,y}; applyCam(); }
function applyCam(){
  const st = $("#stage"); const fit = st.clientWidth/1920;
  cam.style.transform = `scale(${fit}) translate(${-CAM.x}px, ${-CAM.y}px) scale(${CAM.s})`;
}
window.addEventListener("resize", applyCam); applyCam();
const gh = $("#ghTop");
gh.addEventListener("mousemove", e=>{ const r=gh.getBoundingClientRect(); const dx=e.clientX-(r.left+r.width/2), dy=e.clientY-(r.top+r.height/2); gh.style.transform=`translate(${dx*0.18}px, ${dy*0.28}px)`; });
gh.addEventListener("mouseleave", ()=>{ gh.style.transform=""; });
const cur = $("#cur");
function setCursor(x, y, show=true){ cur.style.transform = `translate(${x}px, ${y}px)`; cur.classList.toggle("show", show); }
function ripple(x, y){ const r=document.createElement("div"); r.className="ripple"; r.style.left=x+"px"; r.style.top=y+"px"; cam.appendChild(r); const t0=performance.now(); const dur=520; (function a(n){ const k=Math.min(1,(n-t0)/dur); r.style.transform=`scale(${1+k*3.2})`; r.style.opacity=String(1-k); if(k<1) requestAnimationFrame(a); else r.remove(); })(t0); }
function stagePoint(sel){ const d = document.querySelector(sel); const c = cam.getBoundingClientRect(); const r = d.getBoundingClientRect(); const s = c.width/1920; return {x:(r.left-c.left)/s + (r.width/s)*0.5, y:(r.top-c.top)/s + (r.height/s)*0.5}; }
window.__HS__ = { setTime(t){ VT = t; drawWires(); }, manual(v){ window.__MANUAL__ = v; }, selectAgent, clearSel, hideDetail, setReplay, showView, setCam, setCursor, ripple, stagePoint, camState(){ return CAM; } };
(function mobile(){
  const m = $("#mobile");
  m.innerHTML = `
  <header><div class="logo" style="width:36px;height:36px"><svg viewBox="0 0 40 40"><path d="M20 2l15.6 9v18L20 38 4.4 29V11z" fill="none" stroke="#c8f542" stroke-width="2.2"/><path d="M13 25l7-12 7 12" fill="none" stroke="#c8f542" stroke-width="2.4" stroke-linejoin="round"/></svg></div><div><h1>HexStrike <span>AI</span> Flow Map</h1><small class="mono" style="color:var(--muted);font-size:11px">UNOFFICIAL GUIDE BY @didi_xbt</small></div></header>
  <div class="ms"><div class="stat"><b>150+</b><span>tools</span></div><div class="stat"><b>12+</b><span>agents</span></div><div class="stat"><b>7</b><span>groups</span></div></div>
  <a class="btn pri" href="https://github.com/0x4m4/hexstrike-ai" target="_blank" rel="noopener">Upstream repo ↗</a>
  <h2>01 · AI chat clients</h2><div class="list">${CLIENTS.map(c=>`<div class="node client"><div class="ic">${c.ic}</div><div><b>${c.n}</b><small>${c.s}</small></div></div>`).join("")}</div>
  <h2>02 · MCP server</h2><div class="list"><div class="node" style="padding:14px"><b>HexStrike MCP Server v6.0</b><br><small class="mono" style="color:var(--muted)">Flask API on :8888 · hexstrike_mcp.py</small></div></div>
  <h2>03 · Agents</h2><div class="list">${AGENTS.map((a,i)=>`<div class="node agent"><span class="n">${String(i+1).padStart(2,"0")}</span><div><b>${a.n}</b><small>${a.s}</small></div></div>`).join("")}</div>
  <h2>04 · Tool categories</h2><div class="list">${CATS.map(c=>`<div class="node cat" style="--c:${c.col}"><div class="h"><span class="sq"></span><b>${c.n}</b><em>${c.c}</em></div><div class="chips">${c.tools.map(t=>`<span class="chip">${t}</span>`).join("")}</div></div>`).join("")}</div>
  <h2>05 · Lab replay</h2>
  <div class="panel find" style="padding-bottom:10px">
    <div class="ph"><b>Recon findings</b><span class="lab">LAB REPLAY</span></div>
    <div class="fscroll">
      <div class="fgroup"><h4><span>Open ports · nmap -sV · all open</span><b>6</b></h4>${PORTS.map(p=>`<div class="frow"><span class="p">${p.p}</span><span class="s">${p.s}</span><span class="st ${p.k}">${p.st}</span></div>`).join("")}</div>
      <div class="fgroup"><h4><span>Tech fingerprint · httpx</span><b>3</b></h4>${TECH.map(p=>`<div class="frow"><span class="p">${p.p}</span><span class="s">${p.s}</span><span class="st ok">${p.st}</span></div>`).join("")}</div>
      <div class="fgroup"><h4><span>Discovered paths · ffuf</span><b>20</b></h4><div class="paths">${PATHS.map(p=>`<div class="frow ${p[2]?"hot":""}"><span class="p">${p[0]}</span><span class="st ${p[1]==="200"?"ok":"rd"}">${p[1]}</span></div>`).join("")}</div></div>
      <div class="fgroup"><h4><span>Security headers · :8088</span><b>6</b></h4>${HEADS.map(p=>`<div class="frow"><span class="s" style="color:#dbe7df">${p[0]}</span><span class="st ${p[1]==="missing"?"bad":"warn"}">${p[1]}</span></div>`).join("")}</div>
    </div>
  </div>
  <h2>Setup</h2>
  <pre>git clone https://github.com/0x4m4/hexstrike-ai.git
cd hexstrike-ai
python3 -m venv hexstrike-env
source hexstrike-env/bin/activate
pip3 install -r requirements.txt
python3 hexstrike_server.py
curl http://localhost:8888/health</pre>
  <div class="note">Only run it against systems you own or have written permission to test.</div>
  <div class="foot">Unofficial guide by @didi_xbt. Not affiliated with the HexStrike authors.<br>Agent and tool names come from the HexStrike README. Findings are a replay of recon run through HexStrike against a local practice lab.</div>`;
})();
