// The ₦10 million story: 430 coins of ₦25,000 that move between piles as the visitor scrolls.
import * as THREE from './vendor/three.module.min.js';
const $ = id => document.getElementById(id), N = 430, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const naira = n => '₦' + Math.round(n).toLocaleString('en-NG');

// Which coins end up where. Steps are 0-based and match the articles in the page.
const range = (a, b) => i => i >= a && i < b;
const FLOW = [ // [test, step, pile]
  [range(400,430), 1, 'vat'], [range(392,400), 2, 'wht'], [range(192,392), 3, 'sup'], [range(415,430), 3, 'sup'],
  [range(120,192), 4, 'pay'], [range(104,120), 4, 'pen'], [range(93,104), 4, 'paye'], [range(71,93), 5, 'cit'], [range(67,71), 5, 'levy'], [range(40,67), 7, 'gone']];
const PILES = { // x, z, columns per row, label, amounts by step, is it tax
  vat:  {x:-4.7, z:2.5, c:3, t:1, l:'VAT you owe', a:{1:750000, 3:375000}},
  wht:  {x:-2.1, z:4.9, c:1, l:'Withheld, on credit', a:{2:200000}},
  sup:  {x:-4.3, z:-3.8, c:5, l:'Suppliers', a:{3:5375000}},
  pay:  {x:3.2, z:-4.4, c:3, l:'Staff take-home', a:{4:1784900}},
  pen:  {x:5.9, z:-1.5, c:1, l:'Pension', a:{4:405000}},
  paye: {x:5.7, z:1.7, c:1, t:1, l:'PAYE', a:{4:285100}},
  cit:  {x:.9, z:5, c:2, t:1, l:'Company income tax', a:{5:557500}},
  levy: {x:4, z:4.5, c:1, t:1, l:'Levy', a:{5:101000}},
  gone: {x:0, z:0, c:1, l:'', a:{}}
};
const LEFT = [10000000,10000000,9800000,4800000,2325000,1666500,1666500,991500];
const SAY = ['Looks like yours','Looks like yours','Looks like yours','Left after suppliers','Left after payday','Left after tax','Really yours','What you keep'];
const tags = {};
for (const [k,p] of Object.entries(PILES)) if (p.l) { const e = document.createElement('span'); if (p.t) e.className = 't'; $('tags').append(e); tags[k] = e; }

let step = -1, shown = LEFT[0], onStep = () => {};
function meter(s){
  const from = shown, to = LEFT[s], t0 = performance.now();
  $('m-lab').textContent = SAY[s]; $('m-num').parentElement.classList.toggle('low', s === 7);
  const tick = t => { if (step !== s) return; const k = calm ? 1 : Math.min(1,(t-t0)/900), e = 1-(1-k)**3; shown = from+(to-from)*e; $('m-num').textContent = naira(shown); if (k < 1) requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}
function setStep(s){ if (s === step) return; step = s; meter(s); onStep(s);
  for (const [k,p] of Object.entries(PILES)) if (tags[k]) { const at = Object.keys(p.a).map(Number).filter(n => n <= s).pop(); tags[k].classList.toggle('on', at !== undefined); tags[k].classList.toggle('old', p.a[s] === undefined); if (at !== undefined) tags[k].innerHTML = `${p.l}<b>${naira(p.a[at])}</b>`; } }
const arts = [...$('steps').children];
function read(){ const line = innerHeight * (innerWidth <= 900 ? .8 : .55); let s = 0; arts.forEach((a,i) => { if (a.getBoundingClientRect().top < line) s = i; }); setStep(s); }
addEventListener('scroll', read, {passive:true}); addEventListener('resize', read);

try {
  const cv = $('cv'), stage = $('stage');
  const gl = new THREE.WebGLRenderer({canvas:cv, antialias:true, alpha:true, powerPreference:'high-performance'});
  gl.outputColorSpace = THREE.SRGBColorSpace; gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 1.15;
  gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30,1,.1,100);
  // A small studio to reflect in the metal
  const room = new THREE.Scene(); room.background = new THREE.Color(0x3b5a4c);
  const card = (c,i,w,h,x,y,z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w,h), new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i), side:2})); m.position.set(x,y,z); m.lookAt(0,0,0); room.add(m); };
  card(0xfff2d8,9,6,6,-5,7,4); card(0xffffff,5,9,3,5,5,-5); card(0x9affd0,2.5,4,6,7,2,5); card(0xffffff,3,10,4,0,9,0);
  scene.environment = new THREE.PMREMGenerator(gl).fromScene(room,.03).texture; scene.environmentIntensity = 1.5;
  const sun = new THREE.DirectionalLight(0xfff0d0,3.4); sun.position.set(-6,12,6); sun.castShadow = true; sun.shadow.mapSize.set(1024,1024); sun.shadow.radius = 5; sun.shadow.bias = -.0006;
  Object.assign(sun.shadow.camera,{left:-9,right:9,top:9,bottom:-9}); scene.add(sun);
  const floor = new THREE.Mesh(new THREE.CircleGeometry(8.2,96), new THREE.MeshStandardMaterial({color:0x07573d, roughness:.9, metalness:0, envMapIntensity:.12})); floor.rotation.x = -Math.PI/2; floor.receiveShadow = true; scene.add(floor);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(8.2,.09,12,160), new THREE.MeshStandardMaterial({color:0xffc247, roughness:.3, metalness:1})); rim.rotation.x = Math.PI/2; scene.add(rim);

  const R = .4, H = .13, face = document.createElement('canvas'); face.width = face.height = 256;
  { const c = face.getContext('2d'); c.fillStyle = '#fff'; c.fillRect(0,0,256,256); c.strokeStyle = '#a89d86'; c.lineWidth = 9; c.beginPath(); c.arc(128,128,106,0,7); c.stroke(); c.fillStyle = '#a89d86'; c.font = '900 142px Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('N',128,134); c.fillRect(62,112,132,12); c.fillRect(62,138,132,12); }
  const tex = new THREE.CanvasTexture(face); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const metal = o => new THREE.MeshStandardMaterial({roughness:.3, metalness:.62, ...o});
  const coins = new THREE.InstancedMesh(new THREE.CylinderGeometry(R,R,H*.9,40), [metal({}), metal({map:tex}), metal({})], N);
  coins.castShadow = coins.receiveShadow = true; coins.frustumCulled = false; scene.add(coins);
  const GOLD = new THREE.Color(0xffbd3a), RED = new THREE.Color(0xf0442c), MINT = new THREE.Color(0x9fe3c4), WHITE = new THREE.Color(0xe9efe9), BLUE = new THREE.Color(0x7fc8ff);
  const TINT = {vat:RED, paye:RED, cit:RED, levy:RED, gone:RED, sup:WHITE, pay:MINT, pen:MINT, wht:BLUE};
  const jit = i => { const x = Math.sin(i*127.1)*43758.5; return x - Math.floor(x) - .5; };
  const pileOf = (i,s) => { let p = 'own'; for (const [t,a,k] of FLOW) if (s >= a && t(i)) p = k; return p; };
  const ORDER = [12,7,13,8,11,6,14,9,10,5,17,2,16,1,18,3,15,0,19,4]; // stacks empty from the outside in
  function place(s){ // position and colour of every coin at a step
    const seen = {}, out = [];
    for (let i = 0; i < N; i++) {
      const k = pileOf(i,s), n = seen[k] = (seen[k] ?? -1) + 1; let x,y,z;
      if (k === 'own' && i >= 400) { out.push({k:'wait', x:-4.1+jit(i)*3, y:40, z:2.6, c:RED}); continue; }
      if (k === 'own') { const c = ORDER[Math.floor(i/20)]; x = (c%5-2)*.9; z = (Math.floor(c/5)-1.5)*.9; y = i % 20; }
      else if (k === 'gone') { const a = i*2.4, r = 9.5+Math.abs(jit(i))*3; out.push({k, x:Math.cos(a)*r, y:-7, z:Math.sin(a)*r, c:RED}); continue; }
      else { const p = PILES[k], total = k==='sup' ? 215 : 0, tall = k==='sup' ? 11 : 8, c = Math.floor(n/tall); x = p.x + (c%p.c - (p.c-1)/2)*.86; z = p.z + Math.floor(c/p.c)*.86; y = n%tall; }
      out.push({k, x:x+jit(i)*.05, y:H/2+y*H, z:z+jit(i+500)*.05, c: k==='own' ? GOLD : TINT[k]});
    }
    return out;
  }
  const now = place(0).map(p => ({...p, c:p.c.clone()})), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), S = new THREE.Vector3(1,1,1), E = new THREE.Euler(), col = new THREE.Color();
  let from = [], to = place(0), t0 = -1e9, busy = true;
  const DUR = 900, LAG = 700;
  onStep = s => { from = now.map(p => ({...p, c:p.c.clone()})); to = place(s); t0 = performance.now(); busy = true; };
  if (step > 0) onStep(step); else from = now.map(p => ({...p, c:p.c.clone()}));
  let W = 0, HH = 0, wide = true, px = 0, py = 0, vx = 0, vy = 0;
  function size(){ W = stage.clientWidth; HH = stage.clientHeight; wide = innerWidth > 900; gl.setPixelRatio(Math.min(devicePixelRatio, wide ? 2 : 1.75)); gl.setSize(W,HH,false); cam.aspect = W/HH;
    if (wide) cam.setViewOffset(W,HH,-W*.185,-HH*.05,W,HH); else cam.setViewOffset(W,HH,0,-HH*.07,W,HH); busy = true; }
  new ResizeObserver(size).observe(stage); size();
  stage.addEventListener('pointermove', e => { px = e.clientX/W-.5; py = e.clientY/HH-.5; });
  $('steps').addEventListener('pointermove', e => { px = e.clientX/W-.5; py = e.clientY/HH-.5; });
  const lab = new THREE.Vector3();
  function draw(t){
    let moving = false;
    for (let i = 0; i < N; i++) {
      const a = from[i], b = to[i], same = a.x===b.x && a.y===b.y && a.z===b.z, k = calm ? 1 : Math.min(1, Math.max(0,(t-t0-(i%60)/60*LAG)/DUR)), e = k<.5 ? 4*k*k*k : 1-(-2*k+2)**3/2, p = now[i];
      if (k < 1 && !same) moving = true;
      p.x = a.x+(b.x-a.x)*e; p.z = a.z+(b.z-a.z)*e; p.y = a.y+(b.y-a.y)*e + (same || Math.abs(b.x-a.x)+Math.abs(b.z-a.z)<.3 ? 0 : Math.sin(Math.PI*e)*2.6);
      p.c.copy(a.c).lerp(b.c, e);
      const spin = same ? 0 : Math.sin(Math.PI*e)*2.5; E.set(spin, jit(i)*6, spin*.4); Q.setFromEuler(E); M.compose(V.set(p.x,p.y,p.z),Q,S); coins.setMatrixAt(i,M); coins.setColorAt(i,p.c);
    }
    coins.instanceMatrix.needsUpdate = true; coins.instanceColor.needsUpdate = true; return moving;
  }
  function frame(t){
    if (!visible) { running = false; return; }
    if (busy) busy = draw(t);
    vx += (px-vx)*.06; vy += (py-vy)*.06;
    const ang = .16+vx*.55+(calm?0:Math.sin(t/5200)*.07), fit = wide ? Math.max(1, 1.7/cam.aspect) : Math.max(1, 1.02/cam.aspect), d = (wide ? 28 : 30)*fit, el = .62+vy*.12;
    cam.position.set(Math.sin(ang)*Math.cos(el)*d, Math.sin(el)*d, Math.cos(ang)*Math.cos(el)*d); cam.lookAt(0,.2,0);
    gl.render(scene,cam);
    for (const k in tags) { const p = PILES[k], rows = k==='sup'?3:1; lab.set(p.x, k==='sup'?1.9:1.35, p.z+(rows-1)*.4).project(cam);
      const e = tags[k], w = e.offsetWidth, x = Math.max(6, Math.min(W-w-6, (lab.x*.5+.5)*W-w/2)), y = (-lab.y*.5+.5)*HH-e.offsetHeight; e.style.transform = `translate(${x}px,${y}px)`; }
    requestAnimationFrame(frame);
  }
  let visible = false, running = false;
  new IntersectionObserver(e => { visible = e[0].isIntersecting; if (visible && !running) { running = true; requestAnimationFrame(frame); } }).observe(stage);
} catch (e) { document.body.classList.add('nogl'); $('tags').hidden = true; }
read();
