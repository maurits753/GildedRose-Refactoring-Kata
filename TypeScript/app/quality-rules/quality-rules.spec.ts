import { describe, expect, it } from 'vitest';
import {
  AGED_BRIE,
  BACKSTAGE_DOUBLE_QUALITY_INCREASE_BY_DAY,
  BACKSTAGE_PASSES,
  BACKSTAGE_TRIPLE_QUALITY_INCREASE_BY_DAY,
  CONJURED,
} from '../config/config';
import { Item } from '../item/item';
import { QUALITY_RULES } from './quality-rules';

const getRule = (ruleName: string) => {
  const rule = QUALITY_RULES.find((qualityRule) => qualityRule.ruleName === ruleName);
  if (!rule) throw new Error(`No quality rule named ${ruleName}`);

  return rule;
}

// sellIn is the number of days left at the start of the day, before it is lowered
const changeFor = (ruleName: string, sellIn: number, quality = 20): number => {
  return getRule(ruleName).changeQualityBy(new Item(ruleName, sellIn, quality));
}

const matches = (ruleName: string, itemName: string): boolean => {
  return getRule(ruleName).matches(new Item(itemName, 5, 20));
}

describe('Quality rules', () => {
  describe(AGED_BRIE, () => {
    it('should only match the exact name', () => {
      expect(matches(AGED_BRIE, AGED_BRIE)).toBe(true);
      expect(matches(AGED_BRIE, `${AGED_BRIE} Reserve`)).toBe(false);
    });

    it('should increase quality by 1 while there are days left', () => {
      expect(changeFor(AGED_BRIE, 5)).toBe(1);
      expect(changeFor(AGED_BRIE, 1)).toBe(1);
    });

    it('should increase quality by 2 when no days are left or the sell by date has passed', () => {
      expect(changeFor(AGED_BRIE, 0)).toBe(2);
      expect(changeFor(AGED_BRIE, -1)).toBe(2);
    });
  });

  describe(BACKSTAGE_PASSES, () => {
    const DOUBLE_INCREASE_BY_DAY = BACKSTAGE_DOUBLE_QUALITY_INCREASE_BY_DAY;
    const TRIPLE_INCREASE_BY_DAY = BACKSTAGE_TRIPLE_QUALITY_INCREASE_BY_DAY;

    it('should match any concert, regardless of case', () => {
      expect(matches(BACKSTAGE_PASSES, BACKSTAGE_PASSES)).toBe(true);
      expect(matches(BACKSTAGE_PASSES, `${BACKSTAGE_PASSES} to a TAFKAL80ETC concert`)).toBe(true);
      expect(matches(BACKSTAGE_PASSES, BACKSTAGE_PASSES.toUpperCase())).toBe(true);
    });

    it('should not match items that only contain the name', () => {
      expect(matches(BACKSTAGE_PASSES, `Not ${BACKSTAGE_PASSES}`)).toBe(false);
    });

    it(`should increase quality by 1 when there are more than ${DOUBLE_INCREASE_BY_DAY} days left`, () => {
      expect(changeFor(BACKSTAGE_PASSES, DOUBLE_INCREASE_BY_DAY + 5)).toBe(1);
      expect(changeFor(BACKSTAGE_PASSES, DOUBLE_INCREASE_BY_DAY + 1)).toBe(1);
    });

    it(`should increase quality by 2 when there are ${DOUBLE_INCREASE_BY_DAY} days or less left`, () => {
      expect(changeFor(BACKSTAGE_PASSES, DOUBLE_INCREASE_BY_DAY)).toBe(2);
      expect(changeFor(BACKSTAGE_PASSES, TRIPLE_INCREASE_BY_DAY + 1)).toBe(2);
    });

    it(`should increase quality by 3 when there are ${TRIPLE_INCREASE_BY_DAY} days or less left`, () => {
      expect(changeFor(BACKSTAGE_PASSES, TRIPLE_INCREASE_BY_DAY)).toBe(3);
      expect(changeFor(BACKSTAGE_PASSES, 1)).toBe(3);
    });

    it('should drop quality to 0 when the concert is today or has passed', () => {
      expect(changeFor(BACKSTAGE_PASSES, 0, 20)).toBe(-20);
      expect(changeFor(BACKSTAGE_PASSES, -5, 7)).toBe(-7);
    });
  });

  describe(CONJURED, () => {
    it('should match any item starting with the name, regardless of case', () => {
      expect(matches(CONJURED, CONJURED)).toBe(true);
      expect(matches(CONJURED, `${CONJURED} Sword`)).toBe(true);
      expect(matches(CONJURED, `${CONJURED} Mana Cake`.toLowerCase())).toBe(true);
    });

    it('should not match items that only contain the name', () => {
      expect(matches(CONJURED, `Not ${CONJURED}`)).toBe(false);
    });

    it('should lower quality by 2 while there are days left', () => {
      expect(changeFor(CONJURED, 3)).toBe(-2);
      expect(changeFor(CONJURED, 1)).toBe(-2);
    });

    it('should lower quality by 4 when no days are left or the sell by date has passed', () => {
      expect(changeFor(CONJURED, 0)).toBe(-4);
      expect(changeFor(CONJURED, -1)).toBe(-4);
    });
  });
});
