const list = document.querySelector("#country-list");

function addText(parent, tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  parent.append(element);
}

for (const country of countries) {
  const item = document.createElement("li");
  const population = country.population.toLocaleString("en-US");
  const languages = country.languages.join(", ");
  addText(item, "h2", country.name);
  addText(item, "p", `Capital: ${country.capital}`);
  addText(item, "p", `Continent: ${country.continent}`);
  addText(item, "p", `Population: ${population}`);
  addText(item, "p", `Languages: ${languages}`);
  list.append(item);
}