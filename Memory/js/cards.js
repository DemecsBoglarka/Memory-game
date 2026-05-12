var selected = [];

function cardRandomizer(maxCardNum, difficulty) {
  let randomizedCards = [];
  let index = 0;
  let odd = maxCardNum % 2 == 1;
  if (maxCardNum % 2 != 0) {
    maxCardNum--;
  }
  for (let l = 0; l < maxCardNum/2; l++) {
    index = Math.round(48*Math.random());
    while (randomizedCards.includes(index)) {
      index = Math.round(48*Math.random());
    }
    randomizedCards.push(index);
  }
  if (randomizedCards.length < maxCardNum/2) {
    index = maxCardNum*Math.random();
    randomizedCards.push(index);
  }
  return createFullRandomizedCards(randomizedCards, difficulty, odd);
}

function createFullRandomizedCards(randomizedCards, difficulty, odd) {
  let finalPack = [];
  let packs = [randomizedCards, randomizedCards];
  length = 2*randomizedCards.length;

  for (let p = 0; p < length; p++) {
    let packRnd = Math.round(Math.random());
    let numberRnd = Math.round(length/2*Math.random());

    let packNum = packs[packRnd][numberRnd];
    let pack0Has = packs[0].includes(packNum);
    let pack1Has = packs[1].includes(packNum);

    while (pack0Has+pack1Has < 1) {
      packRnd = Math.round(Math.random());
      numberRnd = Math.round(length/2*Math.random());
      packNum = packs[packRnd][numberRnd];
      pack0Has = packs[0].includes(packNum);
      pack1Has = packs[1].includes(packNum);
    }
    finalPack.push(packs[packRnd][numberRnd]);

    if (pack0Has) {
      packs[0] = packs[0].filter(n => n != packNum);
    }
    else if (pack1Has) {
      packs[1] = packs[1].filter(n => n != packNum);
    }
  }
  if (odd && (difficulty == 4)) {
    index51 = Math.floor(length*Math.random());
    finalPack.splice(index51, 0, 51);
  }

  return finalPack;
}

function setCardImg(element, w, h, index, cards, difficulty) {
  element.src = "imgs/cards/back.jpg";
  element.id = "(" + w + "; "+ h + ")";
  element.setAttribute("cardnumber", cards[index]);
  element.onclick = function(event) {
    revealCard(cards[index], element, difficulty);
  };
  return element;
}

function revealCard(cardIndex, element, difficulty) {
  if ((element.src.includes("imgs/cards/back.jpg")) && selected.length < 2) {
    element.src = "imgs/cards/" + cardIndex + ".gif";
    selected.push(element);
    if (selected.length == 2) {
      movementCounter();
      if (selected[0].attributes.cardnumber.value == selected[1].attributes.cardnumber.value) {
        selected[0].parentElement.classList.add("borderColorGreen");
        selected[1].parentElement.classList.add("borderColorGreen");
        setTimeout(() => {
          selected[0].parentElement.classList.remove("borderColorGreen");
          selected[1].parentElement.classList.remove("borderColorGreen");
          selected[0].event = "";
          selected[1].event = "";
          selected = [];
        }, 1000);
      }
      else {
        selected[0].parentElement.classList.add("borderColorRed");
        selected[1].parentElement.classList.add("borderColorRed");
        setTimeout(() => {
          selected[0].parentElement.classList.remove("borderColorRed");
          selected[1].parentElement.classList.remove("borderColorRed");
          selected[0].src = "imgs/cards/back.jpg";
          selected[1].src = "imgs/cards/back.jpg";
          selected = [];
        }, 1000);
      }
      if (endgameCheck(difficulty)) {
        endgameAlert();
      }
    }
  }
}
