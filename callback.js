// // hello(wait);

// // function hello(callback){
// //     console.log(`hello`);
// //     callback();

// // }

// // function wait(){
// //     console.log("wait")
// // }

// sum(displayConsole , 1,2)

// function sum(callback ,x,y){
//     let result = x+y;
//     callback(result)
// }

// function displayConsole(result){
//     console.log(result)
// }

// function displayPage(result){
//     document.getElementById("myH1").textContent = result

// }

// //FOR EACH=====

// let numbers = [1,2,3,4,5];

// numbers.forEach(square)
// numbers.forEach(display)

// function double(element,index, array){
//     array[index] = element *2
// }

// function square(element,index, array){
//     array[index] = Math.pow(element,2).
// }


// function display(element){
//     console.log(element)
// }

let fruits = ["apple", "banana", "coconut"]
fruits.forEach(lowerCase)
fruits.forEach(display)


function upperCase(element, index, array) {
    array[index] = element.toUpperCase();
}
function lowerCase(element, index, array) {
    array[index] = element.toLowerCase();
}

function display(Element) {
    console.log(Element)

}


//.MAP() METHOD ========

const numbers = [1, 2, 3, 4, 5];
const square = numbers.map(square);

console.log(square)


function square(element) {
    return Math.pow(element, 2)
}

const students = ['anuj', "aman", "ashish", "anish"]
const studentUppercase = students.map(upperCase);

console.log(studentUppercase)

function upperCase(element) {
    return element.toUpperCase();
}

const dates = ["2024-1-10", "2025-2-25", "2026-3-30"]
const formattedDate = dates.map(formatDates)

console.log(formatDates)

function formatDates(element) {
    const parts = element.split("-")
    return `${parts[1]}/${parts[2]}/${parts[3]}`;
}



//FILTER METHOD =========

let numbers = [1, 2, 3, 4, 5, 6, 7]
let evenNumbers = numbers.filter(isEven)

function isEven(element) {
    return element % 2 === 0;
}

const ages = [12, 34, 56, 34, 45]
const adults = ages.filter(isAdult)

function isAdult(element) {
    return element >= 18
}

//REDUCE FUNCTION ======

const prices = [5, 30, 25, 15, 20]

const total = prices.reduce(sum);
console.log(`$${total.toFixed(2)}`)

function sum(accuilator, element) {
    return accuilator + element
}

const grades = [75, 50, 90, 80, 65, 95]

const maximum = grades.reduce(getMax);

function getMax(accuilator, element) {
    return Math.max(accuilator, element)
}

//FUNCTION EXPRESSION======

function hello() {
    console.log("hello")
}

setTimeout(function () {
    console.log("hello")
}, 3000)


const numbers = [1, 2, 3, 4, 5, 6];
const squares = numbers.map(function (element) {
    return Math.pow(element, 2)
});

console.log(square)

const cubes = numbers.map(function cube() {
    return Math.pow(element, 2)

});

console.log(cube)

const evenNumber = numbers.filter(function (element) {
    return element % 2 === 0;

})
const oddNumber = numbers.filter(function (element) {
    return element % 2 !== 0;

})

const total = numbers.reduce(function (accumulator, element) {
    return accumulator + element
})

//ARROW FUNCTION =====

const hello = (name, age) => {
    console.log(`hello ${name}`)
    console.log(`you are ${age} old`)
};
;

hello("bro", 25);


setTimeout(function () {
    console.log("hello")
}, 3000);

setTimeout2(() => console.log("hello"), 3000)

const numbers = [1, 2, 3, 4, 5, 6];

const squares = numbers.map((element) => Math.pow(element, 2))
const evennum = numbers.filter((element) => element % 2 === 0)
const total = numbers.reduce((accumulator, element) => accumulator + element)
console.log(square)


//OBJECTS ==========

const person = {
    firstname: "anuj",
    lastname: "yadav",
    age: 30,
    isEmployed: true,
    sayhello: function () { console.log("hi i am anuj") },
    eat: () => console.log("i am eatinng pizza")
}

console.log(person.firstname)
console.log(person.lastname)
console.log(person.age)
console.log(person.isEmployed)

person.sayhello()


//THIS KEYWORD ==========

const person1 = {
    name: "anuj",
    favfood: "pizza",
    sayhello: function () { console.log(`hi i am ${this.name}`) }
}
const person2 = {
    name: "aman",
    favfood: "panner",
    sayhello: function () { console.log(`hi i am ${this.name}`) }
}

person.sayhello();

//CONSTRUCTORS =========

function Car(make, model, year, color) {
    this.make = make,
        this.model = model,
        this.year = year,
        this.color = color
    this.drive = function () { console.log(`you drive the ${this.model}`) }

}

const car1 = new Car("ford", "mustange", 2024, "red")
console.log(car1.make)
console.log(car1.model)
console.log(car1.year)
console.log(car1.color)


//CLASS ======

class product {
    constructor(name, price) {
        this.name = name;
        this.price = price

    }
    displayProduct() {
        console.log(`product: ${this.name}`)
        console.log(`price: $${this.price.toFixed(2)}`)
    }

    calculateTotal(salesTax) {
        return this.price + (this.price * salesTax)
    }
}
const salesTax = 0.05
const product1 = new product("shirt", 19.99)
const product2 = new product("pants", 22.50)

product1.displayProduct();

const total = product1.calculateTotal(salesTax);
console.log(`total price (with tax) : $${total.toFixed(2)}`)


//STATIC KEYWORD ==============
class MathUtil {
    static PI = 3.14159

    static getDiameter(radius) {
        return radius * 2
    }
    static getCircumference(radius) {
        return radius * this.PI * radius
    }
    static getArea(radius) {
        return this.PI * radius * radius
    }
}

console.log(MathUtil.getDiameter(10))
console.log(MathUtil.getCircumference(10))

class user {
    static userCount = 0;

    constructor(username) {
        this.username = username;
        user.userCount++;
    }

    static getUserCount() {
        console.log(`there are${user.userCount} user are online`)
    }

    sayHello() {
        console.log(`hello, my username is ${this.username}`)
    }
}

const user1 = new user("anuj");

console.log(user.username)
console.log(user.userCount)

user.sayHello()

//INHERITANCE ========

class Animal {
    alive = true;

    eat() {
        console.log(`this ${this.name} is eating`)
    }
    sleep() {
        console.log(`this ${this.name} is sleeping`)
    }
}
class Rabbit extends Animal {
    name = "rabbit"

    run() {
        console.log(`this ${this.name} is running`)
    }
}
class Fiash extends Animal {
    name = "Fish"
    swim() {
        console.log(`this ${this.name} is swim`)
    }
}
class Hawk extends Animal {
    name = "hawk"
    flying() {
        console.log(`this ${this.name} is flying`)
    }
}

const rabbit = new Rabbit();
const fish = new fish();
const hawk = new Hawk();

console.log(hawk.alive)
hawk.eat()
hawk.sleep()


//  SUPER KEYWORD======

class Animal2 {

    constructor(name, age) {
        this.name = name
        this.age = age

    }

    move() {
        console.log(`the ${this.name} moves at a speed of ${speed}mph`)
    }

}
class Rabbit2 extends Animal2 {

    constructor(name, age, runSpeed) {
        super(name, age)

        this.runSpeed = runSpeed
    }
    run() {
        console.log(`the ${this.name} run at a speed of ${speed}mph`)
        super.move(this.runSpeed)
    }

}
class Fish2 extends Animal2 {
    constructor(name, age, swimSpeed) {
        super(name, age)

        this.swimSpeed = swimSpeed
    }
    swim() {
        console.log(`the ${this.name} swim at a speed of ${speed}mph`)
        super.move(this.swimSpeed)
    }

}
class Hawk2 extends Animal2 {
    constructor(name, age, flySpeed) {
        super(name, age)

        this.flySpeed = flySpeed
    }
    fly() {
        console.log(`the ${this.name} fly at a speed of ${speed}mph`)
        super.move(this.flySpeed)
    }

}

const rabbit = new Rabbit2("rabbit", 1, 23)
const rabbit = new Fish2("fish", 2, 23)
const rabbit = new Hawk2("hawk", 3, 23)

console.log(rabbit.name)
console.log(rabbit.age)
console.log(rabbit.runSpeed)

hawk.fly()



class Rectange {
    constructor(width, hight) {
        this.width = width;
        this.height = this.height
    }
    set width(newWidth) {
        if (newWidth > 0) {
            this._width = newWidth;
        }
        else {
            console.error("width must be an positive number")
        }
    }
    set height(newHeighty) {
        if (newHeighty > 0) {
            this._height = newHeighty;
        }
        else {
            console.error("height must be an positive number")
        }
    }

    get width() {
        return this._width.toFixed(1);
    }
    get height() {
        return this._height.toFixed(1);
    }
    get area() {
        return this._width * this._height.toFixed(1);
    }

}

const rectange = new Rectange(1000, "sjddsdj")

rectange.width = 10
rectange.height = 23

console.log(rectange.width)
console.log(rectange.height)
console.log(rectange.area)



//DESTRUCTURING =====

let a = 1;
let b = 2;

[a, b] = [b, a]

console.log(a)
console.log(b)


const colors = ["red", "green", "blue", "blavk", "white"]

[colors[0], colors[4]] = [colors[4], colors[0]]


console.log(colors)



function displayPerson({ firstname, lastName, age, job }) {
    console.log(`name : ${firstname} ${lastName}`)
    console.log(`age : ${age}`)
    console.log(`job : ${job}`)

}
const person1 = {
    firstname: "anuj",
    lastName: "yadav",
    age: 23,
    job: "develop"
}

const person2 = {
    firstname: "aamn",
    lastName: "yadav",
    age: 23,

}

const { firstname, lastName, age, job } = person1;
displayPerson.person1();

console.log(firstname)


//NESTED OBJECT===============

const person = {
    fullname: "anuj yadav",
    age: 23,
    iStudent: true,
    hobbies: ["dev", "fish"],
    address: {
        street: "madaw",
        city: "varanasi",
        country: "india"
    }
}
for (const peroperty in person.adress) {
    console.log(person.address[0])
}
console.log(person.fullname);
console.log(person.age);
person.log(person.iStudent)
console.log(person.hobbies[0])


class person {
    constructor(name, age, ...adress) {
        this.name = name;
        this.age = age;
        this.adress = new adress(...adress)
    }
}
class Adress {
    constructor(street, city, country) {
        this.street = street,
            this.city = city,
            this.country = country
    }
}

const person1 = new person("anuj", 23, "varanasi", "inida")
const person2 = new person("amma", 24, "up", "inida")
const person3 = new person("ashish", 34, "lkw", "inida")

console.log(person1.name)



//ARRAY B\OF OBJECTS =============

const fruits = [{ name: "apple", color: "red", calories: 23 },
{ name: "orange", color: "orange", calories: 231 },
{ name: "banana", color: "yellow", calories: 232 },
{ name: "coconut", color: "white", calories: 233 },
{ name: "pineapple", color: "yellow", calories: 234 }]

fruits.splice(1, 2)

fruits.forEach(fruit => console.log(fruit))
const fruitNames = fruits.map(fruit => fruit.name);
const yellowFruots = fruits.filter(fruit => fruit.color === "yellow")
const maxFruit = fruits.reduce((max, fruit) => fruit.calories > max.calories ? fruit : max);
console.log(fruitNames)
console.log(fruits[0].name)

//SORT METHOD ============

let fruits = [1, 2, 6, 7, 9, 3, 4, 5]
fruits.sort((a, b) => b - a);
console.log(numbers)

const person4 = [{ name: "anuj", age: 30, gpa: 20 }, { name: "ashosh", age: 23, gpa: 23 }, { name: "ani", age: 54, gpa: 4 }, { name: "bhii", age: e, gpa: 20 }]

person4.sort((a, b) => a.age - b.age)
console.log(person4)


//SHUFFLE METHOD=========

const cards = ['A', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 'J', 'Q', 'K'];

shuffle(cards);

console.log(cards);

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const random = Math.floor(Math.random() * (i + 1))

        [array[i], array[random]] = [array[random], array[i]];
    }
}


// DATES BOJECTS ===============

const date = new Date();

const year = date.getFullYear()
const month = date.getMonth()
const day = date.getDate()
const hour = date.getHours()
const minutes = date.getMinutes()

date.setFullYear(2024)
date.setMonth(0)
date.setDate(1)
date.setHours(2)
date.setMinutes(3)

console.log(date)

console.log(date)
console.log(year)
console.log(month)
console.log(day)
console.log(hour)
console.log(minutes)


const date1 = new Date("2023-12-31")
const date2 = new Date("2024-01-31")

if (date2 > date1) {
    console.log("happy new year")
}


//CLOSURE========

function outer() {

    let message = "hello"
    function inner() {
        console.log(message)

    }
    inner();
}

outer();

function createCounter() {
    let count = 0;
    function increment() {
        count++;
        console.log(`conut increased to ${count}`)
    }

    function getCount() {
        return count;
    }
    return { increment, getCount };
}
const counter = createCounter();
counter.increment();
counter.increment();
counter.increment();

// increment();
// increment();   


function createGame(){
    let score = 0;

function increasecore(points){
    score +=points;
    console.log(`+${points}pts`)
}
function decreasesecore(points){
    score -=points;
    console.log(`-${points}pts`)
}
function getScore(){
    return score;
}

return{
    increasecore,
    decreasesecore,
    getScore
}
}

const game = createGame();

game.increasecore(5)
game.decreasesecore(2)


// setTimeout() function AND CREARTIMEOUT =========================

function satHello(){
    window.alert("hello")
}

setTimeout(satHello,3000)

setTimeout(function(){
    window.alert("hello")
},3000)

setTimeout(() => window.alert("HELLO"),3000)

const timeoutId =setTimeout(() => window.alert("HELLO"),3000)
clearTimeout(timeoutId)


let timeoutId;

function startTimer(){
   timeoutId = setTimeout(() => window.alert("hello"),3000)
   console.log("STARTER")
}
function clearTimeout(){
    clearTimeout(timeoutId)
    console.log("CLEARED")
}



