const UI = () => {
  const main = document.querySelector('main');
  const playerBoard = document.createElement('div');
  playerBoard.id = 'player-board';
  playerBoard.classList.add('battleship-board');
  const opponentBoard = document.createElement('div');
  opponentBoard.id = 'opponent-board';
  opponentBoard.classList.add('battleship-board');
  main.appendChild(playerBoard);
  main.appendChild(opponentBoard);

  const boards = document.querySelectorAll('.battleship-board');
  function createBoard() {
    boards.forEach((board) => {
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
  createBoard();
};

export default UI;
