function setStatus(message) {
  const statusEl = document.getElementById("status");
  if (statusEl) statusEl.textContent = message;
}

function renderBooksList(books) {
  const listEl = document.getElementById("booksList");
  if (!listEl) return;

  listEl.innerHTML = "";

  books.forEach((book) => {
    const li = document.createElement("li");
    li.className = "bookRow";

    const title = document.createElement("span");
    title.className = "bookTitle";
    title.textContent = book.title;

    const author = document.createElement("span");
    author.className = "bookAuthor";
    author.textContent = book.author;

    li.appendChild(title);
    li.appendChild(author);
    listEl.appendChild(li);
  });
}

async function loadBooks() {
  try {
    setStatus("Loading books...");
    const response = await fetch("/api/books");

    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }

    const books = await response.json();
    renderBooksList(books);
    setStatus(`Loaded ${books.length} books.`);
  } catch (error) {
    setStatus("Failed to load books.");
    console.error(error);
  }
}

window.addEventListener("DOMContentLoaded", loadBooks);
