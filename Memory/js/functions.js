var gameMode = "";
var difficulty = 1;
var badCard = false;

function makeDisplayBlock(element) {
  element.classList.remove("displayNone");
  element.classList.add("displayBlock");
}

function makeDisplayNone(element) {
  element.classList.remove("displayBlock");
  element.classList.add("displayNone");
}

function toggle(id) {
  let element = document.getElementById(id);
  if (element.classList.contains("displayNone")) {
    makeDisplayBlock(element);
  }
  else {
    makeDisplayNone(element);
  }
}

function setMode(mode) {
  gameMode = mode;
  let modes = ["1p", "2p", "1p1c"];
  if (finished || endgameCheck()) {
    for (let m = 0; m < modes.length; m++) {
      let element = document.getElementById(modes[m]);
      let theClassList = element.classList;
      if (theClassList.contains("bgColorGreen")) {
        theClassList.remove("bgColorGreen");
      }
      if (element.attributes.disabled) {
        element.removeAttribute("disabled");
      }
    }
    document.getElementById(gameMode).classList.add("bgColorGreen");
    console.log(gameMode);
  }
  else {
    for (let m = 0; m < modes.length; m++) {
      let element = document.getElementById(modes[m]);
      let theClassList = element.classList;
      if (theClassList.contains("bgColorGreen")) {
        element.setAttribute("disabled", "");
      }
    }
  }
}

function badCardCheck(element) {
  if (element.attributes.cardnumber.value == 51) {
    finished = true;
    Player.getPlayer().badCardFound();
//    endgameAlert();
  }
}
