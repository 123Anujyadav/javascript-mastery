const jsonnames = `["anuj","ashish","ankit","anch"]`;
const jsonperson =`{
     "name":"anuj",
    "age":"20",
    "isEmployed":true,
    "hobbies":["cook","dancing"]
}`;
const jsonpeople = `[{
    "name":"anuj",
    "age":"20",
    "isEmployed":true
},
{
    "name":"aman",
    "age":"34",
    "isEmployed":false
    
},
{
    "name":"sandy",
    "age":"32",
    "isEmployed":true
},
{
    "name":"ashish",
    "age":"34",
    "isEmployed":true
}]`

const jsonString = JSON.stringify(name)
const parseData =JSON.parse(jsonperson);
console.log(parseData)

fetch("person.json")
        .then(response => response.json())
        .then(value => value.array.forEach(value => console.log(value.isEmployed)))
        .catch(error => console.error(error))
