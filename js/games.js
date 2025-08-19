import { Ui } from "./ui.js";
import { Details } from "./details.js";
export class Games {
  constructor() {
    this.getGames("mmorpg");
    document.querySelectorAll(".games .menu a").forEach((link) => {
      link.addEventListener("click", (e) => {
        document
          .querySelector(".games .menu .active")
          .classList.remove("active");
        e.target.classList.add("active");
        this.getGames(e.target.dataset.category);
      });
    });
    this.ui = new Ui();
  }
  async getGames(category) {
    const loading = document.querySelector(".loading");
    loading.classList.remove("d-none");
    const options = {
      method: "GET",
      headers: {
        "x-rapidapi-key": "5b5fe546dfmsh745e00b8df9965ep14d267jsna4bd6f2117d4",
        "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com",
      },
    };

    const api = await fetch(
      `https://free-to-play-games-database.p.rapidapi.com/api/games?category=${category}`,
      options
    );
    const response = await api.json();
    this.ui.displayDataGame(response);
    this. startEventDetails();
    loading.classList.add("d-none");
  }

  startEventDetails() {
    document.querySelectorAll(".card").forEach((item) => {
      item.addEventListener("click", () => {
        const id = item.dataset.id;
        this.showDetails(id);
      });
    });
  }
  showDetails(id) {
    const details = new Details(id);
    document.querySelector(".games").classList.add("d-none");
    document.querySelector(".details").classList.remove("d-none");
  }
}
