function generatePassword(length,inculdeLowercase,inculdeUppercase,inculdeNumbers,includeSymbols){

    const lowercaseChars = "abcedfghijklmnopqrstuvwxyz"
    const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWZXZ"
    const numberChars = "1234567890";
    const symbolChars = "!@#$%^&*()_+"

    let allowedChars = "";
    let password = "";

    allowedChars += inculdeLowercase? lowercaseChars:"";
    allowedChars += inculdeUppercase? uppercaseChars:"";
    allowedChars += inculdeNumbers? numberChars:"";
    allowedChars += includeSymbols? symbolChars:"";

    if(length <0 ){
        return `(password length must be at least 1)`
    }
    if(allowedChars.length === 0){
        return `(at least 1 set of character needs to be selected)`
    }

    for(let i=0 ;i<length;i++){
        const randomIndex = Math.floor(Math.random() * allowedChars.length);
        password+= allowedChars[randomIndex]
    }
    return password;
}


const passwordLength = 12;
const inculdeLowercase = true;
const inculdeUppercase = true;
const inculdeNumbers = true;
const includeSymbols = true;

const password = generatePassword(passwordLength,
                                    inculdeLowercase,
                                    inculdeUppercase,
                                    inculdeNumbers,
                                    includeSymbols)

console.log(`Generated password: ${password}`)