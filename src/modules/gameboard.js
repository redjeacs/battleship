export default class Gameboard {
  constructor() {
    this.gameboard = [];
    this.initiateBoard();
  }

  initiateBoard() {
    for (let i = 0; i < 10; i++) {
      this.gameboard.push([]);
      for (let j = 0; j < 10; j++) this.gameboard[i].push(0);
    }
  }
}
