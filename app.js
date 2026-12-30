const url = "https://countries.dev/countries?fields=name,alpha2Code,region,population,area,capital";
const menu = document.querySelector("#menu");
const flag = document.querySelector("#flag");
const question = document.querySelector("#question");
const options = document.querySelector("#options");
const scoreText = document.querySelector("#score");
const continentSelect = document.querySelector("#continent-select");
const storageKey = "world-countries-score";

let quizCountries = [];
let pool = [];
let currentCountry;
let answerKey;
let timer;
let score = JSON.parse(localStorage.getItem(storageKey)) ?? {
  correct: 0,
  total: 0,
  streak: 0,
  best: 0,
};

function showScore() {
  scoreText.textContent = `Score: ${score.correct}/${score.total} · Streak: ${score.streak} · Best: ${score.best}`;
}

function updateScore(isCorrect) {
  score.total++;

  if (isCorrect) {
    score.correct++;
    score.streak++;
    score.best = Math.max(score.best, score.streak);
  } else {
    score.streak = 0;
  }

  localStorage.setItem(storageKey, JSON.stringify(score));
  showScore();
}

function randomIndex(length) {
  return Math.floor(Math.random() * length);
}

function showOptions() {
  const correct = currentCountry[answerKey];
  const choices = [];

  while (choices.length < 3) {
    const choice = pool[randomIndex(pool.length)][answerKey];

    if (choice !== correct && !choices.includes(choice)) {
      choices.push(choice);
    }
  }

  choices.splice(randomIndex(4), 0, correct);
  options.replaceChildren();

  for (const choice of choices) {
    const button = document.createElement("button");
    button.textContent = choice;
    options.append(button);
  }
}

function showCountryQuestion() {
  const selected = continentSelect.value;
  pool = selected === "all"
    ? quizCountries
    : quizCountries.filter((country) => getContinent(country) === selected);

  answerKey = "name";
  currentCountry = pool[randomIndex(pool.length)];
  flag.src = `https://flagcdn.com/${currentCountry.alpha2Code.toLowerCase()}.svg`;
  question.textContent = "Which country is this?";
  showOptions();
}

function showCapitalQuestion() {
  answerKey = "capital";
  question.textContent = `What is the capital of ${currentCountry.name}?`;
  showOptions();
}

function checkAnswer(event) {
  const clicked = event.target.closest("button");
  if (!clicked) return;

  const correct = currentCountry[answerKey];
  const isCorrect = clicked.textContent === correct;

  for (const button of options.children) {
    button.disabled = true;
    if (button.textContent === correct) button.classList.add("correct");
  }

  if (!isCorrect) clicked.classList.add("wrong");
  updateScore(isCorrect);

  const next = answerKey === "name" ? showCapitalQuestion : showCountryQuestion;
  timer = setTimeout(next, 1500);
}

function changeContinent() {
  clearTimeout(timer);
  showCountryQuestion();
}

function switchView(event) {
  const button = event.target.closest("button");
  if (!button) return;

  for (const section of document.querySelectorAll("section")) {
    section.hidden = section.id !== button.dataset.view;
  }
}

async function startApp() {
  const response = await fetch(url);
  const countries = await response.json();
  quizCountries = countries.filter((country) => country.capital);
  showStats(countries);
  showContinents(countries);
  showCountryQuestion();
}

menu.addEventListener("click", switchView);
options.addEventListener("click", checkAnswer);
continentSelect.addEventListener("change", changeContinent);
showScore();
startApp();