// 0xdark: each local Claude Code agent's model, read from its session transcript.
// terminal -> foreground pid -> ~/.claude/sessions/<pid>.json -> transcript tail -> last assistant "model".
import { agents, hc, exec, readTextFile, home } from "herdr";

// "claude-opus-5-5" -> "Opus 5.5"; anything else as written.
function modelName(id) {
  const m = /^claude-([a-z]+)-(\d+)-(\d+)/.exec(id ?? "");
  return m ? `${m[1][0].toUpperCase()}${m[1].slice(1)} ${m[2]}.${m[3]}` : id || null;
}

async function modelOf(address) {
  const got = await hc(["get", address, "--json"]);
  const pid = JSON.parse(got.stdout)?.foreground?.pid;
  if (!pid) return null;
  const session = JSON.parse(await readTextFile(`${home()}/.claude/sessions/${pid}.json`) ?? "null");
  if (!session?.sessionId || !session.cwd) return null;
  const slug = session.cwd.replace(/[^A-Za-z0-9]/g, "-");
  const tail = await exec("tail", ["-c", "262144", `${home()}/.claude/projects/${slug}/${session.sessionId}.jsonl`]);
  if (tail.code !== 0) return null;
  const lines = tail.stdout.split("\n");
  for (let i = lines.length - 1; i > 0; i--) {   // line 0 may be cut mid-way
    if (!lines[i].includes('"model"')) continue;
    try {
      const entry = JSON.parse(lines[i]);
      if (entry.type === "assistant" && entry.message?.model) return modelName(entry.message.model);
    } catch {}
  }
  return null;
}

export class Models {
  constructor() { this.map = new Map(); }

  get(address) { return this.map.get(address) ?? null; }

  // Poll local Claude Code agents; redraw only when a model changes.
  poll(cx) {
    if (this.polling) return;
    this.polling = true;
    cx.spawn(async cx => {
      let changed = false;
      try {
        const live = new Set();
        for (const a of agents()) {
          live.add(a.address);
          if (a.address.includes("/") || a.app !== "claude-code") continue;
          const model = await modelOf(a.address).catch(() => null);
          if (model && model !== this.map.get(a.address)) { this.map.set(a.address, model); changed = true; }
        }
        for (const address of this.map.keys()) if (!live.has(address)) { this.map.delete(address); changed = true; }
      } finally { this.polling = false; }
      if (changed) cx.notify();
    });
  }
}
