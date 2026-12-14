let page = 1;
//one const per id
const statusText = document.getElementById("status");
const results = document.getElementById("results");
const pageLabel = document.getElementById("page-label");
const prevButton = document.getElementById("prev-btn");
const nextButton = document.getElementById("next-btn");

//fetch w loading and error

async function loadPage() {
  try {
    const url = `https://rickandmortyapi.com/api/character?page=${page}`;
    results.textContent = "";
    statusText.textContent = "Loading....";
    // await means wait till the server answers
    const response = await fetch(url);

    if (!response.ok) {
      statusText.textContent = `Something went wrong (status $ {response.status}).`;
      return;
    }
    const data = await response.json();
    console.log(data);
    statusText.textContent = "";
  } catch (error) {
    console.log(error);
    statusText.textContent = "Can't reach the server. Check the connection.";
  }
}
loadPage();
