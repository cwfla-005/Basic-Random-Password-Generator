const characters = [
    "A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z",
    "a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z",
    "0","1","2","3","4","5","6","7","8","9",
    "~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?","/"
];

/*
    todo:
    > generate two random passwords when user clicks a button
    > each password should be 15 characters long

    optional:
    > ability to set password lenght
    > add "copy on click"
    > toggle symbols, numbers and letters on or off  
    Successfully coppied to clipboard!

*/

let maxPassword = 15
let randomPasswordHolder_1 = ""
let randomPasswordHolder_2 = ""

const randomPassword_1 = document.getElementById("random-password-1")
const randomPassword_2 = document.getElementById("random-password-2")
const message = document.getElementById("message")

function GenerateRandomCharacter() {
    return characters[Math.floor(Math.random() * 91)]
}

function GenerateStrongPassword() {
    let tempPasswordHolder = ""
    for(let i = 0; i < maxPassword; i++) {
        tempPasswordHolder += GenerateRandomCharacter()
    }
    return tempPasswordHolder
}

function GenerateTwoStrongRandomPasswords() {
    randomPasswordHolder_1 = GenerateStrongPassword()
    randomPasswordHolder_2 = GenerateStrongPassword()

    DisplayPassword()
}

function DisplayPassword() {
    randomPassword_1.textContent = randomPasswordHolder_1
    randomPassword_2.textContent = randomPasswordHolder_2
}

randomPassword_1.addEventListener("click", () => {
    navigator.clipboard.writeText(randomPasswordHolder_1)
    .then(() => {
        message.textContent = "Successfully coppied to clipboard!"
    })
})
randomPassword_2.addEventListener("click", () => {
    navigator.clipboard.writeText(randomPasswordHolder_2)
    .then(() => {
        message.innerText = "Successfully coppied to clipboard!"
    })
})
