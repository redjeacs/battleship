import Player from './classes/player';

const GameController = () => {
  const player = new Player('player');
  const computer = new Player();
  const playerBoard = document.querySelector('#player-board');
  const computerBoard = document.querySelector('#opponent-board');
  computer.game.randomShip();
  player.game.placeShip(0, 0, 5);
  player.game.placeShip(0, 2, 4);
  player.game.rotateShip();
  player.game.placeShip(9, 0, 3);
  player.game.placeShip(5, 5, 3);
  player.game.placeShip(9, 7, 2);

  function shipsPlaced() {
    if (computer.game.ships.length == 5 && player.game.ships.length == 5)
      return true;
    else console.log('place your ships');
  }

  function displayComputerBoard() {
    for (let i in computer.game.ships) {
      const ship = computer.game.ships[i];
      for (let c in ship.coords) {
        const coords = ship.coords[c];
        console.log(coords);
        const cell = computerBoard.querySelector(
          `[data-column='${coords[0]}'][data-row='${coords[1]}']`,
        );
        cell.style.backgroundColor = 'red';
      }
    }
  }

  function displayPlayerBoard() {
    for (let i in player.game.ships) {
      const ship = player.game.ships[i];
      for (let c in ship.coords) {
        const coords = ship.coords[c];
        const cell = playerBoard.querySelector(
          `[data-column='${coords[0]}'][data-row='${coords[1]}']`,
        );
        cell.style.backgroundColor = 'red';
      }
    }
  }
  displayComputerBoard();
  displayPlayerBoard();
};

export default GameController;
