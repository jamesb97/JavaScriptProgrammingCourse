let books = [];

function addBook() {
  let bookName = document.getElementById("bookName").value;
  let authorName = document.getElementById("authorName").value;
  let bookDescription = document.getElementById("bookDescription").value;
  let pagesNumber = document.getElementById("pagesNumber").value;
  books.push({
    name: bookName,
    author: authorName,
    description: bookDescription,
    pages: pagesNumber,
  });
  displayBooks();
}

function displayBooks() {
  let booksContainer = document.getElementById("books");
  booksContainer.innerHTML = "";
  books.forEach((book) => {
    let bookElement = document.createElement("div");
    bookElement.innerHTML = `
    <h3>${book.name}</h3>
    <p>${book.author}</p>
    <p>${book.description}</p>
    <p>${book.pages}</p>
    `;
    booksContainer.appendChild(bookElement);
  });
}

displayBooks();

document.getElementById("addBook").addEventListener("click", addBook);
