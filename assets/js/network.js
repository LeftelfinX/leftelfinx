/* Builds the animated wires/pulses inside the inline SVG and wires up clicks. */
(() => {
  const NS = "http://www.w3.org/2000/svg", $ = id => document.getElementById(id);
  const el = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); parent.appendChild(e); return e; };

  // Wired links (gigabit). Light pulses travel along each one.
  const WIRED = [
    { d: "M155,128 V136", s: 1.2 },
    { d: "M120,166 V184", s: 1.0 },
    { d: "M205,166 V176 H260 V349 H250", s: 2.6 },
    { d: "M250,145 H300 V465 H535 V380", s: 3.6 }
  ];
  const wires = $("wires");
  WIRED.forEach((w, i) => {
    el("path", { class: "wire", d: w.d }, wires);
    [0, 1].forEach(j => { const p = el("path", { class: "lt", d: w.d, pathLength: 100 }, wires);
      p.style.setProperty("--s", w.s + "s"); p.style.animationDelay = (-j * w.s / 2) + "s"; if (i % 2) p.style.animationDirection = "reverse"; });
  });

  // Wireless: mesh backhaul (gateway -> AP) and Wi-Fi to clients (CICI, Miao, other phones).
  const AP = [775, 232];
  const CLIENTS = [[680, 350], [782, 336], [855, 300], [900, 352], [862, 404]];
  const pulses = $("pulses");
  const mesh = "M226,42 Q480,-6 729,146";
  el("path", { class: "wl mesh", d: mesh }, pulses);
  CLIENTS.forEach(c => el("path", { class: "wl", d: `M${AP[0]},${AP[1]} L${c[0]},${c[1]}` }, pulses));

  const dot = (d, dur, begin, col) => { const c = el("circle", { r: 3.2, class: "dot" }, pulses); if (col) c.style.fill = col;
    el("animateMotion", { dur: dur + "s", begin: begin + "s", repeatCount: "indefinite", path: d }, c); };
  dot(mesh, 2.4, 0, "var(--fg)"); dot(mesh, 2.4, 1.2, "var(--fg)");
  CLIENTS.forEach((c, i) => { const d = `M${AP[0]},${AP[1]} L${c[0]},${c[1]}`; dot(d, 1.6 + i * .25, i * .3, i === 1 ? "var(--cy)" : null); });

  // Radio rings from the AP and from the gateway antenna.
  [0, 1, 2].forEach(i => { const r = el("circle", { class: "ring", cx: 775, cy: 192, r: 130 }, pulses); r.style.animationDelay = i + "s"; });
  [0, 1].forEach(i => { const r = el("circle", { class: "ring mesh", cx: 226, cy: 42, r: 55 }, pulses); r.style.animationDelay = (i * 1.5) + "s"; });

  // Click a device -> ssh into it in the terminal.
  document.querySelectorAll("#map .dev").forEach(g => g.addEventListener("click", () => {
    window.LXTerm && window.LXTerm.run("ssh " + g.dataset.node);
    document.getElementById("term").scrollIntoView({ behavior: "smooth", block: "center" });
  }));
  window.LXNet = { focus(id) { document.querySelectorAll("#map .dev").forEach(g => g.classList.toggle("on", g.dataset.node === id)); } };
})();
