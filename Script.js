const output = document.querySelector(".output");
const grid = {rows: 35, columns: 8};
const total = grid.rows * grid.columns;

function setRandomColour(el) {
    const rgb = Array.from({length: 3}, () => Math.floor(Math.random()*256));
    const brightness = (rgb[0] * 299 + rgb[1] * 587 + rgb[2] * 114) / 1000;
    el.style.backgroundColor = `rgb(${rgb.join(", ")})`;
    el.style.color = brightness < 128 ? "white" : "black";
}

function createGrid(total) {
    const fragment = document.createDocumentFragment();
    for (let i=0; i<total; i++) {
        const cell = document.createElement("div");
        output.append(cell);
        cell.textContent = `${i+1}`;
        cell.classList.add("cell");
        setRandomColour(cell);
        fragment.append(cell);
    }
    output.append(fragment);
    output.style.setProperty("grid-template-columns", `repeat(${grid.columns}, 1fr)`);
}

createGrid(total);

output.addEventListener("click", e => {
    if (!e.target.classList.contains("cell")) return;
    const i = e.target.textContent - 1;
    const colourSource = i>=grid.columns ? i-grid.columns : i+total-grid.columns;
    document.body.style.backgroundColor = output.children[colourSource].style.backgroundColor;
});

output.addEventListener("mouseover", e => {
    if (e.target.classList.contains("cell")) {
        setRandomColour(e.target);
    }
});