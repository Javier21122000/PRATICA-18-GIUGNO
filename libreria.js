class Libro {
  static contatore = 0;

  constructor(titolo, autore, anno) {
    this.id = Libro.contatore++;
    this.titolo = titolo;
    this.autore = autore;
    this.anno = anno;
    this.letto = false;
  }

  segnaComeLetto() {
    this.letto = true;
  }

  formato() {
    return "cartaceo";
  }

  static daStringa(s) {
    const [titolo, autore, anno] = s.split("|");
    return new Libro(titolo, autore, anno);
  }
}

class LibroDigitale extends Libro {
  constructor(titolo, autore, anno, dimensioneMb) {
    super(titolo, autore, anno);
    this.dimensioneMb = dimensioneMb;
  }

  formato() {
    return `digitale (${this.dimensioneMb} MB)`;
  }
}

class LibroAudio extends Libro {
  constructor(titolo, autore, anno, durataMinuti) {
    super(titolo, autore, anno);
    this.durataMinuti = durataMinuti;
  }

  formato() {
    return `audio (${this.durataMinuti} min)`;
  }
}

const STORAGE_KEY = "libri";
const QUERY_KEY = "ultima_query";

function salvalibri() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(libri));
}

function caricaLibri() {
  const dati = localStorage.getItem(STORAGE_KEY);
  if (dati === null) {
    return [];
  }

  const oggettiGrezzi = JSON.parse(dati);

  const istanze = oggettiGrezzi.map((d) => {
    let l;
    if (d.dimensioneMb !== undefined) {
      l = new LibroDigitale(d.titolo, d.autore, d.anno, d.dimensioneMb);
    } else if (d.durataMinuti !== undefined) {
      l = new LibroAudio(d.titolo, d.autore, d.anno, d.durataMinuti);
    } else {
      l = new Libro(d.titolo, d.autore, d.anno);
    }
    l.id = d.id;
    l.letto = d.letto;
    return l;
  });

  if (istanze.length > 0) {
    Libro.contatore = Math.max(...istanze.map((l) => l.id)) + 1;
  }
  return istanze;
}

let libri = caricaLibri();

function mostraSpinner() {
  document.getElementById("spinner").removeAttribute("hidden");
  document.getElementById("errore").setAttribute("hidden", "");
}

function nascondiSpinner() {
  document.getElementById("spinner").setAttribute("hidden", "");
}

function mostraErrore(msg) {
  const errDiv = document.getElementById("errore");
  errDiv.textContent = msg;
  errDiv.removeAttribute("hidden");
}

async function cerca(query) {
  mostraSpinner();
  localStorage.setItem(QUERY_KEY, query);
  const url =
    "https://openlibrary.org/search.json?q=" +
    encodeURIComponent(query) +
    "&limit=10";

  try {
    const r = await fetch(url);
    if (!r.ok) throw new Error("Errore HTTP " + r.status);
    const dati = await r.json();
    renderRisultati(dati.docs);
  } catch (err) {
    mostraErrore("Impossibile completare la ricerca: " + err.message);
  } finally {
    nascondiSpinner();
  }
}

function renderRisultati(docs) {
  const ulRisultati = document.getElementById("risultati");
  const filteredDocs = docs.filter((d) => d.author_name);

  if (filteredDocs.length === 0) {
    ulRisultati.innerHTML = "<li>Nessun risultato.</li>";
    return;
  }

  ulRisultati.innerHTML = filteredDocs
    .map((d) => {
      const titolo = d.title;
      const autore =
        d.author_name && d.author_name[0]
          ? d.author_name[0]
          : "Autore sconosciuto";
      const anno = d.first_publish_year ? d.first_publish_year : "?";
      const key = d.key;

      return `
      <li>
        <div class="info">
          <span class="titolo"><strong>${titolo}</strong></span>
          <div class="meta">${autore} - ${anno}</div>
        </div>
        <div class="azioni-ricerca">
          <button data-azione="aggiungi-remoto" data-titolo="${titolo}" data-autore="${autore}" data-anno="${anno}">Aggiungi</button>
          <button data-azione="dettagli" data-key="${key}">Dettagli</button>
        </div>
      </li>
    `;
    })
    .join("");
}

function renderLibri() {
  document.getElementById("lista-libri").innerHTML = libri
    .map((l) => {
      return `
      <li class="${l.letto ? "letto" : ""}" data-id="${l.id}">
        <div class="info">
          <strong>${l.titolo}</strong> 
          <span class="badge-formato">${l.formato()}</span>
          <div class="meta">${l.autore} - ${l.anno}</div>
        </div>
        <div class="azioni">
          ${l.letto ? "Letto" : `<button data-azione="leggi">Segna come letto</button>`}
          <button data-azione="rimuovi">Rimuovi</button>
        </div>
      </li>
    `;
    })
    .join("");

  document.getElementById("contatore").textContent = libri.length;
}
