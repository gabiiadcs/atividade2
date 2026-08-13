const h1 = document.querySelector("h1")
const button = document.querySelector("button")

button.addEventListener("click", mudarTema)

function mudarTema() {
    h1.classList.toggle("escuro")
    document.body.classList.toggle("escuro")
}
/*function mudarTema() {
    if (h1.classList.contains("escuro")) {
        h1.classList.remove("escuro")
        document.body.classList.remove("escuro")
    } else {
        h1.classList.add("escuro")
        document.body.classList.add("escuro")
    }
}*/