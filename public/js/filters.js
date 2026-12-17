const filters = document.querySelectorAll(".filter");

filters.forEach((filter) => {
    filter.addEventListener("click", () => {
        const category = filter.dataset.category;

        window.location.href = `/listings?category=${encodeURIComponent(category)}`;
    });
});