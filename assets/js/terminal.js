/* Interactive terminal. Data comes from assets/js/data.js (window.LX). */
(() => {
  const $ = s => document.querySelector(s), LX = window.LX, N = LX.nodes;
  const out = $("#out"), inp = $("#in"), scr = $("#screen"), prow = $("#prow");
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const esc = s => String(s).replace(/[&<>]/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[m]));
  const nb = s => s.replace(/ /g, "&nbsp;");
  let busy = false, hist = [], hi = 0, host = "arch";
  const PS = () => `<span class="a">leftelfinx</span><span class="d">@</span><span class="c">${host}</span><span class="d">:~$</span>`;
  const p = (h = "", c = "") => { const d = document.createElement("div"); d.className = "l " + c; d.innerHTML = h; out.appendChild(d); scr.scrollTop = scr.scrollHeight; return d; };
  const cmd = (c, l) => `<a class="kk" data-c="${c}">${l || c}</a>`;
  const chips = list => p(`<div class="chips">${list.map(c => `<a data-c="${c}">${c}</a>`).join("")}</div>`);
  const bar = (v, w = 18) => { const f = Math.round(v / 100 * w); return `[${"█".repeat(f)}<span class="d">${"░".repeat(w - f)}</span>]`; };
  const link = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t || u}</a>`;
  async function type(t, c = "", d = 10) { const e = p("", c); for (const ch of t) { e.textContent += ch; await sleep(d); } return e; }

  const C = {
    help() {
      p('<span class="c b">commands</span>');
      [["about", "who I am"], ["network", "the homelab map + topology"], ["ssh &lt;node&gt;", "gateway ap cici miao lixia adreno muxi switch"], ["htop", "live view of the lab"], ["ls / open &lt;name&gt;", "projects"], ["gpu", "gpu-unlock on the RTX 3090 (links)"], ["stack", "services I self-host"], ["skills", "tools and languages"], ["repos", "live repos from the GitHub API"], ["neofetch", "system card"], ["contact", "reach me"], ["theme &lt;name&gt;", "sakura pink yellow lavender"], ["matrix · clear", ""]]
        .forEach(([a, b]) => p(`  <span class="a">${nb(a.padEnd(22))}</span><span class="d">${b}</span>`));
      p('<span class="d">Tab autocompletes, ↑/↓ history. Blue text is clickable. Click devices on the map to ssh.</span>');
    },
    about() {
      p(`<div class="card"><span class="a b">LeftelfinX</span> <span class="d">// Taiwan // meow 🐈</span><br>Computer enthusiast and self-hosting geek. Arch Linux daily driver for almost <span class="w">2 years</span>. Tinkering with Linux, servers and open source. I run Proxmox, TrueNAS, Docker, local AI models and an OpenWrt mesh at home, built from old gaming PC parts.<br><span class="d">motto: Life is the name of being blessed.</span></div>`);
      chips(["network", "ls", "gpu", "stack"]);
    },
    whoami() { p("leftelfinx (groups: arch, docker, proxmox, truenas, openwrt, cats)"); },
    neofetch() {
      const art = ["    /\\    ", "   /  \\   ", "  /    \\  ", " /  ,,  \\ ", "/  |  |  \\", "/_-''''-_\\"];
      const i = ["<b class='a'>leftelfinx</b>@<b class='a'>homelab</b>", "------------------", "<span class='c'>OS</span>: Arch Linux (btw)", "<span class='c'>Nodes</span>: 3 PCs + laptop + 2 routers", "<span class='c'>Hypervisor</span>: Proxmox (ADRENO)", "<span class='c'>NAS</span>: TrueNAS (MUXI)", "<span class='c'>AI</span>: Ollama + Open WebUI", "<span class='c'>GPU max</span>: RTX 3090 24 GB", "<span class='c'>Mesh</span>: 2x Jio 6811 OpenWrt AX6000", "<span class='c'>Phone</span>: Miao 🐈", "<span class='c'>Next</span>: OPNsense"];
      p("<pre>" + i.map((x, k) => `<span class="c">${nb((art[k] || "").padEnd(11))}</span>  ${x}`).join("\n") + "</pre>");
    },
    network() {
      p('<span class="c b">// topology</span>');
      p(`<pre class="d">  Internet
     │
 [Jio 6811 · gateway] ~~~~ mesh backhaul ~~~~ [Jio 6811 · AP] ))) CICI, Miao, phones
     │
 [gigabit switch]  (upgrade planned)
  ├── ADRENO   Proxmox
  ├── MUXI     TrueNAS
  └── LIXIA    workstation + AI

 planned: OPNsense as the gateway</pre>`);
      p("connect: " + Object.keys(N).map(n => cmd("ssh " + n)).join(" "));
    },
    async ssh(a) {
      const id = (a[0] || "").toLowerCase(), n = N[id];
      if (!n) return p(`usage: ssh &lt;${Object.keys(N).join("|")}&gt;`, "a");
      await type(`ssh leftelfinx@${n.n.toLowerCase()}.lan`, "d", 8);
      for (const t of ["resolving host...", "exchanging keys  ▓▓▓▓▓▓▓▓░░", "fingerprint ED25519 ... ok", "authenticated."]) { p(t, "d"); await sleep(220); }
      host = n.n.toLowerCase(); window.LXNet && LXNet.focus(id);
      const row = (k, v) => v && v !== "-" ? `<span class="c">${k.padEnd(9)}</span> ${v}<br>` : "";
      p(`<div class="card"><span class="a b">${n.n}</span> <span class="d">// ${n.role}</span><br>${row("hardware", n.hw)}${row("cpu", n.cpu)}${row("memory", n.ram)}${row("gpu", n.gpu)}${row("storage", n.disk)}${row("os", n.os)}<span class="c">running</span>   ${n.runs.join(" · ")}<br><span class="w">motd:</span> ${n.motd}</div>`);
      if (id === "lixia") p("see " + cmd("gpu") + " for the RTX 3090 unlock script.");
      p('type <span class="c">exit</span> to log out.');
    },
    exit() { if (host === "arch") return p("logout: not in a remote session.", "d"); p(`Connection to ${host}.lan closed.`, "d"); host = "arch"; window.LXNet && LXNet.focus(""); },
    async htop() {
      const k = ["cici", "lixia", "adreno", "muxi"], st = { cici: [25, 40], lixia: [35, 70], adreno: [15, 55], muxi: [8, 45] };
      const el = p(""); p('<span class="d">live for 10s... press any key or click to stop</span>');
      let stop = false; const h = () => stop = true; addEventListener("keydown", h, { once: true }); scr.addEventListener("click", h, { once: true });
      for (let i = 0; i < 25 && !stop; i++) {
        let s = '<pre><span class="c b">NODE     CPU                    MEM</span>\n';
        k.forEach(x => { const [c, m] = st[x]; st[x] = [Math.max(2, Math.min(98, c + Math.random() * 28 - 14)), Math.max(10, Math.min(92, m + Math.random() * 6 - 3))]; s += `${N[x].n.padEnd(8)} ${bar(st[x][0])} ${String(Math.round(st[x][0])).padStart(2)}%  ${bar(st[x][1], 8)}\n`; });
        s += `\n<span class="d">NODE    PROCESS               STATE</span>\n<span class="w">LIXIA </span>  ollama (RTX 3090)      R\n<span class="w">ADRENO</span>  pve / proxmox          S\n<span class="w">MUXI  </span>  jellyfin · qbittorrent S\n<span class="w">MUXI  </span>  handbrake jobs         <span class="a">encoding</span>\n<span class="w">GW    </span>  openwrt mesh           S</pre>`;
        el.innerHTML = s; scr.scrollTop = scr.scrollHeight; await sleep(400);
      }
      removeEventListener("keydown", h); p("htop: detached.", "d");
    },
    ls() { p('<span class="d">featured (open &lt;name&gt;):</span>'); LX.projects.forEach(x => p(`drwxr-xr-x  <span class="d">${nb(x.lang.padEnd(18))}</span> ${cmd("open " + x.id, x.name + "/")}`)); p('<span class="d">everything:</span> ' + cmd("repos")); },
    open(a) {
      const x = LX.projects.find(z => z.id === (a[0] || "").toLowerCase().replace("/", ""));
      if (!x) return p(`open: no such project. try ${cmd("ls")}`, "a");
      p(`<div class="card"><span class="a b">${x.name}</span> <span class="d">[${x.lang}]${x.by ? " by " + x.by : ""}</span><br>${x.desc}<br>${x.items ? '<span class="c">contains:</span> ' + x.items.join(", ") + "<br>" : ""}${link(x.url)}</div>`);
    },
    gpu() {
      p(`<div class="card"><span class="a b">gpu-unlock</span> <span class="d">// on LIXIA's RTX 3090 Turbo (by Zagitta, third party)</span><br>Removes the half-rate cap on FP16/BF16/TF32 tensor math for GeForce 30-series, applied at boot before the NVIDIA driver loads. Handy for Ollama and other local AI workloads.<br><br><span class="c">repo</span>      ${link("https://github.com/Zagitta/gpu-unlock")}<br><span class="c">reports</span>   ${link("https://github.com/Zagitta/gpu-unlock/issues", "compatibility + benchmarks")}<br><span class="c">windows</span>   ${link("https://github.com/impacifist/Windows-GPU-UNLOCK", "community port")}<br><br><span class="d">install, per its README:</span><br>git clone https://github.com/Zagitta/gpu-unlock<br>cd gpu-unlock &amp;&amp; make install<br><span class="d"># then add to the kernel cmdline:</span> gpu_unlock.targets=all<br><span class="w">kernel-level tool: read the README, use at your own risk.</span></div>`);
    },
    stack() {
      p('<span class="c b">// self-hosted</span>');
      [["LIXIA", "Open WebUI x Ollama (Docker CT, RDNA2 + RTX 3090)"], ["MUXI", "Jellyfin · qBittorrent · HandBrake (+ WebGUI)"], ["ADRENO", "Proxmox VE · Pi-hole · Portainer · Prometheus x Grafana · Watchtower"], ["GW/AP", "OpenWrt multi-AP mesh on 2x Jio 6811 (AX6000)"]].forEach(([a, b]) => p(`  <span class="a">${nb(a.padEnd(8))}</span> ${b}`));
      p('<span class="d">compose files:</span> ' + link(LX.projects[1].url));
    },
    skills() {
      const L = { "Arch Linux": 95, "Ubuntu Server": 80, "Proxmox": 85, "TrueNAS": 85, "Docker": 85, "OpenWrt": 70, "Bash": 92, "Python": 70, "C": 55, "Java": 50, "VS Code": 90, "Obsidian": 85 };
      Object.keys(L).forEach(k => p(`  ${nb(k.padEnd(14))} ${bar(L[k], 16)}`));
      p('<span class="d">also: 3D printing, Raspberry Pi, custom hardware, audiophile gear</span>');
    },
    async repos() {
      const l = p("GET api.github.com/users/LeftelfinX/repos ...", "d");
      try { const r = await fetch("https://api.github.com/users/LeftelfinX/repos?per_page=30&sort=updated"); if (!r.ok) throw 0; const j = await r.json(); l.textContent = `200 OK  ${j.length} repos`;
        j.forEach(x => p(`<span class="w">★${String(x.stargazers_count).padEnd(3)}</span> <span class="d">${nb((x.language || "-").padEnd(7))}</span> ${link(x.html_url, esc(x.name))} <span class="d">${esc(x.description || "")}</span>`));
      } catch (e) { l.textContent = "offline or rate limited. cached:"; C.ls(); }
    },
    contact() { p(`<div class="card"><span class="c">github</span>  ${link(LX.gh)}<br><span class="c">email</span>   <a href="mailto:${LX.email}">${LX.email}</a><br><span class="c">reddit</span>  ${link(LX.reddit, "u/LeftelfinX")}</div>`); },
    theme(a) {
      const x = TH[(a[0] || "").toLowerCase()]; if (!x) return p("themes: " + Object.keys(TH).map(k => cmd("theme " + k)).join(" "));
      ["--fg", "--ac", "--cy", "--dim"].forEach((v, i) => document.documentElement.style.setProperty(v, x[i]));
      try { localStorage.setItem("lx-theme2", a[0]); } catch (e) {} p("theme applied.", "d");
    },
    matrix() {
      const cv = $("#mx"), cx = cv.getContext("2d"); cv.style.display = "block"; cv.width = innerWidth; cv.height = innerHeight;
      const y = Array(Math.floor(cv.width / 16)).fill(0), fg = getComputedStyle(document.documentElement).getPropertyValue("--fg");
      const iv = setInterval(() => { cx.fillStyle = "rgba(0,0,0,.08)"; cx.fillRect(0, 0, cv.width, cv.height); cx.fillStyle = fg; cx.font = "15px monospace";
        y.forEach((v, i) => { cx.fillText(String.fromCharCode(0x30A0 + Math.random() * 96), i * 16, v * 16); y[i] = v * 16 > cv.height && Math.random() > .975 ? 0 : v + 1; }); }, 40);
      const end = () => { clearInterval(iv); cv.style.display = "none"; removeEventListener("keydown", end); removeEventListener("click", end); };
      setTimeout(() => { addEventListener("keydown", end); addEventListener("click", end); }, 300); p("any key to exit.", "d");
    },
    meow() { p('<pre class="a"> /\\_/\\\n( o.o )  meow.\n > ^ <</pre>'); },
    sudo() { p("leftelfinx is not in the sudoers file. This incident will be reported to the cat.", "a"); },
    history() { hist.forEach((h, i) => p(`${String(i + 1).padStart(3)}  ${esc(h)}`, "d")); },
    clear() { out.innerHTML = ""; }
  };
  const TH = { sakura: ["#cdb4ff", "#ff4fb8", "#f6ff4a", "#8b6fc9"], pink: ["#ff7ad9", "#f6ff4a", "#cdb4ff", "#a23a85"], yellow: ["#f6ff4a", "#ff4fb8", "#cdb4ff", "#8a8f1e"], lavender: ["#b79cff", "#ff4fb8", "#f6ff4a", "#6a52b0"] };
  const ALIAS = { net: "network", projects: "ls", setup: "network", "gpu-unlock": "gpu", docker: "stack" };
  const NAMES = Object.keys(C);

  async function run(line) {
    line = line.trim(); if (!line) return;
    hist.push(line); hi = hist.length;
    if (line !== "clear") p(`${PS()} ${esc(line)}`);
    const [c0, ...a] = line.split(/\s+/), c = ALIAS[c0.toLowerCase()] || c0.toLowerCase();
    busy = true; prow.style.display = "none";
    try { if (C[c]) await C[c](a); else p(`bash: ${esc(c0)}: command not found. try ${cmd("help")}`, "a"); } catch (e) { p("error: " + esc(e), "a"); }
    busy = false; $("#ps").innerHTML = PS(); prow.style.display = "flex"; scr.scrollTop = scr.scrollHeight;
  }
  window.LXTerm = { run: l => { if (!busy) run(l); } };

  inp.addEventListener("keydown", e => {
    if (e.key === "Enter") { const v = inp.value; inp.value = ""; run(v); }
    else if (e.key === "ArrowUp") { e.preventDefault(); if (hi > 0) inp.value = hist[--hi]; }
    else if (e.key === "ArrowDown") { e.preventDefault(); inp.value = hi < hist.length - 1 ? hist[++hi] : (hi = hist.length, ""); }
    else if (e.key === "Tab") { e.preventDefault(); const [c, x] = inp.value.trimStart().split(/\s+/); const parts = inp.value.trimStart().split(/\s+/);
      if (parts.length < 2) { const m = NAMES.filter(n => n.startsWith(c || "")); if (m.length === 1) inp.value = m[0] + " "; else if (m.length > 1) p(m.join("  "), "d"); }
      else { const pool = c === "ssh" ? Object.keys(N) : c === "open" ? LX.projects.map(z => z.id) : c === "theme" ? ["green", "magenta", "amber", "cyan"] : []; const m = pool.filter(k => k.startsWith(x || "")); if (m.length === 1) inp.value = c + " " + m[0]; } }
  });
  document.addEventListener("click", e => { const t = e.target.closest("[data-c]"); if (t && !busy) { run(t.dataset.c); return; } if (e.target.closest("#screen") && !getSelection().toString()) inp.focus(); });

  (async () => {
    try { const t = localStorage.getItem("lx-theme2"); if (t && TH[t]) C.theme([t]); } catch (e) {}
    p('<span class="d">[  OK  ] mesh up · 3 PCs on the gigabit switch · 2 Jio routers online</span>');
    p('Welcome. Poke around, or type <span class="c">help</span>. Try <span class="c">ssh lixia</span>.');
    chips(["about", "network", "ssh lixia", "htop", "ls", "gpu", "stack", "neofetch", "contact"]);
    $("#ps").innerHTML = PS();
  })();
})();
