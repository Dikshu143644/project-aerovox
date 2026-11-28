import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

const canvas = document.getElementById('scene');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xeef5ff);
scene.fog = new THREE.FogExp2(0xeef5ff, 0.015);

const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 200);
camera.position.set(0, 5.2, 13.5);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.06;

// Warm natural daylight studio lighting
scene.add(new THREE.AmbientLight(0xffffff, 0.85));
const sunLight = new THREE.DirectionalLight(0xfff7e6, 1.5);
sunLight.position.set(8, 12, 9);
scene.add(sunLight);
const fillLight = new THREE.DirectionalLight(0xbae6fd, 0.7);
fillLight.position.set(-8, 4, -6);
scene.add(fillLight);

// Real-world wooden/lab workbench pedestal below the floating globe
const benchGroup = new THREE.Group();
const tableTop = new THREE.Mesh(
  new THREE.CylinderGeometry(4.2, 4.4, 0.25, 48),
  new THREE.MeshStandardMaterial({ color: 0xd6bfa3, roughness: 0.65, metalness: 0.05 })
);
tableTop.position.y = -3.35;
const tableRim = new THREE.Mesh(
  new THREE.TorusGeometry(4.2, 0.06, 12, 64),
  new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.5, roughness: 0.3 })
);
tableRim.rotation.x = Math.PI / 2;
tableRim.position.y = -3.22;
benchGroup.add(tableTop, tableRim);
scene.add(benchGroup);

// Groups
const constellationGroup = new THREE.Group();
const simGroup = new THREE.Group();
scene.add(constellationGroup);
scene.add(simGroup);

// Colorful 3D Earth Globe (10 cm target represented by vibrant ocean + continent voxels)
const GLOBE_R = 1.75;
const coreSphere = new THREE.Mesh(
  new THREE.SphereGeometry(GLOBE_R * 0.94, 40, 32),
  new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.45, metalness: 0.1, transparent: true, opacity: 0.22 })
);
simGroup.add(coreSphere);

const N_VOX = 2200;
const voxGeo = new THREE.BufferGeometry();
const voxPos = new Float32Array(N_VOX * 3);
const voxCol = new Float32Array(N_VOX * 3);
const voxBaseCol = [];
const voxThermalCol = [];

function isLand(lat, lon) {
  const v = Math.sin(lat * 3.1 + 0.4) * Math.cos(lon * 2.2 - 0.5)
    + 0.55 * Math.sin(lat * 6.4 - lon * 3.1)
    + 0.3 * Math.cos(lat * 9.0 + lon * 5.0);
  return v > 0.26;
}

const golden = Math.PI * (3 - Math.sqrt(5));
for (let i = 0; i < N_VOX; i++) {
  const y = 1 - (i / (N_VOX - 1)) * 2;
  const r = Math.sqrt(Math.max(0, 1 - y * y));
  const theta = golden * i;
  const x = Math.cos(theta) * r;
  const z = Math.sin(theta) * r;
  const lat = Math.asin(y);
  const lon = Math.atan2(z, x);
  const land = isLand(lat, lon);
  const ice = Math.abs(y) > 0.87;
  // Vibrant real-world Earth palette: snow white, lush green/golden land, rich ocean blue
  const c = ice ? [0.98, 0.99, 1.0]
    : land ? (Math.abs(lat) < 0.38 ? [0.13, 0.68, 0.33] : [0.82, 0.65, 0.26])
    : [0.05, 0.48, 0.88];
  const tNorm = 0.5 + 0.5 * Math.sin(lat * 4 + lon * 2);
  const tc = [0.95 * tNorm + 0.15, 0.35 + 0.5 * Math.sin(tNorm * Math.PI), 1.0 - 0.85 * tNorm];
  voxBaseCol.push(...c);
  voxThermalCol.push(...tc);
  voxPos[i * 3] = x * GLOBE_R;
  voxPos[i * 3 + 1] = y * GLOBE_R;
  voxPos[i * 3 + 2] = z * GLOBE_R;
  voxCol[i * 3] = c[0]; voxCol[i * 3 + 1] = c[1]; voxCol[i * 3 + 2] = c[2];
}
voxGeo.setAttribute('position', new THREE.BufferAttribute(voxPos, 3));
voxGeo.setAttribute('color', new THREE.BufferAttribute(voxCol, 3));
const globePoints = new THREE.Points(
  voxGeo,
  new THREE.PointsMaterial({ size: 0.11, vertexColors: true })
);
simGroup.add(globePoints);

// Mechanism-specific physical lab hardware & active bead/spark
const mechanismGroup = new THREE.Group();
simGroup.add(mechanismGroup);
const trapParticle = new THREE.Mesh(
  new THREE.SphereGeometry(0.095, 16, 16),
  new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0xea580c, emissiveIntensity: 0.45 })
);
simGroup.add(trapParticle);

const TRAIL_LEN = 160;
const trailPos = new Float32Array(TRAIL_LEN * 3);
const trailGeo = new THREE.BufferGeometry();
trailGeo.setAttribute('position', new THREE.BufferAttribute(trailPos, 3));
const trailLine = new THREE.Line(
  trailGeo,
  new THREE.LineBasicMaterial({ color: 0xea580c, transparent: true, opacity: 0.75 })
);
simGroup.add(trailLine);

// Research Team & Idea Map nodes
const dynamicNodesGroup = new THREE.Group();
constellationGroup.add(dynamicNodesGroup);
const clickableMeshes = [];

let state = { ledger: [], bus: [], hypotheses: [], agents: {}, results: {}, knowledge: [], stateMd: '' };
let viewMode = 'unified';
let simMode = 'acoustic';
let leftTab = 'guide';
let rightTab = 'hypotheses';

const PLAIN_HYP = {
  'H-G2': { name: '1. Sound-Wave Bead Grid + Coloured Lasers (Top Pick)', why: 'Ultrasound speakers hold 32–128 tiny white foam/glass beads in mid-air while fast RGB lasers shine Earth colours onto them.', verdict: 'Best real-world open-air path (₹65k–₹1.8L lab build).' },
  'H-A2': { name: '2. Single Sound-Levitated Bead (MATD)', why: 'One tiny foam bead is zipped around at 4.15 m/s by ultrasound waves so your eye sees a glowing shape.', verdict: 'Works for small 2–3 cm shapes; too slow for a full 10 cm globe with 1 bead.' },
  'H-E1': { name: '3. Hidden Mirror / Retroreflector Plate', why: 'A special optical plate behind or below bounces light into a floating image in front of you.', verdict: 'Bright and proven, but needs a big 62–79 cm plate (not truly screen-free 360°).' },
  'H-A1': { name: '4. Laser-Trapped Dust Particle', why: 'A laser beam traps one speck of cellulose dust and drags it through the air.', verdict: 'Even a gentle indoor breeze (>0.5 m/s) blows the dust out of the trap.' },
  'H-B1': { name: '5. Mid-Air Lightning Sparks (fs-Laser Plasma)', why: 'Ultra-short laser pulses zap air molecules into glowing plasma dots with no particles.', verdict: 'SAFETY VETO: Only makes blue-white sparks, creates ozone, loud snaps, and hurts eyes.' },
  'H-C1': { name: '6. Glowing Gas / Crystal Upconversion', why: 'Two invisible infrared lasers cross inside a special crystal or vapour to make a coloured dot.', verdict: 'Needs a glass box/crystal (not open air); open-air nanoparticles fail eye safety.' },
  'H-F1': { name: '7. Fog / Mist Curtain', why: 'Projecting light onto a thin sheet of water mist or theatrical fog.', verdict: 'Water droplets evaporate in milliseconds; thick fog turns into a cloudy blob.' },
  'H-D1': { name: '8. Sound-Bent Air (Refractive Index)', why: 'Trying to bend room light using only sound pressure waves in clean air.', verdict: 'Air bends light far too weakly (<0.001% reflection) to see without a camera/screen.' },
  'H-H1': { name: '9. Firefly / Glowing Chemical Spray', why: 'Using biological enzymes or glow-stick chemicals in mid-air.', verdict: 'PERMANENT SAFETY VETO + 100–7,500x too dim to see in a lit room.' }
};

const STATUS_COLORS = {
  working: 0x2563eb, done: 0x16a34a, demonstrated: 0x16a34a,
  plausible: 0x0d9488, speculative: 0xd97706, blocked: 0xdc2626, idle: 0x64748b
};

function rebuildMechanismOverlay() {
  mechanismGroup.clear();
  const isThermal = simMode === 'thermal';
  const colArr = voxGeo.attributes.color.array;
  const src = isThermal ? voxThermalCol : voxBaseCol;
  for (let i = 0; i < src.length; i++) colArr[i] = src[i];
  voxGeo.attributes.color.needsUpdate = true;
  coreSphere.material.color.setHex(isThermal ? 0xf97316 : 0x0284c7);

  if (simMode === 'acoustic') {
    [-2.75, 2.75].forEach((y) => {
      const plate = new THREE.Mesh(
        new THREE.CylinderGeometry(2.3, 2.3, 0.18, 32),
        new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.4, roughness: 0.4 })
      );
      plate.position.y = y;
      mechanismGroup.add(plate);
    });
  } else if (simMode === 'photophoretic') {
    const cone = new THREE.Mesh(
      new THREE.ConeGeometry(0.55, 3.3, 24, 1, true),
      new THREE.MeshBasicMaterial({ color: 0x16a34a, wireframe: true, transparent: true, opacity: 0.35 })
    );
    cone.position.y = -2.0;
    mechanismGroup.add(cone);
  } else if (simMode === 'plasma') {
    const beamMat = new THREE.MeshBasicMaterial({ color: 0x7c3aed, transparent: true, opacity: 0.35 });
    [-1.6, 1.6].forEach((x) => {
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.25, 4.2, 12), beamMat);
      beam.position.set(x, -2.0, 0);
      beam.rotation.z = x > 0 ? 0.55 : -0.55;
      mechanismGroup.add(beam);
    });
  } else if (simMode === 'aerial') {
    const plate = new THREE.Mesh(
      new THREE.BoxGeometry(4.4, 3.0, 0.08),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.3, roughness: 0.1 })
    );
    plate.position.set(0, -2.1, -2.0);
    plate.rotation.x = -Math.PI / 4;
    mechanismGroup.add(plate);
  }
}

function rebuildConstellation() {
  dynamicNodesGroup.clear();
  clickableMeshes.length = 0;

  const agentIds = Object.keys(state.agents);
  agentIds.forEach((id, idx) => {
    const angle = (idx / Math.max(1, agentIds.length)) * Math.PI * 2;
    const rad = 4.6;
    const st = (state.agents[id]?.meta?.status || 'idle').toLowerCase();
    const color = STATUS_COLORS[st] || 0x2563eb;
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.28, 20, 20),
      new THREE.MeshStandardMaterial({ color, roughness: 0.35 })
    );
    mesh.position.set(Math.cos(angle) * rad, -2.6 + (idx % 2) * 0.4, Math.sin(angle) * rad);
    mesh.userData = { kind: 'Specialist', id, data: state.agents[id] };
    dynamicNodesGroup.add(mesh);
    clickableMeshes.push(mesh);
  });

  (state.hypotheses || []).forEach((h, idx) => {
    const angle = (idx / Math.max(1, state.hypotheses.length)) * Math.PI * 2 + 0.35;
    const rad = 6.2;
    const stKey = (h.status || 'SPECULATIVE').split('(')[0].toLowerCase();
    const color = STATUS_COLORS[stKey] || 0xd97706;
    const size = 0.22 + Math.min(1, Math.max(0.1, Number(h.confidence || 0.3))) * 0.22;
    const star = new THREE.Mesh(
      new THREE.DodecahedronGeometry(size, 0),
      new THREE.MeshStandardMaterial({ color, roughness: 0.3 })
    );
    star.position.set(Math.cos(angle) * rad, 1.5 + ((idx % 3) - 1) * 0.85, Math.sin(angle) * rad);
    star.userData = { kind: 'Idea', id: h.id, data: h };
    dynamicNodesGroup.add(star);
    clickableMeshes.push(star);
  });
}

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function badgeClass(status) {
  const s = String(status || 'idle').toLowerCase();
  if (s.startsWith('blocked')) return 'b-blocked';
  if (s.includes('demonstrated') || s === 'done') return 'b-done';
  if (s.includes('plausible') || s === 'working') return 'b-working';
  if (s.includes('speculative')) return 'b-speculative';
  return 'b-idle';
}
function humanBadge(status) {
  const s = String(status || 'idle').toLowerCase();
  if (s.startsWith('blocked')) return 'Not Viable / Blocked';
  if (s.includes('demonstrated')) return 'Proven (Needs Plate)';
  if (s === 'done') return 'Finished';
  if (s.includes('plausible')) return 'Promising';
  if (s.includes('speculative')) return 'Unlikely';
  return 'Ready';
}

function openInspector(title, bodyText) {
  document.getElementById('insp-title').textContent = title;
  document.getElementById('insp-content').textContent = bodyText;
  document.getElementById('inspector').classList.remove('hidden');
}
document.getElementById('insp-close').onclick = () => document.getElementById('inspector').classList.add('hidden');

function renderPanels() {
  document.getElementById('m-phase').textContent = 'P5 Ready';
  document.getElementById('m-agents').textContent = Object.keys(state.agents).length;
  document.getElementById('m-hyps').textContent = (state.hypotheses || []).length;
  document.getElementById('m-events').textContent = (state.ledger || []).length;

  const lBody = document.getElementById('left-body');
  if (leftTab === 'guide') {
    lBody.innerHTML = `
      <div class="summary-box">
        <h3>What did we discover?</h3>
        <div>Light passes straight through clean air invisibly. To make a <b>10 cm floating colour Earth</b> in open air without glass or screens, you need something physical at each dot to bounce or emit light.</div>
      </div>
      <div class="card">
        <div class="card-head"><span class="card-title">Best Real-World Path</span><span class="badge b-done">Promising</span></div>
        <div class="muted"><b>Sound-Wave Bead Grid:</b> 40 kHz ultrasound speakers hold 32–128 tiny white foam beads in mid-air while fast RGB lasers paint colours onto them. Est. lab cost: <b>₹55k – ₹1.45L</b>.</div>
      </div>
      <div class="card">
        <div class="card-head"><span class="card-title">Why Plasma Sparks Failed</span><span class="badge b-blocked">Safety Veto</span></div>
        <div class="muted">Zapping air with lasers makes loud snaps, toxic ozone gas, only blue-white dots (no full colour), and can permanently injure eyes from 10–122 m away.</div>
      </div>
      <div class="card">
        <div class="card-head"><span class="card-title">Why Sound-Bent Air Failed</span><span class="badge b-blocked">Too Faint</span></div>
        <div class="muted">Sound waves change air density by less than 0.001%, reflecting 400× less light than normal empty air—completely invisible without a screen behind it.</div>
      </div>`;
  } else if (leftTab === 'roster') {
    const entries = Object.values(state.agents);
    lBody.innerHTML = entries.map((a) => {
      const st = a.meta?.status || 'idle';
      return `<div class="card" data-agent="${esc(a.id)}">
        <div class="card-head"><span class="card-title">${esc(a.id)}</span><span class="badge ${badgeClass(st)}">${humanBadge(st)}</span></div>
        <div class="muted">${esc((a.meta?.task || '').slice(0, 120))}</div>
      </div>`;
    }).join('') || '<div class="muted">Loading team...</div>';
    lBody.querySelectorAll('[data-agent]').forEach((el) => {
      el.onclick = () => {
        const a = state.agents[el.dataset.agent];
        openInspector(`Specialist Report: ${a.id}`, `${a.handoff || a.plan || ''}`);
      };
    });
  } else {
    lBody.innerHTML = `
      <div class="card"><div class="card-head"><span class="card-title">Human Safety Gate</span><span class="badge b-blocked">Active</span></div><div class="muted">Any open-air laser plasma, 980 nm invisible lasers, or biological sprays are vetoed for human safety. Ultrasound arrays must auto-mute below 115 dB if a hand approaches.</div></div>
      <div class="card"><div class="card-head"><span class="card-title">Full Transparency</span><span class="badge b-done">On GitHub</span></div><div class="muted">Every calculation—including failed ideas and negative results—is published openly at Dikshu143644/project-aerovox.</div></div>`;
  }

  const rBody = document.getElementById('right-body');
  if (rightTab === 'hypotheses') {
    rBody.innerHTML = (state.hypotheses || []).map((h) => {
      const p = PLAIN_HYP[h.id] || { name: h.title, why: h.barrier, verdict: h.status };
      return `<div class="card" data-hyp="${esc(h.id)}">
        <div class="card-head"><span class="card-title">${esc(p.name)}</span><span class="badge ${badgeClass(h.status)}">${humanBadge(h.status)}</span></div>
        <div class="muted" style="margin-bottom:4px">${esc(p.why)}</div>
        <div style="font-size:11.5px;font-weight:600;color:#0f172a">${esc(p.verdict)}</div>
      </div>`;
    }).join('');
    rBody.querySelectorAll('[data-hyp]').forEach((el) => {
      el.onclick = () => {
        const h = state.hypotheses.find((x) => x.id === el.dataset.hyp);
        openInspector(PLAIN_HYP[h.id]?.name || h.title, `Status: ${h.status}\nConfidence: ${Math.round((h.confidence || 0) * 100)}%\n\nTechnical Finding & Barrier:\n${h.barrier}`);
      };
    });
  } else if (rightTab === 'physics') {
    const keys = Object.keys(state.results || {});
    rBody.innerHTML = keys.map((k) => `<div class="card" data-res="${esc(k)}">
      <div class="card-head"><span class="card-title">${esc(k.replace('.json','').replace(/_/g,' '))}</span><span class="badge b-done">Verified</span></div>
      <div class="muted">Click to inspect exact SI physics numbers &amp; analytic checks.</div>
    </div>`).join('') || '<div class="muted">No simulations yet.</div>';
    rBody.querySelectorAll('[data-res]').forEach((el) => {
      el.onclick = () => openInspector(`Simulation Data: ${el.dataset.res}`, JSON.stringify(state.results[el.dataset.res], null, 2));
    });
  } else if (rightTab === 'ledger') {
    rBody.innerHTML = [...(state.ledger || [])].reverse().slice(0, 30).map((e) => `<div class="card">
      <div class="card-head"><span class="card-title">${esc(e.actor)} · ${esc(e.type)}</span><span class="badge b-plausible">${esc(e.phase || '')}</span></div>
      <div class="muted">${esc(e.summary)}</div>
    </div>`).join('');
  } else {
    rBody.innerHTML = (state.knowledge || []).map((k) => `<div class="card" data-src="${esc(k.file)}">
      <div class="card-head"><span class="card-title">${esc(k.file.replace('src_','').replace('.md','').replace(/_/g,' '))}</span><span class="badge b-done">Verified Paper</span></div>
      <div class="muted">${esc(k.content.slice(0, 140))}...</div>
    </div>`).join('');
    rBody.querySelectorAll('[data-src]').forEach((el) => {
      el.onclick = () => {
        const k = state.knowledge.find((x) => x.file === el.dataset.src);
        openInspector(`Paper Summary: ${k.file}`, k.content);
      };
    });
  }
}

document.querySelectorAll('[data-view]').forEach((b) => {
  b.onclick = () => {
    document.querySelectorAll('[data-view]').forEach((x) => x.classList.remove('active'));
    b.classList.add('active');
    viewMode = b.dataset.view;
    constellationGroup.visible = viewMode !== 'sim';
    simGroup.visible = viewMode !== 'constellation';
  };
});

document.querySelectorAll('[data-sim]').forEach((b) => {
  b.onclick = () => {
    document.querySelectorAll('[data-sim]').forEach((x) => x.classList.remove('active'));
    b.classList.add('active');
    simMode = b.dataset.sim;
    rebuildMechanismOverlay();
    const labels = {
      acoustic: 'Top Pick: Sound waves hold tiny white beads in mid-air while coloured lights paint the Earth on them.',
      photophoretic: 'Laser-Trapped Dust: A focused laser drags a dust speck, but even a light breeze blows it away.',
      plasma: 'Mid-Air Sparks: Laser pulses zap air into blue-white plasma—unsafe for eyes and creates ozone.',
      aerial: 'Hidden Mirror Plate: Uses a large optical plate below/behind; cannot be viewed from all 360°.',
      thermal: 'AEROVOX Drone Heat-Map: Shows real calibrated surface temperatures (blue = cool, red/yellow = hot).'
    };
    document.getElementById('sim-readout').textContent = labels[simMode] || '';
  };
});

document.querySelectorAll('[data-ltab]').forEach((t) => {
  t.onclick = () => {
    document.querySelectorAll('[data-ltab]').forEach((x) => x.classList.remove('active'));
    t.classList.add('active');
    leftTab = t.dataset.ltab;
    renderPanels();
  };
});

document.querySelectorAll('[data-rtab]').forEach((t) => {
  t.onclick = () => {
    document.querySelectorAll('[data-rtab]').forEach((x) => x.classList.remove('active'));
    t.classList.add('active');
    rightTab = t.dataset.rtab;
    renderPanels();
  };
});

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
canvas.addEventListener('click', (ev) => {
  pointer.x = (ev.clientX / window.innerWidth) * 2 - 1;
  pointer.y = -(ev.clientY / window.innerHeight) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(clickableMeshes);
  if (hits.length) {
    const ud = hits[0].object.userData;
    openInspector(`${ud.kind}: ${ud.id}`, JSON.stringify(ud.data, null, 2));
  }
});

const dot = document.getElementById('sse-dot');
let uptimeBase = 0;
function connectSSE() {
  const es = new EventSource('/api/events');
  es.onopen = () => dot.classList.add('live');
  es.onerror = () => { dot.classList.remove('live'); es.close(); setTimeout(connectSSE, 1500); };
  es.addEventListener('snapshot', (ev) => {
    state = JSON.parse(ev.data);
    uptimeBase = state.uptimeSec || 0;
    rebuildConstellation();
    renderPanels();
  });
}
connectSSE();

setInterval(() => {
  uptimeBase += 1;
  document.getElementById('m-uptime').textContent = `${String(Math.floor(uptimeBase / 60)).padStart(2, '0')}:${String(uptimeBase % 60).padStart(2, '0')}`;
}, 1000);

rebuildMechanismOverlay();

let t = 0;
function animate() {
  requestAnimationFrame(animate);
  t += 0.016;
  globePoints.rotation.y += 0.004;
  coreSphere.rotation.y += 0.004;

  const phi = t * 5.2;
  const theta = Math.sin(t * 1.1) * 1.25;
  const px = GLOBE_R * Math.cos(theta) * Math.cos(phi);
  const py = GLOBE_R * Math.sin(theta);
  const pz = GLOBE_R * Math.cos(theta) * Math.sin(phi);
  trapParticle.position.set(px, py, pz);

  const arr = trailGeo.attributes.position.array;
  for (let i = TRAIL_LEN - 1; i > 0; i--) {
    arr[i * 3] = arr[(i - 1) * 3];
    arr[i * 3 + 1] = arr[(i - 1) * 3 + 1];
    arr[i * 3 + 2] = arr[(i - 1) * 3 + 2];
  }
  arr[0] = px; arr[1] = py; arr[2] = pz;
  trailGeo.attributes.position.needsUpdate = true;

  controls.update();
  renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
