const container = document.querySelector("#container")
container.style.borderColor = "black"
container.style.border = "Solid"
function createGrid(nbsq){
    size = nbsq*nbsq
    for (let j=0;j<size;j++){
        let subElement = document.createElement("div")
        subElement.id = "square"
        subElement.style.flex = "1 0 calc(100% /  " + nbsq + ")"
        container.appendChild(subElement)
    const divs = document.querySelectorAll("#square")
    divs.forEach((div) => {
    div.addEventListener('mousemove', () => {
    div.style["background-color"] = "black"
    /*div.style["background-color"] = "rgb(" + Math.random()*255 + " " + Math.random()*255 
    + " " + Math.random()*255 + ")"  
    Uncomment the line above for the random colors*/
})
}) 
}
}


createGrid(16)

const button = document.querySelector("#reset") 
button.addEventListener("click",() => {
    let newsquare = parseInt(prompt("How many squares per side do you want ? (Max: 100) "))
    if (newsquare >0 && newsquare <=100){
        container.innerHTML = ""
        createGrid(newsquare)
    }
})
