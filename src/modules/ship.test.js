import { SingleEntryPlugin } from 'webpack';
import Ship from './ship';

test('ship length', () => {
  const ship = new Ship(5);
  expect(ship.length).toBe(5);
});

test('ship hit', () => {
  const ship = new Ship(5);
  ship.hit();
  ship.hit();
  expect(ship.hits).toBe(2);
});

test('ship sunk', () => {
  const ship = new Ship(2);
  ship.hit();
  ship.hit();
  expect(ship.isSunk()).toBe(true);
});
