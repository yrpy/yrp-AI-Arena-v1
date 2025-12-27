function move(percentage) {
  var elem = document.querySelector(".progress-bar");
  elem.style.width = percentage + '%';
}


// Example usage:
// move(50); // will set the bar to 50%

/* timeElapsedMove, promptsMove, promptSpeedMove, timeElapsedMove */

const timeElapsedMove = (percentage, bar) => {
  var elem = document.querySelector(bar);
  elem.style.width = percentage + '%';
}

const progressBarCall = (percentage, bar, bgColor) => {
  var elem = document.querySelector(bar);
  elem.style.width = percentage + '%';
  elem.style.backgroundColor = bgColor;
}

