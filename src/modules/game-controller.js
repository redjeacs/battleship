import Player from './classes/player';
import { displayComputerBoard, displayPlayerBoard } from './ui';

const player = new Player('player');
const computer = new Player();

const GameController = () => {
  const message = document.querySelector('.message');

  const startBtn = document.querySelector('.start-btn'); //initiate buttons
  const rotateBtn = document.querySelector('.rotate-btn');
  startBtn.addEventListener('click', () => startGame());
  rotateBtn.addEventListener('click', () => {
    console.log(player.game.horizontal);
    player.game.rotateShip();
    const shipsContainer = document.querySelector('.ships-container');
    const ships = shipsContainer.querySelectorAll('div');
    ships.forEach((ship) => {
      const width = getComputedStyle(ship).getPropertyValue('width');
      const height = getComputedStyle(ship).getPropertyValue('height');
      console.log(width);
      ship.style.width = height;
      ship.style.height = width;
    });
  });

  const playerBoard = document.querySelector('#player-board');
  const playerBoardItems = playerBoard.querySelectorAll('.board-item');
  const computerBoard = document.querySelector('#opponent-board');
  const computerBoardItems = computerBoard.querySelectorAll('.board-item');

  function activatePlayerBoard() {
    playerBoardItems.forEach((item) => {
      item.addEventListener('click', () => {
        const results = player.game.receiveAttack(
          Number(item.dataset.column),
          Number(item.dataset.row),
        );
        if (results == false) {
          message.textContent = 'invalid attack!';
        } else if (results == true) {
          const cell = playerBoard.querySelector(
            `[data-column='${Number(item.dataset.column)}'][data-row='${Number(item.dataset.row)}']`,
          );
          cell.style.backgroundColor = 'blue';
          playerBoardItems.forEach((item) => {
            item.style.pointerEvents = 'none';
          });
          computerBoardItems.forEach((item) => {
            item.style.pointerEvents = 'auto';
          });
          message.textContent = 'Your Turn!';
        } else if (results == 'game over') {
          const cell = playerBoard.querySelector(
            `[data-column='${Number(item.dataset.column)}'][data-row='${Number(item.dataset.row)}']`,
          );
          cell.style.backgroundColor = 'blue';
          playerBoardItems.forEach((item) => {
            item.style.pointerEvents = 'none';
          });
          computerBoardItems.forEach((item) => {
            item.style.pointerEvents = 'none';
          });
          message.textContent = 'You Lose: All ships are sunk';
        } else {
          const cell = playerBoard.querySelector(
            `[data-column='${Number(item.dataset.column)}'][data-row='${Number(item.dataset.row)}']`,
          );
          cell.style.backgroundColor = 'red';
          playerBoardItems.forEach((item) => {
            item.style.pointerEvents = 'none';
          });
          computerBoardItems.forEach((item) => {
            item.style.pointerEvents = 'auto';
          });
          message.textContent = 'Your Turn!';
        }
      });
      item.style.pointerEvents = 'none';
    });
  }

  computerBoardItems.forEach((item) => {
    item.addEventListener('click', () => {
      const results = computer.game.receiveAttack(
        Number(item.dataset.column),
        Number(item.dataset.row),
      );
      if (results == false) {
        message.textContent = 'invalid attack!';
      } else if (results == true) {
        const cell = computerBoard.querySelector(
          `[data-column='${Number(item.dataset.column)}'][data-row='${Number(item.dataset.row)}']`,
        );
        cell.style.backgroundColor = 'blue';
        computerBoardItems.forEach((item) => {
          item.style.pointerEvents = 'none';
        });
        playerBoardItems.forEach((item) => {
          item.style.pointerEvents = 'auto';
        });
        message.textContent = 'Computer"s Turn!';
      } else if (results == 'game over') {
        const cell = computerBoard.querySelector(
          `[data-column='${Number(item.dataset.column)}'][data-row='${Number(item.dataset.row)}']`,
        );
        cell.style.backgroundColor = 'blue';
        computerBoardItems.forEach((item) => {
          item.style.pointerEvents = 'none';
        });
        playerBoardItems.forEach((item) => {
          item.style.pointerEvents = 'none';
        });
        message.textContent = 'You Win: All ships are sunk';
      } else {
        const cell = computerBoard.querySelector(
          `[data-column='${Number(item.dataset.column)}'][data-row='${Number(item.dataset.row)}']`,
        );
        cell.style.backgroundColor = 'red';
        computerBoardItems.forEach((item) => {
          item.style.pointerEvents = 'none';
        });
        playerBoardItems.forEach((item) => {
          item.style.pointerEvents = 'auto';
        });
        message.textContent = 'Computer"s Turn!';
      }
    });
    item.style.pointerEvents = 'none';
  });

  let draggedShip;
  const shipsContainer = document.querySelector('.ships-container');
  const ships = Array.from(shipsContainer.children);
  ships.forEach((ship) => ship.addEventListener('dragstart', dragStart));

  function dragStart(e) {
    draggedShip = e.target;
  }

  playerBoardItems.forEach((item) => {
    item.addEventListener('dragover', dragOver);
    item.addEventListener('drop', dropShip);
  });

  function dragOver(e) {
    e.preventDefault();
    e.target.style.backgroundColor = 'green';
  }

  function dropShip(e) {
    const x = Number(e.target.dataset.column);
    const y = Number(e.target.dataset.row);
    const length = Number(draggedShip.id);
    player.game.placeShip(x, y, length);
    displayPlayerBoard();
    draggedShip.draggable = false;
  }

  function startGame() {
    computer.game.randomShip();
    displayComputerBoard();
    displayPlayerBoard();
    if (shipsPlaced()) {
      activatePlayerBoard();
      const computerBoardItems = computerBoard.querySelectorAll('.board-item');
      computerBoardItems.forEach((item) => {
        item.style.pointerEvents = 'auto';
      });
      message.textContent = 'Your Turn!';
    } else {
      message.textContent = 'Place your Ships!';
    }
  }

  function shipsPlaced() {
    if (computer.game.ships.length == 5 && player.game.ships.length == 5)
      return true;
    else return false;
  }

  startGame();
};

export { player, computer };

export default GameController;
