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

// sellIn is the value after the daily decrement, as the rules are applied after lowering it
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

    it('should increase quality by 1 before the sell by date has passed', () => {
      expect(changeFor(AGED_BRIE, 5)).toBe(1);
      expect(changeFor(AGED_BRIE, 0)).toBe(1);
    });

    it('should increase quality by 2 once the sell by date has passed', () => {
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

    it(`should increase quality by 1 when ${DOUBLE_INCREASE_BY_DAY} days or more are left`, () => {
      expect(changeFor(BACKSTAGE_PASSES, DOUBLE_INCREASE_BY_DAY + 5)).toBe(1);
      expect(changeFor(BACKSTAGE_PASSES, DOUBLE_INCREASE_BY_DAY)).toBe(1);
    });

    it(`should increase quality by 2 when fewer than ${DOUBLE_INCREASE_BY_DAY} days are left`, () => {
      expect(changeFor(BACKSTAGE_PASSES, DOUBLE_INCREASE_BY_DAY - 1)).toBe(2);
      expect(changeFor(BACKSTAGE_PASSES, TRIPLE_INCREASE_BY_DAY)).toBe(2);
    });

    it(`should increase quality by 3 when fewer than ${TRIPLE_INCREASE_BY_DAY} days are left`, () => {
      expect(changeFor(BACKSTAGE_PASSES, TRIPLE_INCREASE_BY_DAY - 1)).toBe(3);
      expect(changeFor(BACKSTAGE_PASSES, 0)).toBe(3);
    });

    it('should drop quality to 0 after the concert', () => {
      expect(changeFor(BACKSTAGE_PASSES, -1, 20)).toBe(-20);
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

    it('should lower quality by 2 before the sell by date has passed', () => {
      expect(changeFor(CONJURED, 3)).toBe(-2);
      expect(changeFor(CONJURED, 0)).toBe(-2);
    });

    it('should lower quality by 4 once the sell by date has passed', () => {
      expect(changeFor(CONJURED, -1)).toBe(-4);
    });
  });
});
