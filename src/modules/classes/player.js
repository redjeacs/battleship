import Gameboard from './gameboard';

export default class Player {
  constructor(name = 'computer') {
    this.name = name;
    this.game = new Gameboard();
  }
}
