/* ==========================================
   GALERI BUKU
   KATALOG BUKU DIGITAL
========================================== */

/* 1. DATA KOLEKSI BUKU */
/* 1. DATA KOLEKSI BUKU */
let books = [];


/* 2. MENGAMBIL ELEMEN HTML */
const bookList = document.getElementById("book-list");
const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");

const totalBuku = document.getElementById("total-buku");
const totalKategori = document.getElementById("total-kategori");
const emptyMessage = document.getElementById("empty-message");

const bookModal = document.getElementById("book-modal");
const modalBody = document.getElementById("modal-body");
const closeModal = document.getElementById("modal-close");

let lastFocusedElement = null;
let previousBodyOverflow = "";


/* 3. FUNGSI BANTUAN */
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function normalizeText(value) {
    return String(value).toLocaleLowerCase("id").trim();
}


/* 4. PLACEHOLDER COVER LOKAL */
function createCoverPlaceholder(title) {
    const safeTitle = escapeHTML(title);

    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg"
             width="420"
             height="600"
             viewBox="0 0 420 600">

            <rect width="420" height="600" fill="#edf3e9"/>

            <rect x="35" y="35"
                  width="350"
                  height="530"
                  rx="18"
                  fill="#f8f8f3"
                  stroke="#d8e2d5"
                  stroke-width="3"/>

            <path d="M150 190 Q210 155 270 190 L270 350 Q210 315 150 350 Z"
                  fill="#315d43"/>

            <path d="M210 184 L210 345"
                  stroke="#f8f8f3"
                  stroke-width="7"/>

            <path d="M150 190 Q210 155 210 184 Q270 155 270 190"
                  fill="none"
                  stroke="#d69b52"
                  stroke-width="8"/>

            <text x="210" y="415"
                  text-anchor="middle"
                  font-family="Arial, sans-serif"
                  font-size="23"
                  font-weight="700"
                  fill="#244b38">
                Sampul Buku
            </text>

            <text x="210" y="455"
                  text-anchor="middle"
                  font-family="Arial, sans-serif"
                  font-size="18"
                  fill="#59665d">
                ${safeTitle}
            </text>

            <text x="210" y="515"
                  text-anchor="middle"
                  font-family="Arial, sans-serif"
                  font-size="15"
                  fill="#b78342">
                GALERI BUKU
            </text>

        </svg>
    `;

    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}


/* 5. MEMBUAT ELEMEN GAMBAR BUKU */
function createBookImage(book, className = "") {
    const image = document.createElement("img");

    image.src = book.image;
    image.alt = `Sampul buku ${book.title}`;

    image.loading = "lazy";
    image.decoding = "async";

    if (className) {
        image.className = className;
    }

    image.addEventListener("error", function () {
        if (image.dataset.fallbackApplied === "true") {
            return;
        }

        image.dataset.fallbackApplied = "true";

        image.src = createCoverPlaceholder(book.title);
        image.alt = `Placeholder sampul buku ${book.title}`;
    });

    return image;
}


/* 6. MENAMPILKAN STATISTIK */
function displayStatistics() {
    const categories = new Set(
        books.map((book) => book.category)
    );

    totalBuku.textContent = books.length;
    totalKategori.textContent = categories.size;
}


/* 7. MENAMPILKAN PILIHAN KATEGORI */
function displayCategories() {
    const categories = [...new Set(
        books.map((book) => book.category)
    )].sort((a, b) => a.localeCompare(b, "id"));

    categoryFilter.innerHTML =
        '<option value="Semua">Semua Kategori</option>';

    categories.forEach((category) => {
        const option = document.createElement("option");

        option.value = category;
        option.textContent = category;

        categoryFilter.appendChild(option);
    });
}


/* 8. MENAMPILKAN KARTU BUKU */
function displayBooks(bookData) {
    bookList.replaceChildren();

    emptyMessage.hidden = bookData.length > 0;

    bookData.forEach((book) => {
        const card = document.createElement("article");
        card.className = "book-card";

        const cover = createBookImage(book, "book-cover");

        const info = document.createElement("div");
        info.className = "book-info";

        const category = document.createElement("span");
        category.className = "book-category";
        category.textContent = book.category;

        const title = document.createElement("h3");
        title.textContent = book.title;

        const author = document.createElement("p");
        author.textContent = book.author;

        const detailButton = document.createElement("button");

        detailButton.className = "detail-button";
        detailButton.type = "button";
        detailButton.dataset.bookId = book.id;

        detailButton.setAttribute(
            "aria-label",
            `Lihat detail ${book.title}`
        );

        detailButton.textContent = "Lihat Detail →";

        info.append(category, title, author, detailButton);

        card.append(cover, info);

        bookList.appendChild(card);
    });
}


/* 9. FITUR PENCARIAN DAN FILTER */
function filterBooks() {
    const keyword = normalizeText(searchInput.value);
    const selectedCategory = categoryFilter.value;

    const filteredBooks = books.filter((book) => {
        const searchableText = normalizeText([
            book.title,
            book.author,
            book.category,
            book.publisher
        ].join(" "));

        const matchKeyword = searchableText.includes(keyword);

        const matchCategory =
            selectedCategory === "Semua" ||
            book.category === selectedCategory;

        return matchKeyword && matchCategory;
    });

    displayBooks(filteredBooks);
}


/* 10. MENAMPILKAN MODAL DETAIL BUKU */
function showBookDetail(id) {
    const book = books.find(
        (item) => item.id === Number(id)
    );

    if (!book) return;

    lastFocusedElement = document.activeElement;

    modalBody.replaceChildren();

    const cover = createBookImage(book, "modal-book-cover");

    const info = document.createElement("div");
    info.className = "modal-info";

    const category = document.createElement("span");
    category.className = "book-category";
    category.textContent = book.category;

    const title = document.createElement("h2");
    title.id = "modal-title";
    title.textContent = book.title;

    const author = document.createElement("p");
    author.className = "author";
    author.textContent = `Oleh ${book.author}`;

    const meta = document.createElement("div");
    meta.className = "book-meta";

    [
        ["Tahun Terbit", book.year],
        ["Penerbit", book.publisher],
        ["ISBN", book.isbn]
    ].forEach(([label, value]) => {
        const row = document.createElement("p");

        const strong = document.createElement("strong");
        strong.textContent = `${label}: `;

        row.append(
            strong,
            document.createTextNode(String(value))
        );

        meta.appendChild(row);
    });

    const description = document.createElement("p");
    description.className = "description";
    description.id = "modal-description";
    description.textContent = book.description;

    info.append(
        category,
        title,
        author,
        meta,
        description
    );

    modalBody.append(cover, info);

    bookModal.classList.add("show");
    bookModal.setAttribute("aria-hidden", "false");

    previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    closeModal.focus();
}


/* 11. MENUTUP MODAL DETAIL BUKU */
function hideBookDetail() {
    if (!bookModal.classList.contains("show")) {
        return;
    }

    bookModal.classList.remove("show");
    bookModal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = previousBodyOverflow;

    if (
        lastFocusedElement instanceof HTMLElement &&
        lastFocusedElement.isConnected
    ) {
        lastFocusedElement.focus();
    }
}


/* 12. EVENT LISTENER MODAL */

// Tombol X
closeModal.addEventListener("click", hideBookDetail);


// Klik area luar modal
bookModal.addEventListener("click", (event) => {
    if (event.target === bookModal) {
        hideBookDetail();
    }
});


// Tombol Escape dan pengaturan fokus keyboard
document.addEventListener("keydown", (event) => {
    if (!bookModal.classList.contains("show")) {
        return;
    }

    if (event.key === "Escape") {
        event.preventDefault();
        hideBookDetail();
        return;
    }

    // Menjaga fokus keyboard tetap berada di dalam modal.
    if (event.key === "Tab") {
        const focusableElements = bookModal.querySelectorAll(
            'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (!firstElement || !lastElement) {
            return;
        }

        if (
            event.shiftKey &&
            document.activeElement === firstElement
        ) {
            event.preventDefault();
            lastElement.focus();
        } else if (
            !event.shiftKey &&
            document.activeElement === lastElement
        ) {
            event.preventDefault();
            firstElement.focus();
        }
    }
});


/* 13. EVENT LISTENER FITUR */

// Pencarian buku
searchInput.addEventListener("input", filterBooks);


// Filter kategori
categoryFilter.addEventListener("change", filterBooks);


// Tombol detail buku
bookList.addEventListener("click", (event) => {
    const target = event.target;

    if (!(target instanceof Element)) {
        return;
    }

    const button = target.closest(".detail-button");

    if (!button) {
        return;
    }

    showBookDetail(button.dataset.bookId);
});



/* 14. MENGAMBIL DATA BUKU DARI DATABASE MELALUI API */
async function initializeApp() {
    try {
        const response = await fetch("/api/books");

        if (!response.ok) {
            throw new Error("Gagal mengambil data buku dari server.");
        }

        books = await response.json();

        // Memperbarui statistik
        displayStatistics();

        // Memperbarui pilihan kategori
        displayCategories();

        // Menampilkan seluruh buku
        displayBooks(books);

        console.log("Galeri Buku berhasil dijalankan.");
        console.log("Total koleksi:", books.length);

        console.log(
            "Total kategori:",
            new Set(books.map((book) => book.category)).size
        );

    } catch (error) {
        console.error("Gagal memuat data buku:", error);

        bookList.replaceChildren();
        emptyMessage.textContent =
            "Data buku gagal dimuat. Silakan coba beberapa saat lagi.";
        emptyMessage.hidden = false;

        totalBuku.textContent = "0";
        totalKategori.textContent = "0";
    }
}

initializeApp();