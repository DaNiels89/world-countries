const continentsView = document.querySelector("#continents");

function showContinents(countries) {
  const groups = Object.entries(Object.groupBy(countries, getContinent));
  groups.sort(([a], [b]) => a.localeCompare(b));

  for (const [name, list] of groups) {
    const details = document.createElement("details");
    details.name = "continent";
    addText(details, "summary", `${name} (${list.length})`);

    const ul = document.createElement("ul");
    list.sort((a, b) => a.name.localeCompare(b.name));

    for (const country of list) {
      const item = document.createElement("li");
      const img = document.createElement("img");
      img.src = `https://flagcdn.com/${country.alpha2Code.toLowerCase()}.svg`;
      img.alt = "";
      img.width = 32;
      img.height = 22;
      img.loading = "lazy";

      item.append(img, country.name);
      ul.append(item);
    }

    details.append(ul);
    continentsView.append(details);
  }
}