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
  boards.forEach((board) => {
    for (let i = 0; i < 100; i++) {
      const boardItem = document.createElement('div');
      boardItem.classList.add('board-item', `${i + 1}`);
      boardItem.textContent = 'test';
      board.appendChild(boardItem);
    }
  });
};

export default UI;
