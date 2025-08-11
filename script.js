const container = document.querySelector(".container");

add16by16();

function add16by16() {
  for (let i = 0; i < (16*16); i++) {
    const squareDiv = document.createElement("div");
    squareDiv.className = "square-div";
    
    container.appendChild(squareDiv);
  }
}