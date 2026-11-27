import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(__dirname, 'public');
const RESEARCH = path.join(ROOT, '.research');
const PORT = Number(process.env.PORT || 4173);
const START_MS = Date.now();

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml'
};

const readJsonl = (p, limit = 250) => {
  try {
    const raw = fs.readFileSync(p, 'utf8').trim();
    return raw ? raw.split(/\r?\n/).filter(Boolean).slice(-limit).map((l) => { try { return JSON.parse(l); } catch { return { raw: l }; } }) : [];
  } catch { return []; }
};
const readJson = (p, fb) => { try { return JSON.parse(fs.readFileSync(p, 'utf8')); } catch { return fb; } };
const readText = (p) => { try { return fs.readFileSync(p, 'utf8'); } catch { return ''; } };

function getSnapshot() {
  const results = {};
  try {
    for (const f of fs.readdirSync(path.join(RESEARCH, 'results'))) {
      if (f.endsWith('.json')) results[f] = readJson(path.join(RESEARCH, 'results', f), {});
    }
  } catch {}
  let knowledge = [];
  try {
    knowledge = fs.readdirSync(path.join(RESEARCH, 'knowledge')).filter((f) => f.endsWith('.md'))
      .map((f) => ({ file: f, content: readText(path.join(RESEARCH, 'knowledge', f)) }));
  } catch {}
  const agents = {};
  try {
    for (const id of fs.readdirSync(path.join(RESEARCH, 'agents'))) {
      const p = path.join(RESEARCH, 'agents', id);
      if (!fs.statSync(p).isDirectory()) continue;
      agents[id] = {
        id,
        meta: readJson(path.join(p, 'status.json'), { status: 'idle', task: '' }),
        plan: readText(path.join(p, 'plan.md')),
        handoff: readText(path.join(p, 'handoff.md'))
      };
    }
  } catch {}
  return {
    ts: new Date().toISOString(),
    uptimeSec: Math.floor((Date.now() - START_MS) / 1000),
    stateMd: readText(path.join(RESEARCH, 'STATE.md')),
    hypotheses: readJson(path.join(RESEARCH, 'hypotheses.json'), []),
    ledger: readJsonl(path.join(RESEARCH, 'ledger.jsonl')),
    bus: readJsonl(path.join(RESEARCH, 'bus', 'messages.jsonl')),
    results,
    knowledge,
    agents
  };
}

const clients = new Set();
let lastSig = '';
function broadcastIfChanged() {
  const snap = getSnapshot();
  const sig = JSON.stringify([snap.ledger.length, snap.bus.length, snap.stateMd.length, snap.knowledge.length, Object.keys(snap.results).length, snap.agents, snap.hypotheses]);
  if (sig === lastSig) return;
  lastSig = sig;
  const payload = `event: snapshot\ndata: ${JSON.stringify(snap)}\n\n`;
  for (const res of clients) res.write(payload);
}
try { fs.watch(RESEARCH, { recursive: true }, () => broadcastIfChanged()); } catch {}
setInterval(broadcastIfChanged, 1000);

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];
  if (urlPath === '/api/events' || urlPath === '/events') {
    res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', 'Connection': 'keep-alive', 'Access-Control-Allow-Origin': '*' });
    res.write(`event: snapshot\ndata: ${JSON.stringify(getSnapshot())}\n\n`);
    clients.add(res);
    req.on('close', () => clients.delete(res));
    return;
  }
  if (urlPath === '/api/state') {
    res.writeHead(200, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
    res.end(JSON.stringify(getSnapshot()));
    return;
  }
  const rel = path.normalize(urlPath === '/' ? '/index.html' : urlPath).replace(/^(\.\.[/\\])+/, '');
  for (const base of [__dirname, PUBLIC_DIR]) {
    const fp = path.join(base, rel);
    if (fs.existsSync(fp) && fs.statSync(fp).isFile()) {
      res.writeHead(200, { 'Content-Type': MIME[path.extname(fp)] || 'application/octet-stream' });
      fs.createReadStream(fp).pipe(res);
      return;
    }
  }
  res.writeHead(404);
  res.end('Not found');
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`AEROVOX Observatory live at http://localhost:${PORT}`);
});
