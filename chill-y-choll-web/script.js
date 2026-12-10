"use strict";

/* =====================================================================
   CHILL Y CHOLL · SCRIPT PRINCIPAL
   =====================================================================
   Aquí están las 3 cosas que más vais a tocar:

     1) CONFIG      → correo y enlaces a vuestras redes
     2) MANIFIESTO  → los principios del manifiesto
     3) EPISODIOS   → la lista de episodios (para añadir uno, copia un bloque)

   Todo lo que hay MÁS ABAJO de la línea "NO HACE FALTA TOCAR NADA DE AQUÍ
   PARA ABAJO" es el motor de la web. Podéis dejarlo como está.

   Reglas básicas al editar:
   - Los textos van entre comillas "así".
   - Cada elemento de una lista termina con una coma ,
   - Si quieres usar comillas dentro de un texto, usa ' (comilla simple)
     o escribe \" (barra + comilla).
   ===================================================================== */


/* =====================================================================
   1) DATOS GENERALES · EDITA los enlaces con los vuestros
   ===================================================================== */
const CONFIG = {
  // Correo al que llegan los mensajes del formulario de contacto
  correo: "tu-correo@ejemplo.com",

  // Redes (copia la dirección completa desde el navegador)
  youtube: "https://www.youtube.com/@TU_CANAL",
  spotify: "https://open.spotify.com/show/TU_PROGRAMA",
  instagram: "https://www.instagram.com/TU_USUARIO",
  instagramUsuario: "@tu_usuario",

  // OPCIONAL: formulario sin abrir el correo.
  // 1. Crea una cuenta gratis en https://formspree.io y un formulario nuevo.
  // 2. Pega aquí la dirección que te dan, algo como "https://formspree.io/f/abcdwxyz".
  // Si lo dejas vacío (""), el botón Enviar abre el programa de correo del visitante.
  formularioUrl: ""
};


/* =====================================================================
   2) MANIFIESTO · EDITA los principios
   Se usa en la página Manifiesto (todos) y en el Inicio (solo los 3 primeros títulos).
   ===================================================================== */
const MANIFIESTO = [
  {
    titulo: "Conversar, no interrogar.",
    texto: "Venimos con curiosidad, no a sacar confesiones ni a montar polémicas a costa de nadie."
  },
  {
    titulo: "Preparados, pero sin guion rígido.",
    texto: "Investigamos a cada invitado y llevamos una escaleta flexible. Improvisar desde el desconocimiento no mola."
  },
  {
    titulo: "Tu comodidad, primero.",
    texto: "Antes de grabar nos tomamos un café y acordamos qué temas sí y cuáles no. El sofá es un espacio seguro."
  },
  {
    titulo: "Dar foco a la escena de aquí.",
    texto: "Queremos visibilizar el talento creativo y emergente de Valencia, sin postureo."
  },
  {
    titulo: "Reírnos también de nosotros.",
    texto: "Humor, ironía y un caos más o menos controlado."
  }
];


/* =====================================================================
   3) EPISODIOS · AQUÍ SE AÑADEN Y EDITAN LOS CAPÍTULOS
   =====================================================================

   CÓMO AÑADIR UN EPISODIO NUEVO
   1. Copia un bloque entero, desde la llave { hasta la llave }, (con su coma).
   2. Pégalo justo debajo, antes del corchete final ] de la lista.
   3. Cambia el "id" (debe ser único, sin espacios ni tildes: "ep-07") y los textos.
   4. Pega el enlace de YouTube en "youtube" y el de Spotify en "spotify".
      Sirven los enlaces normales, tal como los copias del navegador:
        YouTube → https://www.youtube.com/watch?v=XXXXXXXXXXX  (o youtu.be/..., o /shorts/...)
        Spotify → https://open.spotify.com/episode/XXXXXXXXXXXXXXXX
      Si todavía no hay enlace, déjalo vacío "" y saldrá como "Próximamente".
   5. Sube la foto a la carpeta images/ con el nombre que pongas en "foto".

   CAMPOS (los marcados con * son opcionales; si no los usas, bórralos o déjalos vacíos)
     id           identificador único. Aparece en la dirección: #/episodio/ep-01
     tipo         "intro", "invitado" o "cierre"
     numero       etiqueta corta: "Ep. 01"
     titulo       título del episodio
     invitado     nombre de la persona invitada
     disciplina   a qué se dedica (DJ, fotógrafa...)
     fecha        "12 de enero de 2027" o "Próximamente"
     duracion *   "58 min"
     resumen      frase corta para tarjetas y para la entradilla
     descripcion* texto largo de la ficha del episodio
     temas *      lista de temas entre corchetes
     capitulos *  lista de {tiempo, texto} para el minutado
     bio *        biografía corta del invitado
     enlaces *    lista de {texto, url} con las redes o proyectos del invitado
     foto         foto del invitado (images/ep-01.jpg)
     galeria *    lista de fotos extra del episodio
     youtube      enlace del vídeo (o "")
     spotify      enlace del audio (o "")

   El ORDEN de la lista es el orden en que salen en la web.
   El "último episodio" del Inicio es el último de la lista que tenga enlace de vídeo o audio.
   ===================================================================== */
const EPISODIOS = [

  /* ---------- INTRO (se publica antes de la temporada) ---------- */
  {
    id: "intro",
    tipo: "intro",
    numero: "INTRO",
    titulo: "INTRO: quiénes somos y qué venimos a hacer",
    invitado: "Kim y Aaron",
    disciplina: "Presentación del videopodcast",
    fecha: "Próximamente",
    duracion: "30 min aprox.",
    resumen: "Nos presentamos, explicamos nuestra relación, el significado del nombre y qué queremos hacer con el proyecto.",
    foto: "images/ep-intro.jpg",
    youtube: "",
    spotify: ""
  },

  /* ---------- EPISODIO 01 (ejemplo completo con todos los campos) ---------- */
  {
    id: "ep-01",
    tipo: "invitado",
    numero: "Ep. 01",
    titulo: "Título del episodio 1",
    invitado: "Nombre del invitado/a 1",
    disciplina: "DJ, fotógrafa, diseñador...",
    fecha: "Próximamente",
    duracion: "60 min",
    resumen: "Una frase corta que cuente de qué va la conversación y por qué merece la pena.",
    descripcion: "Descripción más larga del episodio: temas que salen, anécdotas, referencias. Sirve también para YouTube y Spotify.",
    temas: ["Tema 1", "Tema 2", "Tema 3"],
    capitulos: [
      { tiempo: "00:00", texto: "Presentación del invitado/a" },
      { tiempo: "10:00", texto: "Trabajo y procesos" },
      { tiempo: "30:00", texto: "Referentes y opiniones" },
      { tiempo: "45:00", texto: "Anécdotas y cierre" }
    ],
    bio: "Biografía corta del invitado/a en tres líneas.",
    enlaces: [
      { texto: "Instagram", url: "https://www.instagram.com/" },
      { texto: "Web o portfolio", url: "https://www.ejemplo.com/" }
    ],
    foto: "images/ep-01.jpg",
    galeria: ["images/ep-01-galeria-1.jpg", "images/ep-01-galeria-2.jpg", "images/ep-01-galeria-3.jpg"],
    youtube: "",   // ejemplo: "https://www.youtube.com/watch?v=XXXXXXXXXXX"
    spotify: ""    // ejemplo: "https://open.spotify.com/episode/XXXXXXXXXXXXXXXX"
  },

  /* ---------- EPISODIOS 02 a 06 (versión mínima; añade los campos opcionales cuando quieras) ---------- */
  {
    id: "ep-02", tipo: "invitado", numero: "Ep. 02",
    titulo: "Título del episodio 2",
    invitado: "Nombre del invitado/a 2", disciplina: "Disciplina",
    fecha: "Próximamente",
    resumen: "Frase corta sobre el episodio.",
    foto: "images/ep-02.jpg", youtube: "", spotify: ""
  },
  {
    id: "ep-03", tipo: "invitado", numero: "Ep. 03",
    titulo: "Título del episodio 3",
    invitado: "Nombre del invitado/a 3", disciplina: "Disciplina",
    fecha: "Próximamente",
    resumen: "Frase corta sobre el episodio.",
    foto: "images/ep-03.jpg", youtube: "", spotify: ""
  },
  {
    id: "ep-04", tipo: "invitado", numero: "Ep. 04",
    titulo: "Título del episodio 4",
    invitado: "Nombre del invitado/a 4", disciplina: "Disciplina",
    fecha: "Próximamente",
    resumen: "Frase corta sobre el episodio.",
    foto: "images/ep-04.jpg", youtube: "", spotify: ""
  },
  {
    id: "ep-05", tipo: "invitado", numero: "Ep. 05",
    titulo: "Título del episodio 5",
    invitado: "Nombre del invitado/a 5", disciplina: "Disciplina",
    fecha: "Próximamente",
    resumen: "Frase corta sobre el episodio.",
    foto: "images/ep-05.jpg", youtube: "", spotify: ""
  },
  {
    id: "ep-06", tipo: "invitado", numero: "Ep. 06",
    titulo: "Título del episodio 6",
    invitado: "Nombre del invitado/a 6", disciplina: "Disciplina",
    fecha: "Próximamente",
    resumen: "Frase corta sobre el episodio.",
    foto: "images/ep-06.jpg", youtube: "", spotify: ""
  },

  /* ---------- EPISODIO DE CIERRE (solo Kim y Aaron) ---------- */
  {
    id: "cierre",
    tipo: "cierre",
    numero: "Cierre",
    titulo: "Cierre de temporada",
    invitado: "Kim y Aaron",
    disciplina: "Balance de la temporada",
    fecha: "Próximamente",
    resumen: "Comentamos lo ocurrido, recordamos momentos destacados y adelantamos qué viene después.",
    foto: "images/ep-cierre.jpg",
    youtube: "",
    spotify: ""
  }

  /* ↑ Para añadir un episodio, pega un bloque nuevo ANTES de este comentario
       (acuérdate de poner una coma , después del bloque anterior). */
];


/* =====================================================================
   ============ NO HACE FALTA TOCAR NADA DE AQUÍ PARA ABAJO ============
   =====================================================================
   A partir de aquí está el motor de la web: las páginas, las tarjetas,
   los reproductores, el menú del móvil y el formulario.
   ===================================================================== */

/* ---------- Utilidades ---------- */
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

// Convierte texto en texto seguro para insertarlo en HTML
function esc(texto) {
  return String(texto ?? "").replace(/[&<>"']/g, (c) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
  ));
}

// Solo permite enlaces http(s)
function urlSegura(url) {
  return /^https?:\/\//i.test(String(url || "")) ? url : "#";
}

// Saca el identificador de un enlace de YouTube (watch, youtu.be, embed, shorts, live)
function youtubeId(url) {
  const m = String(url || "").match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([A-Za-z0-9_-]{11})/
  );
  return m ? m[1] : "";
}

// Convierte un enlace de Spotify en su versión "embed" (reproductor)
function spotifyEmbed(url) {
  const m = String(url || "").match(
    /open\.spotify\.com\/(?:intl-[a-z]{2}\/)?(episode|show|track|playlist|album)\/([A-Za-z0-9]+)/
  );
  return m ? `https://open.spotify.com/embed/${m[1]}/${m[2]}` : "";
}

const estaPublicado = (ep) => Boolean(youtubeId(ep.youtube) || spotifyEmbed(ep.spotify));

// Imagen con recuadro de respaldo si el archivo todavía no existe
function imagen(src, alt, ratio, etiqueta) {
  return `<figure class="media" style="--ratio:${esc(ratio)}" data-label="${esc(etiqueta || src)}">` +
         `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy"></figure>`;
}

function metaEpisodio(ep) {
  return [ep.numero, ep.fecha, ep.duracion].filter(Boolean).map(esc).join(" · ");
}

/* ---------- Reproductores ---------- */
function videoHTML(ep) {
  const id = youtubeId(ep.youtube);
  if (id) {
    return `<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${id}" ` +
      `title="Vídeo: ${esc(ep.titulo)}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" ` +
      `allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div>`;
  }
  return `<div class="video video--empty">El vídeo estará disponible próximamente</div>`;
}

function spotifyHTML(ep) {
  const url = spotifyEmbed(ep.spotify);
  if (!url) return "";
  return `<div class="stack"><h2 class="h3">Escúchalo en Spotify</h2>` +
    `<iframe class="spotify" src="${url}" title="Spotify: ${esc(ep.titulo)}" loading="lazy" ` +
    `allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe></div>`;
}

/* ---------- Tarjetas de episodio ---------- */
function tarjetaEpisodio(ep) {
  return `<a class="card" href="#/episodio/${esc(ep.id)}">
    ${imagen(ep.foto, "Foto de " + ep.invitado, "1 / 1", "Foto: " + ep.foto)}
    <span class="meta">${esc(ep.numero)} · ${esc(ep.fecha)}</span>
    <span class="h3">${esc(ep.invitado)}</span>
    <span class="muted">${esc(ep.disciplina)}</span>
  </a>`;
}

function tarjetaMini(ep) {
  return `<a class="mini" href="#/episodio/${esc(ep.id)}">
    ${imagen(ep.foto, "Miniatura de " + ep.titulo, "16 / 9", "Foto: " + ep.foto)}
    <div>
      <span class="meta">${esc(ep.numero)} · ${esc(ep.fecha)}</span>
      <span class="h3">${esc(ep.titulo)}</span>
    </div>
  </a>`;
}

/* ---------- Bloques de la página de Inicio ---------- */
function pintarInicio() {
  // Último episodio (el último de la lista con enlace de vídeo o audio)
  const publicados = EPISODIOS.filter(estaPublicado);
  const ep = publicados[publicados.length - 1];
  const caja = $("#home-ultimo");
  if (ep) {
    caja.innerHTML = `
      <div>${videoHTML(ep)}</div>
      <div class="stack-lg">
        <div class="stack">
          <span class="meta">${metaEpisodio(ep)}</span>
          <h3 class="h3">${esc(ep.invitado)}</h3>
          <p class="p">${esc(ep.resumen)}</p>
        </div>
        <div class="actions">
          <a class="btn" href="#/episodio/${esc(ep.id)}">Ver episodio</a>
          <a class="btn btn--ghost" href="#" data-link="spotify">Spotify</a>
        </div>
      </div>`;
  } else {
    caja.innerHTML = `
      <div>${videoHTML({})}</div>
      <div class="stack-lg">
        <div class="stack">
          <span class="meta">Muy pronto</span>
          <h3 class="h3">Estamos preparando el primer episodio</h3>
          <p class="p">Síguenos en Instagram para enterarte de cuándo sale.</p>
        </div>
        <div class="actions"><a class="btn" href="#" data-link="instagram">Ir a Instagram</a></div>
      </div>`;
  }

  // Tarjetas de invitados + INTRO y cierre
  $("#home-temporada").innerHTML = EPISODIOS.filter((e) => e.tipo === "invitado").map(tarjetaEpisodio).join("");
  $("#home-extras").innerHTML = EPISODIOS.filter((e) => e.tipo !== "invitado").map(tarjetaMini).join("");

  // Manifiesto corto: los 3 primeros títulos
  $("#home-manifiesto").innerHTML = MANIFIESTO.slice(0, 3).map((m) => `<p>${esc(m.titulo)}</p>`).join("");

  // Instagram: images/insta-1.jpg ... insta-6.jpg
  let fotos = "";
  for (let i = 1; i <= 6; i++) {
    fotos += `<a href="#" data-link="instagram" aria-label="Ver la publicación ${i} en Instagram">` +
      imagen(`images/insta-${i}.jpg`, `Publicación ${i} de Instagram`, "1 / 1", `Foto: images/insta-${i}.jpg`) + `</a>`;
  }
  $("#home-instagram").innerHTML = fotos;
}

/* ---------- Página Episodios ---------- */
function pintarListaEpisodios() {
  $("#lista-episodios").innerHTML = EPISODIOS.map(tarjetaEpisodio).join("");
}

/* ---------- Página Manifiesto ---------- */
function pintarManifiesto() {
  $("#manifiesto-lista").innerHTML = MANIFIESTO.map((m, i) => `
    <div class="manifesto-item">
      <b>${String(i + 1).padStart(2, "0")}</b>
      <div><h2 class="h3">${esc(m.titulo)}</h2><p class="p">${esc(m.texto)}</p></div>
    </div>`).join("");
}

/* ---------- Página de un episodio ---------- */
function pintarEpisodio(id) {
  const caja = $("#episodio-detalle");
  const i = EPISODIOS.findIndex((e) => e.id === id);

  if (i < 0) {
    caja.innerHTML = `<div class="section"><div class="wrap stack-lg">
      <h1 class="h1">Episodio no encontrado</h1>
      <p class="lead">Ese episodio no existe o ha cambiado de dirección.</p>
      <div><a class="btn" href="#/episodios">Ver todos los episodios</a></div></div></div>`;
    return null;
  }

  const ep = EPISODIOS[i];
  const anterior = EPISODIOS[i - 1];
  const siguiente = EPISODIOS[i + 1];

  const botones = [
    youtubeId(ep.youtube) ? `<a class="btn" href="${esc(urlSegura(ep.youtube))}" target="_blank" rel="noopener">Ver en YouTube</a>` : "",
    spotifyEmbed(ep.spotify) ? `<a class="btn btn--ghost" href="${esc(urlSegura(ep.spotify))}" target="_blank" rel="noopener">Abrir en Spotify</a>` : "",
    `<button class="btn btn--ghost" type="button" data-share="${esc(ep.titulo)}">Compartir</button>`
  ].join("");

  const temas = (ep.temas && ep.temas.length)
    ? `<ul class="chips">${ep.temas.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : "";

  const capitulos = (ep.capitulos && ep.capitulos.length)
    ? `<div class="stack"><h2 class="h3">Capítulos</h2><ul class="timeline">${
        ep.capitulos.map((c) => `<li><b>${esc(c.tiempo)}</b><span>${esc(c.texto)}</span></li>`).join("")
      }</ul></div>` : "";

  const enlaces = (ep.enlaces && ep.enlaces.length)
    ? `<div class="links">${ep.enlaces.map((l) =>
        `<a href="${esc(urlSegura(l.url))}" target="_blank" rel="noopener"><span>${esc(l.texto)}</span><span>Abrir</span></a>`
      ).join("")}</div>` : "";

  const galeria = (ep.galeria && ep.galeria.length)
    ? `<section class="section"><div class="wrap stack-lg">
         <div class="stack"><span class="tag">Galería</span><h2 class="h2">Fotos del episodio</h2></div>
         <div class="grid grid--cards">${ep.galeria.map((f, n) =>
           imagen(f, `Foto ${n + 1} del episodio ${ep.numero}`, "4 / 3", "Foto: " + f)).join("")}</div>
       </div></section>` : "";

  const vecinos = [anterior, siguiente].filter(Boolean);
  const masEpisodios = vecinos.length
    ? `<section class="section"><div class="wrap stack-lg">
         <div class="stack"><span class="tag">Más episodios</span><h2 class="h2">Sigue en el sofá</h2></div>
         <div class="grid grid--duo">${vecinos.map(tarjetaMini).join("")}</div>
       </div></section>` : "";

  caja.innerHTML = `
    <div class="wrap crumbs">
      <p class="meta"><a href="#/">Inicio</a> / <a href="#/episodios">Episodios</a> / ${esc(ep.numero)}</p>
    </div>

    <section class="section" style="padding-top:24px">
      <div class="wrap">
        ${videoHTML(ep)}
        <div class="ep-head">
          <div class="stack">
            <span class="meta">${metaEpisodio(ep)}</span>
            <h1 class="h1">${esc(ep.titulo)}</h1>
          </div>
          <div class="actions">${botones}</div>
        </div>
      </div>
    </section>

    <section class="band section">
      <div class="wrap split split--2-1 split--top">
        <div class="stack-lg">
          <div class="stack">
            <span class="tag">Sobre este episodio</span>
            <p class="lead">${esc(ep.resumen)}</p>
            ${ep.descripcion ? `<p class="p">${esc(ep.descripcion)}</p>` : ""}
          </div>
          ${temas}
          ${capitulos}
          ${spotifyHTML(ep)}
        </div>
        <aside class="guest">
          <span class="tag">${ep.tipo === "invitado" ? "Invitado/a" : "Presentan"}</span>
          ${imagen(ep.foto, "Foto de " + ep.invitado, "4 / 5", "Foto: " + ep.foto)}
          <h2 class="h3">${esc(ep.invitado)}</h2>
          <span class="meta">${esc(ep.disciplina)}</span>
          ${ep.bio ? `<p class="p">${esc(ep.bio)}</p>` : ""}
          ${enlaces}
        </aside>
      </div>
    </section>

    ${galeria}

    <section class="band section" style="border-bottom:0">
      <div class="wrap stack-lg">
        <span class="tag">Créditos</span>
        <div class="credits">
          <div><span class="meta">Dirección y presentación</span><p class="p">Kim y Aaron</p></div>
          <div><span class="meta">Animación de cabecera</span><p class="p">Sophie</p></div>
          <div><span class="meta">Jingle</span><p class="p">Por definir</p></div>
          <div><span class="meta">Grabación y edición</span><p class="p">Por definir</p></div>
        </div>
      </div>
    </section>

    ${masEpisodios}`;

  return ep;
}

/* ---------- Enlaces y textos que salen de CONFIG ---------- */
function aplicarConfig() {
  // <a data-link="youtube"> → toma la dirección de CONFIG.youtube y se abre en otra pestaña
  $$("[data-link]").forEach((a) => {
    const url = CONFIG[a.dataset.link];
    if (url) {
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener";
    }
  });
  // <a data-mail> → mailto con el correo de CONFIG
  $$("[data-mail]").forEach((a) => { a.href = "mailto:" + CONFIG.correo; });
  // <span data-text="correo"> → escribe el valor de CONFIG
  $$("[data-text]").forEach((el) => { el.textContent = CONFIG[el.dataset.text] || el.textContent; });
}

/* ---------- Imágenes que faltan ---------- */
function marcarImagenVacia(img) {
  const marco = img.closest(".media");
  if (marco) marco.classList.add("is-empty");
}
// Si una imagen no carga (archivo inexistente), se muestra el recuadro gris con su nombre
document.addEventListener("error", (e) => {
  if (e.target && e.target.tagName === "IMG") marcarImagenVacia(e.target);
}, true);
function revisarImagenes() {
  $$(".media img").forEach((img) => {
    if (img.complete && img.naturalWidth === 0) marcarImagenVacia(img);
  });
}

/* ---------- Navegación entre páginas (sin recargar) ----------
   Direcciones:  #/  ·  #/episodios  ·  #/episodio/ep-01  ·  #/sobre-nosotros  ·  #/manifiesto  ·  #/contacto */
const TITULOS = {
  "inicio": "Chill y Choll · Videopodcast",
  "episodios": "Episodios · Chill y Choll",
  "episodio": "Episodio · Chill y Choll",
  "sobre-nosotros": "Sobre nosotros · Chill y Choll",
  "manifiesto": "Manifiesto · Chill y Choll",
  "contacto": "Contacto · Chill y Choll"
};

function navegar() {
  const partes = (location.hash || "#/").replace(/^#\/?/, "").split("/").filter(Boolean);
  let pagina = partes[0] || "inicio";
  if (!TITULOS[pagina]) pagina = "inicio";

  let titulo = TITULOS[pagina];
  if (pagina === "episodio") {
    const ep = pintarEpisodio(decodeURIComponent(partes[1] || ""));
    if (ep) titulo = ep.titulo + " · Chill y Choll";
  }

  // Muestra solo la página activa
  $$(".page").forEach((p) => { p.hidden = p.dataset.page !== pagina; });

  // Marca el enlace activo del menú (el episodio individual cuenta como "Episodios")
  const activo = pagina === "episodio" ? "episodios" : pagina;
  $$(".nav a[data-route]").forEach((a) => {
    if (a.dataset.route === activo) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });

  document.title = titulo;
  cerrarMenu();
  aplicarConfig();
  revisarImagenes();
  window.scrollTo(0, 0);
  $("#contenido").focus({ preventScroll: true });
}

/* ---------- Menú del móvil ---------- */
function cerrarMenu() {
  $("#menu").classList.remove("is-open");
  $("#menu-toggle").setAttribute("aria-expanded", "false");
}
function iniciarMenu() {
  const boton = $("#menu-toggle");
  boton.addEventListener("click", () => {
    const abierto = $("#menu").classList.toggle("is-open");
    boton.setAttribute("aria-expanded", String(abierto));
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") cerrarMenu(); });
  // "Saltar al contenido" sin tocar la dirección de la página
  $(".skip").addEventListener("click", (e) => { e.preventDefault(); $("#contenido").focus(); });
}

/* ---------- Botón "Compartir" ---------- */
function avisar(texto) {
  const aviso = $("#toast");
  aviso.textContent = texto;
  aviso.hidden = false;
  clearTimeout(avisar.t);
  avisar.t = setTimeout(() => { aviso.hidden = true; }, 2500);
}
document.addEventListener("click", async (e) => {
  const boton = e.target.closest("[data-share]");
  if (!boton) return;
  const datos = { title: boton.dataset.share, url: location.href };
  try {
    if (navigator.share) { await navigator.share(datos); return; }
    await navigator.clipboard.writeText(location.href);
    avisar("Enlace copiado");
  } catch (err) {
    avisar("No se ha podido compartir. Copia la dirección del navegador.");
  }
});

/* ---------- Formulario de contacto ---------- */
function iniciarFormulario() {
  const form = $("#form-contacto");
  const estado = $("#form-estado");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    estado.textContent = "";

    // Comprobación sencilla de los campos obligatorios
    const campos = [$("#f-nombre"), $("#f-correo"), $("#f-mensaje")];
    let correcto = true;
    campos.forEach((c) => {
      const mal = !c.value.trim() || (c.type === "email" && !/^\S+@\S+\.\S+$/.test(c.value.trim()));
      c.classList.toggle("is-invalid", mal);
      if (mal) correcto = false;
    });
    if (!correcto) {
      estado.textContent = "Revisa los campos marcados: nombre, correo válido y mensaje.";
      return;
    }

    const datos = {
      nombre: $("#f-nombre").value.trim(),
      correo: $("#f-correo").value.trim(),
      motivo: $("#f-motivo").value,
      mensaje: $("#f-mensaje").value.trim()
    };

    // Opción A: servicio gratuito tipo Formspree (si hay formularioUrl en CONFIG)
    if (CONFIG.formularioUrl) {
      try {
        const r = await fetch(CONFIG.formularioUrl, {
          method: "POST",
          headers: { "Accept": "application/json", "Content-Type": "application/json" },
          body: JSON.stringify(datos)
        });
        if (!r.ok) throw new Error("Error de envío");
        form.reset();
        estado.textContent = "¡Mensaje enviado! Te responderemos pronto.";
      } catch (err) {
        estado.textContent = "No se ha podido enviar. Escríbenos directamente a " + CONFIG.correo;
      }
      return;
    }

    // Opción B (por defecto): abre el programa de correo con el mensaje preparado
    const asunto = `[Web] ${datos.motivo} · ${datos.nombre}`;
    const cuerpo = `Nombre: ${datos.nombre}\nCorreo: ${datos.correo}\nMotivo: ${datos.motivo}\n\n${datos.mensaje}`;
    location.href = `mailto:${CONFIG.correo}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
    estado.textContent = "Se abrirá tu programa de correo con el mensaje preparado. Solo tienes que darle a enviar.";
  });

  // Quita el aviso rojo al escribir
  $$("input, textarea", form).forEach((c) => c.addEventListener("input", () => c.classList.remove("is-invalid")));
}

/* ---------- Arranque ---------- */
document.addEventListener("DOMContentLoaded", () => {
  $("#anio").textContent = new Date().getFullYear();
  pintarInicio();
  pintarListaEpisodios();
  pintarManifiesto();
  iniciarMenu();
  iniciarFormulario();
  window.addEventListener("hashchange", navegar);
  navegar();
});
window.addEventListener("load", revisarImagenes);
