// ===== CONFIGURACION: cambia aqui tus enlaces y el menu =====
const ENLACES = {
  patreon: "https://www.patreon.com/TU_USUARIO",   // <-- PON TU PATREON
  spotify: "https://open.spotify.com/artist/0JSqUwraKqIyzMaU74Rodd",
  youtube: "https://www.youtube.com/@ConstructiveBrainwave",
  instagram: "https://www.instagram.com/constructivebrainwave/",
  tiktok: "https://www.tiktok.com/@constructivebrainwave",
  facebook: "https://www.facebook.com/constructive.brainwave"
};
const MENU = [
  ["index.html","Home"], ["guided-meditations.html","Guided Meditations"],
  ["sound-experiences.html","Sound Experiences"], ["membership.html","Membership"],
  ["qa.html","Q&A"], ["blog.html","Blog"]
];
// ===== No es necesario editar lo que sigue =====
const header = `<header><a class="brand" href="index.html"><img class="logo" src="assets/logo.png" alt="" onerror="this.remove()">Constructive Brainwave</a>
<button aria-label="Menu" onclick="document.querySelector('nav').classList.toggle('open')">☰</button>
<nav>${MENU.map(([u,t]) => `<a href="${u}">${t}</a>`).join("")}<a class="btn small" data-link="patreon" href="#">Join</a></nav></header>`;
const footer = `<footer><h2>Connect with us</h2><div class="row">${["spotify","youtube","instagram","tiktok","facebook","patreon"].map(k => `<a class="chip" data-link="${k}" href="#">${k[0].toUpperCase()+k.slice(1)}</a>`).join("")}</div><p>© ${new Date().getFullYear()} Constructive Brainwave</p></footer>`;
document.body.insertAdjacentHTML("afterbegin", header);
document.body.insertAdjacentHTML("beforeend", footer);
document.querySelectorAll("[data-link]").forEach(a => { a.href = ENLACES[a.dataset.link]; a.target = "_blank"; a.rel = "noopener"; });

// Botones "Copiar codigo" (solo en el catalogo, con el sitio publicado)
if (location.pathname.includes("catalogo")) fetch(location.href).then(r => r.text()).then(src => {
  const bloques = src.match(/<!-- =+ INICIO:[\s\S]*?<!-- =+ FIN:.*?-->/g) || [];
  document.querySelectorAll("main > section").forEach((s, i) => {
    const b = document.createElement("button");
    const nombre = bloques[i].match(/INICIO: (.*?) =/)[1];
    b.className = "copy"; b.textContent = "Copiar código: " + nombre;
    b.onclick = () => navigator.clipboard.writeText(bloques[i]).then(() => b.textContent = "Copiado ✓ " + nombre);
    s.before(b);
  });
});
