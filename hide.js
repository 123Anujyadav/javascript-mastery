const myButton = document.getElementById("myButton")
const MyImg = document.getElementById("myImg")

myButton.addEventListener("click", event => {

    if(MyImg.style.visibility === "hidden"){
        MyImg.style.visibility ="visible"
        myButton.textContent = "Hide"
    }else{

        MyImg.style.visibility = "hidden"
        myButton.textContent = "Show"

    }

   
})