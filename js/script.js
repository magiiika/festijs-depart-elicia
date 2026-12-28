// ==========================================
// PLANNING
// ==========================================
class Film {
  constructor(titre, jour, heure, duree) {
    this.titre = titre; this.jour = jour; this.heure = heure; this.duree = duree;
  }
  getDureeFormatee() { return `${this.duree} min`; }
}

class Planning {
  constructor() {
    this.films = [];
    this.joursSemaine = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi"];
  }
  ajouterFilm(film) { this.films.push(film); }
  getFilmsParJour(jour) { return this.films.filter(f => f.jour === jour); }
}

class PlanningUI {
  constructor(planning, containerId) {
    this.planning = planning;
    this.container = document.getElementById(containerId);
  }
  render(filtreJour = "all", filtreHeure = "all", filtreTexte = "") {
    this.container.innerHTML = '';
    const joursAffiches = filtreJour === "all" ? this.planning.joursSemaine : [filtreJour];
    joursAffiches.forEach(jour => {
      let filmsDuJour = this.planning.getFilmsParJour(jour);
      if (filtreHeure !== "all") filmsDuJour = filmsDuJour.filter(f => f.heure === filtreHeure);
      if (filtreTexte.trim() !== "") {
        const r = filtreTexte.toLowerCase();
        filmsDuJour = filmsDuJour.filter(f => f.titre.toLowerCase().includes(r));
      }
      const colonne = document.createElement('div');
      colonne.className = 'colonne-jour';
      const titreJour = document.createElement('h2');
      titreJour.textContent = jour;
      colonne.appendChild(titreJour);
      filmsDuJour.forEach(film => colonne.appendChild(this.creerCarteFilm(film)));
      this.container.appendChild(colonne);
    });
  }
  creerCarteFilm(film) {
    const div = document.createElement('div');
    div.className = 'carte-film';
    div.innerHTML = `
      <h3>${film.titre}</h3>
      <p class="details">${film.jour}</p>
      <p class="heure">${film.heure}</p>
      <p class="duree">${film.getDureeFormatee()}</p>
    `;
    return div;
  }
}

const monPlanning = new Planning();
monPlanning.ajouterFilm(new Film("Les danseuses", "Lundi", "18:00", 60));
monPlanning.ajouterFilm(new Film("Hunger Games", "Lundi", "19:20", 238));
monPlanning.ajouterFilm(new Film("Obsession", "Lundi", "20:10", 108));
monPlanning.ajouterFilm(new Film("Spider-man Across the Spider Verse", "Mardi", "19:00", 140));
monPlanning.ajouterFilm(new Film("Steps", "Mardi", "19:45", 102));
monPlanning.ajouterFilm(new Film("Ebenezer", "Mardi", "21:15", 115));
monPlanning.ajouterFilm(new Film("Supergirl", "Mercredi", "13:20", 108));
monPlanning.ajouterFilm(new Film("Swapped", "Mercredi", "14:10", 102));
monPlanning.ajouterFilm(new Film("Starbright", "Mercredi", "16:10", 148));
monPlanning.ajouterFilm(new Film("Hall Mary", "Jeudi", "12:30", 157));
monPlanning.ajouterFilm(new Film("Cardboard", "Jeudi", "13:50", 10));
monPlanning.ajouterFilm(new Film("You can see everything", "Jeudi", "17:50", 30));
monPlanning.ajouterFilm(new Film("L'odyssée", "Vendredi", "14:15", 173));
monPlanning.ajouterFilm(new Film("Spider-man Brand new day", "Vendredi", "15:30", 145));
monPlanning.ajouterFilm(new Film("Street fighter", "Vendredi", "11:20", 120));

const ui = new PlanningUI(monPlanning, 'planning-container');
ui.render();

// Filters
const filterJour = document.getElementById('filterJour');
const filterHeure = document.getElementById('filterHeure');
const filterTexte = document.getElementById('filterTexte');

function appliquerFiltres() {
  ui.render(filterJour.value, filterHeure.value, filterTexte.value);
}
filterJour.addEventListener('change', appliquerFiltres);
filterHeure.addEventListener('change', appliquerFiltres);
filterTexte.addEventListener('input', appliquerFiltres);

// Header search toggle
const headerSearch = document.getElementById('headerSearch');
const searchToggle = document.getElementById('searchToggle');
const globalSearch = document.getElementById('globalSearch');

searchToggle.addEventListener('click', () => {
  headerSearch.classList.toggle('open');
  if (headerSearch.classList.contains('open')) globalSearch.focus();
});

globalSearch.addEventListener('input', () => {
  filterTexte.value = globalSearch.value;
  appliquerFiltres();
});

// ==========================================
// SWIPE QUIZ (Tinder-style)
// ==========================================

const quizData = [
  { question: "Steven Spielberg a réalisé le film ''Avatar'' :", answer: 'Faux' },
  { question: "Le cinéma a été inventé par des français :", answer: 'Vrai' },
  { question: "L'histoire du film ''La ligne verte'' se passe en Louisiane :", answer: 'Vrai' },
  { question: "« The Substance » (2024), avec Demi Moore, a été écrit et réalisé par un cinéaste américain.", answer: 'Faux' },
  { question: "Le premier film à remporter l'Oscar du meilleur film, 'Wings' (1927), était un film muet.", answer: 'Vrai' },
  { question: "« Le Magicien d'Oz » (1939) a remporté l'Oscar du meilleur film.", answer: 'Faux' },
  { question: "Sorti en 1954, « Godzilla » (Gojira) a été conçu comme une pure œuvre de science-fiction à l'américaine, sans lien avec l'histoire récente du Japon.", answer: 'Faux' },
  { question: "« La Haine » (1995) de Mathieu Kassovitz, film en noir et blanc, suit pendant une journée et une nuit trois jeunes de banlieue parisienne.", answer: 'Vrai' },
  { question: "L'Exorciste (1973) est le premier film d'horreur à avoir été nominé à l'Oscar du meilleur film.", answer: 'Vrai' },
  { question: "Jurassic Park (1993) utilise seulement des effets numériques sans animatroniques.", answer: 'Faux' },
];

const deck = document.getElementById('swipeDeck');
const scoreEl = document.getElementById('swipeScore');
const btnVrai = document.getElementById('btnVrai');
const btnFaux = document.getElementById('btnFaux');

let currentIndex = 0;
let score = 0;

function updateScore() {
  scoreEl.textContent = `Score : ${score} / ${quizData.length}`;
}

function createCard() {
  if (currentIndex >= quizData.length) {
    showQuizEnd();
    return;
  }

  const data = quizData[currentIndex];
  const card = document.createElement('div');
  card.className = 'swipe-card';
  card.innerHTML = `
    <h3>${data.question}</h3>
    <p>Glissez à gauche pour VRAI, à droite pour FAUX</p>
    <div class="card-watermark">C</div>
  `;

  deck.appendChild(card);
  attachDrag(card);
}

function attachDrag(card) {
  let startX = 0, startY = 0, currentX = 0, currentY = 0, dragging = false;

  const onDown = (e) => {
    dragging = true;
    const p = e.touches ? e.touches[0] : e;
    startX = p.clientX;
    startY = p.clientY;
    card.style.transition = 'none';
  };

  const onMove = (e) => {
    if (!dragging) return;
    const p = e.touches ? e.touches[0] : e;
    currentX = p.clientX - startX;
    currentY = p.clientY - startY;

    const rotate = currentX * 0.08;
    card.style.transform = `translate(${currentX}px, ${currentY}px) rotate(${rotate}deg)`;

    if (currentX < -20) {
      card.classList.add('dragging-left');
      card.classList.remove('dragging-right');
    } else if (currentX > 20) {
      card.classList.add('dragging-right');
      card.classList.remove('dragging-left');
    } else {
      card.classList.remove('dragging-left', 'dragging-right');
    }
  };

  const onUp = () => {
    if (!dragging) return;
    dragging = false;
    card.style.transition = 'transform 0.35s ease, opacity 0.35s ease';

    if (Math.abs(currentX) > 90) {
      const direction = currentX > 0 ? 'right' : 'left';
      flyOut(card, direction);
    } else {
      // snap back
      card.style.transform = 'translate(0,0) rotate(0deg)';
      card.classList.remove('dragging-left', 'dragging-right');
    }
    currentX = 0;
    currentY = 0;
  };

  card.addEventListener('mousedown', onDown);
  card.addEventListener('touchstart', onDown, { passive: true });
  window.addEventListener('mousemove', onMove);
  window.addEventListener('touchmove', onMove, { passive: true });
  window.addEventListener('mouseup', onUp);
  window.addEventListener('touchend', onUp);
}
function flyOut(card, direction) {
  if (card.dataset.flying) return;
  card.dataset.flying = "1";

  const x = direction === 'right' ? 500 : -500;
  const rotate = direction === 'right' ? 30 : -30;

  if (direction === 'left') {
    card.style.borderColor = '#2ecc71';
  } else {
    card.style.borderColor = '#e74c3c';
  }

  card.style.transform = `translate(${x}px, 40px) rotate(${rotate}deg)`;
  card.style.opacity = '0';
  card.style.pointerEvents = 'none';

  const answer = direction === 'left' ? 'Vrai' : 'Faux';
  const correct = quizData[currentIndex].answer;
  const isRight = answer === correct;

  if (isRight) {
    score++;
  } else {
    alert("❌ Votre réponse est fausse !");
  }

  updateScore();
  currentIndex++;

  setTimeout(() => {
    card.remove();
    createCard();
  }, 350);
}

function showQuizEnd() {
  const end = document.createElement('div');
  end.className = 'swipe-card';
  end.style.cursor = 'default';
  end.innerHTML = `
    <h3>Quiz terminé !</h3>
    <p>Tu as obtenu <strong>${score} / ${quizData.length}</strong> bonnes réponses.</p>
    <button class="button" id="restartQuiz" style="margin-top:14px;">Recommencer</button>
  `;
  deck.appendChild(end);

  document.getElementById('restartQuiz').addEventListener('click', () => {
    currentIndex = 0;
    score = 0;
    //randomizing on restart
    quizData.sort(() => Math.random() - 0.5);
    updateScore();
    deck.innerHTML = '';
    createCard();
  });
}

// Arrow / click controls trigger same logic
btnVrai.addEventListener('click', () => {
  const card = deck.querySelector('.swipe-card:last-child');
  if (card && !card.dataset.flying) {
    card.dataset.flying = "1";
    flyOut(card, 'left');
  }
});

btnFaux.addEventListener('click', () => {
  const card = deck.querySelector('.swipe-card:last-child');
  if (card && !card.dataset.flying) {
    card.dataset.flying = "1";
    flyOut(card, 'right');
  }
});

// Feedback buttons
document.querySelectorAll('.feedback-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.feedback-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
  });
});

// Start
//randomizing and spawning cards
quizData.sort(() => Math.random() - 0.5);
updateScore();
createCard();


// ==========================================
// SEAT RESERVATION SYSTEM
// ==========================================

const resFilmSelect = document.getElementById('resFilm');
const seatMap = document.getElementById('seatMap');
const resSeatsCount = document.getElementById('resSeatsCount');
const resTotal = document.getElementById('resTotal');
const resConfirm = document.getElementById('resConfirm');
const resConfirmation = document.getElementById('resConfirmation');

const SEAT_PRICE = 6; // 6€ student price from hero banner
const ROWS = ['A', 'B', 'C', 'D', 'E', 'F'];
const SEATS_PER_ROW = 10;

let selectedSeats = new Set();
let occupiedSeats = new Set();

// Populate film dropdown from planning data
function populateFilmSelect() {
  if (!resFilmSelect || !monPlanning) return;
  resFilmSelect.innerHTML = '';

  monPlanning.films.forEach((film, index) => {
    const option = document.createElement('option');
    option.value = index;
    option.textContent = `${film.titre} — ${film.jour} ${film.heure}`;
    resFilmSelect.appendChild(option);
  });
}

// Generate random occupied seats per session
function generateOccupiedSeats() {
  occupiedSeats = new Set();
  const totalSeats = ROWS.length * SEATS_PER_ROW;
  const numberOfOccupied = Math.floor(Math.random() * 22) + 8; // between 8 and 29

  while (occupiedSeats.size < numberOfOccupied) {
    const row = ROWS[Math.floor(Math.random() * ROWS.length)];
    const num = Math.floor(Math.random() * SEATS_PER_ROW) + 1;
    occupiedSeats.add(`${row}${num}`);
  }
}

// Render the seat grid
function renderSeatMap() {
  if (!seatMap) return;
  seatMap.innerHTML = '';

  ROWS.forEach(row => {
    const rowEl = document.createElement('div');
    rowEl.className = 'seat-row';

    const label = document.createElement('span');
    label.className = 'seat-row-label';
    label.textContent = row;
    rowEl.appendChild(label);

    for (let i = 1; i <= SEATS_PER_ROW; i++) {
      const seatId = `${row}${i}`;
      const seat = document.createElement('button');
      seat.className = 'seat';
      seat.dataset.seat = seatId;
      seat.setAttribute('aria-label', `Place ${seatId}`);
      seat.textContent = i;

      // Add an aisle gap after seat 5
      if (i === 6) {
        const aisle = document.createElement('span');
        aisle.className = 'seat-aisle';
        rowEl.appendChild(aisle);
      }

      if (occupiedSeats.has(seatId)) {
        seat.classList.add('occupied');
        seat.disabled = true;
      } else if (selectedSeats.has(seatId)) {
        seat.classList.add('selected');
      }

      seat.addEventListener('click', () => toggleSeat(seatId, seat));
      rowEl.appendChild(seat);
    }

    seatMap.appendChild(rowEl);
  });
}

function toggleSeat(seatId, seatEl) {
  if (occupiedSeats.has(seatId)) return;

  if (selectedSeats.has(seatId)) {
    selectedSeats.delete(seatId);
    seatEl.classList.remove('selected');
  } else {
    selectedSeats.add(seatId);
    seatEl.classList.add('selected');
  }

  updateReservationSummary();
}

function updateReservationSummary() {
  const count = selectedSeats.size;
  resSeatsCount.textContent = count;
  resTotal.textContent = `${count * SEAT_PRICE} €`;
  resConfirm.disabled = count === 0;
}

// Reset when film changes
function resetSession() {
  selectedSeats.clear();
  generateOccupiedSeats();
  renderSeatMap();
  updateReservationSummary();
  resConfirmation.classList.add('hide');
  resConfirmation.innerHTML = '';
}

// Confirm booking
function confirmReservation() {
  if (selectedSeats.size === 0) return;

  const filmIndex = parseInt(resFilmSelect.value, 10);
  const film = monPlanning.films[filmIndex];
  const seatsList = Array.from(selectedSeats).sort().join(', ');
  const total = selectedSeats.size * SEAT_PRICE;

  alert(`✅ Réservation confirmée !\n\nFilm : ${film.titre}\nSéance : ${film.jour} à ${film.heure}\nPlaces : ${seatsList}\nTotal : ${total} €`);

  resConfirmation.innerHTML = `
    <strong>Réservation enregistrée !</strong><br>
    ${film.titre} — ${film.jour} à ${film.heure}<br>
    Places : ${seatsList}<br>
    Total : ${total} €
  `;
  resConfirmation.classList.remove('hide');

  // Mark booked seats as occupied for this session
  selectedSeats.forEach(id => occupiedSeats.add(id));
  selectedSeats.clear();
  renderSeatMap();
  updateReservationSummary();
}

// Init
populateFilmSelect();
generateOccupiedSeats();
renderSeatMap();
updateReservationSummary();

resFilmSelect.addEventListener('change', resetSession);
resConfirm.addEventListener('click', confirmReservation);

//Header anim
const header = document.querySelector('.site-entete');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});