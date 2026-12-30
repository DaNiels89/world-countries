const stats = document.querySelector("#stats");
const numberFormat = new Intl.NumberFormat("en-US", {
  notation: "compact",
  maximumFractionDigits: 1,
});

const southAmericaCodes = ["AR", "BO", "BR", "CL", "CO", "EC", "FK", "GF", "GY", "PE", "PY", "SR", "UY", "VE"];

function getContinent(country) {
  if (/Antarctic|Polar/.test(country.region)) return "Antarctica";
  if (southAmericaCodes.includes(country.alpha2Code)) return "South America";
  if (country.region === "Americas") return "North America";
  return country.region;
}

function addText(parent, tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  parent.append(element);
}

function total(list, key) {
  return list.reduce((sum, country) => sum + (country[key] ?? 0), 0);
}

function showStats(countries) {
  const worldPopulation = total(countries, "population");
  const continents = Object.entries(Object.groupBy(countries, getContinent));

  continents.sort(([, a], [, b]) => total(b, "population") - total(a, "population"));

  addText(stats, "p", `${continents.length} continents, ${countries.length} countries and territories, ${numberFormat.format(worldPopulation)} people`);

  for (const [name, list] of continents) {
    const card = document.createElement("article");
    addText(card, "h2", name);
    addText(card, "p", `Countries and territories: ${list.length}`);

    if (name === "Antarctica") {
      addText(card, "p", "No permanent residents");
    } else {
      const population = total(list, "population");
      const share = Math.round((population / worldPopulation) * 100);
      const density = Math.round(population / total(list, "area"));
      const largest = list.reduce((a, b) => (b.population > a.population ? b : a));

      addText(card, "p", `Population: ${numberFormat.format(population)} (${share}% of the world)`);
      addText(card, "p", `People per km²: ${density}`);
      addText(card, "p", `Most populated: ${largest.name}`);
    }

    stats.append(card);
  }
}
