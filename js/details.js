import { Ui } from "./ui.js";
export class Details {
  constructor(id) {
    this.ui = new Ui();
    document.getElementById("btnClose").addEventListener("click", () => {
      document.querySelector(".games").classList.remove("d-none");
      document.querySelector(".details").classList.add("d-none");
    });
    this.getDetails(id);
  }
  async getDetails(gameId) {
    const loading = document.querySelector(".loading");
    loading.classList.remove("d-none");
    const options = {
      method: "GET",
      headers: {
        "x-rapidapi-key": "5b5fe546dfmsh745e00b8df9965ep14d267jsna4bd6f2117d4",
        "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com",
      },
    };
    const url = await fetch(
      `https://free-to-play-games-database.p.rapidapi.com/api/game?id=${gameId}`,
      options
    );
    const response = await url.json();
    this.ui.displayDetails(response);
    loading.classList.add("d-none");
  }
}
