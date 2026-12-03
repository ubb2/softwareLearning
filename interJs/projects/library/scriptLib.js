const myLibrary = [];
const tableLib = document.querySelector(".lib");
const tableHeader = document.querySelector(".tableHeader");
const newBookForm = document.querySelector("#newBookForm");
const bookTemp = document.querySelector(".lib");

function Book(name, pages, author, read) {
  this.name = name;
  this.pages = pages;
  this.author = author;
  this.id = crypto.randomUUID();
  this.read = read;
}

function addBook(n, p, a) {
  myLibrary.push(new Book(n, p, a));
}

addBook("title1", 300, "author1", false);
addBook("title2", 300, "author2", false);
addBook("title3", 300, "author3", false);
addBook("title4", 300, "author4", false);
updateTable();

function updateTable() {
  tableLib.replaceChildren(tableHeader);
  for (let i = 0; i < myLibrary.length; i++) {
    let newBook = document.createElement("tr");
    let newId = document.createElement("td");
    newId.textContent = myLibrary[i].id;
    let newName = document.createElement("td");
    newName.textContent = myLibrary[i].name;
    let newAuthor = document.createElement("td");
    newAuthor.textContent = myLibrary[i].author;
    let newPages = document.createElement("td");
    newPages.textContent = myLibrary[i].pages;
    let tableFinished = document.createElement("td");
    readBox = document.createElement("input");
    readBox.type = "checkbox";
    readBox.id = "readBox";
    readBox.checked = myLibrary[i].read == true;
    if (myLibrary[i].read) {
      tableFinished.textContent = "yes!";
      readBox.value = "yes";
    } else {
      tableFinished.textContent = "no";
      readBox.value = "no";
    }
    removeButton = document.createElement("button");
    removeButton.id = "removeButton";
    removeButton.dataset.id = myLibrary[i].id;
    removeButton.textContent = "remove";
    tableRemove = document.createElement("td");
    tableRemove.append(removeButton);
    tableFinished.append(readBox);
    newBook.append(
      newId,
      newName,
      newAuthor,
      newPages,
      tableFinished,
      tableRemove,
    );
    tableLib.append(newBook);
  }
}

newBookForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const bookData = new FormData(e.target);
  addBook(
    bookData.get("title"),
    bookData.get("pages"),
    bookData.get("author"),
    bookData.get("read"),
  );
  updateTable();
  newBookForm.reset();
});

bookTemp.addEventListener("click", (e) => {
  console.log(e.target.id);
  if (e.target.id == "readBox") {
    let bookTemp = e.target.parentElement;
    if (e.target.checked) {
      bookTemp.textContent = "yes!";
      readBox = document.createElement("input");
      readBox.type = "checkbox";
      readBox.id = "readBox";
      readBox.checked = true;
      bookTemp.append(readBox);
    } else {
      bookTemp.textContent = "no";
      readBox = document.createElement("input");
      readBox.type = "checkbox";
      readBox.id = "readBox";
      readBox.checked = false;
      bookTemp.append(readBox);
    }
  } else if (e.target.id == "removeButton") {
    for (let i = 0; i < myLibrary.length; i++) {
      if (myLibrary[i].id == e.target.dataset.id) {
        myLibrary.splice(i, 1);
      }
    }
    updateTable();
  }
});
