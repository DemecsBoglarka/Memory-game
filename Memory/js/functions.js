function makeDisplayBlock(element) {
  element.classList.remove("displayNone");
  element.classList.add("displayBlock");
}

function makeDisplayNone(element) {
  element.classList.remove("displayBlock");
  element.classList.add("displayNone");
}

function toggle(element) {
  if (element.classList.contains("displayNone")) {
    makeDisplayBlock(element);
  }
  else {
    makeDisplayNone(element);
  }
}
