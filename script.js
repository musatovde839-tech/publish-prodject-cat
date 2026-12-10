
const searchInput = document.querySelector("#catSearch");
const searchButton = document.querySelector("#searchButton");
const cats = document.querySelectorAll("#catList li");

function searchCats() {
    const searchText = searchInput.value.toLowerCase().trim();

    cats.forEach(cat => {
        const catName = cat.textContent.toLowerCase();

        if (catName.includes(searchText)) {
            cat.style.display = "";
        } else {
            cat.style.display = "none";
        }
    });
}

searchButton.addEventListener("click", searchCats);

searchInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        searchCats();
    }
});
