const newH1 = document.createElement("h1")
newH1.textContent = "i like pizza";
newH1.id = "myH1"
newH1.style.color = "red";
newH1.style.textAlign = "center";

document.getElementById("box1").append(newH1);
document.getElementById("box1").prepend(newH1);

const box2 = document.getElementById("box2")
document.body.insertBefore(newH1, box2)
document.body.append(newH1)


const boxes = document.querySelectorAll(".box")
document.body.insertBefore(newH1, boxes[1]);


//REMOVE HTML ELEMENT

document.getElementById("box1").removeChild(newH1)



const newListItem = document.createElement("li")

newListItem.textContent = "coconut"

document.body.append = "coconut"
newListItem.style.fontWeight = "bold"
newListItem.style.backgroundColor = "green"

document.getElementById("fruts").prepend(newListItem)
const orange = document.getElementById("orange")
document.getElementById("fruits").insertBefore(newListItem, banana)

document.getElementById("fruits").removeChild(orange)



