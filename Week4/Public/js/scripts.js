const bookForm = document.getElementById("bookForm");
const bookList = document.getElementById("bookList");
const loading = document.getElementById("loading");
const empty = document.getElementById("empty");
const formMessage = document.getElementById("formMessage");

function showMessage(text, isError) {
  formMessage.textContent = text;
  formMessage.classList.toggle("error", Boolean(isError));
}

async function loadBooks() {
  loading.classList.remove("hidden");
  bookList.classList.add("hidden");
  empty.classList.add("hidden");

  try {
    const res = await fetch("/api/books");
    if (!res.ok) throw new Error("Failed to load");
    const books = await res.json();

    loading.classList.add("hidden");
    bookList.innerHTML = "";

    if (books.length === 0) {
      empty.classList.remove("hidden");
      return;
    }

    const coverImages = [
      "/Images/book1.png",
      "/Images/book2.png",
      "/Images/book3.png",
    ];

    books.forEach((book, index) => {
      const card = document.createElement("div");
      card.className = "book-card";

      const cover = document.createElement("img");
      cover.className = "book-cover";
      cover.src = coverImages[index % coverImages.length];
      cover.alt = `Cover for ${book.title}`;

      const body = document.createElement("div");
      body.className = "book-card-body";

      const title = document.createElement("div");
      title.className = "book-card-title";
      title.textContent = book.title;

      const meta = document.createElement("div");
      meta.className = "book-card-meta";
      const yearBadge =
        book.year != null && book.year !== ""
          ? `<span class="book-year">${book.year}</span>`
          : "";
      meta.innerHTML = `<span class="book-author">${book.author || "—"}</span>${yearBadge}`;

      const del = document.createElement("button");
      del.type = "button";
      del.className = "btn danger";
      del.textContent = "Delete";
      del.addEventListener("click", () => removeBook(book.id));

      body.appendChild(title);
      body.appendChild(meta);
      body.appendChild(del);

      card.appendChild(cover);
      card.appendChild(body);
      bookList.appendChild(card);
    });

    bookList.classList.remove("hidden");
  } catch (err) {
    loading.classList.add("hidden");
    showMessage("Could not load books. Is the server running?", true);
  }
}

async function removeBook(id) {
  if (!confirm("Delete this book?")) return;
  try {
    const res = await fetch(`/api/books/${id}`, { method: "DELETE" });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      throw new Error(data.error || "Delete failed");
    }
    await loadBooks();
  } catch (err) {
    showMessage(err.message || "Could not delete.", true);
  }
}

bookForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  showMessage("");

  const title = document.getElementById("title").value.trim();
  const author = document.getElementById("author").value.trim();
  const yearRaw = document.getElementById("year").value.trim();

  const body = { title, author };
  if (yearRaw !== "") body.year = yearRaw;

  try {
    const res = await fetch("/api/books", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      showMessage(data.error || "Could not add book.", true);
      return;
    }
    bookForm.reset();
    showMessage("Book added.");
    await loadBooks();
  } catch (err) {
    showMessage("Network error. Is the server running?", true);
  }
});

loadBooks();
