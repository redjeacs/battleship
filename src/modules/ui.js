import GameController from './game-controller';
import { player, computer } from './game-controller';

const UI = () => {
  function initiateUI() {
    createBoard();
    GameController();
    displayComputerBoard();
    displayPlayerBoard();
  }

  const main = document.querySelector('main');

  function createDraggableShips() {
    const shipsContainer = document.createElement('div');
    shipsContainer.classList.add('ships-container');
    main.appendChild(shipsContainer);
  }

  function createBoard() {
    const boards = document.querySelectorAll('.battleship-board');
    boards.forEach((board) => {
      board.textContent = '';
      for (let i = 0; i < 10; i++) {
        for (let j = 0; j < 10; j++) {
          const boardItem = document.createElement('div');
          boardItem.classList.add('board-item');
          boardItem.dataset.row = i;
          boardItem.dataset.column = j;
          board.appendChild(boardItem);
        }
      }
    });
  }

  initiateUI();
};

function displayComputerBoard() {
  const computerBoard = document.querySelector('#opponent-board');
  for (let i in computer.game.ships) {
    const ship = computer.game.ships[i];
    for (let c in ship.coords) {
      const coords = ship.coords[c];
      const cell = computerBoard.querySelector(
        `[data-column='${coords[0]}'][data-row='${coords[1]}']`,
      );
      cell.style.backgroundColor = 'green';
    }
  }
}

function displayPlayerBoard() {
  const playerBoard = document.querySelector('#player-board');
  for (let i in player.game.ships) {
    const ship = player.game.ships[i];
    for (let c in ship.coords) {
      const coords = ship.coords[c];
      const cell = playerBoard.querySelector(
        `[data-column='${coords[0]}'][data-row='${coords[1]}']`,
      );
      cell.style.backgroundColor = 'green';
    }
  }
}

export { displayComputerBoard, displayPlayerBoard };
export default UI;
