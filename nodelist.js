const buttons = document.querySelectorAll(".myButtons")

// console.log(buttons)

buttons.forEach(button => {
    button.style.backgroundColor = "green"
    button.textContent += "🥴"


})


buttons.forEach(button => {
    button.addEventListener("click", event =>{
        event.target.style.backgroundColor ="tomato"
    })
})

buttons.forEach(button => {
    button.addEventListener("mouseover", event => {
        event.target.style.backgroundColor ="green"

    })
})
buttons.forEach(button => {
    button.addEventListener("mouseout", event => {
        event.target.style.backgroundColor ="blue"
        
    })
})


//ADD AN ELEMENT

const newButtpn = document.createElement("button");
newButtpn.textContent= "Button 5"
newButtpn.classList = "myButtons";
document.body.appendChild(newButtpn)

console.log("buttons")

buttons = document.querySelectorAll(".myButtons")

//REMOVE AND ELEMENT

buttons.forEach(button => {
    button.addEventListener("click", event => {
        event.target.remove();
        buttons = document.querySelectorAll(".myButtons")
        
        console.log(buttons)
    })
})
