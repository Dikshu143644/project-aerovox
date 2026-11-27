import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const canvas = document.getElementById('scene');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x070a0f);
scene.fog = new THREE.FogExp2(0x070a0f, 0.022);

const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 200);
camera.position.set(0, 6.5, 16.5);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.06;

// Lights & technical grid
scene.add(new THREE.AmbientLight(0x88b4ff, 0.6));
const keyLight = new THREE.PointLight(0x48d1ff, 2.2, 60);
keyLight.position.set(6, 10, 8);
scene.add(keyLight);

const grid = new THREE.GridHelper(32, 32, 0x1e3a5f, 0x0f1a2b);
grid.position.y = -4.2;
scene.add(grid);

// Groups
const constellationGroup = new THREE.Group();
const simGroup = new THREE.Group();
scene.add(constellationGroup);
scene.add(simGroup);

// Central Orchestrator Core
const coreMesh = new THREE.Mesh(
  new THREE.IcosahedronGeometry(0.75, 1),
  new THREE.MeshStandardMaterial({ color: 0x48d1ff, emissive: 0x1d6fa5, wireframe: true })
);
const coreRing = new THREE.Mesh(
  new THREE.TorusGeometry(1.25, 0.025, 8, 64),
  new THREE.MeshBasicMaterial({ color: 0x48d1ff, transparent: true, opacity: 0.45 })
);
coreRing.rotation.x = Math.PI / 2;
constellationGroup.add(coreMesh, coreRing);

// Docked Tools around Core
const toolNames = ['Python/NumPy', 'Three.js/SSE', 'GitHub CLI', 'WebSearch', 'SafetyGate'];
toolNames.forEach((name, i) => {
  const a = (i / toolNames.length) * Math.PI * 2;
  const t = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.18, 0.18),
    new THREE.MeshBasicMaterial({ color: 0xa855f7 })
  );
  t.position.set(Math.cos(a) * 1.45, 0.15 * Math.sin(a * 2), Math.sin(a) * 1.45);
  t.userData = { kind: 'tool', label: name };
  constellationGroup.add(t);
});

// Volumetric Earth Globe Simulation (Fibonacci sphere, diameter = 10 cm scaled to 3.4 units)
const GLOBE_R = 1.7;
const N_VOX = 1800;
const voxGeo = new THREE.BufferGeometry();
const voxPos = new Float32Array(N_VOX * 3);
const voxCol = new Float32Array(N_VOX * 3);
const voxBasePos = [];
const voxBaseCol = [];
const voxThermalCol = [];

function isLand(lat, lon) {
  const v = Math.sin(lat * 3.1 + 0.4) * Math.cos(lon * 2.2 - 0.5)
    + 0.55 * Math.sin(lat * 6.4 - lon * 3.1)
    + 0.3 * Math.cos(lat * 9.0 + lon * 5.0);
  return v > 0.28;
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
  const ice = Math.abs(y) > 0.88;
  const c = ice ? [0.92, 0.96, 1.0] : land ? [0.18, 0.85, 0.48] : [0.12, 0.55, 0.98];
  const tNorm = 0.5 + 0.5 * Math.sin(lat * 4 + lon * 2);
  const tc = [0.2 + 0.8 * tNorm, 0.25 + 0.55 * Math.sin(tNorm * Math.PI), 1.0 - 0.85 * tNorm];
  voxBasePos.push(x * GLOBE_R, y * GLOBE_R, z * GLOBE_R);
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
  new THREE.PointsMaterial({ size: 0.085, vertexColors: true, transparent: true, opacity: 0.88 })
);
simGroup.add(globePoints);

// Mechanism-specific hardware / field overlays
const mechanismGroup = new THREE.Group();
simGroup.add(mechanismGroup);
const trapParticle = new THREE.Mesh(
  new THREE.SphereGeometry(0.08, 12, 12),
  new THREE.MeshBasicMaterial({ color: 0xffffff })
);
simGroup.add(trapParticle);

// Persistence-of-vision trail
const TRAIL_LEN = 180;
const trailPos = new Float32Array(TRAIL_LEN * 3);
const trailGeo = new THREE.BufferGeometry();
trailGeo.setAttribute('position', new THREE.BufferAttribute(trailPos, 3));
const trailLine = new THREE.Line(
  trailGeo,
  new THREE.LineBasicMaterial({ color: 0x48d1ff, transparent: true, opacity: 0.85 })
);
simGroup.add(trailLine);

// Dynamic Constellation Nodes & Arcs
const dynamicNodesGroup = new THREE.Group();
constellationGroup.add(dynamicNodesGroup);
const clickableMeshes = [];
const arcObjects = [];

let state = { ledger: [], bus: [], hypotheses: [], agents: {}, results: {}, knowledge: [], stateMd: '' };
let viewMode = 'unified';
let simMode = 'photophoretic';
let leftTab = 'roster';
let rightTab = 'ledger';

const STATUS_COLORS = {
  working: 0x3b82f6, research: 0x3b82f6, simulating: 0x3b82f6,
  done: 0x22c55e, demonstrated: 0x22c55e,
  plausible: 0x48d1ff,
  speculative: 0xa855f7,
  blocked: 0xef4444,
  idle: 0x64748b,
  waiting: 0xf59e0b
};

function rebuildMechanismOverlay() {
  mechanismGroup.clear();
  const isThermal = simMode === 'thermal';
  const colArr = voxGeo.attributes.color.array;
  const src = isThermal ? voxThermalCol : voxBaseCol;
  for (let i = 0; i < src.length; i++) colArr[i] = src[i];
  voxGeo.attributes.color.needsUpdate = true;

  if (simMode === 'photophoretic') {
    const cone = new THREE.Mesh(
      new THREE.ConeGeometry(0.45, 3.6, 20, 1, true),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee, wireframe: true, transparent: true, opacity: 0.25 })
    );
    cone.position.y = -2.2;
    mechanismGroup.add(cone);
  } else if (simMode === 'acoustic') {
    [-2.7, 2.7].forEach((y) => {
      const plate = new THREE.Mesh(
        new THREE.CylinderGeometry(2.1, 2.1, 0.14, 24),
        new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.7, roughness: 0.3 })
      );
      plate.position.y = y;
      mechanismGroup.add(plate);
    });
  } else if (simMode === 'plasma') {
    const beamMat = new THREE.MeshBasicMaterial({ color: 0xa855f7, transparent: true, opacity: 0.35 });
    [-1.6, 1.6].forEach((x) => {
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.25, 4.5, 12), beamMat);
      beam.position.set(x, -2.1, 0);
      beam.rotation.z = x > 0 ? 0.55 : -0.55;
      mechanismGroup.add(beam);
    });
  } else if (simMode === 'aerial') {
    const splitter = new THREE.Mesh(
      new THREE.PlaneGeometry(4.2, 3.2),
      new THREE.MeshBasicMaterial({ color: 0x48d1ff, side: THREE.DoubleSide, transparent: true, opacity: 0.18 })
    );
    splitter.position.set(0, -2.5, -1.8);
    splitter.rotation.x = -Math.PI / 4;
    mechanismGroup.add(splitter);
  }
}

function rebuildConstellation() {
  dynamicNodesGroup.clear();
  clickableMeshes.length = 0;
  arcObjects.length = 0;

  const agentIds = Object.keys(state.agents);
  const agentPosMap = { orchestrator: new THREE.Vector3(0, 0, 0) };
  agentIds.forEach((id, idx) => {
    const angle = (idx / Math.max(1, agentIds.length)) * Math.PI * 2;
    const rad = 3.8 + (idx % 2) * 1.1;
    const pos = new THREE.Vector3(Math.cos(angle) * rad, 0.6 * Math.sin(idx * 1.3), Math.sin(angle) * rad);
    agentPosMap[id] = pos;
    const st = (state.agents[id]?.meta?.status || 'idle').toLowerCase();
    const color = STATUS_COLORS[st] || 0x3b82f6;
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.28, 16, 16),
      new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.55 })
    );
    mesh.position.copy(pos);
    mesh.userData = { kind: 'agent', id, data: state.agents[id] };
    dynamicNodesGroup.add(mesh);
    clickableMeshes.push(mesh);
  });

  // Hypothesis Constellation outer ring
  (state.hypotheses || []).forEach((h, idx) => {
    const angle = (idx / Math.max(1, state.hypotheses.length)) * Math.PI * 2 + 0.3;
    const rad = 6.8 + (idx % 3) * 0.9;
    const y = 2.2 + ((idx % 4) - 1.5) * 0.85;
    const stKey = (h.status || 'SPECULATIVE').split('(')[0].toLowerCase();
    const color = STATUS_COLORS[stKey] || 0xa855f7;
    const size = 0.16 + Math.min(1, Math.max(0.1, Number(h.confidence || 0.3))) * 0.26;
    const star = new THREE.Mesh(
      new THREE.OctahedronGeometry(size, 0),
      new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.7 })
    );
    star.position.set(Math.cos(angle) * rad, y, Math.sin(angle) * rad);
    star.userData = { kind: 'hypothesis', id: h.id, data: h };
    dynamicNodesGroup.add(star);
    clickableMeshes.push(star);
  });

  // Bus message arcs (last 18 messages)
  (state.bus || []).slice(-18).forEach((m) => {
    const p1 = agentPosMap[m.from] || agentPosMap.orchestrator;
    const p2 = agentPosMap[m.to] || new THREE.Vector3(0, 1.5, 0);
    const mid = p1.clone().add(p2).multiplyScalar(0.5);
    mid.y += 1.4;
    const curve = new THREE.QuadraticBezierCurve3(p1, mid, p2);
    const pts = curve.getPoints(24);
    const arcCol = m.type === 'CHALLENGE' ? 0xf59e0b : m.type === 'BLOCKER' ? 0xef4444 : 0x48d1ff;
    const line = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(pts),
      new THREE.LineBasicMaterial({ color: arcCol, transparent: true, opacity: 0.45 })
    );
    dynamicNodesGroup.add(line);
    arcObjects.push(line);
  });
}

function escapeHtml(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function badgeClass(status) {
  const s = String(status || 'idle').toLowerCase();
  if (s.startsWith('blocked')) return 'b-blocked';
  if (s.includes('demonstrated') || s === 'done') return 'b-done';
  if (s.includes('plausible') || s === 'working') return 'b-working';
  if (s.includes('speculative')) return 'b-speculative';
  return 'b-idle';
}

function openInspector(title, bodyText) {
  document.getElementById('insp-title').textContent = title;
  document.getElementById('insp-content').textContent = bodyText;
  document.getElementById('inspector').classList.remove('hidden');
}
document.getElementById('insp-close').onclick = () => document.getElementById('inspector').classList.add('hidden');

function renderPanels() {
  const phaseMatch = state.stateMd.match(/Phase:\s*([^\n]+)/i);
  document.getElementById('m-phase').textContent = phaseMatch ? phaseMatch[1].trim().slice(0, 14) : 'P0';
  document.getElementById('m-agents').textContent = Object.keys(state.agents).length;
  document.getElementById('m-hyps').textContent = (state.hypotheses || []).length;
  document.getElementById('m-events').textContent = (state.ledger || []).length;
  document.getElementById('m-bus').textContent = (state.bus || []).length;

  const lBody = document.getElementById('left-body');
  if (leftTab === 'roster') {
    const entries = Object.values(state.agents);
    lBody.innerHTML = entries.length ? entries.map((a) => {
      const st = a.meta?.status || 'idle';
      const task = a.meta?.task || (a.handoff || a.plan || '').split('\n')[0] || 'Awaiting assignment';
      return `<div class="card" data-agent="${escapeHtml(a.id)}">
        <div class="card-head"><span class="card-title">${escapeHtml(a.id)}</span><span class="badge ${badgeClass(st)}">${escapeHtml(st)}</span></div>
        <div class="muted">${escapeHtml(task.slice(0, 110))}</div>
      </div>`;
    }).join('') : '<div class="muted">No agents registered yet.</div>';
    lBody.querySelectorAll('[data-agent]').forEach((el) => {
      el.onclick = () => {
        const a = state.agents[el.dataset.agent];
        openInspector(`AGENT // ${a.id}`, `STATUS: ${JSON.stringify(a.meta || {}, null, 2)}\n\nPLAN:\n${a.plan || '(none)'}\n\nHANDOFF:\n${a.handoff || '(none)'}`);
      };
    });
  } else if (leftTab === 'phases') {
    lBody.innerHTML = `<pre class="mono" style="white-space:pre-wrap">${escapeHtml(state.stateMd || 'STATE.md pending')}</pre>`;
  } else {
    lBody.innerHTML = `<div class="card"><div class="card-head"><span class="card-title">Safety Charter</span><span class="badge b-blocked">VETO ACTIVE</span></div><div class="muted">Simulation-first gate active. Class 3B/4 lasers, fs/ns plasma, HV, and aerosols require hazard budgets + REQUIRES QUALIFIED SUPERVISION. Route H (bio) is paper-only.</div></div>
    <div class="card"><div class="card-head"><span class="card-title">Runtime &amp; GitHub Sync</span><span class="badge b-done">LIVE</span></div><div class="muted">Node v24 SSE · Python 3.12 · Repo: Dikshu143644/project-aerovox</div></div>`;
  }

  const rBody = document.getElementById('right-body');
  if (rightTab === 'ledger') {
    const items = [...(state.ledger || [])].reverse().slice(0, 40);
    rBody.innerHTML = items.map((e) => `<div class="card">
      <div class="card-head"><span class="card-title mono">${escapeHtml(e.actor)} · ${escapeHtml(e.type)}</span><span class="badge b-plausible">${escapeHtml(e.phase || '')}</span></div>
      <div>${escapeHtml(e.summary)}</div>
      <div class="muted mono">${escapeHtml(e.ts || '')}</div>
    </div>`).join('') || '<div class="muted">Ledger empty.</div>';
  } else if (rightTab === 'hypotheses') {
    rBody.innerHTML = (state.hypotheses || []).map((h) => `<div class="card" data-hyp="${escapeHtml(h.id)}">
      <div class="card-head"><span class="card-title">${escapeHtml(h.id)}: ${escapeHtml(h.title)}</span><span class="badge ${badgeClass(h.status)}">${escapeHtml(h.status)}</span></div>
      <div class="muted">Route ${escapeHtml(h.route)} · Conf: ${Number(h.confidence || 0).toFixed(2)} · Barrier: ${escapeHtml(h.barrier || 'evaluating')}</div>
    </div>`).join('') || '<div class="muted">Hypotheses pending P1/P2.</div>';
    rBody.querySelectorAll('[data-hyp]').forEach((el) => {
      el.onclick = () => {
        const h = state.hypotheses.find((x) => x.id === el.dataset.hyp);
        openInspector(`HYPOTHESIS // ${h.id}`, JSON.stringify(h, null, 2));
      };
    });
  } else if (rightTab === 'physics') {
    const keys = Object.keys(state.results || {});
    rBody.innerHTML = keys.length ? keys.map((k) => `<div class="card" data-res="${escapeHtml(k)}">
      <div class="card-head"><span class="card-title">${escapeHtml(k)}</span><span class="badge b-done">COMPUTED</span></div>
      <pre class="mono" style="white-space:pre-wrap">${escapeHtml(JSON.stringify(state.results[k], null, 2).slice(0, 420))}</pre>
    </div>`).join('') : '<div class="muted">Simulation results will appear here as Python kernels complete in .research/results/.</div>';
    rBody.querySelectorAll('[data-res]').forEach((el) => {
      el.onclick = () => openInspector(`RESULT // ${el.dataset.res}`, JSON.stringify(state.results[el.dataset.res], null, 2));
    });
  } else {
    rBody.innerHTML = (state.knowledge || []).map((k) => `<div class="card" data-src="${escapeHtml(k.file)}">
      <div class="card-head"><span class="card-title mono">${escapeHtml(k.file)}</span><span class="badge b-plausible">VERIFIED</span></div>
      <div class="muted">${escapeHtml(k.content.slice(0, 180))}...</div>
    </div>`).join('') || '<div class="muted">Verified literature notes will stream from .research/knowledge/.</div>';
    rBody.querySelectorAll('[data-src]').forEach((el) => {
      el.onclick = () => {
        const k = state.knowledge.find((x) => x.file === el.dataset.src);
        openInspector(`SOURCE // ${k.file}`, k.content);
      };
    });
  }
}

// UI event bindings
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
      photophoretic: 'A1 Photophoretic Trap · Single/Multi-particle POV scanning · Ø 10 cm target',
      acoustic: 'A2 Acoustic MATD · 40 kHz phased arrays · Gor\'kov potential nodes',
      plasma: 'B1 fs-Laser Air Plasma · Optical breakdown voxels · MPE/O3/NOx gated',
      aerial: 'E1 Aerial Retroreflective Real-Image · External optics outside volume',
      thermal: 'AEROVOX Thermal Integration · Calibrated Kelvin voxel projection (288–345 K)'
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

// Raycasting for clicking 3D agent & hypothesis nodes
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
canvas.addEventListener('click', (ev) => {
  pointer.x = (ev.clientX / window.innerWidth) * 2 - 1;
  pointer.y = -(ev.clientY / window.innerHeight) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(clickableMeshes);
  if (hits.length) {
    const ud = hits[0].object.userData;
    openInspector(`${ud.kind.toUpperCase()} // ${ud.id}`, JSON.stringify(ud.data, null, 2));
  }
});

// SSE connection with auto-reconnect
const dot = document.getElementById('sse-dot');
let uptimeBase = 0;
function connectSSE() {
  const es = new EventSource('/api/events');
  es.onopen = () => dot.classList.add('live');
  es.onerror = () => {
    dot.classList.remove('live');
    es.close();
    setTimeout(connectSSE, 1500);
  };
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
  const m = String(Math.floor(uptimeBase / 60)).padStart(2, '0');
  const s = String(uptimeBase % 60).padStart(2, '0');
  document.getElementById('m-uptime').textContent = `${m}:${s}`;
}, 1000);

rebuildMechanismOverlay();

// Animation Loop (60 fps)
let t = 0;
function animate() {
  requestAnimationFrame(animate);
  t += 0.016;
  coreMesh.rotation.y += 0.008;
  coreMesh.rotation.x += 0.004;
  coreRing.rotation.z -= 0.005;
  globePoints.rotation.y += 0.004;

  // Scanning voxel / particle path along target 10 cm sphere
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
