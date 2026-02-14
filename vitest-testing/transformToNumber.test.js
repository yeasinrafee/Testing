import { expect, it } from 'vitest';
import { transformToNumber } from './transformToNumber';

it('should return the number if a numeric string is provided', () => {
  const stringNumber = '5';
  const result = transformToNumber(stringNumber);

  expect(result).toBeTypeOf('number');
  expect(result).not.toBeTypeOf('string');
});
