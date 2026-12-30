{
  document.documentElement.classList.add("js");

  // Mobile menu
  const menu = document.getElementById("menu");
  const nav = document.getElementById("nav");
  const setMenu = (open) => {
    nav.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", String(open));
    menu.textContent = open ? "Close" : "Menu";
  };
  menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); menu.focus(); }
  });

  // Team cards, built from team.js
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  };
  const initials = (name) => name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();

  for (const p of TEAM) {
    const card = el("article", "person");
    const fallback = () => {
      const d = el("div", "pic", initials(p.name));
      d.setAttribute("aria-hidden", "true");
      return d;
    };
    if (p.photo) {
      const img = el("img", "pic");
      img.alt = p.name;
      img.addEventListener("error", () => img.replaceWith(fallback()));
      img.src = p.photo;
      card.append(img);
    } else {
      card.append(fallback());
    }
    const txt = el("div", "txt");
    txt.append(el("h3", "", p.name), el("p", "role", p.role));
    if (p.bio) txt.append(el("p", "bio", p.bio));
    if (p.skills?.length) {
      const ul = el("ul");
      for (const s of p.skills) ul.append(el("li", "", s));
      txt.append(ul);
    }
    const go = el("p", "go");
    for (const [label, url] of [["LinkedIn", p.linkedin], ["Website", p.website]]) {
      if (!url) continue;
      const a = el("a", "", label);
      a.href = url;
      a.setAttribute("aria-label", `${label}, ${p.name}`);
      go.append(a);
    }
    if (go.children.length) txt.append(go);
    card.append(txt);
    document.getElementById("people").append(card);
  }

  // Copy email
  const copy = document.getElementById("copy");
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("milossreckovic37@gmail.com");
      copy.textContent = "Copied";
    } catch {
      copy.textContent = "Select the address to copy";
    }
    setTimeout(() => { copy.textContent = "Copy email"; }, 2000);
  });
}
