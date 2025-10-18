// script.js - Handles localStorage for books

class BookLibrary {
    constructor() {
        this.books = JSON.parse(localStorage.getItem('books')) || [];
    }

    addBook(book) {
        book.id = Date.now().toString();
        this.books.push(book);
        this.save();
    }

    getBook(id) {
        return this.books.find(book => book.id === id);
    }

    getAllBooks() {
        return this.books;
    }

    save() {
        localStorage.setItem('books', JSON.stringify(this.books));
    }
}

const library = new BookLibrary();

// For upload.html
function handleUpload(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const file = formData.get('cover');
    const reader = new FileReader();
    reader.onload = function(e) {
        const book = {
            cover: e.target.result,
            synopsis: formData.get('synopsis'),
            driveLink: formData.get('drive-link'),
            rating: parseInt(formData.get('rating'))
        };
        library.addBook(book);
        alert('Libro subido exitosamente!');
        event.target.reset();
    };
    reader.readAsDataURL(file);
}

// For index.html (library)
function displayBooks() {
    const booksContainer = document.getElementById('books-container');
    booksContainer.innerHTML = '';
    library.getAllBooks().forEach(book => {
        const bookElement = document.createElement('div');
        bookElement.className = 'book';
        bookElement.innerHTML = `
            <img src="${book.cover}" alt="Portada" onclick="viewBook('${book.id}')">
            <div class="rating">${'★'.repeat(book.rating)}${'☆'.repeat(5 - book.rating)}</div>
        `;
        booksContainer.appendChild(bookElement);
    });
}

function viewBook(id) {
    window.location.href = `book-detail.html?id=${id}`;
}

// For book-detail.html
function loadBookDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');
    const book = library.getBook(id);
    if (book) {
        document.getElementById('book-cover').src = book.cover;
        document.getElementById('book-synopsis').textContent = book.synopsis;
        document.getElementById('book-link').href = book.driveLink;
    }
}
