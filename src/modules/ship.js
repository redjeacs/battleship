export default class Ship {
  constructor(length) {
    this.length = length;
    this.hits = 0;
    this.coords = [];
  }

  hit() {
    this.hits++;
  }

  isSunk() {
    if (this.hits >= this.length) return true;
  }
}
