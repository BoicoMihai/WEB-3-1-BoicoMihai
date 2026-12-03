// ===== Variabile de baza =====
const CHEIE = "elevi";

const form = document.getElementById("formElev");
const container = document.getElementById("listaElevi");
const caseta = document.getElementById("eroare");

let elevi = [];


// ===== Sarcina 3: Crearea obiectului elev =====
function creeazaElev(nume, varsta, grupa, email) {
  const elev = {
    id: Date.now(),
    nume: nume,
    varsta: Number(varsta),
    grupa: grupa,
    email: email,
  };
  return elev;
}


// ===== Sarcina 4: Afisarea elevilor in carduri =====

// Evita injectarea de HTML din datele introduse
function escapeHtml(text) {
  const d = document.createElement("div");
  d.textContent = text;
  return d.innerHTML;
}

function afiseaza() {
  container.innerHTML = "";

  if (elevi.length === 0) {
    container.innerHTML =
      '<div class="col-12"><div class="alert alert-secondary mb-0">Nu exista elevi inregistrati</div></div>';
    return;
  }

  elevi.forEach((elev) => {
    const col = document.createElement("div");
    col.className = "col-12 col-sm-6 col-lg-4";
    col.innerHTML = `
      <div class="card h-100 shadow-sm">
        <div class="card-body">
          <h3 class="card-title h5">${escapeHtml(elev.nume)}</h3>
          <p class="card-text mb-1"><strong>Varsta:</strong> ${elev.varsta}</p>
          <p class="card-text mb-1"><strong>Grupa/clasa:</strong> ${escapeHtml(elev.grupa)}</p>
          <p class="card-text"><strong>E-mail:</strong> ${escapeHtml(elev.email)}</p>
        </div>
        <div class="card-footer bg-transparent border-0 pb-3">
          <button type="button" class="btn btn-outline-danger btn-sm" data-id="${elev.id}">Sterge</button>
        </div>
      </div>`;
    container.appendChild(col);
  });
}


// ===== Sarcina 5: Salvarea datelor in Local Storage =====
function salveaza() {
  localStorage.setItem(CHEIE, JSON.stringify(elevi));
}


// ===== Sarcina 6: Incarcarea datelor la deschiderea paginii =====
function incarca() {
  try {
    const salvat = localStorage.getItem(CHEIE);
    if (salvat !== null) {
      elevi = JSON.parse(salvat);
    } else {
      elevi = [];
    }
    if (!Array.isArray(elevi)) {
      elevi = [];
    }
  } catch (e) {
    elevi = [];
  }
}

incarca();
afiseaza();


// ===== Sarcina 7: Stergerea unui elev =====
container.addEventListener("click", (e) => {
  const buton = e.target.closest("button[data-id]");
  if (!buton) {
    return;
  }
  const id = Number(buton.dataset.id);
  elevi = elevi.filter((el) => el.id !== id);
  salveaza();
  afiseaza();
});


// ===== Sarcina 8: Validarea formularului =====
function arataEroare(mesaj) {
  caseta.textContent = mesaj;
  caseta.classList.remove("d-none");
}

function ascundeEroare() {
  caseta.classList.add("d-none");
  caseta.textContent = "";
}

function valideaza(nume, varstaText, grupa, email) {
  if (!nume || !varstaText || !grupa || !email) {
    return "Completati toate campurile.";
  }
  const varsta = Number(varstaText);
  if (!Number.isFinite(varsta) || varsta <= 0) {
    return "Varsta trebuie sa fie un numar pozitiv.";
  }
  const reEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!reEmail.test(email)) {
    return "Introduceti o adresa de e-mail valida.";
  }
  return null;
}


// ===== Trimiterea formularului (leaga sarcinile 3, 5 si 8) =====
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const nume = document.getElementById("nume").value.trim();
  const varstaText = document.getElementById("varsta").value.trim();
  const grupa = document.getElementById("grupa").value.trim();
  const email = document.getElementById("email").value.trim();

  const eroare = valideaza(nume, varstaText, grupa, email);
  if (eroare) {
    arataEroare(eroare);
    return;
  }
  ascundeEroare();

  const elev = creeazaElev(nume, varstaText, grupa, email);
  elevi.push(elev);
  salveaza();
  afiseaza();
  form.reset();
});