function getToken() {
  return localStorage.getItem("auth.token");
}

function getUtente() {
  const user = localStorage.getItem("auth.user");
  return user ? JSON.parse(user) : null;
}

function logout() {
  localStorage.removeItem("auth.token");
  localStorage.removeItem("auth.user");
  document.getElementById("profilo-section").setAttribute("hidden", "");
}

async function login(username, password) {
  const r = await fetch("https://dummyjson.com/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });

  if (!r.ok) throw new Error("Credenziali non valide");

  const dati = await r.json();
  localStorage.setItem("auth.token", dati.accessToken);
  localStorage.setItem("auth.user", JSON.stringify(dati));
  return dati;
}

async function caricaProfilo() {
  const token = getToken();
  if (!token) return null;

  const r = await fetch("https://dummyjson.com/auth/me", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!r.ok) {
    logout();
    return null;
  }
  return await r.json();
}

function renderAuthBox() {
  const authBox = document.getElementById("auth-box");
  const utente = getUtente();

  if (utente) {
    authBox.innerHTML = `
      <span class="saluto">Ciao ${utente.firstName}</span>
      <button class="btn-logout" id="btn-logout">Esci</button>
    `;
    document.getElementById("btn-logout").addEventListener("click", () => {
      logout();
      renderAuthBox();
    });
  } else {
    authBox.innerHTML = `
      <form id="form-login" class="form-login">
        <input type="text" id="login-username" value="emilys" required>
        <input type="password" id="login-password" value="emilyspass" required>
        <button type="submit">Accedi</button>
      </form>
    `;
    document
      .getElementById("form-login")
      .addEventListener("submit", gestisciLogin);
  }
}

async function gestisciLogin(e) {
  e.preventDefault();
  const username = document.getElementById("login-username").value;
  const password = document.getElementById("login-password").value;

  try {
    await login(username, password);
    renderAuthBox();

    const [profilo, ricerca] = await Promise.all([
      caricaProfilo(),
      cerca("harari"),
    ]);

    if (profilo) {
      disegnaProfilo(profilo);
    }
  } catch (err) {
    alert(err.message);
  }
}

function disegnaProfilo(profilo) {
  const profSection = document.getElementById("profilo-section");
  document.getElementById("profilo").innerHTML = `
    <img src="${profilo.image}">
    <div class="info">
      <p><strong>${profilo.firstName} ${profilo.lastName}</strong></p>
      <p>@${profilo.username} - ${profilo.email}</p>
    </div>
  `;
  profSection.removeAttribute("hidden");
}

async function mostraProfilo() {
  if (!getToken()) return;
  try {
    const profilo = await caricaProfilo();
    if (profilo) {
      disegnaProfilo(profilo);
    }
  } catch (err) {
    console.error(err);
  }
}
