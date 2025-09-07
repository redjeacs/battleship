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

  randomShip() {
    this.ships = [];

    const ships = [];
    const carrier = 5;
    const battleship = 4;
    const destroyer = 3;
    const submarine = 3;
    const patrol = 2;
    ships.push(carrier, battleship, destroyer, submarine, patrol);

    while (this.ships.length < 5) {
      const row = Math.floor(Math.random() * 10);
      const column = Math.floor(Math.random() * 10);
      const rotate = Math.floor(Math.random() * 2) === 1 ? true : false;
      if (rotate) this.rotateShip();
      this.placeShip(row, column, ships[this.ships.length]);
    }
  }

  placeShip(x, y, length) {
    const newShip = new Ship(length);
    const shipLocation = { coords: [], ship: newShip };
    if (this.horizontal) {
      if (x + length >= 10) {
        return;
      }
      for (let i = x; i < x + length; i++) {
        if (this.validPlacement(i, y)) shipLocation.coords.push([i, y]);
        else return;
      }
    } else {
      if (y + length >= 10) return;
      for (let i = y; i < y + length; i++) {
        if (this.validPlacement(x, i)) shipLocation.coords.push([x, i]);
        else return;
      }
    }
    this.ships.push(shipLocation);
  }

  validPlacement(x, y) {
    for (let i in this.ships) {
      const ship = this.ships[i];
      if (
        this.contains([x, y], ship.coords) ||
        this.contains([x + 1, y], ship.coords) ||
        this.contains([x - 1, y], ship.coords) ||
        this.contains([x, y + 1], ship.coords) ||
        this.contains([x, y - 1], ship.coords) ||
        this.contains([x + 1, y + 1], ship.coords) ||
        this.contains([x + 1, y - 1], ship.coords) ||
        this.contains([x - 1, y + 1], ship.coords) ||
        this.contains([x - 1, y - 1], ship.coords)
      ) {
        return false;
      }
    }
    return true;
  }

  receiveAttack(x, y) {
    if (this.gameboard[x][y] == 0) {
      this.gameboard[x][y] = 1;
      if (this.isShipHit(x, y)) {
        if (this.shipsSunk == this.ships.length) {
          this.gameOver = true;
          return 'game over';
        }
        return true;
      }
      return null;
    } else {
      return false;
    }
  }

  isShipHit(x, y) {
    for (let i in this.ships) {
      const ship = this.ships[i];
      if (this.contains([x, y], ship.coords)) {
        ship.ship.hit();
        if (ship.ship.isSunk()) this.shipsSunk++;
        return true;
      }
    }
    return false;
  }

  contains(subArray, mainArray) {
    return mainArray.some(
      (arr) => JSON.stringify(arr) == JSON.stringify(subArray),
    );
  }
}
