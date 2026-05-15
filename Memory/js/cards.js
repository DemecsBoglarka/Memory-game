var allCards = [];
var revealedCards = [];
var selected = [];

function cardRandomizer(maxCardNum) {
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
  return createFullRandomizedCards(randomizedCards, odd);
}

function createFullRandomizedCards(randomizedCards, odd) {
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
  if (odd && badCard) {
    index51 = Math.floor(length*Math.random());
    finalPack.splice(index51, 0, 51);
  }

  return finalPack;
}

function setCardImg(element, index, cards) {
  element.src = "imgs/cards/back.jpg";
  element.id = index;
  element.setAttribute("cardnumber", cards[index]);
  element.onclick = function(event) {
    revealCard(element);
  };
  return element;
}

function revealCard(element) {
  if (element.attributes.cardnumber == 51) {
    finished = true;
    endgameAlert();
  }
  if (element.src.includes("imgs/cards/back.jpg") && (selected.length < 2)) {
    element.src = "imgs/cards/" + element.attributes.cardnumber.value + ".gif";
    selected.push(element);
    Player.memorizeCardForAll(element);
    if (selected.length == 2) {
      Player.getPlayer().increaseCounter();
      if (selected[0].attributes.cardnumber.value == selected[1].attributes.cardnumber.value) {
        selected[0].parentElement.classList.add("borderColorGreen");
        selected[1].parentElement.classList.add("borderColorGreen");
        setTimeout(() => {
          selected[0].parentElement.classList.remove("borderColorGreen");
          selected[1].parentElement.classList.remove("borderColorGreen");
          selected[0].event = "";
          selected[1].event = "";
          revealedCards.push(selected[0], selected[1]);
          Player.forgetCardsForAll(selected);
          selected = [];
          Player.getPlayer().increaseScore();
          updateStatsTable();
          Player.getPlayer().move();
          endgameAlert();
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
          Player.nextPlayer();
          updateStatsTable();
          Player.getPlayer().move();
          endgameAlert();
        }, 1000);
      }
    }
  }
  else {
    console.log("revealCard failed - selected: " + cardsToString(selected));
  }
}

function updateStatsTable() {
  let div = document.getElementById("movementCounter");
  div.innerHTML = "";
  div.append(Player.createStatsTable());
}

function cardToString(card) {
  return "" + card.id + "[" + card.attributes.cardnumber.value + "]";
}

function cardsToString(cards) {
  let string = "";
  for (let c = 0; c < cards.length; c++) {
    string += cardToString(cards[c]) + ", ";
  }
  return string;
}

