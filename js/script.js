//Code pour le planning 

// --- 1. CLASSE MÉTIER : Le Film ---
class Film {
    constructor(titre, jour, heure, duree) {
        this.titre = titre;
        this.jour = jour;
        this.heure = heure;
        this.duree = duree;
    }

    // Méthode pour formater l'affichage (ex: "120 min")
    getDureeFormatee() {
        return `${this.duree} min`;
    }
}

// --- 2. CLASSE MÉTIER : Le Planning ---
class Planning {
    constructor() {
        this.films = [];
        this.joursSemaine = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi"];
    }

    ajouterFilm(film) {
        this.films.push(film);
    }

    // Récupère les films pour un jour spécifique
    getFilmsParJour(jour) {
        return this.films.filter(film => film.jour === jour);
    }
}

// --- 3. CLASSE UI : Affichage (Le pont avec le HTML) ---
class PlanningUI {
    constructor(planning, containerId) {
        this.planning = planning;
        this.container = document.getElementById(containerId);
    }

    render() {
        // On vide le container
        this.container.innerHTML = '';

        // On crée une colonne pour chaque jour
        this.planning.joursSemaine.forEach(jour => {
            const colonne = document.createElement('div');
            colonne.className = 'colonne-jour';

            // Titre du jour
            const titreJour = document.createElement('h2');
            titreJour.textContent = jour;
            colonne.appendChild(titreJour);

            // Récupération des films de ce jour
            const filmsDuJour = this.planning.getFilmsParJour(jour);

            // Création des cartes de films
            filmsDuJour.forEach(film => {
                const carte = this.creerCarteFilm(film);
                colonne.appendChild(carte);
            });

            this.container.appendChild(colonne);
        });
    }

    creerCarteFilm(film) {
        const div = document.createElement('div');
        div.className = 'carte-film';
        // Style orange spécifique via classe ou inline (ici via classe CSS)

        div.innerHTML = `
            <h3>${film.titre}</h3>
            <p class="details">${film.jour}</p>
            <p class="heure">${film.heure}</p>
            <p class="duree">${film.getDureeFormatee()}</p>
        `;
        return div;
    }
}

// --- 4. INITIALISATION & DONNÉES ---

// On crée l'instance du planning
const monPlanning = new Planning();

// On ajoute les données (comme sur l'image)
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
monPlanning.ajouterFilm(new Film("Cardboard", "Jeudi", "13:50", 10)); // Durée courte selon image
monPlanning.ajouterFilm(new Film("You can see everything", "Jeudi", "17:50", 30));

monPlanning.ajouterFilm(new Film("L'odyssée", "Vendredi", "14:15", 173));
monPlanning.ajouterFilm(new Film("Spider-man Brand new day", "Vendredi", "15:30", 145));
monPlanning.ajouterFilm(new Film("Street fighter", "Vendredi", "11:20", 120));

// On lance l'affichage
const ui = new PlanningUI(monPlanning, 'planning-container');
ui.render();




//Code pour le Quizz 

const quizData = [
  {
    question: "Steven Spielberg a réalisé le film ''Avatar'' :",
    options: ['Vrai','Faux'],
    answer: 'Faux',
  },
  {
    question: "Le cinéma a été inventé par des français :",
    options: ['Vrai','Faux'],
    answer: 'Vrai',
  },
  {
    question: "L'histoire du film ''La ligne verte'' se passe en Louisiane :",
    options: ['Vrai','Faux'],
    answer: 'Vrai',
  },
  {
    question: "« The Substance » (2024), avec Demi Moore, a été écrit et réalisé par un cinéaste américain.",
    options: ['Vrai','Faux'],
    answer: 'Faux',
  },
  {
    question: "Le premier film à remporter l'Oscar du meilleur film, 'Wings' (1927), était un film muet.",
    options: ['Vrai','Faux'],
    answer: 'Vrai',
  },
  {
    question: "« Le Magicien d'Oz » (1939) a remporté l'Oscar du meilleur film.",
    options: ['Vrai','Faux'],
    answer: 'Faux',
  },
  {
    question: "Sorti en 1954, « Godzilla » (Gojira) a été conçu comme une pure œuvre de science-fiction à l'américaine, sans lien avec l'histoire récente du Japon.?",
    options: ['Vrai','Faux'],
    answer: 'Faux',
  },
  {
    question: "« La Haine » (1995) de Mathieu Kassovitz, film en noir et blanc, suit pendant une journée et une nuit trois jeunes de banlieue parisienne.",
    options: ['Vrai','Faux'],
    answer: 'Vrai',
  },
  {
    question: "L'Exorciste (1973) est le premier film d'horreur à avoir été nominé à l'Oscar du meilleur film.",
    options: ['Vrai','Faux'],
    answer: 'Vrai',
  },
  {
    question: "Jurassic Park (1993) utilise seulement des effets numériques sans animatroniques.",
    options: ['Vrai','Faux'],
    answer: 'Faux',
  },
];

var quizContainer = document.getElementById('quiz');
var resultContainer = document.getElementById('result');
var submitButton = document.getElementById('submit');
var retryButton = document.getElementById('retry');
var showAnswerButton = document.getElementById('showAnswer');

let currentQuestion = 0;
let score = 0;
let incorrectAnswers = [];

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function displayQuestion() {
  const questionData = quizData[currentQuestion];

  const questionElement = document.createElement('div');
  questionElement.className = 'question';
  questionElement.innerHTML = questionData.question;

  const optionsElement = document.createElement('div');
  optionsElement.className = 'options';

  const shuffledOptions = [...questionData.options];
  shuffleArray(shuffledOptions);

  for (let i = 0; i < shuffledOptions.length; i++) {
    const option = document.createElement('label');
    option.className = 'option';

    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.name = 'quiz';
    radio.value = shuffledOptions[i];

    const optionText = document.createTextNode(shuffledOptions[i]);

    option.appendChild(radio);
    option.appendChild(optionText);
    optionsElement.appendChild(option);
  }

  quizContainer.innerHTML = '';
  quizContainer.appendChild(questionElement);
  quizContainer.appendChild(optionsElement);
}

function checkAnswer() {
  const selectedOption = document.querySelector('input[name="quiz"]:checked');
  if (selectedOption) {
    const answer = selectedOption.value;
    if (answer === quizData[currentQuestion].answer) {
      score++;
    } else {
      incorrectAnswers.push({
        question: quizData[currentQuestion].question,
        incorrectAnswer: answer,
        correctAnswer: quizData[currentQuestion].answer,
      });
    }
    currentQuestion++;
    selectedOption.checked = false;
    if (currentQuestion < quizData.length) {
      displayQuestion();
    } else {
      displayResult();
    }
  }
}

function displayResult() {
  quizContainer.style.display = 'none';
  submitButton.style.display = 'none';
  retryButton.style.display = 'inline-block';
  showAnswerButton.style.display = 'inline-block';
  resultContainer.innerHTML = `Tu as un score de ${score} sur ${quizData.length}!`;
}

function retryQuiz() {
  currentQuestion = 0;
  score = 0;
  incorrectAnswers = [];
  quizContainer.style.display = 'block';
  submitButton.style.display = 'inline-block';
  retryButton.style.display = 'none';
  showAnswerButton.style.display = 'none';
  resultContainer.innerHTML = '';
  displayQuestion();
}

function showAnswer() {
  quizContainer.style.display = 'none';
  submitButton.style.display = 'none';
  retryButton.style.display = 'inline-block';
  showAnswerButton.style.display = 'none';

  let incorrectAnswersHtml = '';
  for (let i = 0; i < incorrectAnswers.length; i++) {
    incorrectAnswersHtml += `
      <p>
      <br>
        <strong>Question:</strong> ${incorrectAnswers[i].question}
        <strong>Ta réponse:</strong> ${incorrectAnswers[i].incorrectAnswer}<br>
        <strong>Bonne réponse:</strong> ${incorrectAnswers[i].correctAnswer}
      </p><br><br>
    `;
  }

  resultContainer.innerHTML = `
    <p>Tu as eu un score de ${score} sur ${quizData.length}!</p>
    <p>Tes réponses incorrectes:</p>
    ${incorrectAnswersHtml}
  `;
}


submitButton.addEventListener('click', checkAnswer);
retryButton.addEventListener('click', retryQuiz);
showAnswerButton.addEventListener('click', showAnswer);

displayQuestion();
