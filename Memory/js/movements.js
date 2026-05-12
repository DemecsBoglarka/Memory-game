function movementCounter() {
  let playerMovementCount = document.getElementById("playerMovement").innerText;
  playerMovementCount = Number(playerMovementCount);
  playerMovementCount++;
  document.getElementById("playerMovement").innerText = playerMovementCount;
}

function endgameCheck() {
  let cards = document.getElementsByClassName("cardWidth");
  console.log(cards.length);
  let endgame = false;
  for (let c = 0; c < cards.length; c++) {
    if (cards[c].src.includes("imgs/cards/back.jpg")) {
      return endgame;
    }
  }
  endgame = true;
  return endgame;
}

function endgameAlert() {
  let div = document.getElementById("endgameDiv");
  div.innerHTML = "";
  let h2 = document.createElement('h2');
  h2.innerText = "Congratulation!"
  let hr = document.createElement('hr');
  let img = document.createElement('img');
  let hr2 = document.createElement('hr');
  img.src = "imgs/" + "win" + ".gif";
  let button = document.createElement('button');
  button.innerText = "OK";
  button.onclick = function(event) {
    makeDisplayNone(div);
  }
  div.append(h2, hr, img, hr2, button);
  makeDisplayBlock(div);
}