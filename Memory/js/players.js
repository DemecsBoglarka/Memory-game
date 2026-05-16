class Player {
  static players = [];
  static playerIndex = 0;

  constructor(name) {
    this.name = name;
    this.counter = 0;
    this.score = 0;
    this.badCard = false;
  }

  increaseCounter() {
    this.counter++;
  }

  increaseScore() {
    this.score++;
  }

  hasBetterResult(player) {
    if (this.badCard) {
      return false;
    }
    else if (player.badCard) {
      return true;
    }
    if (this.score > player.score) {
      return true;
    }
    else if (this.score < player.score) {
      return false;
    }
    if (this.counter < player.counter) {
      return true;
    }
    else if (this.counter > player.counter) {
      return false;
    }
    return true;
  }

  hasSameResult(player) {
    return ((this.score == player.score) && (this.counter == player.counter) && (this.badCard == player.badCard));
  }

  badCardFound() {
    this.badCard = true;
  }

  memorizeCard(element) { }
  forgetCards(elements) { }
  move() { }
  flipCard() { }

  static best() {
    if (Player.players.length == 0) {
      return null;
    }
    let best = Player.players[0];
    for (let p = 0; p < Player.players.length; p++) {
      if (Player.players[p].hasBetterResult(best)) {
        best = Player.players[p];
      }
    }
    return best;
  }

  static bests() {
    let best = Player.best();
    return Player.players.filter(p => p.hasSameResult(best)); 
  }

  static setUp(gameMode, difficulty) {
    Player.players = [];
    Player.playerIndex = 0;
    this.gameMode = gameMode;
    if (gameMode == "1p") {
      Player.players.push(new Player("Player 1"));
    }
    else if (gameMode == "2p") {
      Player.players.push(new Player("Player 1"), new Player("Player 2"));
    }
    else {
      Player.players.push(new Player("Player 1"), new ComputerPlayer("Computer", difficulty));
    }
  }

  static nextPlayer() {
    Player.playerIndex++;
    if (Player.playerIndex > Player.players.length-1) {
      Player.playerIndex = 0;
    }
  }

  static getPlayer() {
    return Player.players[Player.playerIndex];
  }

  static memorizeCardForAll(element) {
    for (let p = 0; p < Player.players.length; p++) {
      this.players[p].memorizeCard(element);
    }
  }

  static forgetCardsForAll(elements) {
    for (let p = 0; p < Player.players.length; p++) {
      this.players[p].forgetCards(elements);
    }
  }

  static createStatsTable() {
    function giveBgColor(items, color) {
      for (let i = 0; i < items.length; i++) {
        if (items[i].classList.contains("bgColorDarkGray")) {
          items[i].classList.remove("bgColorDarkGray");
        }
        items[i].classList.add("bgColor" + color + "");
      }
    }

    let table = document.createElement('table');
    let thead = document.createElement('thead');
    let tbody = document.createElement('tbody');

    for (let p = 0; p < Player.players.length+1; p++) {
      let tr = document.createElement('tr');
      let nameTd = document.createElement('td');
      let counterTd = document.createElement('td');
      let scoreTd = document.createElement('td');
      let items = [nameTd, counterTd, scoreTd];

      let putin = tbody;
      if (p != 0) {
        let player = Player.players[p-1];
        nameTd.innerText = player.name;
        counterTd.innerText = player.counter;
        scoreTd.innerText = player.score;
        giveBgColor(items, "DarkGray");
        if (p == Player.playerIndex+1) {
          giveBgColor(items, "Green");
        }
      }
      else {
        nameTd.innerText = "Name";
        counterTd.innerText = "Moves";
        scoreTd.innerText = "Score";
        putin = thead;
        giveBgColor(items, "Slategray");
      }
      tr.append(nameTd, counterTd, scoreTd);

      putin.append(tr);
    }
    table.append(thead, tbody);
    table.id = "stats";
    return table;
  }

  static badCardRevealed() {
    let revealed = false;
    for (let p = 0; p < Player.players.length; p++) {
      revealed = revealed || Player.players[p].badCard;
    }
    return revealed;
  }
}




class ComputerPlayer extends Player {
  constructor(name, difficulty) {
    super(name);
    this.difficulty = difficulty;
    this.cards = [];
  }

  memorizeCard(element) {
    console.log("memorize I. " + cardsToString(this.cards));
    if (!this.cards.includes(element)) {
      this.cards.push(element);
    }
    if (this.cards.length > this.difficulty*2) {
      this.cards.splice(0, 1);
    }
    console.log("memorize II. " + cardsToString(this.cards));
  }

  forgetCards(elements) {
    console.log("forget I. " + cardsToString(this.cards));
    this.cards = this.cards.filter(c => !elements.includes(c)); 
    console.log("forget II. " + cardsToString(this.cards));
  }

  move() {
    this.flipCard();
    setTimeout(() => {
      this.flipCard();
    }, 1150);
  }

  flipCard() {
    console.log("flip I. " + cardsToString(this.cards));
    if (this.cards.length != 0) {
      let lastCard = this.cards[this.cards.length-1];
      let pairInMemory = false;
      for (let c = 0; c < this.cards.length-1; c++) {
        if (this.cards[c].attributes.cardnumber.value == lastCard.attributes.cardnumber.value) {
          if (lastCard.src.includes("imgs/cards/back.jpg")) {
            console.log("reveal last mem card: " + cardToString(lastCard));
            revealCard(lastCard);
          }
          else {
            console.log("reveal not last mem card: " + cardToString(this.cards[c]));
            revealCard(this.cards[c]);
          }
          pairInMemory = true;
          break;
        }
      }
      if (!pairInMemory) {
        this.flipRandomCard();
      }
    }
    else {
      this.flipRandomCard();
    }
    console.log("flip II. " + cardsToString(this.cards));
  }

  flipRandomCard() {
    let freeCards = allCards.filter(c => !this.cards.includes(c) && !revealedCards.includes(c));
    if (freeCards.length > 0) {
      let randomCardIndex = Math.floor(freeCards.length*Math.random());
      let randomCard = freeCards[randomCardIndex];
      console.log("reveal random card: " + cardToString(randomCard));
      revealCard(randomCard);
    }
  }

}
