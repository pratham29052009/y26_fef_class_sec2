document.addEventListener("DOMContentLoaded", () => {
  const chips = document.querySelectorAll(".category-chip");
  const wrappers = document.querySelectorAll(".card-query-wrapper");
  const searchForm = document.getElementById("searchForm");
  const searchInput = document.getElementById("searchInput");
  const resultCount = document.getElementById("resultCount");
  const cartCount = document.getElementById("cartCount");
  const addButtons = document.querySelectorAll(".add-btn");
  const statusToast = document.getElementById("statusToast");

  let activeCategory = "All";
  let itemsInCart = 0;

  function applyFilters() {
    const query = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    wrappers.forEach((wrapper) => {
      const card = wrapper.querySelector(".restaurant-card");
      const category = card.dataset.category;
      const searchableText = card.dataset.name.toLowerCase();

      const matchesCategory = activeCategory === "All" || category === activeCategory;
      const matchesQuery = query === "" || searchableText.includes(query);

      if (matchesCategory && matchesQuery) {
        wrapper.style.display = "";
        visibleCount += 1;
      } else {
        wrapper.style.display = "none";
      }
    });

    resultCount.textContent = `${visibleCount} ${visibleCount === 1 ? "restaurant" : "restaurants"}`;
  }

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chips.forEach((btn) => btn.classList.remove("active"));
      chip.classList.add("active");
      activeCategory = chip.dataset.category;
      applyFilters();
    });
  });

  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    applyFilters();
  });

  searchInput.addEventListener("input", applyFilters);

  addButtons.forEach((button) => {
    button.addEventListener("click", () => {
      itemsInCart += 1;
      cartCount.textContent = String(itemsInCart);
      statusToast.textContent = `Added "${button.dataset.item}" to cart`;
    });
  });
});