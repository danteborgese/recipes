function setupRecipeFilter() {
  const root = document.querySelector("[data-recipe-filter]");
  if (!root) return;

  const cards = Array.from(document.querySelectorAll(".cards > li"));
  const chips = Array.from(root.querySelectorAll("[data-filter-author]"));
  const search = root.querySelector("#recipe-search");
  const status = root.querySelector("#filter-status");
  const total = cards.length;
  let author = "all";

  function apply() {
    const query = (search?.value || "").trim().toLowerCase();
    let shown = 0;

    for (const card of cards) {
      const matchAuthor = author === "all" || card.dataset.author === author;
      const haystack = card.dataset.search || "";
      const matchSearch = !query || haystack.includes(query);
      const visible = matchAuthor && matchSearch;
      card.hidden = !visible;
      if (visible) shown += 1;
    }

    if (!status) return;
    if (shown === total && author === "all" && !query) {
      status.textContent = "";
      return;
    }
    if (shown === 0) {
      status.textContent = "No recipes match.";
      return;
    }
    status.textContent =
      shown === 1 ? "1 recipe" : `${shown} recipes`;
  }

  for (const chip of chips) {
    chip.addEventListener("click", () => {
      author = chip.dataset.filterAuthor || "all";
      for (const other of chips) {
        other.setAttribute("aria-pressed", other === chip ? "true" : "false");
      }
      apply();
    });
  }

  search?.addEventListener("input", apply);
}

setupRecipeFilter();
