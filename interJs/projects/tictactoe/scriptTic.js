//globals
const board = gameboard();
const container = document.querySelector("#container");
const boardPage = document.querySelector("#board");
const boxes = boardPage.querySelectorAll(":scope > *");
const playerTurnText = document.querySelector("#playerTurn");
const winStateText = document.querySelector("#winState");
const circlesScore = document.querySelector("#circlesScore");
const crossesScore = document.querySelector("#crossesScore");

// factory function for board
function gameboard() {
  // for board, 0 is empty, 1 is circles, 2 is crosses
  let board = [
    [0, 0, 0],
    [0, 0, 0],
    [0, 0, 0],
  ];

  // for gamestate, 0 is unfinished, 1 is circles win, 2 is Xs win, 3 is tie
  let gamestate = 0;

  // current player, starts with circle
  // circles is 1, crosses is 2
  let player = 1;

  //scores
  let circle = 0;
  let cross = 0;

  //getter for gamestate
  const getGameState = () => {
    return gamestate;
  };

  //getter for player
  const getPlayerTurn = () => {
    return player;
  };

  //checks if the box is empty or not
  //if it is empty, returns true
  const checkSquare = (r, c) => {
    return board[r][c] == 0;
  };

  // resets the board to the starting state
  const reset = () => {
    board = [
      [0, 0, 0],
      [0, 0, 0],
      [0, 0, 0],
    ];
    gamestate = 0;
    player = 1;
    // resetting the html board
    for (const box of boardPage.children) {
      box.textContent = "";
      box.style.backgroundColor = "white";
    }
    return;
  };

  // places the current player's symbol at r,c
  // r is row, c is col
  // board[r][c]
  const place = (r, c, target) => {
    // checking if the spot in the board is taken or not
    // returns false if the move is invalid
    if (board[r][c] != 0) {
      return false;
    }
    //checking if the game is over or not
    if (gamestate != 0) {
      return false;
    }
    // putting in the player choice into the board
    board[r][c] = player;
    // checks if there was a win and updates gamestate
    checkWin(r, c);
    // updates the html
    updatePage(target);

    // moves to the next player
    player = (player + 1) % 2;
    if (player == 0) {
      // lil sloppy but oh well
      player = 2;
    }
    return true;
  };

  // checks the board if there is a win or tie.
  // r is row, c is col of the move that just happened.
  // need the move so we don't have the check every combination of "3 in a row",
  // only the "3 in a row"s that are changed by the most recent move.
  // changes gamestate to the player that won, 3 if a tie, 0 if no winner but game is still going
  const checkWin = (r, c) => {
    // case 1: vertical (changes r)
    if (board[0][c] == board[1][c] && board[1][c] == board[2][c]) {
      gamestate = board[r][c];
      markThree(0, c, 1, c, 2, c);
      updateScore(gamestate);
      return;
    }

    // case 2: horizontal (changes c)
    if (board[r][0] == board[r][1] && board[r][1] == board[r][2]) {
      gamestate = board[r][c];
      markThree(r, 0, r, 1, r, 2);
      updateScore(gamestate);
      return;
    }

    // case 3: diagonals

    // case 3.1: diagonal from top left to bottom right
    // [0,0] [1,1] [2,2]
    // in this case and only this case, r = c
    if (r == c && board[0][0] == board[1][1] && board[1][1] == board[2][2]) {
      gamestate = board[r][c];
      markThree(0, 0, 1, 1, 2, 2);
      updateScore(gamestate);
      return;
    }

    // case 3.1: diagonal from bottom left to top right
    // [2,0] [1,1] [0,2]
    // in this case and only this case, r + c == 2
    if (
      r + c == 2 &&
      board[2][0] == board[1][1] &&
      board[1][1] == board[0][2]
    ) {
      gamestate = board[r][c];
      markThree(2, 0, 1, 1, 0, 2);
      updateScore(gamestate);
      return;
    }

    // case 4: tie
    // we already know that no one has won, so just check for empty spots.
    // if there is an empty spot, the game is unfinished
    for (let i = 0; i < board.length; i++) {
      for (let j = 0; j < board[i].length; j++) {
        if (board[i][j] == 0) {
          gamestate = 0;
          return;
        }
      }
    }
    gamestate = 3;
    return;
  };

  // updates the box on the webpage with the correct sign
  // 1 is circles, 2 is Xs
  updatePage = (target) => {
    if (player == 1) {
      target.textContent = "O";
    } else {
      target.textContent = "X";
    }
    target.style.color = "rgba(0, 0, 0, 1)";
  };

  // marks the 3 in a row that won
  markThree = (r1, c1, r2, c2, r3, c3) => {
    for (const box of boardPage.children) {
      if (
        (box.classList.contains("row" + r1) &&
          box.classList.contains("col" + c1)) ||
        (box.classList.contains("row" + r2) &&
          box.classList.contains("col" + c2)) ||
        (box.classList.contains("row" + r3) &&
          box.classList.contains("col" + c3))
      ) {
        box.style.backgroundColor = "red";
      }
    }
  };

  // updates the score
  updateScore = (a) => {
    if (a == 1) {
      circle += 1;
      circlesScore.textContent = "Circles: " + circle;
    } else {
      cross += 1;
      crossesScore.textContent = "Crosses: " + cross;
    }
  };

  resetScore = () => {
    cricles = 0;
    cross = 0;
    crossesScore.textContent = "Crosses: " + 0;
    circlesScore.textContent = "Circles: " + 0;
  };

  return { getGameState, getPlayerTurn, checkSquare, reset, resetScore, place };
}

container.addEventListener("click", (e) => {
  // clicking on board to place
  if (e.target.id === "box") {
    let r = -1;
    let c = -1;

    // checking row and col of the clicked spot
    if (e.target.classList.contains("row0")) {
      r = 0;
    } else if (e.target.classList.contains("row1")) {
      r = 1;
    } else {
      r = 2;
    }
    if (e.target.classList.contains("col0")) {
      c = 0;
    } else if (e.target.classList.contains("col1")) {
      c = 1;
    } else {
      c = 2;
    }

    // placing on r, c
    board.place(r, c, e.target);
  }

  // reset button
  if (e.target.id === "reset") {
    board.reset();
  }

  // changing turn text
  if (board.getPlayerTurn() == 1) {
    playerTurnText.textContent = "Turn: Circles";
  } else {
    playerTurnText.textContent = "Turn: Crosses";
  }

  // changing win text
  if (board.getGameState() == 3) {
    winStateText.textContent = "Tied Game";
  } else if (board.getGameState() == 2) {
    winStateText.textContent = "Crosses Won!";
  } else if (board.getGameState() == 1) {
    winStateText.textContent = "Circles Won!";
  } else {
    winStateText.textContent = "In progress";
  }

  // reset score button
  if (e.target.id == "resetScore") {
    board.resetScore();
  }
});

// hover mechanic
boxes.forEach((box) => {
  box.addEventListener("mouseenter", (e) => {
    //checking if game is over, if yes hover shouldnt work
    if (board.getGameState() != 0) {
      return;
    }

    //getting the row and col of the hovered element
    r = Number(e.target.classList[0].at(-1));
    c = Number(e.target.classList[1].at(-1));

    //putting a more transparent version of the symbol at the r,c
    if (board.checkSquare(r, c)) {
      if (board.getPlayerTurn() == 1) {
        e.target.textContent = "O";
      } else {
        e.target.textContent = "X";
      }
      e.target.style.color = "rgba(0, 0, 0, 0.5)";
    }
  });
});

//undoing the hover mechanic
boxes.forEach((box) => {
  box.addEventListener("mouseleave", (e) => {
    r = Number(e.target.classList[0].at(-1));
    c = Number(e.target.classList[1].at(-1));
    if (board.checkSquare(r, c)) {
      e.target.textContent = "";
      e.target.style.color = "rgba(0, 0, 0, 1)";
    }
  });
});
