const myLibrary = [];

function Book(name, length) {
  this.name = name;
  this.length = length;
  this.progress = 0;
  this.id = crypto.randomUUID();

  this.finished = function () {
    return this.length == this.progress;
  };
}

const one = new Book("one", 3);

console.log(one.finished());
