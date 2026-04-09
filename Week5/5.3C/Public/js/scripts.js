function setStatus(message) {
  var statusEl = document.getElementById("status");
  if (statusEl) statusEl.textContent = message;
}

function renderBooksList(books) {
  var listEl = document.getElementById("booksList");
  if (!listEl) return;

  listEl.innerHTML = "";

  books.forEach(function (book) {
    var li = document.createElement("li");
    li.className = "bookRow";
    li.setAttribute("role", "button");
    li.tabIndex = 0;
    li.dataset.id = book.id;

    var title = document.createElement("span");
    title.className = "bookTitle";
    title.textContent = book.title;

    var price = document.createElement("span");
    price.className = "bookPrice";
    price.textContent = (book.price || "") + " AUD";

    li.appendChild(title);
    li.appendChild(price);
    listEl.appendChild(li);
  });
}

function hideBookDetails() {
  var panel = document.getElementById("bookDetails");
  if (panel) panel.hidden = true;
}

function showBookDetails(book) {
  var panel = document.getElementById("bookDetails");
  if (!panel) return;

  document.getElementById("detailTitle").textContent = book.title || "";
  document.getElementById("detailAuthor").textContent = book.author || "";
  document.getElementById("detailYear").textContent =
    book.year != null ? String(book.year) : "";
  document.getElementById("detailGenre").textContent = book.genre || "";
  document.getElementById("detailSummary").textContent = book.summary || "";
  document.getElementById("detailPrice").textContent =
    (book.price || "") + " AUD";

  panel.hidden = false;
}

async function fetchAllBooks() {
  try {
    setStatus("Loading books...");
    hideBookDetails();

    var response = await fetch("/api/books");
    if (!response.ok) throw new Error("Request failed: " + response.status);

    var result = await response.json();
    var books = result.data;

    renderBooksList(books);
    setStatus(
      "Showing " + books.length + " book(s). Click a title to see details."
    );
  } catch (error) {
    setStatus("Failed to load books.");
    console.error(error);
  }
}

async function fetchBookById(id) {
  try {
    setStatus("Loading book details...");
    var response = await fetch("/api/books/" + encodeURIComponent(id));
    if (!response.ok) throw new Error("Request failed: " + response.status);

    var result = await response.json();
    showBookDetails(result.data);
    setStatus("Book details loaded.");
  } catch (error) {
    setStatus("Failed to load book details.");
    console.error(error);
    hideBookDetails();
  }
}

function onBooksListClick(event) {
  var row = event.target.closest(".bookRow");
  if (!row || !row.dataset.id) return;
  fetchBookById(row.dataset.id);
}

function onBooksListKeydown(event) {
  if (event.key !== "Enter" && event.key !== " ") return;
  var row = event.target.closest(".bookRow");
  if (!row || !row.dataset.id) return;
  event.preventDefault();
  fetchBookById(row.dataset.id);
}

document.addEventListener("DOMContentLoaded", function () {
  var btn = document.getElementById("btnGetAll");
  if (btn) btn.addEventListener("click", fetchAllBooks);

  var listEl = document.getElementById("booksList");
  if (listEl) {
    listEl.addEventListener("click", onBooksListClick);
    listEl.addEventListener("keydown", onBooksListKeydown);
  }
});
