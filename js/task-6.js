function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

const input = document.querySelector("#controls input");
const createButton = document.querySelector("[data-create]");
const destroyButton = document.querySelector("[data-destroy]");
const boxesContainer = document.querySelector("#boxes");

createButton.addEventListener("click", () => {
    const amount = Number(input.value);
    if(amount >= 1 && amount <= 100){

        destroyBoxes();

        createBoxes(amount);

        input.value = '';
    }
});


destroyButton.addEventListener("click", destroyBoxes);

function createBoxes(amount) {
    let size = 30;
    const elementsToCreate = [];

    for(let i = 0; i < amount; i++) {

        const newElement = document.createElement('div');

        newElement.style.backgroundColor = getRandomHexColor();

        newElement.style.width = `${size}px`;
        newElement.style.height = `${size}px`;

        elementsToCreate.push(newElement);
        
        size += 10;
    }
    boxesContainer.append(...elementsToCreate);
}

function destroyBoxes() {
    boxesContainer.innerHTML = "";
}

