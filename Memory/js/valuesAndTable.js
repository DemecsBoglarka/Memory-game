function theOnload() {
  setMode("1p");
  valueChange();
}

function valueChange() {
  let widthValue = Number(document.getElementById("width").value);
  let heightValue = Number(document.getElementById("height").value);
  let badCardSelect = document.getElementById("badCard");
  if (widthValue*heightValue % 2 == 0) {
    badCardSelect.value = 0;
    if (badCardSelect.classList.contains("bgColorYellow")) {
      badCardSelect.classList.remove("bgColorYellow");
    }
  }
  else {
    badCardSelect.value = 1;
    if (!badCardSelect.classList.contains("bgColorYellow")) {
      badCardSelect.classList.add("bgColorYellow");
    }
  }
}

function getAllValues() {
  if (gameMode != "") {
    allCards = [];
    revealedCards = [];
    selected = [];
    finished = false;
    let widthInput = document.getElementById("width");
    let heightInput = document.getElementById("height");
    let width = Number(widthInput.value);
    let height = Number(heightInput.value);

    [widthInput, heightInput, width, height] = valueCheck(widthInput, heightInput, width, height);

    difficulty = Number(document.getElementById("difficulty").value);
    badCard = document.getElementById("badCard").value == 1;
    Player.setUp(gameMode, difficulty);
    updateStatsTable();

    let cardsDiv = document.getElementById("cards");
    let gameBody = document.getElementById("gameBody");
    let cards = [];

    let outOfIndexMaxCards = width*height > 98;
    let noBadCardWithOdd = !badCard && (width*height % 2 != 0);
    let badCardWithEven = badCard && (width*height % 2 == 0);

    console.log("outOfIndexMaxCards: ", outOfIndexMaxCards);
    console.log("noBadCardWithOdd: ", noBadCardWithOdd);
    console.log("badCardWithNoOdd:", badCardWithEven);
    console.log("Nem elfogadható értékek: ", (outOfIndexMaxCards) || (noBadCardWithOdd) || (badCardWithEven));

    if ((outOfIndexMaxCards) || (badCardWithEven) || (noBadCardWithOdd)) {
      // !badCard   (width*height % 2 != 0)   (width*height > 98)
      console.log(badCard);
      widthInput.classList.add("bgColorRed");
      heightInput.classList.add("bgColorRed");
      setTimeout(() => {
        widthInput.classList.remove("bgColorRed");
        heightInput.classList.remove("bgColorRed");
      }, 500);
    }
    else {
      buttonTextChange();
      cards = cardRandomizer(width*height);
      remakeTable(gameBody, cardsDiv, width, height, cards);
    }
    //document.getElementById("playerMovement").innerText = 0;
    console.log(cards);
  }
}

function buttonTextChange() {
  let button = document.getElementById("play");
  let h3 = document.getElementById("buttonText");
  h3.innerText = "Give up";
  button.onclick = function(event) {
    giveUp();
  };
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

function createTable(cardsDiv, width, height, cards) {
  let table = document.createElement('table');
  table.classList.add("textAlignCenter");

  for (let h = 0; h < height; h++) {
    let tr = document.createElement('tr');
    for (let w = 0; w < width; w++) {
      index = h*width + w;
      let td = document.createElement('td');
      let img = document.createElement('img');
      img.classList.add("cardWidth");
      td.append(setCardImg(img, index, cards));
      allCards.push(img);
      tr.append(td);
    }
    table.append(tr);
  }
  cardsDiv.append(table);
}

function remakeTable(gameBody, cardsDiv, width, height, cards) {
  cardsDiv.innerHTML = "";
  createTable(cardsDiv, width, height, cards);
  makeDisplayBlock(gameBody);
}