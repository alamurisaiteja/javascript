/* function Book(title, author, pages, read){
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;

    this.info = function() {

        let string = this.read ? "read": "not yet read";
        return `${this.title} by ${this.author}, ${this.pages}, ${string}`;
    }

}


const book1 = new Book("the mask", "jack", 300, true);
const book2 = new Book("the mask", "jack", 300, true);
console.log(book1.info());


*/


/*
function Player(name, marker) {
  this.name = name;
  this.marker = marker;
  this.sayName = function() {
    console.log(this.name);
  };
  Player.prototype.info = function() {
    return "hello world"
  }
}

const player1 = new Player("steve", "X");
const player2 = new Player("also steve", "O");
player1.sayName(); 
player2.sayName(); 

console.log(Object.getPrototypeOf(player1) === Player.prototype);

console.log(Object.getPrototypeOf(player2) === Player.prototype);

*/


function Player(name, marker) {
  this.name = name;
  this.marker = marker;
}

Player.prototype.getMarker = function() {
  console.log(`marker is:  ${this.marker}`);
  
}


function Person(name){
  this.name = name;
}

Person.prototype.sayName = function(){
  console.log(`Name: , ${this.name}`);
  
}

console.log(Object.getPrototypeOf(Player.prototype))

console.log(Object.setPrototypeOf(Player.prototype, Person.prototype));
console.log(Object.getPrototypeOf(Player.prototype));
;