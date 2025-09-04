import Player from './classes/player';

const GameController = () => {
  const player = new Player('player');
  const computer = new Player();
  const playerBoard = document.querySelector('#player-board');
  const computerBoard = document.querySelector('#opponent-board');
};

export default GameController;
