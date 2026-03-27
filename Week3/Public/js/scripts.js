const STORAGE_KEY = "book_list";

const imageStatus = {
  "Want to read": "/Images/book1.png",
  "Reading": "/Images/book2.png",
  "Finished": "/Images/book3.png"
};

function statusColor(status) {
  if (status === "Want to read") return "#1e88e5";
  if (status === "Reading") return "#fb8c00";
  if (status === "Finished") return "#43a047";
  return "#616161";
}

function uid() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) return crypto.randomUUID();
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}

const state = { items: [], editingId: null };

function loadItems() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    state.items = raw ? JSON.parse(raw) : [];
  } catch (err) {
    state.items = [];
  }
}

function saveItems() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
}

function pickImageForStatus(status) {
  return imageStatus[status] || imageStatus["Want to read"];
}

function getFormValues() {
  const title = $("#bookTitle").val().trim();
  const author = $("#bookAuthor").val().trim();
  const status = $("#bookStatus").val();
  const ratingRaw = $("#bookRating").val();
  const notes = $("#bookNotes").val().trim();

  if (!title) return null;

  const rating = ratingRaw === "" ? 0 : Number(ratingRaw);
  if (Number.isNaN(rating) || rating < 0 || rating > 5) return null;

  return { title, author, status, rating, notes };
}

function renderCard(item) {
  const image = item.image || pickImageForStatus(item.status);
  const badge = `<span class="status-badge" style="background:${statusColor(item.status)};">${item.status}</span>`;

  const rating = Math.max(0, Math.min(5, Number(item.rating) || 0));
  let stars = "";
  for (let n = 1; n <= 5; n++) {
    const on = n <= rating;
    const icon = on ? "star" : "star_border";
    const color = on ? "#ffd54f" : "#bdbdbd";
    stars += `<i class="material-icons star-icon" style="color:${color};">${icon}</i>`;
  }
  const notes = item.notes ? `<p class="notes">${item.notes}</p>` : "";

  return `
    <div class="col s12 m6 l4">
      <div class="card medium">
        <div class="card-image">
          <img src="${image}" alt="${item.title} cover">
          ${badge}
        </div>
        <div class="card-content">
          <div class="book-title">${item.title}</div>
          <div class="book-author grey-text text-darken-2">${item.author || "Unknown author"}</div>
          <div class="rating-row">${stars}</div>
          ${notes}
        </div>
        <div class="card-action" style="padding-top: 0;">
          <a href="#!" class="btn-small" data-action="edit" data-id="${item.id}">Edit</a>
          <a href="#!" class="btn-small red lighten-1" data-action="delete" data-id="${item.id}">Delete</a>
        </div>
      </div>
    </div>
  `;
}

function render() {
  const query = $("#searchInput").val().trim().toLowerCase();
  const statusFilter = $("#statusFilter").val();

  let filtered = state.items.slice();

  if (statusFilter && statusFilter !== "all") {
    filtered = filtered.filter((i) => i.status === statusFilter);
  }

  if (query) {
    filtered = filtered.filter((i) => `${i.title} ${i.author || ""}`.toLowerCase().includes(query));
  }

  filtered.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));

  $("#bookSection").empty();
  if (filtered.length === 0) {
    $("#emptyState").show();
    return;
  }
  $("#emptyState").hide();

  filtered.forEach((item) => $("#bookSection").append(renderCard(item)));
}

function openAddModal() {
  state.editingId = null;
  $("#modalTitle").text("Add Book");
  $("#bookForm")[0].reset();
  $("#bookStatus").val("Want to read");
  $("#bookStatus").formSelect();
  $("#saveBookBtn").text("Save");
}

function openEditModal(id) {
  const item = state.items.find((x) => x.id === id);
  if (!item) return;

  state.editingId = id;
  $("#modalTitle").text("Edit Book");

  $("#bookTitle").val(item.title);
  $("#bookAuthor").val(item.author || "");
  $("#bookStatus").val(item.status);
  $("#bookRating").val(item.rating || 0);
  $("#bookNotes").val(item.notes || "");
  $("#bookStatus").formSelect();

  $("#saveBookBtn").text("Save");
  $("#addModal").modal("open");
}

function closeModal() {
  $("#addModal").modal("close");
}

function handleSave() {
  const values = getFormValues();
  if (!values) {
    alert("Please enter a valid title (rating must be 0-5).");
    return;
  }

  const image = pickImageForStatus(values.status);

  if (state.editingId) {
    state.items = state.items.map((i) =>
      i.id === state.editingId ? { ...i, ...values, image, updatedAt: Date.now() } : i
    );
    alert("Book updated!");
  } else {
    state.items.unshift({
      id: uid(),
      ...values,
      image,
      createdAt: Date.now(),
      updatedAt: Date.now()
    });
    alert("Book added!");
  }

  saveItems();
  closeModal();
  render();
}

function handleDelete(id) {
  const item = state.items.find((x) => x.id === id);
  const title = item ? item.title : "this book";

  if (!window.confirm(`Delete "${title}"?`)) return;

  state.items = state.items.filter((i) => i.id !== id);
  saveItems();
  render();
  alert("Book deleted.");
}

$(document).ready(function () {
  $(".modal").modal();
  $("select").formSelect();

  loadItems();
  render();

  $("#openAdd").on("click", function (e) {
    e.preventDefault();
    openAddModal();
    $("#addModal").modal("open");
  });

  $("#saveBookBtn").on("click", function (e) {
    e.preventDefault();
    handleSave();
  });

  $("#bookSection").on("click", '[data-action="edit"]', function (e) {
    e.preventDefault();
    openEditModal($(this).data("id"));
  });

  $("#bookSection").on("click", '[data-action="delete"]', function (e) {
    e.preventDefault();
    handleDelete($(this).data("id"));
  });

  $("#searchInput").on("input", function () {
    render();
  });

  $("#statusFilter").on("change", function () {
    render();
  });
});

    