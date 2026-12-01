/* Renders featured project cards from data.js, then pulls every repo live from the GitHub API. */
(() => {
  const LX = window.LX, esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));
  const tags = a => (a || []).map(t => `<span class="tag">${esc(t)}</span>`).join("");

  document.getElementById("featured").innerHTML = LX.projects.map(x => `
    <article class="pc feat">
      <h3>${esc(x.name)}</h3>
      <div class="meta"><span>${esc(x.lang)}</span>${x.stars != null ? `<span>★ ${x.stars}</span>` : ""}<span>${esc(x.badge)}</span>${x.by ? `<span>by ${esc(x.by)}</span>` : ""}</div>
      <p>${esc(x.desc)}</p>
      <div>${tags(x.tags)}</div>
      ${x.items ? `<div>${x.items.map(i => `<a class="tag" href="${x.url}/tree/main/${i}" target="_blank" rel="noopener">${esc(i)}</a>`).join(" ")}</div>` : ""}
      <div class="links"><a href="${x.url}" target="_blank" rel="noopener">view repo</a>${(x.extra || []).map(e => `<a href="${e[1]}" target="_blank" rel="noopener">${esc(e[0])}</a>`).join("")}</div>
    </article>`).join("");

  const box = document.getElementById("repos");
  fetch("https://api.github.com/users/LeftelfinX/repos?per_page=30&sort=updated")
    .then(r => { if (!r.ok) throw 0; return r.json(); })
    .then(list => {
      const feat = LX.projects.map(p => p.name.toLowerCase());
      const rest = list.filter(r => !feat.includes(r.name.toLowerCase()) && !r.fork);
      box.innerHTML = rest.length ? rest.map(r => `
        <article class="pc"><h3>${esc(r.name)}</h3>
        <div class="meta"><span>${esc(r.language || "-")}</span><span>★ ${r.stargazers_count}</span><span>updated ${new Date(r.pushed_at).toLocaleDateString()}</span></div>
        <p>${esc(r.description || "No description yet.")}</p>
        <div class="links"><a href="${esc(r.html_url)}" target="_blank" rel="noopener">view repo</a></div></article>`).join("")
        : `<p class="d">No other public repos yet. <a href="${LX.gh}?tab=repositories" target="_blank" rel="noopener">See all on GitHub</a>.</p>`;
    })
    .catch(() => { box.innerHTML = `<p class="d">GitHub API is unavailable right now. <a href="${LX.gh}?tab=repositories" target="_blank" rel="noopener">Browse repos on GitHub</a>.</p>`; });
})();
