import { describe, expect, it, vi } from 'vitest';
import { Item } from '../../item/item';
import { changeQualityBy } from './change-quality-by';

vi.mock('../../quality-rules/quality-rules', () => ({
  QUALITY_RULES: [
    { ruleName: 'one', matches: (item: Item) => ['one', 'overlap'].includes(item.name), changeQualityBy: () => 1 },
    { ruleName: 'two', matches: (item: Item) => ['two', 'overlap'].includes(item.name), changeQualityBy: () => 2 },
    { ruleName: 'three', matches: (item: Item) => item.name === 'three', changeQualityBy: () => 3 },
  ],
}));

describe('changeQualityBy', () => {
  it('should use the change of the matching rule', () => {
    expect(changeQualityBy(new Item('one', 5, 20))).toBe(1);
    expect(changeQualityBy(new Item('two', 5, 20))).toBe(2);
    expect(changeQualityBy(new Item('three', 5, 20))).toBe(3);
  });

  it('should use the first matching rule when several match', () => {
    expect(changeQualityBy(new Item('overlap', 5, 20))).toBe(1);
  });

  describe('when no rule matches', () => {
    it('should lower quality by 1 while there are days left', () => {
      expect(changeQualityBy(new Item('foo', 10, 20))).toBe(-1);
      expect(changeQualityBy(new Item('foo', 1, 20))).toBe(-1);
    });

    it('should lower quality by 2 when no days are left or the sell by date has passed', () => {
      expect(changeQualityBy(new Item('foo', 0, 20))).toBe(-2);
      expect(changeQualityBy(new Item('foo', -10, 20))).toBe(-2);
    });
  });
});
