function setupRecipeFilter() {
  const root = document.querySelector("[data-recipe-filter]");
  if (!root) return;

  const cards = Array.from(document.querySelectorAll(".cards > li"));
  const search = root.querySelector("#recipe-search");
  const status = root.querySelector("#filter-status");
  const total = cards.length;
  const selected = { author: "all", cuisine: "all", course: "all" };

  function apply() {
    const query = (search?.value || "").trim().toLowerCase();
    let shown = 0;

    for (const card of cards) {
      const matchAuthor = selected.author === "all" || card.dataset.author === selected.author;
      const matchCuisine = selected.cuisine === "all" || card.dataset.cuisine === selected.cuisine;
      const matchCourse = selected.course === "all" || card.dataset.course === selected.course;
      const haystack = card.dataset.search || "";
      const matchSearch = !query || haystack.includes(query);
      const visible = matchAuthor && matchCuisine && matchCourse && matchSearch;
      card.hidden = !visible;
      if (visible) shown += 1;
    }

    if (!status) return;
    const unfiltered =
      selected.author === "all" &&
      selected.cuisine === "all" &&
      selected.course === "all" &&
      !query;
    if (unfiltered && shown === total) {
      status.textContent = "";
      return;
    }
    if (shown === 0) {
      status.textContent = "No recipes match.";
      return;
    }
    status.textContent = shown === 1 ? "1 recipe" : `${shown} recipes`;
  }

  for (const key of ["author", "cuisine", "course"]) {
    const attr = `data-filter-${key}`;
    const chips = Array.from(root.querySelectorAll(`[${attr}]`));
    for (const chip of chips) {
      chip.addEventListener("click", () => {
        selected[key] = chip.getAttribute(attr) || "all";
        for (const other of chips) {
          other.setAttribute("aria-pressed", other === chip ? "true" : "false");
        }
        apply();
      });
    }
  }

  search?.addEventListener("input", apply);
}

setupRecipeFilter();
