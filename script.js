function sayHello(name, age){
    return "Hello, " + name + " " +age + " ans";
}

console.log(sayHello("Obed", 28))

const user = {id : 1, name: "Obed"}
console.log(user)

const numbers = [1,2,3,4,5]
const doubled = numbers.map(n => n * 2)
console.log(doubled)

const name = "Obed"
const msg = `Bienvenu sur mon site web, ${user.name}, tu as ${28} ans.`
console.log(msg)

const isLoggedIn = true
console.log(isLoggedIn ? "Vous êtes connecté" : "Veuillez vous connecter")

async function fetchData(){
    const response = await fetch('https://jsonplaceholder.typicode.com/posts/1')
    const data = await response.json()
    console.log(data)
}

fetchData()

const element = document.createElement('div')
element.textContent = "Ceci est un élément créé dynamiquement."
document.body.appendChild(element)