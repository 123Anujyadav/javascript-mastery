// console.log(`hello`)
// console.log(`hello`)

//window.alert(`hello`)

//comment

// document.getElementById("myh1").textContent=`hello`
// document.getElementById("myp").textContent=`i like pizza...`

// let age =25
// let price =10.99
// let gpa=2.1

// console.log(`your are ${age} year old :`)
// console.log(`the price is ${price}`)
// console.log(`your gpa is ${gpa}`)

// let firstname = "anuj"
// let favouratefood = "chiken"
// let email = "anuj@gmail.com"

// let online = true
// let forSale = true;
// let isStudent = true;

// console.log(`anuj is login ${online}`)

// let fullname = "anuj yadav";
// let age = 25;
// let student = false;

// document.getElementById("p1").textContent = `your name is ${fullname}`;
// document.getElementById("p2").textContent = `your age is ${age}`;
// document.getElementById("p3").textContent = `you are a student ${student}`;

// arithmetic operator ==>  operands(value,variables)


// ==> HOW TO ACCEPT USER INPUT

// 1. EASY WAY = > WINDOW PROMPT

// for example :

// let username;

// username = window.prompt("what is username?")





// console.log(username)
//  =============================================================
// // ==> professional method to take input from user

// let username;

// document.getElementById("mysubmit").onclick = function(){
//     username = document.getElementById("mytext").value;
//     document.getElementById("myh1").textContent = `hello${username}`


// }

//================================================================

// TYPE CONVERSION :=>

// let age = window.prompt("enter your age")
// age = Number(age)
// age+=1

// console.log(age , typeof age)

// let x="pizza"
// let y = 2
// let z = ""

// x = Number(x)
// y = Number(y)
// z = Number(z)
// console.log(x, typeof x)
// console.log(y, typeof y)
// console.log(z, typeof z)

//================================================================

// const = a variables that cant change

const PI = 3.14159;
let radius;
let circumference;

// radius = window.prompt("enter the radius")
// radius = Number(radius)
// circumference = 2 * PI *radius

// console.log(circumference)

// document.getElementById("mysubmit").onclick = function(){
//     radius = document.getElementById("mytext").value;
//     radius = Number(radius)
//     circumference = 2 * PI * radius;
//     document.getElementById("myH3").textContent = circumference;

// }
//===================================================================
//Counter program

// const decreaseBtn = document.getElementById("decreaseBtn")
// const resetBtn = document.getElementById("resetBtn")
// const increaseBtn = document.getElementById("increaseBtn")
// const countLbel = document.getElementById("countLabel")
// let count = 0

// increaseBtn.onclick = function(){
//     count++;
//     countLbel.textContent = count;
// }
// decreaseBtn.onclick = function(){
//     count--;
//     countLbel.textContent = count;
// }
// resetBtn.onclick = function(){
//     count=0;
//     countLbel.textContent = count;

// }

//========================================================================

// Math = built-in object that provide a collection of properties

// let x = 3.21
// let y = 2
// let z;

// z = Math.round(x)
// z = Math.floor(x)
// z = Math.ceil(x)
// z = Math.pow(x)
// z = Math.trunc(x)
// z = Math.sqrt(x)

// //RANDOM NUMBER GENERATOR
// const min = 50
// const max = 100
// let randomNum = Math.floor(Math.random() * (max-min)) +min;
// console.log(randomNum)


// const myButton = document.getElementById("myButton")
// const myLabel = document.getElementById("myLabel")
// const min =1
// const max = 6
// let randomNum;

// myButton.onclick = function(){
//     randomNum = Math.floor(Math.random() * (max-min)) +min;
//     myLabel.textContent = randomNum;
// }

//========================================================================


//IF STATEMENT = if a condition is true, execute some code if not , do something else

// let age = 25;

// if(age>=18){
//     console.log("your are ready to learn")
// }else{
//     console.log("you are not rady")
// }

// const myText = document.getElementById("myText")
// const mySubmit = document.getElementById("mySubmit")
// const resultElement = document.getElementById("resultElement")
// let age;

// mySubmit.onclick = function{
//     age=myText.ariaValueMax;
//     age = Number(age);

//     if(age >=100){
//         resultElement.textContent = `you are to old to enter this site`

//     }
//     else if(age == 0){
//         resultElement.textContent = `you can't enter this site`

//     }
//     else if(age >=18){
//         resultElement.textContent = `you are enter this site`

//     }
//     else if(age < 0){
//         resultElement.textContent = `your age can't be below 0`
//     }else{
//         resultElement.textContent = `you must be 18+ to enter this site`
//     }
// }

//========================================================================
// checked = property that determine the checked state of an html checkbox or radio button element

// const myCheckBox = document.getElementById("myCheckBox")
// const visaBtn = document.getElementById("visaBtn")
// const masterCardBtn = document.getElementById("masterCardBtn")
// const payPalBtn = document.getElementById("payPalBtn")
// const mySubmit = document.getElementById("mySubmit")
// const subResult = document.getElementById("subResult")
// const paymentResult = document.getElementById("paymentResult")

// mySubmit.onclick = function(){

//     if(myCheckBox.checked){
//         subResult.textContent = `you are subscribed`
//     }
//     else{
//         subResult.textContent = `you are not subscribe`

//     }

//     if(visaBtn.checked){
//         paymentResult.textContent = `you are paying with visa`

//     }
//     else if(masterCardBtn.checked){

//         paymentResult.textContent = `you are paying with mastercard`
//     }
//     else if(payPalBtn.checked){
//         paymentResult.textContent = `you are paying with paypal`
//     }
//     else{
//         paymentResult.textContent = `you must me select payment type`


//     }
    

// }

//========================================================================

// Ternary operator

// let age =12
// let message = age >=18 ? "you an adult" : "your are a munnor";
// console.log(message)

//SWITCH 

// let day =1;

// switch(day){
//     case 1:
//         console.log("it is monday:")
//         break;

//     case 2:
//         console.log("it is tuesday:")
//         break;
//     case 3:
//         console.log("it is wednesday:")
//         break;
//     case 4:
//         console.log("it is thursday:")
//         break;
//     case 5:
//         console.log("it is friday:")
//         break;
//     case 6:
//         console.log("it is saturday:")
//         break;
//     case 7:
//         console.log("it is sunday:")
//         break;
//     default:
//         console.log("${day} is not a valid day")
//         break;

// }

// ====>STRING METHODS

// let userName = "anuj"
// console.log(userName.charAt(0))
// console.log(userName.length())
// console.log(userName.trim())
// console.log(userName.toUpperCase())
// console.log(userName.toLowerCase())

// let phoneNumber = "123-456-7890"

// phoneNumber = phoneNumber.replaceAll("-","/")
// console.log(phoneNumber)

// let phoneNumber = "123-456-7890"

// phoneNumber = phoneNumber.padStart(15,"0")
// console.log(phoneNumber)

// // STRING SLICING

//     const fullName = "anun yadav"

//     let fullName = fullName.slice(0,3)
//     let lastName= fullName.slice(4,8)

//     console.log(fullName)
//     console.log(lastName)


// const emial = "anuj@anuj.com"

// let username = emial.slice(0,emial.indexOf("@"))
// let extension = emial.slice(emial.indexOf("@")+1)

// console.log(username)
// console.log(extension)

//=============================================================================
//METHOD CHAINING

// NO MTHOD CHAINING USING =======
// let busername = window.prompt("enter your username ")

// username = userName.trim();
// let letter = username.charAt(0)
// letter =  letter.toUpperCase();

// let extraChars = username.slice(1);
// extraChars = extraChars.toLowerCase();
// username = letter+extraChars;

// console.log(username)

// //WITH METHOD CHINING

// username = username.trim().charAt(0).toUpperCase() + username.trim().slice(1).toLowerCase()
// console.log(username)



// //LOGICAL OPERATORS ====== &&,|| ,!

// const temp =200;

// if(temp>0 && temp <=30){
//     console.log("the weather is good")
// }
// else{
//     console.log("the weather is BAD")
// }

// //WHILE LOOP========

// let username = "";
// while(username ===""){
//     username = window.prompt("enter your username");
// }

// console.log(`hello ${username}`)

// let username = "";
// do{
   
//     username = window.prompt("enter your username");
// }while(username ==="" || username === null)

// console.log(`hello ${username}`)


// let loggedIn = true;
// let username;
// let password;

// do{
//     username = window.prompt("enter your username")
//     password = window.prompt("enter your password")

//     if(username === "myusername" && password === "myPassword"){
//         loggedIn = true;
//         console.log("your are logged in!")
//     }else{
//         console.log("invalid crediantials")
//     }
// }while(!loggedIn)

//for loop = repeat some code a limited amount of times

// for(let i= 0 ; i<=2 ; i++){
//     console.log("hello");

// }

// // CONTINUE AND BREAK ===

// for(let i = 1; i<=20;i++){
//     if(i==13){
//         continue
//     }else{
//         console.log(i)
//     }
// }
// for(let i = 1; i<=20;i++){
//     if(i==13){
//         break
//     }else{
//         console.log(i)
//     }
// }

// //number guessing game

// const minNum = 1;
// const maxNum =100;

// const answer =Math.floor( Math.random()*(maxNum-minNum+1)) + minNum;

// let attempts = 0;
// let guess;
// let running=true;

// while(running){
//     guess = window.prompt("guess a number between ${minNum} - ${maxNum}")
//     guess = Number(guess);
//     if(isNaN(guess)){
//         window.alert("please enter a valid number")
//     }else if(guess <minNum || guess > maxNum){
//         window.alert("please enter a valid number")
//     }
//     else{
//         attempts++;
//         if(guess<answer){
//             window.alert("too low try again")
//         }
//         else if(guess>answer){
//             window.alert("TOO HIGH TRY AGAIN")
//         }else{
//             window.alert(`COORRECT! THE ANSWER ${answer}. it took ${attempts}`)
//             running =  false;

//         }
//     }
//     running =false;

// }


// FUNCTION ======

// function happy(username, age){
//     console.log(`happy birthday dear ${username}`)
//     console.log(`yor are  ${age}`)
// }

// console.log("anuj",23)

// let x =2;
// function2();

// //VARIABLE SCOPE=========

// function function1(){
//     let x=1;
//     console.log(x);

// }

// function function2(){
//     let y=2;
//     console.log(x);
// }

// const textBox = document.getElementById("textBox");
// const toFahrenheit = document.getElementById("toFahenheit");
// const toCelcius = document.getElementById("toCelcius");
// const result = document.getElementById("result")
// let temp;

// function convert(){
//     if(toFahrenheit.checked){
//         temp = Number(textBox.value);
//         temp = temp *9 /5 +32;
//         result.textContent = temp.toFixed(1) + "F"
    

//     }else if(toCelcius.checked){

//         temp = Number(textBox.value);
//         temp = (temp-32) * (9 /5 );
//         result.textContent = temp.toFixed(1) + "C"

//     }
//     else{
//         result.textContent = "select a unit"
//     }

// }

//ARRAY======

// let fruits = ["apple","banana","grape"]

// fruits.push("coconut");
// fruits.pop();
// fruits.unshift("mango");
// fruits.shift();

// let numOfFruits = fruits.length;

// console.log(numOfFruits)
// let indx = fruits.indexOf("apple")

// for(let fruit of fruits){
//     console.log(fruit)
// }

// console.log(fruits[0])
// console.log(fruits[1])
// console.log(fruits[2])
// console.log(fruits[3])


//SPREAD OPERATOR======

// let number = [1,2,3,4,5]
// let maximum = Math.max(...maximum)


// let username ="anuj yadav";
// let letter = [...username].join("-")

// console.log(letter);


// //REST PARAMETER====

// function openFridge(...foods){
//     console.log(foods)
// }
// function getFood(...foods){
//     return foods;
// }
// const food1="pizza"
// const food2="hamburger"
// const food3="hotdog"
// const food4="ramen"
// const food5="sushi"

// // openFridge(food1,food2,food3,food4,food5)

// const foods = getFood(food1,food2,food3,food4)


// function sum(...numbers){
//     let result =0;
//     for(let number of numbers){
//         result +=number;

//     }
//     return result;
// }
// function getAverage(...numbers){
//     let result =0;
//     for(let number of numbers){
//         result +=number;

//     }
//     return result/number.length;
// }
// const total = getAverage(74,34,32,24,22)
// console.log(total)

// function combineString(...string){
//     return string.join(" ")
// }
// const fullname = combineString("anuj","kumar","yadav")
// console.log(fullname)







