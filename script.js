const quoteText = document.getElementById("quote");
const quoteAuthor = document.getElementById("author");
const button = document.getElementById("btn");
const status = document.getElementById("status");

async function generateQuote() {
  status.textContent = "Loading...";

  try {
    const response = await fetch("https://quotes-api.domiadi.com/");
    const data = await response.json();

    quoteText.textContent = `"${data.quote}"`;
    quoteAuthor.textContent = `— ${data.from}`;

    status.textContent = "";
  } catch (error) {
    status.textContent = "Error loading quote. Try again!";
  }
}

button.addEventListener("click", generateQuote);
