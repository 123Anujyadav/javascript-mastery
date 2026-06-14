document.title ="MY WEBSITE";
document.body.style.backgroundColor="hsl(0,0%,"

const username = "anuj yadav"
const welcomeMsg = document.getElementById("welcome-msg")

welcomeMsg.textContent += username==="" ? `Guest` : username;

// ELEMENT SELECTORS ===========

const myHeading = document.getElementById("my-heading");
myHeading.style.backgroundColor = "yellow";
myHeading.style.textAlign = "center"

console.log(myHeading);


const fruits = document.getElementsByClassName("fruits");
// console.log(fruits)

// fruits[0].style.backgroundColor = "yellow";

for(let fruit of fruits){
    fruit.style.backgroundColor = "yellow"
}

Array.from(fruits).forEach(fruit => {
    fruit.style.backgroundColor = "yellow"
});


const h4Elements = document.getElementsByTagName("h4");
const liElements =document.getElementsByTagName("li")
// console.log(h4Elements);

h4Elements[0].style.accentColor.backgroundColor = "yellow";

for(let h4Element of h4Elements){
    h4Element.style.backgroundColor = "yello"
}
for(let liElement of liElements){
    liElement.style.backgroundColor = "green"
}
// ===
Array.from(h4Elements).forEach(h4Element => {
    h4Element.style.backgroundColor = "yellow"
})

Array.from(liElements).forEach(liElement => {
    liElement.style.backgroundColor = "green"
})

const element = document.querySelector(".fruits");
element.style.backgroundColor = "yellow"



const fruits = document.querySelectorAll("fruits");
fruits[0].style.backgroundColor = "yellow"

const foods = document.querySelectorAll("li");

foods.forEach(food => {
    food.style.backgroundColor ="yellow"
})


//DOM NAVIGATEION ===========

const element =document.getElementById("fruits")
const firstChild = element.firstElementChild;
firstChild.style.backgroundColor = "yellow"

// =====
const ulElements = document.querySelectorAll("ul")

ulElements.forEach(ulElement => {
    const firstChild = ulElement.firstElementChild;
    firstChild.style.backgroundColor ="yellow"
})


const ulElements = document.querySelectorAll("ul")

ulElements.forEach(ulElement => {
    const lastChild = ulElement.lastElementChild;
    lastChild.style.backgroundColor = "yellow"
})


const element = document.getElementById("apple")
const nextSibling = element.nextElementSibling;
nextSibling.style.backgroundColor = "yellow"


const element = document.getElementById("orange")
const previousSibling = element.previousElementSibling;
previousSibling.style.backgroundColor = "yellow"


const element = document.getElementById("apple")
const parent = element.parentElement;
parent.style.backgroundColor = "yellow"

const element = document.getElementById("fruits")
const children = element.children;

Array.from(children).forEach(child =>{
    child.style.backgroundColor = "yellow"
})
nextSibling.style.backgroundColor = "yellow"