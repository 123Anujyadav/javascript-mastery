const myBox = document.getElementById("myBox")
const myButton = document.getElementById("myButton")



// myBox.addEventListener("click",function(event){
//     event.target.style.backgroundColor = "tomato";
//     event.target.textContent = "ouch!😡"
// })

myBox.addEventListener("click",event =>{
    event.target.style.backgroundColor = "tomato";
    event.target.textContent = "ouch!😡"
})

myBox.addEventListener("mouseover",event =>{
    event.target.style.backgroundColor = "yellow";
    event.target.textContent = "dont do it 😨"
})

myBox.addEventListener("mouseout", event => {
    event.target.style.backgroundColor = "lightgreen";
    event.target.textContent = "click me"

})


myButton.addEventListener("click",event =>{
    myBox.style.backgroundColor = "tomato";
    myBox.target.textContent = "ouch!😡"
})

myButton.addEventListener("mouseover",event =>{
    myBox.target.style.backgroundColor = "yellow";
    myBox.target.textContent = "dont do it 😨"
})

myButton.addEventListener("mouseout", event => {
    myBox.target.style.backgroundColor = "lightgreen";
    myBox.target.textContent = "click me"

})
