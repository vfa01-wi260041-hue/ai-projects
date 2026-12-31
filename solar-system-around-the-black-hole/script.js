
(function(){
"use strict";
var errBox = document.getElementById('err');
function showErr(m){ errBox.style.display='block'; errBox.textContent = 'Something broke in the 3D scene:\n' + m; }
window.addEventListener('error', function(e){ showErr(e.message || 'unknown error'); });
window.addEventListener('unhandledrejection', function(e){ showErr(String(e.reason)); });

if (typeof THREE === 'undefined'){ showErr('three.js failed to load.'); return; }

var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- renderer / scene / camera ---------- */
var container = document.getElementById('scene');
var renderer = new THREE.WebGLRenderer({ antialias:true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
container.appendChild(renderer.domElement);

var scene = new THREE.Scene();
scene.background = new THREE.Color(0x030509);
scene.fog = new THREE.FogExp2(0x030509, 0.0011);

var narrow = window.innerWidth < window.innerHeight;
var camera = new THREE.PerspectiveCamera(narrow ? 66 : 55, window.innerWidth/window.innerHeight, 0.1, 1600);
camera.position.set(narrow ? 18 : 6, narrow ? 108 : 52, narrow ? 208 : 122);

var controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.minDistance = 4;
controls.maxDistance = 420;
controls.target.set(0,0,0);

scene.add(new THREE.AmbientLight(0x8899cc, 0.55));
var centreLight = new THREE.PointLight(0xffc98a, 2.4, 0, 0);
centreLight.position.set(0, 4, 0);
scene.add(centreLight);

/* ---------- helpers ---------- */
function glowTexture(inner, outer){
  var c = document.createElement('canvas'); c.width = c.height = 256;
  var g = c.getContext('2d');
  var grad = g.createRadialGradient(128,128,0,128,128,128);
  grad.addColorStop(0, inner);
  grad.addColorStop(0.35, outer);
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grad; g.fillRect(0,0,256,256);
  var t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function makeGlow(inner, outer, scale, opacity){
  var m = new THREE.SpriteMaterial({ map: glowTexture(inner, outer), transparent:true,
    opacity: opacity, blending: THREE.AdditiveBlending, depthWrite:false });
  var s = new THREE.Sprite(m); s.scale.set(scale, scale, 1); s.renderOrder = 5;
  return s;
}
function circleLine(radius, color, opacity, segments){
  var pts = [];
  for (var i=0;i<=(segments||128);i++){
    var a = i/(segments||128)*Math.PI*2;
    pts.push(new THREE.Vector3(Math.cos(a)*radius, 0, Math.sin(a)*radius));
  }
  var geo = new THREE.BufferGeometry().setFromPoints(pts);
  return new THREE.Line(geo, new THREE.LineBasicMaterial({
    color: color, transparent:true, opacity: opacity, depthWrite:false }));
}
function rand(a,b){ return a + Math.random()*(b-a); }
function gauss(){ return (Math.random()+Math.random()+Math.random()-1.5)/1.5; }

/* soft round point shader (avoids square points) */
function pointsMaterial(size, opacity){
  return new THREE.ShaderMaterial({
    uniforms:{ uSize:{value:size}, uOpacity:{value:opacity},
               uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)} },
    vertexShader:[
      'attribute float aSize; attribute vec3 aColor; varying vec3 vColor;',
      'uniform float uSize; uniform float uPixelRatio;',
      'void main(){ vColor=aColor;',
      ' vec4 mv = modelViewMatrix * vec4(position,1.0);',
      ' gl_PointSize = aSize * uSize * uPixelRatio * (140.0 / -mv.z);',
      ' gl_Position = projectionMatrix * mv; }'
    ].join('\n'),
    fragmentShader:[
      'varying vec3 vColor; uniform float uOpacity;',
      'void main(){ vec2 uv = gl_PointCoord - 0.5;',
      ' float d = length(uv);',
      ' float a = smoothstep(0.5, 0.05, d) * uOpacity;',
      ' if(a < 0.003) discard;',
      ' gl_FragColor = vec4(vColor, a); }'
    ].join('\n'),
    transparent:true, depthWrite:false, blending:THREE.AdditiveBlending
  });
}
function buildPoints(positions, colors, sizes, size, opacity){
  var geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions,3));
  geo.setAttribute('aColor',   new THREE.Float32BufferAttribute(colors,3));
  geo.setAttribute('aSize',    new THREE.Float32BufferAttribute(sizes,1));
  var p = new THREE.Points(geo, pointsMaterial(size, opacity));
  p.frustumCulled = false;
  return p;
}

/* ---------- background: stars + distant galaxies all around ---------- */
(function background(){
  var N = 2600, pos=[], col=[], siz=[];
  var c = new THREE.Color();
  for (var i=0;i<N;i++){
    var r = rand(520, 780), th = Math.random()*Math.PI*2, ph = Math.acos(rand(-1,1));
    pos.push(r*Math.sin(ph)*Math.cos(th), r*Math.cos(ph), r*Math.sin(ph)*Math.sin(th));
    c.setHSL(rand(0.55,0.68), rand(0,0.5), rand(0.55,0.95));
    if (Math.random()<0.18) c.setHSL(0.09, 0.7, 0.75);
    col.push(c.r,c.g,c.b); siz.push(rand(0.6,1.9));
  }
  scene.add(buildPoints(pos,col,siz,2.6,0.85));

  /* faint distant galaxies — in every direction, no up, no down */
  var galTex = glowTexture('rgba(220,228,255,0.9)','rgba(140,160,230,0.25)');
  for (var j=0;j<26;j++){
    var m = new THREE.SpriteMaterial({ map:galTex, transparent:true, opacity:rand(0.16,0.42),
      blending:THREE.AdditiveBlending, depthWrite:false, rotation:rand(0,Math.PI) });
    var s = new THREE.Sprite(m);
    var rr = rand(460,700), t2 = Math.random()*Math.PI*2, p2 = Math.acos(rand(-1,1));
    s.position.set(rr*Math.sin(p2)*Math.cos(t2), rr*Math.cos(p2), rr*Math.sin(p2)*Math.sin(t2));
    var w = rand(26,64); s.scale.set(w, w*rand(0.28,0.5), 1);
    scene.add(s);
  }
})();

/* ---------- the Milky Way disc ---------- */
var galaxy = new THREE.Group();
scene.add(galaxy);

(function buildGalaxy(){
  var N = 19000, pos=[], col=[], siz=[];
  var cWarm = new THREE.Color(0xffd9a3), cMid = new THREE.Color(0xf2ead8),
      cArm  = new THREE.Color(0xaec6ff), cPink= new THREE.Color(0xffb7d5), c = new THREE.Color();
  for (var i=0;i<N;i++){
    var r, x, y, z;
    var kind = Math.random();
    if (kind < 0.22){
      /* central bulge */
      r = Math.abs(gauss())*17;
      var th = Math.random()*Math.PI*2;
      x = Math.cos(th)*r; z = Math.sin(th)*r*0.92; y = gauss()*4.6*Math.exp(-r/14);
      c.copy(cWarm).lerp(cMid, Math.random()*0.6);
    } else if (kind < 0.68) {
      /* two spiral arms + generous scatter */
      var t = Math.pow(Math.random(), 0.72);
      r = 7 + t*92;
      var arm = (Math.random() < 0.5) ? 0 : Math.PI;
      var spread = gauss()*(3.0 + r*0.13);
      var angle = arm + r*0.052 + spread/Math.max(r,8);
      x = Math.cos(angle)*r + gauss()*(1.2 + r*0.04);
      z = Math.sin(angle)*r + gauss()*(1.2 + r*0.04);
      y = gauss()*(0.8 + r*0.02);
      var mixv = Math.min(1, r/80);
      c.copy(cMid).lerp(cArm, mixv*(0.45+Math.random()*0.55));
      if (Math.random() < 0.045) c.copy(cPink);           /* star-forming regions */
      if (Math.random() < 0.06)  c.set(0xffffff);
    } else {
      /* smooth disc between the arms */
      r = 8 + Math.pow(Math.random(), 0.62)*90;
      var a2 = Math.random()*Math.PI*2;
      x = Math.cos(a2)*r; z = Math.sin(a2)*r;
      y = gauss()*(0.7 + r*0.018);
      c.copy(cMid).lerp(cArm, Math.min(1,r/85)*0.7);
      if (Math.random() < 0.05) c.copy(cWarm);
    }
    pos.push(x,y,z);
    var bright = rand(0.25,0.88);
    col.push(c.r*bright, c.g*bright, c.b*bright);
    siz.push(rand(0.45,1.45) * (r<16 ? 1.2 : 1));
  }
  galaxy.add(buildPoints(pos,col,siz,2.3,0.92));

  /* warm core glow + soft disc haze */
  var core = makeGlow('rgba(255,214,150,0.85)','rgba(255,150,60,0.22)', 50, 0.55);
  galaxy.add(core);
  var haze = makeGlow('rgba(190,205,255,0.20)','rgba(110,130,220,0.06)', 215, 0.5);
  haze.position.y = -1;
  galaxy.add(haze);
})();

/* ---------- Sagittarius A* : the black hole ---------- */
var pickables = [];
var blackHole = new THREE.Group();
blackHole.rotation.set(0.16, 0, 0.10);
scene.add(blackHole);

var diskUniforms = { uTime:{value:0} };
(function buildBlackHole(){
  /* event horizon — pure black sphere */
  var horizon = new THREE.Mesh(
    new THREE.SphereGeometry(2.9, 48, 32),
    new THREE.MeshBasicMaterial({ color:0x000000 })
  );
  horizon.name = 'Sagittarius A*';
  horizon.userData.info = 'Our galaxy\u2019s central black hole — 4.3 million times the Sun\u2019s mass, squeezed into a region smaller than our solar system.';
  blackHole.add(horizon);
  pickables.push(horizon);

  /* photon ring */
  var ring = new THREE.Mesh(
    new THREE.TorusGeometry(3.28, 0.10, 16, 128),
    new THREE.MeshBasicMaterial({ color:0xffe3b0 })
  );
  ring.rotation.x = Math.PI/2;
  blackHole.add(ring);

  /* accretion disc — swirling shader, brighter on the side moving toward us */
  function disk(rIn, rOut, alpha){
    var mat = new THREE.ShaderMaterial({
      uniforms:{ uTime: diskUniforms.uTime, uAlpha:{value:alpha} },
      vertexShader:[
        'varying vec2 vP;',
        'void main(){ vP = position.xy;',
        ' gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }'
      ].join('\n'),
      fragmentShader:[
        'varying vec2 vP; uniform float uTime; uniform float uAlpha;',
        'void main(){',
        ' float r = length(vP);',
        ' float ang = atan(vP.y, vP.x);',
        ' float spin = ang*3.0 - uTime*1.6 + 14.0/r;',
        ' float bands = 0.62 + 0.38*sin(spin*2.0 + sin(r*2.6 - uTime*2.2)*1.4);',
        ' float fall = smoothstep(3.3, 4.4, r) * pow(4.6/r, 1.15);',
        ' float beam = 0.75 + 0.55*sin(ang + 0.7);',   /* doppler beaming */
        ' vec3 hot = vec3(1.0,0.93,0.80);',
        ' vec3 mid = vec3(1.0,0.62,0.26);',
        ' vec3 cool= vec3(0.55,0.18,0.05);',
        ' vec3 col = mix(hot, mid, smoothstep(3.4,6.5,r));',
        ' col = mix(col, cool, smoothstep(6.5,11.5,r));',
        ' float a = fall * bands * beam * uAlpha;',
        ' gl_FragColor = vec4(col * a * 1.6, a); }'
      ].join('\n'),
      transparent:true, depthWrite:false, side:THREE.DoubleSide,
      blending:THREE.AdditiveBlending
    });
    var mesh = new THREE.Mesh(new THREE.RingGeometry(rIn, rOut, 160, 1), mat);
    mesh.rotation.x = -Math.PI/2;
    mesh.renderOrder = 6;
    return mesh;
  }
  blackHole.add(disk(3.35, 11.5, 0.95));
  blackHole.add(disk(3.35, 17.0, 0.30));

  /* gas particles spiralling in */
  var N=900, pos=[], col=[], siz=[], c=new THREE.Color();
  for (var i=0;i<N;i++){
    var r = 3.6 + Math.pow(Math.random(),1.6)*10.5;
    var a = Math.random()*Math.PI*2;
    pos.push(Math.cos(a)*r, gauss()*0.22*(r/6), Math.sin(a)*r);
    c.setHSL(0.075, 0.95, rand(0.45,0.8));
    col.push(c.r,c.g,c.b); siz.push(rand(0.5,1.4));
  }
  var gas = buildPoints(pos,col,siz,1.35,0.55);
  gas.name = 'accretionGas';
  blackHole.add(gas);

  blackHole.add(makeGlow('rgba(255,190,110,0.55)','rgba(255,110,30,0.14)', 27, 0.6));
})();

/* ---------- spacetime grid (the map of the curve) ---------- */
var grid, gridBase;
(function buildGrid(){
  var geo = new THREE.PlaneGeometry(190, 190, 96, 96);
  geo.rotateX(-Math.PI/2);
  gridBase = geo.attributes.position.array.slice();
  grid = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({
    color:0x4fc3ff, wireframe:true, transparent:true, opacity:0.13, depthWrite:false }));
  grid.position.y = -7;
  grid.visible = false;
  grid.renderOrder = 1;
  scene.add(grid);
})();
function updateGrid(sunPos){
  var p = grid.geometry.attributes.position;
  for (var i=0;i<p.count;i++){
    var x = gridBase[i*3], z = gridBase[i*3+2];
    var r2 = x*x + z*z;
    var dip = -17*Math.exp(-r2/(2*17*17));                       /* black hole */
    var dx = x-sunPos.x, dz = z-sunPos.z;
    dip += -2.6*Math.exp(-(dx*dx+dz*dz)/(2*3.4*3.4));            /* the Sun */
    p.setY(i, dip);
  }
  p.needsUpdate = true;
}

/* ---------- our solar system ---------- */
var ORBIT_R = 62;                       /* distance from galactic centre (stylised) */
var solarSystem = new THREE.Group();    /* travels around the galaxy */
scene.add(solarSystem);
var solarTilt = new THREE.Group();      /* ecliptic tilted ~60° to galactic disc */
solarTilt.rotation.x = THREE.MathUtils.degToRad(60);
solarSystem.add(solarTilt);

var planets = [];
var PLANETS = [
  { name:'Mercury', color:0xb8a89a, size:0.13, orbit:1.55, period:0.24, info:'Smallest planet. A year here is 88 Earth days.' },
  { name:'Venus',   color:0xe8c47c, size:0.21, orbit:2.05, period:0.62, info:'Hottest planet — thick CO\u2082 air traps the heat.' },
  { name:'Earth',   color:0x4f9be0, size:0.22, orbit:2.60, period:1.00, info:'Home. You are falling around the galactic centre right now, at 828,000 km/h.' },
  { name:'Mars',    color:0xd96b43, size:0.17, orbit:3.15, period:1.88, info:'The red planet — iron rust in its soil.' },
  { name:'Jupiter', color:0xd8b48f, size:0.46, orbit:4.05, period:11.9, info:'Biggest planet — 1,300 Earths could fit inside.' },
  { name:'Saturn',  color:0xe3cf9e, size:0.39, orbit:4.95, period:29.4, rings:true, info:'Its rings are countless chunks of ice, some as small as dust.' },
  { name:'Uranus',  color:0x9fd8dd, size:0.29, orbit:5.75, period:84.0, info:'It rolls around the Sun on its side, tilted 98°.' },
  { name:'Neptune', color:0x4a6fd9, size:0.28, orbit:6.45, period:164.8, info:'Windiest planet — storms up to 2,100 km/h.' }
];

var orbitPaths = new THREE.Group();
solarTilt.add(orbitPaths);

(function buildSolarSystem(){
  /* Sun */
  var sun = new THREE.Mesh(
    new THREE.SphereGeometry(0.62, 40, 28),
    new THREE.MeshBasicMaterial({ color:0xffdf9e })
  );
  sun.name = 'Sun';
  sun.userData.info = 'Our star. It carries all 8 planets with it as it orbits the galactic centre, where Sagittarius A* sits.';
  solarTilt.add(sun);
  pickables.push(sun);
  solarTilt.add(makeGlow('rgba(255,225,160,0.95)','rgba(255,160,60,0.28)', 4.6, 0.95));
  var sunLight = new THREE.PointLight(0xfff1d6, 30, 0, 1.6);
  solarTilt.add(sunLight);

  PLANETS.forEach(function(cfg, idx){
    var pivot = new THREE.Group();
    solarTilt.add(pivot);
    var mat = new THREE.MeshStandardMaterial({ color:cfg.color, roughness:0.75, metalness:0.05 });
    var mesh = new THREE.Mesh(new THREE.SphereGeometry(cfg.size, 28, 20), mat);
    mesh.position.x = cfg.orbit;
    mesh.name = cfg.name;
    mesh.userData.info = cfg.info;
    pivot.add(mesh);
    pickables.push(mesh);

    if (cfg.rings){
      var rg = new THREE.Mesh(
        new THREE.RingGeometry(cfg.size*1.45, cfg.size*2.35, 64),
        new THREE.MeshBasicMaterial({ color:0xd9c9a3, transparent:true, opacity:0.75,
          side:THREE.DoubleSide, depthWrite:false })
      );
      rg.rotation.x = -Math.PI/2 + 0.42;
      mesh.add(rg);
    }
    if (cfg.name === 'Earth'){
      var moonPivot = new THREE.Group();
      mesh.add(moonPivot);
      var moon = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 12),
        new THREE.MeshStandardMaterial({ color:0xcfd4dc, roughness:0.9 }));
      moon.position.x = 0.42;
      moonPivot.add(moon);
      cfg.moonPivot = moonPivot;
    }
    orbitPaths.add(circleLine(cfg.orbit, cfg.color, 0.30, 96));
    planets.push({ cfg:cfg, pivot:pivot, mesh:mesh,
                   angle: idx*1.37 + 0.6,
                   speed: 0.85/Math.sqrt(cfg.period) });  /* sqrt-compressed periods */
  });

  /* asteroid belt */
  var N=700, pos=[], col=[], siz=[], c=new THREE.Color(0xb9a98e);
  for (var i=0;i<N;i++){
    var r = rand(3.45, 3.8), a = Math.random()*Math.PI*2;
    pos.push(Math.cos(a)*r, gauss()*0.05, Math.sin(a)*r);
    var b = rand(0.3,0.9);
    col.push(c.r*b, c.g*b, c.b*b); siz.push(rand(0.25,0.6));
  }
  solarTilt.add(buildPoints(pos,col,siz,1.5,0.8));
})();

/* solar system's galactic orbit path + bright trailing arc */
var galacticPath = circleLine(ORBIT_R, 0x7dd7ff, 0.20, 220);
scene.add(galacticPath);

var TRAIL_N = 90;
var trailGeo = new THREE.BufferGeometry();
trailGeo.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(TRAIL_N*3),3));
var trailCols = new Float32Array(TRAIL_N*3);
for (var ti=0; ti<TRAIL_N; ti++){
  var f = Math.pow(1 - ti/(TRAIL_N-1), 1.6);
  trailCols[ti*3]=0.49*f; trailCols[ti*3+1]=0.84*f; trailCols[ti*3+2]=1.0*f;
}
trailGeo.setAttribute('color', new THREE.Float32BufferAttribute(trailCols,3));
var trail = new THREE.Line(trailGeo, new THREE.LineBasicMaterial({
  vertexColors:true, transparent:true, opacity:0.95, depthWrite:false }));
trail.frustumCulled = false;
scene.add(trail);

function solarPosAt(theta, out){
  out.set(Math.cos(theta)*ORBIT_R,
          Math.sin(theta*3.0)*1.6,               /* bobbing through the disc */
          Math.sin(theta)*ORBIT_R);
  return out;
}

/* ---------- labels ---------- */
var tagsRoot = document.getElementById('tags');
function makeTag(text, cls, sub){
  var el = document.createElement('div');
  el.className = 'tag ' + (cls||'');
  el.innerHTML = text + (sub ? '<span class="sub">'+sub+'</span>' : '');
  tagsRoot.appendChild(el);
  return el;
}
var bhTag    = makeTag('Sagittarius A*', 'amber', 'the black hole · 4.3M suns');
var solarTag = makeTag('Solar system', 'cyan', 'you are here');
var sunTag   = makeTag('Sun', 'small');
var planetTags = planets.map(function(p){ return makeTag(p.cfg.name, 'small'); });

var projV = new THREE.Vector3();
function placeTag(el, worldPos, yOff, show){
  if (!show){ el.style.display='none'; return; }
  projV.copy(worldPos); projV.y += (yOff||0); projV.project(camera);
  if (projV.z > 1 || projV.x < -1.05 || projV.x > 1.05 || projV.y < -1.05 || projV.y > 1.05){
    el.style.display='none'; return;
  }
  el.style.display='block';
  var lx = (projV.x*0.5+0.5)*window.innerWidth;
  lx = Math.max(74, Math.min(window.innerWidth-74, lx));
  el.style.left = lx + 'px';
  el.style.top  = ((-projV.y*0.5+0.5)*window.innerHeight) + 'px';
}

/* ---------- state & controls ---------- */
var state = {
  theta: 0.72,               /* solar system's galactic angle */
  elapsedMyr: 0,
  speed: reduced ? 0.4 : 1,
  paused: reduced,
  mode: 'galaxy',            /* galaxy | follow | top */
  labels: true,
  grid: false
};
var GALACTIC_PERIOD_S = 110; /* seconds per lap at 1× */
var prevSolarPos = solarPosAt(state.theta, new THREE.Vector3());
solarSystem.position.copy(prevSolarPos);

var tween = null;
function flyTo(camPos, target, mode, dur){
  tween = { t:0, dur: dur||1.5,
            fromPos: camera.position.clone(), toPos: camPos.clone(),
            fromTgt: controls.target.clone(), toTgt: target.clone(), mode: mode };
  controls.enabled = false;
}
function setViewButtons(mode){
  document.getElementById('vGalaxy').setAttribute('aria-pressed', mode==='galaxy');
  document.getElementById('vFollow').setAttribute('aria-pressed', mode==='follow');
  document.getElementById('vTop').setAttribute('aria-pressed', mode==='top');
}
function goGalaxy(){
  state.mode = 'galaxy'; setViewButtons('galaxy');
  var d = narrow ? 228 : 134;
  flyTo(new THREE.Vector3(10, d*0.44, d*0.9), new THREE.Vector3(0,0,0), 'galaxy');
}
function goFollow(){
  state.mode = 'follow'; setViewButtons('follow');
  var p = solarSystem.position;
  var out = p.clone().setY(0).normalize();
  var camPos = p.clone().add(out.multiplyScalar(narrow ? 15.5 : 11.5)).add(new THREE.Vector3(0,5.2,0));
  flyTo(camPos, p.clone(), 'follow');
}
function goTop(){
  state.mode = 'top'; setViewButtons('top');
  flyTo(new THREE.Vector3(0.01, 205, 0.01), new THREE.Vector3(0,0,0), 'top');
}
document.getElementById('vGalaxy').addEventListener('click', goGalaxy);
document.getElementById('vFollow').addEventListener('click', goFollow);
document.getElementById('vTop').addEventListener('click', goTop);

function wireToggle(id, initial, fn){
  var el = document.getElementById(id);
  el.setAttribute('aria-pressed', String(initial));
  el.addEventListener('click', function(){
    var on = el.getAttribute('aria-pressed') !== 'true';
    el.setAttribute('aria-pressed', String(on));
    fn(on);
  });
  return el;
}
wireToggle('tGrid', false, function(on){ state.grid = on; grid.visible = on; });
wireToggle('tLabels', true, function(on){ state.labels = on; });
wireToggle('tTrails', true, function(on){
  orbitPaths.visible = on; galacticPath.visible = on; trail.visible = on;
});
var pauseBtn = wireToggle('tPause', state.paused, function(on){ state.paused = on; });
if (state.paused) pauseBtn.textContent = 'Play';
pauseBtn.addEventListener('click', function(){
  pauseBtn.textContent = state.paused ? 'Play' : 'Pause';
});

var speedInput = document.getElementById('speed');
speedInput.value = state.speed;
document.getElementById('speedVal').textContent = state.speed.toFixed(1) + '×';
speedInput.addEventListener('input', function(){
  state.speed = parseFloat(speedInput.value);
  document.getElementById('speedVal').textContent = state.speed.toFixed(1) + '×';
});

/* info panel starts closed so the scale view stays clean */

/* ---------- picking / tooltip ---------- */
var raycaster = new THREE.Raycaster();
var pointer = new THREE.Vector2();
var tip = document.getElementById('tip');
var downAt = null;
renderer.domElement.addEventListener('pointerdown', function(e){ downAt = [e.clientX, e.clientY]; });
renderer.domElement.addEventListener('pointerup', function(e){
  if (!downAt) return;
  var moved = Math.hypot(e.clientX-downAt[0], e.clientY-downAt[1]);
  downAt = null;
  if (moved > 6) { tip.style.display='none'; return; }
  pointer.set((e.clientX/window.innerWidth)*2-1, -(e.clientY/window.innerHeight)*2+1);
  raycaster.setFromCamera(pointer, camera);
  /* generous threshold for tiny planets */
  raycaster.params.Points = { threshold: 0 };
  var hits = raycaster.intersectObjects(pickables, false);
  if (!hits.length){
    /* fall back: nearest pickable within 26px on screen */
    var best=null, bestD=26, v=new THREE.Vector3();
    pickables.forEach(function(o){
      o.getWorldPosition(v); v.project(camera);
      var sx=(v.x*0.5+0.5)*window.innerWidth, sy=(-v.y*0.5+0.5)*window.innerHeight;
      var d=Math.hypot(sx-e.clientX, sy-e.clientY);
      if (v.z<1 && d<bestD){ bestD=d; best=o; }
    });
    if (best) hits=[{object:best}];
  }
  if (hits.length){
    var o = hits[0].object;
    tip.innerHTML = '<b>'+o.name+'</b>' + (o.userData.info||'');
    tip.style.display='block';
    tip.style.left = Math.min(e.clientX+14, window.innerWidth-256) + 'px';
    tip.style.top  = Math.max(e.clientY-10, 12) + 'px';
  } else {
    tip.style.display='none';
  }
});

/* ---------- resize ---------- */
window.addEventListener('resize', function(){
  camera.aspect = window.innerWidth/window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

/* ---------- main loop ---------- */
var clockEl = document.getElementById('clock');
var clock = new THREE.Clock();
var tmpV = new THREE.Vector3(), tmpV2 = new THREE.Vector3();
var gas = blackHole.getObjectByName('accretionGas');

function easeInOut(t){ return t<0.5 ? 4*t*t*t : 1-Math.pow(-2*t+2,3)/2; }

function animate(){
  requestAnimationFrame(animate);
  if (window.__realScaleActive){ clock.getDelta(); return; }
  try{
    var rawDt = clock.getDelta();
    var dt = Math.min(rawDt, 0.05);
    var simDt = state.paused ? 0 : dt * state.speed;

    /* galactic motion */
    var dTheta = simDt * (Math.PI*2 / GALACTIC_PERIOD_S);
    state.theta += dTheta;
    state.elapsedMyr += simDt / GALACTIC_PERIOD_S * 230;
    galaxy.rotation.y -= dTheta;                 /* stars travel with us */
    diskUniforms.uTime.value += simDt * 1.4;
    if (gas) gas.rotation.y -= simDt * 0.55;
    blackHole.rotation.y -= simDt * 0.05;

    solarPosAt(state.theta, tmpV);
    tmpV2.copy(tmpV).sub(prevSolarPos);          /* movement this frame */
    solarSystem.position.copy(tmpV);
    if (state.mode === 'follow' && !tween){
      camera.position.add(tmpV2);
      controls.target.copy(tmpV);
    }
    prevSolarPos.copy(tmpV);

    /* planets around the Sun */
    for (var i=0;i<planets.length;i++){
      var p = planets[i];
      p.angle += simDt * p.speed;
      p.pivot.rotation.y = -p.angle;
      p.mesh.rotation.y += simDt * 0.6;
      if (p.cfg.moonPivot) p.cfg.moonPivot.rotation.y -= simDt * 2.4;
    }

    /* trailing arc behind the solar system */
    var tp = trailGeo.attributes.position;
    for (var j=0;j<TRAIL_N;j++){
      solarPosAt(state.theta - j*0.011, tmpV2);
      tp.setXYZ(j, tmpV2.x, tmpV2.y, tmpV2.z);
    }
    tp.needsUpdate = true;

    if (state.grid) updateGrid(solarSystem.position);

    /* camera tween */
    if (tween){
      tween.t += Math.min(rawDt, 0.25) / tween.dur;
      var k = easeInOut(Math.min(tween.t, 1));
      if (tween.mode === 'follow'){
        /* target keeps moving — chase it */
        tween.toTgt.copy(solarSystem.position);
        var out = solarSystem.position.clone().setY(0).normalize();
        tween.toPos.copy(solarSystem.position)
          .add(out.multiplyScalar(narrow ? 15.5 : 11.5)).add(tmpV2.set(0,5.2,0));
      }
      camera.position.lerpVectors(tween.fromPos, tween.toPos, k);
      controls.target.lerpVectors(tween.fromTgt, tween.toTgt, k);
      if (tween.t >= 1){ tween = null; controls.enabled = true; }
    }
    controls.update();

    /* clock readout */
    var myr = state.elapsedMyr;
    clockEl.textContent = myr < 1000
      ? myr.toFixed(myr < 10 ? 1 : 0) + ' Myr'
      : (myr/1000).toFixed(2) + ' Gyr';

    /* labels */
    var camDistSolar = camera.position.distanceTo(solarSystem.position);
    var closeUp = camDistSolar < 34;
    placeTag(bhTag, tmpV2.set(0,0,0), 5.2, state.labels && !closeUp);
    placeTag(solarTag, solarSystem.position, 3.4, state.labels && !closeUp);
    solarSystem.getWorldPosition(tmpV2);
    placeTag(sunTag, tmpV2, 1.1, state.labels && closeUp);
    for (var q=0;q<planets.length;q++){
      planets[q].mesh.getWorldPosition(tmpV2);
      placeTag(planetTags[q], tmpV2, planets[q].cfg.size + 0.35, state.labels && closeUp);
    }

    renderer.render(scene, camera);
  }catch(err){
    showErr(err && err.message ? err.message : String(err));
  }
}
animate();
})();

;

/* ================= REAL SCALE MODE =================
   Everything drawn at true relative size and distance.
   Units are kilometres throughout. Positions are kept as two terms
   (galactic offset + local offset from the Sun) so that zooming from
   the whole galaxy down to Earth keeps full numeric precision. */
(function(){
"use strict";
var AU = 149597870.7;                 /* km */
var LY = 9460730472580.8;             /* km */
var GAL_R = 50000 * LY;               /* Milky Way radius, ~100,000 ly across */
var SUN_DIST = 26000 * LY;            /* Sun to galactic centre */
var SUN_D = 1392700;                  /* Sun diameter, km */
var SAG_D = 25400000;                 /* Sagittarius A* event horizon diameter, km */
var SAG_SHADOW_D = 66000000;          /* its dark shadow, km */
var EARTH_D = 12742;
var ZERO = {x:0, y:0};

var PLANETS = [
  {name:'Mercury', color:'#b8a89a', diam:4879,   orbit:0.387, period:88,    a0:0.6},
  {name:'Venus',   color:'#e8c47c', diam:12104,  orbit:0.723, period:225,   a0:2.4},
  {name:'Earth',   color:'#4f9be0', diam:12742,  orbit:1.000, period:365.25,a0:4.1},
  {name:'Mars',    color:'#d96b43', diam:6779,   orbit:1.524, period:687,   a0:1.2},
  {name:'Jupiter', color:'#d8b48f', diam:139820, orbit:5.203, period:4333,  a0:5.3},
  {name:'Saturn',  color:'#e3cf9e', diam:116460, orbit:9.537, period:10759, a0:3.0, rings:true},
  {name:'Uranus',  color:'#9fd8dd', diam:50724,  orbit:19.19, period:30687, a0:0.2},
  {name:'Neptune', color:'#4a6fd9', diam:49244,  orbit:30.07, period:60190, a0:2.9}
];
var PROX_LOCAL = {x:Math.cos(2.25)*4.246*LY, y:Math.sin(2.25)*4.246*LY};
var VOY_LOCAL  = {x:Math.cos(-0.7)*165*AU,   y:Math.sin(-0.7)*165*AU};

var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var wrap = document.getElementById('realScale');
var canvas = document.getElementById('realCanvas');
var ctx = canvas.getContext('2d');
var dockEl = document.getElementById('realDock');
var slider = document.getElementById('rZoom');
var viewWidthEl = document.getElementById('realViewWidth');
var pixelEl = document.getElementById('realPixel');
var captionEl = document.getElementById('realCaption');

var MIN_LOG = Math.log10(14000);            /* ~Earth filling the screen */
var MAX_LOG = Math.log10(260000 * LY);      /* wider than the galaxy */
var state = {
  active:false, focus:'galaxy', frozen:null,
  logW: Math.log10(130000 * LY), pan:{x:0,y:0},
  markers:true, paused:reduced,
  timeDays:0, galAngle:0.72,
  tween:null, lastCentre:null, lastCaption:''
};
var cssW = 0, cssH = 0;

function clamp(v,a,b){ return Math.max(a, Math.min(b, v)); }
function rand(a,b){ return a + Math.random()*(b-a); }
function gauss(){ return (Math.random()+Math.random()+Math.random()-1.5)/1.5; }
function viewKm(){ return Math.pow(10, state.logW); }
function fitW(diamKm){  /* view width so diamKm fits the smaller screen side */
  var aspect = cssW / Math.max(cssH,1);
  return diamKm * Math.max(1, aspect) * 1.12;
}

/* ---------- formatting ---------- */
function fmtNum(v){
  if (v >= 100) return Math.round(v).toLocaleString('en-US');
  if (v >= 10)  return (Math.round(v*10)/10).toString();
  if (v >= 1)   return (Math.round(v*100)/100).toString();
  return v.toPrecision(2);
}
function fmtDist(km){
  if (km >= 0.08*LY) return fmtNum(km/LY) + ' ly';
  if (km >= 0.08*AU) return fmtNum(km/AU) + ' AU';
  return fmtNum(km) + ' km';
}
var SUP = {'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
function fmtTiny(v){  /* 1.6e-9 -> 1.6×10⁻⁹ */
  var parts = v.toExponential(1).split('e');
  var exp = parts[1].split('').map(function(ch){ return SUP[ch] || ch; }).join('');
  return parts[0] + '×10' + exp;
}
function fmtPx(v){
  if (v >= 1) return fmtNum(v);
  if (v >= 0.001) return v.toPrecision(2);
  return fmtTiny(v);
}

/* ---------- positions ---------- */
function sunGal(){
  return {x:Math.cos(state.galAngle)*SUN_DIST, y:Math.sin(state.galAngle)*SUN_DIST};
}
function planetLocal(p){
  var a = p.a0 + Math.PI*2 * state.timeDays / p.period;
  return {x:Math.cos(a)*p.orbit*AU, y:Math.sin(a)*p.orbit*AU};
}
function earthLocal(){ return planetLocal(PLANETS[2]); }
function moonLocal(){
  var e = earthLocal(), a = Math.PI*2 * state.timeDays / 27.32 + 1.1;
  return {x:e.x + Math.cos(a)*384400, y:e.y + Math.sin(a)*384400};
}
function focusTerms(id){
  var sg = sunGal();
  switch(id){
    case 'sun':       return {gal:sg, local:{x:0,y:0}};
    case 'earth':     return {gal:sg, local:earthLocal()};
    case 'midpoint':  return {gal:{x:sg.x/2, y:sg.y/2}, local:{x:0,y:0}};
    case 'proximaMid':return {gal:sg, local:{x:PROX_LOCAL.x/2, y:PROX_LOCAL.y/2}};
    case 'frozen':    return state.frozen || {gal:ZERO, local:ZERO};
    default:          return {gal:{x:0,y:0}, local:{x:0,y:0}};   /* galaxy / sag */
  }
}
function easeInOut(t){ return t<0.5 ? 4*t*t*t : 1-Math.pow(-2*t+2,3)/2; }
function centreTerms(){
  if (!state.tween) return focusTerms(state.focus);
  var tw = state.tween, k = easeInOut(clamp(tw.t,0,1));
  var to = focusTerms(tw.toFocus), from = tw.fromCentre;
  return {
    gal:   {x:from.gal.x   + (to.gal.x   - from.gal.x)*k,
            y:from.gal.y   + (to.gal.y   - from.gal.y)*k},
    local: {x:from.local.x + (to.local.x - from.local.x)*k,
            y:from.local.y + (to.local.y - from.local.y)*k}
  };
}
function freezeTween(){
  if (state.tween){
    state.frozen = state.lastCentre || centreTerms();
    state.focus = 'frozen';
    state.tween = null;
  }
}
function clampPan(){
  var maxLen = 0.85 * viewKm();
  var len = Math.hypot(state.pan.x, state.pan.y);
  if (len > maxLen){ state.pan.x *= maxLen/len; state.pan.y *= maxLen/len; }
}

/* ---------- presets ---------- */
var PRESETS = {
  galaxy:    function(){ return {focus:'galaxy',     W:fitW(108000*LY)}; },
  journey:   function(){ return {focus:'midpoint',   W:62000*LY}; },
  nearest:   function(){ return {focus:'proximaMid', W:11*LY}; },
  solar:     function(){ return {focus:'sun',        W:fitW(64*AU)}; },
  inner:     function(){ return {focus:'sun',        W:fitW(3.6*AU)}; },
  sun:       function(){ return {focus:'sun',        W:fitW(0.021*AU)}; },
  earthmoon: function(){ return {focus:'earth',      W:fitW(880000)}; },
  blackhole: function(){ return {focus:'galaxy',     W:fitW(110000000)}; }
};
var presetBtns = Array.prototype.slice.call(dockEl.querySelectorAll('[data-preset]'));
function markPreset(name){
  presetBtns.forEach(function(b){
    b.setAttribute('aria-pressed', String(b.getAttribute('data-preset') === name));
  });
}
function goPreset(name, instant){
  var p = PRESETS[name]();
  markPreset(name);
  /* on portrait screens shift the scene up, clear of the dock */
  var targetPan = {x:0, y: cssH > cssW ? -0.07*p.W : 0};
  if (instant){
    state.focus = p.focus; state.logW = Math.log10(p.W);
    state.pan = targetPan; state.tween = null;
    return;
  }
  state.tween = {
    t:0, dur:1.7, fromLog:state.logW, toLog:Math.log10(p.W),
    fromCentre: state.lastCentre || focusTerms(state.focus),
    toFocus:p.focus, fromPan:{x:state.pan.x, y:state.pan.y}, toPan:targetPan
  };
  state.focus = p.focus;
}
presetBtns.forEach(function(b){
  b.addEventListener('click', function(){ goPreset(b.getAttribute('data-preset'), false); });
});

/* ---------- background + galaxy stars ---------- */
var bgStars = [];
for (var i=0;i<240;i++) bgStars.push({x:Math.random(), y:Math.random(), r:rand(0.4,1.3), a:rand(0.15,0.7)});
var galBuckets = [[],[],[],[]];
var galColors = ['#ffd9a3','#f2ead8','#aec6ff','#ffb7d5'];
for (var j=0;j<3400;j++){
  var kind = Math.random(), rLy, x, y, bucket;
  if (kind < 0.22){
    rLy = Math.abs(gauss())*9000;
    var th = Math.random()*Math.PI*2;
    x = Math.cos(th)*rLy; y = Math.sin(th)*rLy*0.94; bucket = 0;
  } else if (kind < 0.72){
    var t = Math.pow(Math.random(), 0.72);
    rLy = 3500 + t*46500;
    var arm = Math.random() < 0.5 ? 0 : Math.PI;
    var angle = arm + rLy*0.000045 + gauss()*0.22;
    x = Math.cos(angle)*rLy + gauss()*1400;
    y = Math.sin(angle)*rLy + gauss()*1400;
    bucket = Math.random() < 0.05 ? 3 : (rLy > 26000 ? 2 : 1);
  } else {
    rLy = 4000 + Math.pow(Math.random(), 0.62)*46000;
    var a2 = Math.random()*Math.PI*2;
    x = Math.cos(a2)*rLy; y = Math.sin(a2)*rLy;
    bucket = rLy > 30000 ? 2 : 1;
  }
  galBuckets[bucket].push({x:x*LY, y:y*LY, r:rand(0.6,1.8), a:rand(0.25,0.9)});
}

/* ---------- drawing ---------- */
function project(gal, local, C, kpp){
  var dx = (gal.x - C.gal.x) + (local.x - C.local.x) - state.pan.x;
  var dy = (gal.y - C.gal.y) + (local.y - C.local.y) - state.pan.y;
  return [cssW/2 + dx/kpp, cssH/2 - dy/kpp];
}
function onScreen(p, m){ return p[0] > -m && p[0] < cssW+m && p[1] > -m && p[1] < cssH+m; }
function circle(x, y, r, fill, stroke, lw){
  ctx.beginPath(); ctx.arc(x, y, Math.max(r,0.01), 0, Math.PI*2);
  if (fill){ ctx.fillStyle = fill; ctx.fill(); }
  if (stroke){ ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1; ctx.stroke(); }
}

function captionFor(W, kpp){
  var solarPx = 60.2*AU/kpp, sunPx = SUN_D/kpp, earthPx = EARTH_D/kpp, sagPx = SAG_D/kpp;
  if (W < 5e8 && state.focus === 'galaxy')
    return 'The black hole at true size: its event horizon is <b>25 million km</b> wide — 18 Suns across. The dark shadow around it spans ~66 million km. Still a speck next to the galaxy.';
  if (W > 30000*LY)
    return 'Top-down, true scale. The entire solar system is <b>' + fmtPx(solarPx) + ' pixels</b> wide here, and Sagittarius A*’s horizon is ' + fmtPx(sagPx) + ' pixels. The rings are pointers, not the objects.';
  if (W > 300*LY)
    return 'Still inside the galaxy. The solar system is ' + fmtPx(solarPx) + ' pixels wide at this zoom — keep zooming in, or tap <b>Solar system</b>.';
  if (W > 3*LY)
    return 'Mostly empty space. The nearest star to the Sun is <b>4.24 light-years</b> away — about 268,000 times the Earth–Sun distance.';
  if (W > 400*AU)
    return 'Between the stars and home: Voyager 1, the farthest human-made object, is only ≈165 AU out. The solar system is ' + fmtPx(solarPx) + ' pixels wide here.';
  if (W > 18*AU)
    return 'The whole solar system at true scale: Neptune’s orbit fits, but the Sun is only <b>' + fmtPx(sunPx) + ' pixels</b> wide and Earth ' + fmtPx(earthPx) + ' pixels. Almost all of it is empty space.';
  if (W > 1.6*AU)
    return 'Inner planets at true distance. The Sun is ' + fmtPx(sunPx) + ' pixels wide, Earth ' + fmtPx(earthPx) + ' pixels — the gaps are the real story.';
  if (state.focus === 'sun' && W > 0.004*AU)
    return 'The Sun at true size: <b>1.39 million km</b> across, 109 Earths wide. Mercury’s orbit is already far outside this view.';
  if (W > 5e5 && state.focus === 'earth')
    return 'Earth and the Moon at true distance: 384,400 km apart — about 30 Earth-widths of empty space. Earth itself is only ' + fmtPx(earthPx) + ' pixels wide here.';
  return 'Earth at true size: <b>12,742 km</b> across. From here, the Sun is 11,700 Earth-widths away.';
}

function draw(){
  var W = viewKm(), kpp = W / cssW;
  var C = centreTerms();
  state.lastCentre = C;
  ctx.clearRect(0,0,cssW,cssH);

  /* distant background stars */
  ctx.fillStyle = '#cdd8ff';
  bgStars.forEach(function(s){
    ctx.globalAlpha = s.a;
    ctx.beginPath(); ctx.arc(s.x*cssW, s.y*cssH, s.r, 0, Math.PI*2); ctx.fill();
  });
  ctx.globalAlpha = 1;

  var sg = sunGal();
  var centrePos = project(ZERO, ZERO, C, kpp);
  var sunPos    = project(sg, ZERO, C, kpp);
  var earthPos  = project(sg, earthLocal(), C, kpp);
  var galAlpha  = clamp((Math.log10(W/LY) - 2.2) / 1.3, 0, 1);
  var galRpx    = GAL_R / kpp;

  /* galaxy disc + stars (fade out once zoomed well inside it) */
  if (galAlpha > 0 && galRpx > 3 && galRpx < 7000){
    var grad = ctx.createRadialGradient(centrePos[0],centrePos[1],0,centrePos[0],centrePos[1],galRpx);
    grad.addColorStop(0,   'rgba(255,214,150,' + (0.50*galAlpha) + ')');
    grad.addColorStop(0.35,'rgba(220,205,190,' + (0.16*galAlpha) + ')');
    grad.addColorStop(0.75,'rgba(140,165,235,' + (0.10*galAlpha) + ')');
    grad.addColorStop(1,   'rgba(110,130,220,0)');
    ctx.fillStyle = grad;
    ctx.beginPath(); ctx.arc(centrePos[0],centrePos[1],galRpx,0,Math.PI*2); ctx.fill();
    galBuckets.forEach(function(bucket, bi){
      ctx.fillStyle = galColors[bi];
      bucket.forEach(function(s){
        var p = project({x:s.x,y:s.y}, ZERO, C, kpp);
        if (!onScreen(p, 4)) return;
        ctx.globalAlpha = s.a * galAlpha;
        ctx.beginPath(); ctx.arc(p[0], p[1], s.r, 0, Math.PI*2); ctx.fill();
      });
    });
    ctx.globalAlpha = 1;
  }

  /* solar system's galactic orbit + distance line */
  var orbitRpx = SUN_DIST / kpp;
  if (orbitRpx > 20 && orbitRpx < 9000){
    ctx.globalAlpha = 0.32;
    circle(centrePos[0], centrePos[1], orbitRpx, null, '#7dd7ff', 1);
    ctx.globalAlpha = 1;
  }
  var showDistLine = W > 8000*LY && W < 170000*LY && onScreen(centrePos,60) && onScreen(sunPos,60);
  if (showDistLine){
    ctx.save();
    ctx.setLineDash([4,5]);
    ctx.strokeStyle = 'rgba(160,190,255,0.45)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(centrePos[0],centrePos[1]); ctx.lineTo(sunPos[0],sunPos[1]); ctx.stroke();
    ctx.restore();
  }

  /* planet orbit paths */
  PLANETS.forEach(function(p){
    var rpx = p.orbit*AU/kpp;
    if (rpx > 14 && rpx < 9000 && onScreen(sunPos, rpx)){
      ctx.globalAlpha = 0.30;
      circle(sunPos[0], sunPos[1], rpx, null, p.color, 1);
      ctx.globalAlpha = 1;
    }
  });
  var moonOrbitRpx = 384400/kpp;
  if (moonOrbitRpx > 14 && moonOrbitRpx < 9000){
    ctx.globalAlpha = 0.35;
    circle(earthPos[0], earthPos[1], moonOrbitRpx, null, '#cfd4dc', 1);
    ctx.globalAlpha = 1;
  }

  /* Sagittarius A* — shadow + horizon at true size */
  var shadowR = SAG_SHADOW_D/2/kpp, horizonR = SAG_D/2/kpp;
  if (onScreen(centrePos, Math.max(shadowR, 30))){
    if (shadowR > 1.5){
      var glow = ctx.createRadialGradient(centrePos[0],centrePos[1],shadowR*0.6,
                                          centrePos[0],centrePos[1],shadowR*2.3);
      glow.addColorStop(0,'rgba(255,160,70,0.40)');
      glow.addColorStop(1,'rgba(255,110,30,0)');
      ctx.fillStyle = glow;
      ctx.beginPath(); ctx.arc(centrePos[0],centrePos[1],shadowR*2.3,0,Math.PI*2); ctx.fill();
      circle(centrePos[0], centrePos[1], shadowR, '#000000', 'rgba(255,180,90,0.9)', Math.max(1, shadowR*0.035));
      circle(centrePos[0], centrePos[1], horizonR, '#000000', 'rgba(255,227,176,0.95)', Math.max(1, horizonR*0.05));
    } else {
      circle(centrePos[0], centrePos[1], Math.max(shadowR,0.4), '#ffcf96', null);
    }
  }

  /* Proxima Centauri + Voyager 1 */
  var proxPos = project(sg, PROX_LOCAL, C, kpp);
  var proxR = 214800/2/kpp;
  if (onScreen(proxPos, 30))
    circle(proxPos[0], proxPos[1], Math.max(proxR,0.4), '#ff9a7a', null);
  var voyPos = project(sg, VOY_LOCAL, C, kpp);

  /* Sun */
  var sunR = SUN_D/2/kpp;
  if (onScreen(sunPos, Math.max(sunR*3, 30))){
    if (sunR > 1.5){
      var sGlow = ctx.createRadialGradient(sunPos[0],sunPos[1],sunR*0.7,sunPos[0],sunPos[1],sunR*3);
      sGlow.addColorStop(0,'rgba(255,205,120,0.45)');
      sGlow.addColorStop(1,'rgba(255,160,60,0)');
      ctx.fillStyle = sGlow;
      ctx.beginPath(); ctx.arc(sunPos[0],sunPos[1],sunR*3,0,Math.PI*2); ctx.fill();
    }
    ctx.globalAlpha = sunR < 0.4 ? 0.6 : 1;
    circle(sunPos[0], sunPos[1], Math.max(sunR,0.4), '#ffdf9e', null);
    ctx.globalAlpha = 1;
  }

  /* planets + Moon, true size */
  var planetPos = PLANETS.map(function(p){ return project(sg, planetLocal(p), C, kpp); });
  PLANETS.forEach(function(p, idx){
    var pos = planetPos[idx], r = p.diam/2/kpp;
    if (!onScreen(pos, Math.max(r*3, 24))) return;
    if (p.rings && r > 1.2){
      var ringOuter = 136775/kpp, ringInner = 74658/kpp;
      ctx.beginPath();
      ctx.arc(pos[0], pos[1], (ringOuter+ringInner)/2, 0, Math.PI*2);
      ctx.strokeStyle = 'rgba(217,201,163,0.75)';
      ctx.lineWidth = Math.max(ringOuter-ringInner, 0.4);
      ctx.stroke();
    }
    ctx.globalAlpha = r < 0.4 ? 0.55 : 1;
    circle(pos[0], pos[1], Math.max(r,0.4), p.color, null);
    ctx.globalAlpha = 1;
  });
  var moonPos = project(sg, moonLocal(), C, kpp);
  var moonR = 3474/2/kpp;
  if (onScreen(moonPos, 24)){
    ctx.globalAlpha = moonR < 0.4 ? 0.55 : 1;
    circle(moonPos[0], moonPos[1], Math.max(moonR,0.4), '#cfd4dc', null);
    ctx.globalAlpha = 1;
  }

  /* ---------- markers & labels (pointers, not objects) ---------- */
  if (state.markers){
    var labels = [];
    function addLabel(pos, r, title, sub, color, dx, dy, align){
      if (!onScreen(pos, 70)) return;
      labels.push({pos:pos, r:r, title:title, sub:sub, color:color, dx:dx, dy:dy, align:align});
    }
    if (W > 35000*LY){
      var edge = project({x:Math.cos(2.35)*GAL_R, y:Math.sin(2.35)*GAL_R}, ZERO, C, kpp);
      addLabel(edge, 999, 'MILKY WAY', '≈100,000 ly across', '#eef2ff', 0, -12, 'center');
    }
    addLabel(centrePos, shadowR, 'SAGITTARIUS A*',
      shadowR < 7 ? 'black hole · horizon ' + fmtPx(SAG_D/kpp) + ' px wide here'
                  : 'event horizon 25M km wide',
      '#ffb35c', -14, -14, 'right');
    if (W > 140*AU){
      addLabel(sunPos, sunR, 'SOLAR SYSTEM',
        'you are here · ' + fmtPx(60.2*AU/kpp) + ' px wide here', '#7dd7ff', 14, -14, 'left');
    } else {
      addLabel(sunPos, sunR, 'SUN',
        sunR < 7 ? fmtPx(SUN_D/kpp) + ' px wide here' : '1.39M km · 109 Earths wide',
        '#ffdf9e', 14, -14, 'left');
    }
    PLANETS.forEach(function(p, idx){
      var orbitRpx2 = p.orbit*AU/kpp;
      if (orbitRpx2 > 48 && p.name !== 'Earth')
        addLabel(planetPos[idx], p.diam/2/kpp, p.name.toUpperCase(), null, '#eef2ff', 10, -10, 'left');
    });
    if (W < 8*AU){
      var earthR = EARTH_D/2/kpp;
      addLabel(earthPos, earthR, 'EARTH',
        earthR < 7 ? fmtPx(EARTH_D/kpp) + ' px wide here' : '12,742 km wide',
        '#7dd7ff', 12, 18, 'left');
    }
    if (W < 3e6)
      addLabel(moonPos, moonR, 'MOON', null, '#cfd4dc', 10, -10, 'left');
    if (W < 60*LY && W > 20*AU)
      addLabel(proxPos, proxR, 'PROXIMA CENTAURI',
        'nearest star · 4.24 ly from the Sun', '#ff9a7a', 14, -14, 'left');
    if (W > 80*AU && W < 0.05*LY)
      addLabel(voyPos, 0, 'VOYAGER 1', '≈165 AU from the Sun', '#eef2ff', 14, 16, 'left');

    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.92)'; ctx.shadowBlur = 6;
    labels.forEach(function(L){
      var ringR = L.r < 7 ? Math.max(9, L.r+5) : 0;
      if (ringR){
        ctx.beginPath(); ctx.arc(L.pos[0], L.pos[1], ringR, 0, Math.PI*2);
        ctx.strokeStyle = L.color; ctx.globalAlpha = 0.9; ctx.lineWidth = 1.2; ctx.stroke();
        ctx.globalAlpha = 1;
      }
      var ax = L.pos[0] + L.dx, ay = L.pos[1] + L.dy;
      if (L.r >= 7 && L.r < 900){  /* anchor on the object's edge */
        var len = Math.hypot(L.dx, L.dy) || 1;
        ax = L.pos[0] + L.dx/len*(L.r+12);
        ay = L.pos[1] + L.dy/len*(L.r+12);
      }
      ctx.font = '600 11px "IBM Plex Mono", monospace';
      var textW = ctx.measureText(L.title).width;
      if (L.sub){
        ctx.font = '10px "IBM Plex Mono", monospace';
        textW = Math.max(textW, ctx.measureText(L.sub).width);
      }
      if (L.align === 'left')  ax = clamp(ax, 8, Math.max(8, cssW-8-textW));
      if (L.align === 'right') ax = clamp(ax, Math.min(cssW-8, 8+textW), cssW-8);
      if (L.align === 'center') ax = clamp(ax, 8+textW/2, Math.max(8+textW/2, cssW-8-textW/2));
      ay = clamp(ay, 30, Math.max(60, dockEl.getBoundingClientRect().top - 64));
      if (ringR && Math.hypot(ax-L.pos[0], ay-L.pos[1]) > ringR+16){
        ctx.beginPath(); ctx.moveTo(L.pos[0], L.pos[1]); ctx.lineTo(ax, ay);
        ctx.strokeStyle = 'rgba(200,215,255,0.4)'; ctx.lineWidth = 1; ctx.stroke();
      }
      ctx.textAlign = L.align;
      ctx.font = '600 11px "IBM Plex Mono", monospace';
      ctx.fillStyle = L.color;
      ctx.fillText(L.title, ax, ay);
      if (L.sub){
        ctx.font = '10px "IBM Plex Mono", monospace';
        ctx.fillStyle = 'rgba(200,212,240,0.92)';
        ctx.fillText(L.sub, ax, ay+14);
      }
    });
    if (showDistLine){
      ctx.textAlign = 'center';
      ctx.font = '600 11px "IBM Plex Mono", monospace';
      ctx.fillStyle = '#cfe0ff';
      ctx.fillText('26,000 ly', (centrePos[0]+sunPos[0])/2, (centrePos[1]+sunPos[1])/2 - 10);
    }
    ctx.restore();
  }

  /* scale bar, bottom right above the dock — round number in display units */
  var target = W/4;
  var unitKm = target >= 0.08*LY ? LY : (target >= 0.08*AU ? AU : 1);
  var targetU = target/unitKm;
  var mag = Math.pow(10, Math.floor(Math.log10(targetU)));
  var niceU = mag;
  [1,2,5,10].forEach(function(m){ if (m*mag <= targetU) niceU = m*mag; });
  var nice = niceU * unitKm;
  var barPx = nice/kpp;
  var barY = dockEl.getBoundingClientRect().top - 28;
  var barX = cssW - 20 - barPx;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.9)'; ctx.shadowBlur = 5;
  ctx.strokeStyle = 'rgba(238,242,255,0.85)'; ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(barX, barY); ctx.lineTo(barX+barPx, barY);
  ctx.moveTo(barX, barY-4); ctx.lineTo(barX, barY+4);
  ctx.moveTo(barX+barPx, barY-4); ctx.lineTo(barX+barPx, barY+4);
  ctx.stroke();
  ctx.textAlign = 'right';
  ctx.font = '600 11px "IBM Plex Mono", monospace';
  ctx.fillStyle = '#eef2ff';
  ctx.fillText(fmtDist(nice), cssW-20, barY-9);
  ctx.font = '9.5px "IBM Plex Mono", monospace';
  ctx.fillStyle = 'rgba(154,167,199,0.95)';
  ctx.fillText('TOP-DOWN · TRUE SCALE', cssW-20, barY+16);
  ctx.restore();

  /* readout */
  viewWidthEl.textContent = fmtDist(W);
  pixelEl.textContent = '1 pixel = ' + fmtDist(kpp);
  var cap = captionFor(W, kpp);
  if (cap !== state.lastCaption){ state.lastCaption = cap; captionEl.innerHTML = cap; }
  if (document.activeElement !== slider)
    slider.value = Math.round((MAX_LOG - state.logW) / (MAX_LOG - MIN_LOG) * 1000);
}

/* ---------- loop ---------- */
var rafId = null, lastTs = 0;
function frame(ts){
  if (!state.active){ rafId = null; return; }
  rafId = requestAnimationFrame(frame);
  var dt = Math.min((ts - lastTs)/1000 || 0.016, 0.05);
  lastTs = ts;
  if (state.tween){
    var tw = state.tween;
    tw.t += dt / tw.dur;
    var k = easeInOut(clamp(tw.t,0,1));
    state.logW = tw.fromLog + (tw.toLog - tw.fromLog)*k;
    state.pan.x = tw.fromPan.x + (tw.toPan.x - tw.fromPan.x)*k;
    state.pan.y = tw.fromPan.y + (tw.toPan.y - tw.fromPan.y)*k;
    if (tw.t >= 1){ state.tween = null; state.pan = {x:tw.toPan.x, y:tw.toPan.y}; }
  }
  if (!state.paused){
    var rate = state.logW < 6.5 ? 1.5 : (state.logW < 8.65 ? 6 : 14);  /* days/sec */
    state.timeDays += dt * rate;
    state.galAngle += dt * Math.PI*2 / 150;
  }
  draw();
}

/* ---------- interaction ---------- */
function manualZoom(newLog){
  freezeTween();
  state.logW = clamp(newLog, MIN_LOG, MAX_LOG);
  clampPan();
  markPreset(null);
}
slider.addEventListener('input', function(){
  manualZoom(MAX_LOG - (slider.value/1000)*(MAX_LOG-MIN_LOG));
});
wrap.addEventListener('wheel', function(e){
  e.preventDefault();
  manualZoom(state.logW + e.deltaY*0.0011);
}, {passive:false});
wrap.addEventListener('dblclick', function(){
  manualZoom(state.logW - 0.6);
});
var pointers = {};
var pinchDist = 0;
wrap.addEventListener('pointerdown', function(e){
  pointers[e.pointerId] = {x:e.clientX, y:e.clientY};
  try{ wrap.setPointerCapture(e.pointerId); }catch(err){}
  var ids = Object.keys(pointers);
  if (ids.length === 2){
    var a = pointers[ids[0]], b = pointers[ids[1]];
    pinchDist = Math.hypot(a.x-b.x, a.y-b.y);
  }
});
wrap.addEventListener('pointermove', function(e){
  var prev = pointers[e.pointerId];
  if (!prev) return;
  var dx = e.clientX - prev.x, dy = e.clientY - prev.y;
  pointers[e.pointerId] = {x:e.clientX, y:e.clientY};
  var ids = Object.keys(pointers);
  if (ids.length === 2){
    var a = pointers[ids[0]], b = pointers[ids[1]];
    var d = Math.hypot(a.x-b.x, a.y-b.y);
    if (pinchDist > 0 && d > 0) manualZoom(state.logW - Math.log10(d/pinchDist));
    pinchDist = d;
  } else if (dx || dy){
    freezeTween();
    var kpp = viewKm()/cssW;
    state.pan.x -= dx*kpp;
    state.pan.y += dy*kpp;
    clampPan();
    markPreset(null);
  }
});
function endPointer(e){ delete pointers[e.pointerId]; pinchDist = 0; }
wrap.addEventListener('pointerup', endPointer);
wrap.addEventListener('pointercancel', endPointer);
window.addEventListener('keydown', function(e){
  if (!state.active) return;
  if (e.key === '+' || e.key === '=') manualZoom(state.logW - 0.35);
  if (e.key === '-' || e.key === '_') manualZoom(state.logW + 0.35);
});

var markersBtn = document.getElementById('rMarkers');
markersBtn.addEventListener('click', function(){
  state.markers = !state.markers;
  markersBtn.setAttribute('aria-pressed', String(state.markers));
});
var pauseBtn = document.getElementById('rPause');
function syncPause(){
  pauseBtn.setAttribute('aria-pressed', String(state.paused));
  pauseBtn.textContent = state.paused ? 'Play' : 'Pause';
}
pauseBtn.addEventListener('click', function(){ state.paused = !state.paused; syncPause(); });
syncPause();

/* ---------- mode switching ---------- */
var headSub = document.getElementById('headSub');
var SUB_REAL = 'Same journey, now at <b>true size and true distance</b>. ' +
  'The solar system is too small to see from here — that <em>is</em> the point. Zoom in to find it.';
var SUB_STY = 'The Sun — with all 8 planets — is falling around the centre of the ' +
  'Milky Way, where the black hole <b>Sagittarius&nbsp;A*</b> sits. ' +
  'One lap takes about <b>230 million years</b>.';
function setMode(real){
  state.active = real;
  window.__realScaleActive = real;
  document.body.classList.toggle('real', real);
  document.getElementById('modeReal').setAttribute('aria-pressed', String(real));
  document.getElementById('modeStylised').setAttribute('aria-pressed', String(!real));
  headSub.innerHTML = real ? SUB_REAL : SUB_STY;
  document.getElementById('infoReal').hidden = !real;
  document.getElementById('infoStylised').hidden = real;
  document.getElementById('realReadout').hidden = !real;
  document.getElementById('styReadout').hidden = real;
  if (real){
    document.getElementById('tip').style.display = 'none';
    resize();
    lastTs = performance.now();
    if (!rafId) rafId = requestAnimationFrame(frame);
  }
}
document.getElementById('modeReal').addEventListener('click', function(){ setMode(true); });
document.getElementById('modeStylised').addEventListener('click', function(){ setMode(false); });

/* ---------- resize + init ---------- */
function resize(){
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  cssW = window.innerWidth; cssH = window.innerHeight;
  canvas.width = Math.round(cssW*dpr);
  canvas.height = Math.round(cssH*dpr);
  ctx.setTransform(dpr,0,0,dpr,0,0);
}
window.addEventListener('resize', function(){ if (state.active) resize(); });
resize();
goPreset('galaxy', true);
setMode(true);
})();
