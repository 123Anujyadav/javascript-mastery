// fetch("https://pokeapi.co/api/v2/pokemon/pikachu")
//         // .then(response => response.json())
//         .then(response => {
//             if(!response.ok){
//                 throw new Error("colud not fetch resourse")
//             }
//             return response.json()
//         })
//         .then(data => console.log(data))
//         .catch(error => console.error(error));
        
        
async function fetchData(){
    try{
        const pokemonName = document.getElementById("pokemonName").value.toLowerCase();
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`)

        if(!response.ok){
            throw new Error("could not Fetch resource")
        }
        const data = await response.json();
        const pokemonSprite = data.sprites.front_default;
        const imageElement = document.getElementById("pokemonSprite")

        imageElement.src = pokemonSprite;
        imageElement.style.display = "block"

    }catch(error){
        console.error(error)
    }
}