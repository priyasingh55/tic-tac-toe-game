console.log('Hello!');

let boxes = document.querySelectorAll('.box');
let resetBtn = document.getElementById('resetGame');
const newGameBtn = document.getElementById('newGame');
let playerX = true;
let allPossibleConditions = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

boxes.forEach((box) => {
  box.addEventListener('click', () => {
    console.log('box is clicked');
    if (box.innerHTML === '') {
      if (playerX) {
        box.innerHTML = 'X';
        playerX = false;
      } else {
        box.innerHTML = 'O';
        playerX = true;
      }
    }
    checkWinner();
  });
});

function checkWinner() {
  for (let winCondition of allPossibleConditions) {
    let value1 = boxes[winCondition[0]].innerHTML;
    let value2 = boxes[winCondition[1]].innerHTML;
    let value3 = boxes[winCondition[2]].innerHTML;

    if (value1 != '' && value2 != '' && value3 != '') {
      if (value1 === value2 && value2 === value3) {
        console.log('Winner', value1);
        document.getElementById('winnerMsg').innerHTML = `WINNER IS :` + value1;
      }
    }
  }
}

//reset function for game
resetBtn.addEventListener('click', resetGame);
function resetGame() {
  boxes.forEach((box) => {
    box.innerHTML = '';
    document.getElementById('winnerMsg').innerHTML = `WINNER IS :`;
  });
  playerX = true;
}

//new game function
// newGameBtn.addEventListener('click', newGame);
// function newGame() {
//   if (box.innerHTML === '') {
//     if (playerX) {
//       box.innerHTML = 'X';
//       playerX = false;
//     } else {
//       box.innerHTML = 'O';
//       playerX = true;
//     }
//   }
// }
