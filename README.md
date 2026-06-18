# 📚 La Mia Libreria 3.0 (Ora con Account, API e Architettura Multipiattaforma!)

Benvenuto nella versione definitiva di questa mini web-app! Se prima era un semplice tracker locale, ora è diventata un'applicazione web completa, sicura e strutturata come un progetto professionale, pur mantenendo il suo inconfondibile stile minimale ispirato all'ecosistema Apple.

## ✨ Cosa fa questa app? (Il pacchetto completo delle meraviglie)

- **🔐 Login Reale (Simulato):** Ora puoi fare il login! L'app si connette ai server di _DummyJSON_ per autenticare l'utente (puoi testarlo subito con le credenziali precompilate di Emily).
- **👤 Profilo Utente Dinamico:** Una volta effettuato l'accesso, l'app recupera tramite una chiamata protetta la foto del profilo, il nome e l'email dell'utente, mostrandoli in una bellissima scheda personalizzata.
- **🚀 Avvio in Parallelo (Velocità Luce):** Grazie a `Promise.all`, non appena fai il login l'app scarica i dati del tuo profilo e lancia una ricerca di default nello stesso identico istante. Zero attese.
- **🔍 Ricerca Online con Protezione (Debounce):** Digita tre lettere e l'app interroga il database mondiale di _Open Library_. Non bombarda il server a ogni tasto: aspetta un break di 400ms prima di partire.
- **🕵️ Dettagli al Volo:** Vuoi saperne di più su un libro trovato online? Il tasto "Dettagli" fa una seconda fetch asincrona per mostrarti la descrizione ufficiale in un pop-up.
- **💾 Memoria di Ferro Duplice:** Salva i tuoi libri personali _e_ si ricorda se eri loggato o quale era l'ultima ricerca che avevi lasciato aperta. Fai pure un refresh (F5), non perderai nulla.
- **🚨 Tasto Tabula Rasa:** Il mitico pulsante rosso "Svuota Tutto" è sempre lì, pronto a cancellare la memoria locale se decidi di azzerare la tua collezione.

## 🛠️ Sotto il cofano (La scheda tecnica per i nerd del codice)

Il codice è stato completamente riorganizzato e potenziato per seguire le migliori pratiche di sviluppo dell'Ingegneria del Software:

- **Modularità (Architettura in 3 File):** Il codice JavaScript non è più un unico blocco gigante, ma è stato diviso in moduli specializzati:
  1. `auth.js` - Gestisce solo i token, le chiamate di login e il rendering del profilo.
  2. `libreria.js` - Contiene la logica OOP delle Classi (`Libro`, `LibroDigitale`, `LibroAudio`), il LocalStorage e la fetch di ricerca.
  3. `main.js` - Il regista dell'app. Gestisce gli eventi di input, i form e fa partire l'applicazione con la funzione asincrona `avvio()`.
- **Evoluzione Async/Await:** Abbiamo pensionato le vecchie catene di `.then()` per passare alla sintassi moderna `async/await` unita ai blocchi `try/catch/finally`. Il codice ora è pulito, lineare e gestisce gli errori di rete (come la modalità offline) come un'app nativa.
- **Risoluzione conflitti ID:** All'avvio, l'app analizza gli ID degli oggetti recuperati dal LocalStorage e imposta il contatore statico della classe madre sul valore corretto per evitare sovrascritture o cloni.

## 🚀 Come provarla subito

1. Scarica o clona questa repository sul tuo computer.
2. Assicurati che i tre file scritti in cima (`auth.js`, `libreria.js`, `main.js`) siano presenti nella stessa cartella.
3. Fai doppio click su `index.html` e goditi l'esperienza!
