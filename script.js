const container = document.querySelector(".container");
const button = document.querySelector("button");

button.addEventListener("click", () => popupOpen());

createGrid(16);

function createGrid(size) {
  for (let i = 0; i < (size*size); i++) {
    const squareDiv = document.createElement("div");
    squareDiv.className = "square-div";
    
    // on hover event
    squareDiv.addEventListener("mouseover", (e) => setColor(e));

    document.documentElement.style.setProperty("--size", size);
    
    container.appendChild(squareDiv);
  }
}

function deleteGrid() {
    const gridNodes = Array.from(container.children);

    for (node of gridNodes) {
        node.remove();
    }
}

function popupOpen() {
    let size = prompt("Squares per side (max 100):");

    if (size > 100){
        size = 100;
    }
    if (size <= 0) {
        size = 1;
    }

    deleteGrid();
    createGrid(size);
}

function createRandomColor() {
  let red = Math.floor(Math.random() * 256);
  let blue = Math.floor(Math.random() * 256);
  let green = Math.floor(Math.random() * 256);
  return `rgb(${red}, ${blue}, ${green})`;
}

function setColor(e) {
  e.target.style.backgroundColor = createRandomColor();
}