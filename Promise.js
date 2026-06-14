function walkDog(){

    return new Promise((resolve,reject) => {
        setTimeout(() =>{

            const dogWlked = true;
            if(dogWlked){
                resolve("you cwalk the dog")
            }else{
                reject("you didnt walk the dog")
            }
        
    }, 1500)

    })
}

function cleanKitchen(){
    return new Promise((resolve,reject) => {
      setTimeout(() =>{
        const kitchenCleaned =true;
        if(kitchenCleaned){
            resolve("you clean the kitchen")
            
        }else{
            reject("you did't clean the kitchen")
        }
              
    }, 1500)

    })
}
function takeOutTrash(callback){
    return new Promise((resolve,reject) => {
        setTimeout(() =>{
            const trashTkenOut = false;
            if(trashTkenOut){
                resolve("you take out the trash")

            }else{
                reject("you didn't take out the trash")
            }
        
    }, 1500)

    })
}

// walkDog(() =>{
//     cleanKitchen(() =>{
//         takeOutTrash(() =>{
//             console.log("you finish all the chores....")
//         })
//     })
// })

walkDog().then(value => {console.log(value);  return cleanKitchen()})
                .then(value => {console.log(value);  return takeOutTrash})
                .then(value => {console.log(value); console.log("you finish all the chores")});
                .catch(error => console.error(error));