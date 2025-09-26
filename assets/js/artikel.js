document.addEventListener("DOMContentLoaded", () => {
  const homeContent = document.getElementById("home-content");
  const articlesContent = document.getElementById("articles-content");
  const homeLink = document.getElementById("home-link");
  const articlesLink = document.getElementById("articles-link");
  const aboutContent = document.getElementById("about");
  const contactContent = document.getElementById("contact");

  const homeLogo = document.getElementById("home-logo");
  if (homeLogo && homeLink) {
    homeLogo.addEventListener("click", function (e) {
      e.preventDefault();
      homeLink.click();
    });
  }

  const renderArticles = () => {
    if (articlesContent && typeof data_artikel !== "undefined") {
      articlesContent.innerHTML = ""; // Kosongkan dulu
      data_artikel.forEach((artikel) => {
        const card = document.createElement("div");
        card.classList.add("article-card");
        card.innerHTML = `
                    <div class="card-image">
                        <img src="${artikel.image}" alt="${artikel.title}">
                    </div>
                    <div class="card-content">
                        <h3 class="card-title">${artikel.title}</h3>
                        <p class="card-description">${artikel.description}</p>
                    </div>
                `;
        articlesContent.appendChild(card);
      });
    }
  };

  const showHomePage = () => {
    homeContent.classList.remove("hidden");
    aboutContent.classList.remove("hidden");
    contactContent.classList.remove("hidden");
    articlesContent.classList.add("hidden");

    homeLink.parentElement.classList.add("active");
    articlesLink.parentElement.classList.remove("active");
  };

  const showArticlesPage = () => {
    homeContent.classList.add("hidden");
    aboutContent.classList.add("hidden");
    contactContent.classList.add("hidden");
    articlesContent.classList.remove("hidden");

    homeLink.parentElement.classList.remove("active");
    articlesLink.parentElement.classList.add("active");
  };

  homeLink.addEventListener("click", (e) => {
    e.preventDefault(); // Mencegah link pindah halaman
    showHomePage();
  });

  articlesLink.addEventListener("click", (e) => {
    e.preventDefault(); // Mencegah link pindah halaman
    showArticlesPage();
  });

  renderArticles();
  showHomePage();
});
