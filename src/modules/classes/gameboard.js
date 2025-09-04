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
    const shipLocation = { coords: [], ship: newShip };
    if (this.horizontal) {
      if (x + length >= 10) {
        throw new Error('Part of the ship is outside of the board!');
      }
      for (let i = x; i < x + length; i++) {
        if (this.validPlacement(i, y)) shipLocation.coords.push([i, y]);
        else throw new Error('Space occupied!');
      }
    } else {
      for (let i = y; i < y + length; i++) {
        if (this.validPlacement(x, i)) shipLocation.coords.push([x, i]);
        else throw new Error('Space occupied!');
      }
    }

    this.ships.push(shipLocation);
  }

  validPlacement(x, y) {
    for (let i in this.ships) {
      const ship = this.ships[i];
      if (this.contains([x, y], ship.coords)) {
        return false;
      } else {
        return true;
      }
    }
    return true;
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
      if (this.contains([x, y], ship.coords)) {
        ship.ship.hit();
        if (ship.ship.isSunk()) this.shipsSunk++;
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
