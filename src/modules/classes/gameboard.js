import Ship from './ship';

export default class Gameboard {
  constructor() {
    this.gameboard = [];
    this.initiateBoard();
    this.ships = [];
    this.horizontal = true;
    this.shipsSunk = 0;
    this.gameover = false;
  }

  rotateShip() {
    this.horizontal = !this.horizontal;
  }

  initiateBoard() {
    for (let i = 0; i < 10; i++) {
      this.gameboard.push([]);
      for (let j = 0; j < 10; j++) this.gameboard[i].push(0);
    }
  }

  placeShip(x, y, length) {
    const newShip = new Ship(length);
    const shipLocation = [newShip];
    if (this.horizontal) {
      for (let i = x; i < x + length; i++) shipLocation.push([i, y]);
    } else {
      for (let i = y; i < y + length; i++) shipLocation.push([x, i]);
    }
    this.ships.push(shipLocation);
  }

  receiveAttack(x, y) {
    if (this.gameboard[x][y] == 0) {
      this.gameboard[x][y] = 1;
      this.isShipHit(x, y);
      if (this.shipsSunk == this.ships.length) this.gameOver = true;
    } else {
      return null;
    }
  }

  isShipHit(x, y) {
    for (let i in this.ships) {
      const ship = this.ships[i];
      if (this.contains([x, y], ship)) {
        ship[0].hit();
        if (ship[0].isSunk()) this.shipsSunk++;
        break;
      }
    }
  }

  contains(subArray, mainArray) {
    return mainArray.some(
      (arr) => JSON.stringify(arr) == JSON.stringify(subArray),
    );
  }
}
