var finished = false;

function endgameCheck(difficulty) {
  let endgame = false;
  for (let c = 0; c < allCards.length; c++) {
    if (difficulty != 4) {
      if (allCards[c].src.includes("imgs/cards/back.jpg")) {
        return endgame;
      }
    }
    else if (c == allCards.length-1) {
      return endgame;
    }
  }
  endgame = true;
  return endgame;
}

function endgameAlert() {
  if (finished || endgameCheck()) {
    let winners = Player.bests();
    let gameResult = "win";
    let endText = "Congratulation!\n";
    if (winners.length == 1){ 
      endText += winners[0].name + " won the game!";
    }
    else {
      for (let p = 0; p < winners.length; p++) {
        endText += winners[p].name;
        if (p < winners.length-1) {
          endText += " and "
        }
      }
      endText += " won the game!";
    }
    
    if (finished) {
      gameResult = "loose";
      endText = "Better luck next time!";
    }
    let div = document.getElementById("endgameDiv");
    div.innerHTML = "";
    let h2 = document.createElement('h2');
    h2.innerText = endText;
    let hr = document.createElement('hr');
    let img = document.createElement('img');
    let hr2 = document.createElement('hr');
    img.src = "imgs/" + gameResult + ".gif";
    let button = document.createElement('button');
    button.innerText = "OK";
    button.onclick = function(event) {
      makeDisplayNone(div);
    };
    div.append(h2, hr, img, hr2, button);
    makeDisplayBlock(div);

    let playButtonText = document.getElementById("buttonText");
    playButtonText.innerText = "New game";
    let playButton = document.getElementById("play");
    playButton.onclick = function(event) {
      getAllValues();
    };
  }
}

function giveUp() {
  finished = true;
  endgameAlert();
}

/*function counterCreate() {
  let elements = document.getElementsByClassName()
}*/