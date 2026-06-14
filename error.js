

try{
    console.log(x)

}
catch(err){
    console.error(errpr)

}finally{
    console.log("this always executes")
}

console.log("you have reached the end")

try{
    const dividend = Number(window.prompt("enter a dividend"));
    const divisor = Number(window.prompt("enter a divisor"));
    if(divisor==0){
        throw new error("you cant divide bt zero")
    }
    if(isNaN(dividend) || isNaN(divisor)){
        throw new error("value must be a number  ")

    }
    const result = dividend/divisor
    console.log(result)
}catch(err){
    console.error(error)
}

console.log("you have reaced the end")

