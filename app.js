const url = "https://countries.dev/countries?fields=name,alpha2Code,region,population,area,capital";
const menu = document.querySelector("#menu");
const flag = document.querySelector("#flag");
const question = document.querySelector("#question");
const options = document.querySelector("#options");

let quizCountries = [];
let currentCountry;
let answerKey;

function randomIndex(length) {
  return Math.floor(Math.random() * length);
}

function showOptions() {
  const correct = currentCountry[answerKey];
  const choices = [];

  while (choices.length < 3) {
    const choice = quizCountries[randomIndex(quizCountries.length)][answerKey];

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
  answerKey = "name";
  currentCountry = quizCountries[randomIndex(quizCountries.length)];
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

  for (const button of options.children) {
    button.disabled = true;
    if (button.textContent === correct) button.classList.add("correct");
  }

  if (clicked.textContent !== correct) clicked.classList.add("wrong");

  const next = answerKey === "name" ? showCapitalQuestion : showCountryQuestion;
  setTimeout(next, 1500);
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
startApp();