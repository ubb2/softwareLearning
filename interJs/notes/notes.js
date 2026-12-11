//
// --------- Object literal syntax: ---------
// actually creates the object inside the var name.

const myObject = {
  //properties (slightly different then vars)
  property: "Value",
  otherProperty: 55,

  //method: a function attached to a property
  functionProperty: function (a, b) {
    return a + b;
  },

  //shorthand way to define a method
  functionPropertyNew(a, b) {
    return a - b;
  },
};

console.log("--------- Object literal syntax: ---------");
console.log(myObject.functionProperty(2, 3));

//
// --------- Object Constructors: ---------
// a blueprint to make an object through a function
// needs the new keyword to make a function
// by practice should start with an uppercase letter

function Player(name, score) {
  this.name = name;
  this.score = score;

  this.giveInfo = function () {
    return "hello, i am " + name + "and my score is " + score;
  };
}

console.log("--------- Object Constructors: ---------");
p1 = new Player("player one", 2);
console.log(p1.name);
console.log(p1.giveInfo());

//
// --------- "this" keyword ---------

// Globally, it refers to the global object

// In a function defined in the global object, this refers to the global object

// In a method in a object, when you call the method as a function, this refers
// to the object.

// In a constructor (cause remember, constructors are a function in their own right),
// the "new" keyword when the constructor is called makes a new object, and
// all uses of "this" in the constructor (function) are now referencing
// the new object and not the global object.

// apply/call -> built in methods into all functions, lets you pass what "this"
// should refer to as the first argument.

// Arrow functions:
// arrow functions inherit "this" from the outer function where the arrow function
// is DEFINED from, not where it is called from.

//
// --------- Scope ---------
// var -> defined within function scope (can be changed)

// let -> defined within block scope, {} (can be changed)
// const -> defined within block scope, {} (cannot be changed)

//
// --------- Factory functions ---------
// function that are not constructors, but they return an object directly.
// does not need the new keyword because of this.
// the object is created during the return statement using the object literal syntax (or the shorthand)
// therefore, the "this" keyword is not needed
// all the object logic is dealt with before the object is made.

function createPlayer(name, score) {
  const random = "hello, " + name;
  return { score, random };
  // this shorthand is the same as {name: name, score: score, random: random}
  // only works if the property name we want is the same as the var name
}

// factory functions are useful in introducting "private" vars
// notice how in the example, the name var is not in the object
// so if we create an object via the factory function, the name var can not be
// accessed by the outside.

//
// --------- Immediately Invoked Function Expression (IIFE) ---------
// we can make and call a function in the same line.

// this is a function expression being put into a var
const func = () => "output";

// instead of putting that function into a var, we can call it
// surround the function expression with (), then at () at the end.
(() => "output")();

//
// --------- Getters/setters ---------
// Special types of methods
// do not need a () to use these though
const object2 = {
  name: "stuff",
  age: 20,
  get getName() {
    return this.name;
  },
  get getAge() {
    return this.age;
  },
  set setAge(val) {
    this.age = val;
  },
};

console.log("--------- Getters/setters ---------");
console.log(object2.getName);
console.log(object2.getAge);
object2.setAge = 21;
console.log(object2.getAge);

//
// --------- Classes ---------
//

class User {
  // constructor is auto called with new
  constructor(name, age, height) {
    this.name = name;
    this.age = age;
    this.height = height;
  }
  random() {
    return this.name + " " + this.age;
  }
  // static methods are called on the class itself, not on instances of the class
  static staticMethod() {
    return "static method here";
  }
}

console.log("--------- Classes ---------");
me = new User("Joshua", "18", "7 2"); //very real
console.log(me.random());
console.log(User.staticMethod());
