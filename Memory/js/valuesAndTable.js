function getAllValues() {
  let widthInput = document.getElementById("width");
  let heightInput = document.getElementById("height");
  let width = Number(widthInput.value);
  let height = Number(heightInput.value);

  [widthInput, heightInput, width, height] = valueCheck(widthInput, heightInput, width, height);

  let difficulty = Number(document.getElementById("difficulty").value);

  let cardsDiv = document.getElementById("cards");
  let gameBody = document.getElementById("gameBody");
  let cards = [];

  if (width*height % 2 != 0 || width*height >= 98) {
    console.log(difficulty, 4, difficulty == 4);
    if (difficulty == 4) {
      cards = cardRandomizer(width*height, difficulty);
      remakeTable(gameBody, cardsDiv, width, height, difficulty, cards);
    }
    else {
      widthInput.classList.add("bgColorRed");
      heightInput.classList.add("bgColorRed");
      setTimeout(() => {
        widthInput.classList.remove("bgColorRed");
        heightInput.classList.remove("bgColorRed");
      }, 500);
    }
  }
  if (width*height % 2 == 0 && width*height < 98) {
    cards = cardRandomizer(width*height, difficulty);
    remakeTable(gameBody, cardsDiv, width, height, difficulty, cards);
  }
  document.getElementById("playerMovement").innerText = 0;
  buttonTextChange();
  console.log(cards);
}

function buttonTextChange() {
  let h3 = document.getElementById("buttonText");
  h3.innerText = "New game";
}

function valueCheck(widthInput, heightInput, width, height) {
  if (width > widthInput.max) {
    width = Number(widthInput.max);
    widthInput.value = Number(widthInput.max);
  }
  if (height > heightInput.max) {
    height = Number(heightInput.max);
    heightInput.value = Number(heightInput.max);
  }

  if (width < widthInput.min) {
    width = Number(widthInput.min);
    widthInput.value = Number(widthInput.min);
  }
  if (height < heightInput.min) {
    height = Number(heightInput.min);
    heightInput.value = Number(heightInput.min);
  }
  widthInput.value = Math.round(widthInput.value);
  heightInput.value = Math.round(heightInput.value);
  return [widthInput, heightInput, Math.round(width), Math.round(height)];
}

function createTable(cardsDiv, width, height, difficulty, cards) {
  let table = document.createElement('table');
  table.classList.add("textAlignCenter");

  for (let h = 0; h < height; h++) {
    let tr = document.createElement('tr');
    for (let w = 0; w < width; w++) {
      index = h*width + w;
      let td = document.createElement('td');
      let img = document.createElement('img');
      img.classList.add("cardWidth");
      td.append(setCardImg(img, w, h, index, cards, difficulty));
      tr.append(td);
    }
    table.append(tr);
  }
  cardsDiv.append(table);
}

function remakeTable(gameBody, cardsDiv, width, height, difficulty, cards) {
  cardsDiv.innerHTML = "";
  createTable(cardsDiv, width, height, difficulty, cards);
  makeDisplayBlock(gameBody);
}