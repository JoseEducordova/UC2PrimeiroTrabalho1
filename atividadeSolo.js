const ask = require('readline-sync');

/*
let nome = ask.question(`Digite seu nome: \n`);
let idade = ask.question(`Digite sua idade: \n`);
let cidade = ask.question(`Digite sua cidade: \n`);
let hobbies1 = ask.question(`Digite seus hobbies: \n`);
let hobbies2 = ask.question(`Digite mais um de seus hobbies: \n`);
let hobbies = [hobbies1, hobbies2]

let user = [nome, idade, cidade, hobbies]; 
console.log(user)
*/


function newUser(nome, idade, cidade, hobbies) {
    let user = [nome, idade, cidade, hobbies]
    return user
}
function formatHob(hobbies){
    return hobbies.slice(0, -1).join(`, `) + ` e ` + hobbies.slice(-1)
}
function generateDescri(user) {
    console.log(`${nome} tem ${idade} anos de idade, mora em ${cidade} e gosta de: ${hobbiesFormatados}`)
}
function relatori(user) {
    return(`total de usuarios ${users.length}`)
}

let nome = ask.question(`Digite seu nome: \n`);
let idade = ask.question(`Digite sua idade: \n`);
let cidade = ask.question(`Digite sua cidade: \n`);
let hobbies1 = ask.question(`Digite um de seus hobbies: \n`);
let hobbies2 = ask.question(`Digite mais um de seus hobbies: \n`);
let hobbies = [hobbies1, hobbies2]

const userLog = newUser(nome, idade, cidade, hobbies)
console.log(userLog)

let hobbiesFormatados = formatHob(hobbies)
console.log(hobbiesFormatados)

generateDescri()

const users = []
users.push(nome)
console.log(relatori(users))