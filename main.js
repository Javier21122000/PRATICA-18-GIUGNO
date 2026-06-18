document.getElementById("formato").addEventListener("change", (e) => {
  const valore = e.target.value;
  const campoDimensione = document.getElementById("campo-dimensione");
  const campoDurata = document.getElementById("campo-durata");

  if (valore === "digitale") {
    campoDimensione.removeAttribute("hidden");
    campoDurata.setAttribute("hidden", "");
  } else if (valore === "audio") {
    campoDurata.removeAttribute("hidden");
    campoDimensione.setAttribute("hidden", "");
  } else {
    campoDimensione.setAttribute("hidden", "");
    campoDurata.setAttribute("hidden", "");
  }
});

document.getElementById("aggiungi-libro").addEventListener("submit", (e) => {
  e.preventDefault();

  const titolo = document.getElementById("titolo").value;
  const autore = document.getElementById("autore").value;
  const anno = parseInt(document.getElementById("anno").value);
  const formato = document.getElementById("formato").value;

  let nuovoLibro;

  if (formato === "digitale") {
    const dimensione = parseFloat(
      document.getElementById("dimensioneMb").value,
    );
    nuovoLibro = new LibroDigitale(titolo, autore, anno, dimensione);
  } else if (formato === "audio") {
    const durata = parseInt(document.getElementById("durataMinuti").value);
    nuovoLibro = new LibroAudio(titolo, autore, anno, durata);
  } else {
    nuovoLibro = new Libro(titolo, autore, anno);
  }

  libri.push(nuovoLibro);
  salvalibri();
  renderLibri();

  e.target.reset();
  document.getElementById("campo-dimensione").setAttribute("hidden", "");
  document.getElementById("campo-durata").setAttribute("hidden", "");
});

document.getElementById("lista-libri").addEventListener("click", (e) => {
  const bottone = e.target.closest("[data-azione]");
  if (!bottone) return;

  const card = e.target.closest("li");
  const id = parseInt(card.dataset.id);
  const azione = bottone.dataset.action || bottone.dataset.azione;

  if (azione === "leggi") {
    const libro = libri.find((l) => l.id === id);
    if (libro) libro.segnaComeLetto();
  } else if (azione === "rimuovi") {
    libri = libri.filter((l) => l.id !== id);
  }

  salvalibri();
  renderLibri();
});

document.getElementById("svuota-tutto").addEventListener("click", () => {
  libri = [];
  localStorage.removeItem(STORAGE_KEY);
  renderLibri();
});

let timeoutId;
document.getElementById("cerca").addEventListener("input", (e) => {
  const query = e.target.value.trim();
  if (query.length < 3) {
    document.getElementById("risultati").innerHTML = "";
    localStorage.removeItem(QUERY_KEY);
    return;
  }
  clearTimeout(timeoutId);
  timeoutId = setTimeout(() => cerca(query), 400);
});

document.getElementById("risultati").addEventListener("click", (e) => {
  const bottoneAggiungi = e.target.closest("[data-azione='aggiungi-remoto']");
  const bottoneDettagli = e.target.closest("[data-azione='dettagli']");

  if (bottoneAggiungi) {
    const titolo = bottoneAggiungi.dataset.titolo;
    const autore = bottoneAggiungi.dataset.autore;
    const anno = parseInt(bottoneAggiungi.dataset.anno) || 0;

    const nuovo = new Libro(titolo, autore, anno);
    libri.push(nuovo);
    salvalibri();
    renderLibri();

    bottoneAggiungi.textContent = "✓ Aggiunto";
    bottoneAggiungi.setAttribute("disabled", "");
  }

  if (bottoneDettagli) {
    const key = bottoneDettagli.dataset.key;
    const url = `https://openlibrary.org${key}.json`;

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error("Errore nel recupero dettagli");
        return res.json();
      })
      .then((dati) => {
        let desc = "Nessuna descrizione";
        if (dati.description) {
          desc =
            typeof dati.description === "object"
              ? dati.description.value
              : dati.description;
        }
        alert(desc);
      })
      .catch((err) => alert(err.message));
  }
});

async function avvio() {
  renderLibri();
  renderAuthBox();
  await mostraProfilo();

  const ultimaQuery = localStorage.getItem(QUERY_KEY);
  if (ultimaQuery) {
    document.getElementById("cerca").value = ultimaQuery;
    cerca(ultimaQuery);
  }
}

avvio();
