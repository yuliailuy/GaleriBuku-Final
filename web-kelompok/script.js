/* ==========================================
   GALERI BUKU
   KATALOG BUKU DIGITAL
========================================== */

/* 1. DATA KOLEKSI BUKU */
const books = [
    {
        id: 1,
        title: "Laskar Pelangi",
        author: "Andrea Hirata",
        category: "Novel",
        year: 2005,
        publisher: "Bentang Pustaka",
        isbn: "9789793062792",
        description: "Kisah inspiratif sepuluh anak dari Belitung yang berjuang mendapatkan pendidikan dan meraih impian mereka.",
        image: "https://covers.openlibrary.org/b/isbn/9789793062792-L.jpg"
    },
    {
        id: 2,
        title: "Bumi Manusia",
        author: "Pramoedya Ananta Toer",
        category: "Novel",
        year: 1980,
        publisher: "Hasta Mitra",
        isbn: "9789798659126",
        description: "Novel yang mengisahkan Minke, seorang pemuda pribumi pada masa kolonial, serta perjuangannya menghadapi ketidakadilan dan perubahan sosial.",
        image: "https://books.google.com/books/content?id=lxoTAAAAMAAJ&img=1&printsec=frontcover&zoom=1"
    },
    {
        id: 3,
        title: "Atomic Habits",
        author: "James Clear",
        category: "Pengembangan Diri",
        year: 2018,
        publisher: "Avery",
        isbn: "9780735211292",
        description: "Buku tentang bagaimana perubahan kecil dan kebiasaan sederhana dapat menghasilkan perubahan besar dalam kehidupan.",
        image: "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg"
    },
    {
        id: 4,
        title: "Filosofi Teras",
        author: "Henry Manampiring",
        category: "Filsafat",
        year: 2018,
        publisher: "Penerbit Buku Kompas",
        isbn: "9786233469319",
        description: "Pengantar filsafat Stoisisme yang membahas cara mengelola emosi negatif dan membangun ketangguhan mental dalam menghadapi kehidupan.",
        image: "https://image.gramedia.net/rs%3Afit%3A0%3A0/f%3Awebp/plain/https%3A/cdn.gramedia.com/uploads/picture_meta/2023/11/27/kjf6cgigkomf6sy9o5qauu.jpg"
    },
    {
        id: 5,
        title: "Rich Dad Poor Dad",
        author: "Robert T. Kiyosaki",
        category: "Bisnis",
        year: 1997,
        publisher: "Warner Books",
        isbn: "9781612680194",
        description: "Buku yang membahas pemahaman dasar mengenai keuangan, aset, kewajiban, dan pola pikir dalam mengelola uang.",
        image: "https://covers.openlibrary.org/b/isbn/9781612680194-L.jpg"
    },
    {
        id: 6,
        title: "Pemrograman Python Komplet",
        author: "Jubilee Enterprise",
        category: "Teknologi",
        year: 2024,
        publisher: "Elex Media Komputindo",
        isbn: "9786230060137",
        description: "Panduan mempelajari Python dari dasar hingga tingkat lanjut, meliputi variabel, struktur data, fungsi, pemrograman berorientasi objek, regular expression, dan Flask.",
        image: "https://img.elexmedia.id/images/books/204/kzfuf5b9ha_1766473763.png"
    },
    {
        id: 7,
        title: "Think Again",
        author: "Adam Grant",
        category: "Pengembangan Diri",
        year: 2021,
        publisher: "Viking",
        isbn: "9781984878106",
        description: "Buku yang mengajak pembaca untuk mempertanyakan kembali asumsi, terbuka terhadap sudut pandang baru, dan mengembangkan kemampuan berpikir ulang.",
        image: "https://covers.openlibrary.org/b/isbn/9781984878106-L.jpg"
    },
    {
        id: 8,
        title: "Sebuah Seni untuk Bersikap Bodo Amat",
        author: "Mark Manson",
        category: "Pengembangan Diri",
        year: 2016,
        publisher: "HarperOne",
        isbn: "9780062457714",
        description: "Buku yang membahas pentingnya menentukan prioritas dan memilih hal-hal yang benar-benar berarti dalam kehidupan.",
        image: "https://covers.openlibrary.org/b/isbn/9780062457714-L.jpg"
    }
];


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


/* 14. INISIALISASI APLIKASI */
function initializeApp() {
    displayStatistics();

    displayCategories();

    displayBooks(books);

    console.log("Galeri Buku berhasil dijalankan.");

    console.log("Total koleksi:", books.length);

    console.log(
        "Total kategori:",
        new Set(books.map((book) => book.category)).size
    );
}

initializeApp();
