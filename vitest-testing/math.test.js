import { it, expect } from 'vitest';
import { add } from './math';

it('it should return the correct sum if an array of number is provided', () => {
  // arrange
  const numbers = [1, 2, 3];
  const expectedResult = numbers.reduce((acc, cur) => acc + cur, 0);

  // action
  const result = add(numbers);

  // assertion
  expect(result).toBe(expectedResult);
});

it('it should provide NaN if at least one invalid number is provided', () => {
  // arrange
  const numbers = [1, 'invalid', 3];

  // action
  const result = add(numbers);

  // assertion
  expect(result).toBeNaN();
});

it('it should provide correct sum if an array numeric string is provided', () => {
  // arrange
  const numbers = ['1', '2', '3'];
  const expectedResult = numbers.reduce((acc, cur) => +acc + +cur);

  // action
  const result = add(numbers);

  // assertion
  expect(result).toBe(expectedResult);
});

it('it should throw an error if no argument is passed', () => {
  const resultFn = () => {
    add();
  };
  expect(resultFn).toThrow();
});

it('it should throw an error if multiple argument is provided', () => {
  const resultFn = () => {
    add(1, 2, 3);
  };
  expect(resultFn).toThrow();
});

it('it should throw an error if no argument id passed', () => {
  const resultFn = () => {
    add();
  };

  expect(resultFn).toThrow();
});

it('it should throw an error if multiple argument is provided', () => {
  const resultFn = () => {
    add(1, 2, 3);
  };

  expect(resultFn).toThrow(/is not iterable/i);
});
