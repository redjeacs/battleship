import Gameboard from './gameboard';
import Ship from './ship';

test('initiate game board', () => {
  const board = new Gameboard();
  expect(board.gameboard).toStrictEqual([
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  ]);
});

test('rotate ship', () => {
  const board = new Gameboard();
  board.rotateShip();
  expect(board.horizontal).toBe(false);
});

test('place ships', () => {
  const board = new Gameboard();
  board.placeShip(0, 0, 2);
  expect(board.ships).toStrictEqual([
    {
      coords: [
        [0, 0],
        [1, 0],
      ],
      ship: new Ship(2),
    },
  ]);
});

test('place ships vertically', () => {
  const board = new Gameboard();
  board.rotateShip();
  board.placeShip(0, 0, 5);
  expect(board.ships).toStrictEqual([
    {
      coords: [
        [0, 0],
        [0, 1],
        [0, 2],
        [0, 3],
        [0, 4],
      ],
      ship: new Ship(5),
    },
  ]);
});

test('receive attack', () => {
  const board = new Gameboard();
  board.receiveAttack(0, 0);
  expect(board.gameboard).toStrictEqual([
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  ]);
});

test('ship sunk', () => {
  const board = new Gameboard();
  board.placeShip(0, 0, 2);
  board.receiveAttack(0, 0);
  board.receiveAttack(1, 0);
  expect(board.shipsSunk).toBe(1);
});
