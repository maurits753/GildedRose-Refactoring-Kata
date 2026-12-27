import { describe, expect, it } from 'vitest';
import {
  AGED_BRIE,
  BACKSTAGE_DOUBLE_QUALITY_INCREASE_BY_DAY,
  BACKSTAGE_PASSES,
  BACKSTAGE_TRIPLE_QUALITY_INCREASE_BY_DAY,
  CONJURED,
} from '../config/config';
import { Item } from '../item/item';
import { changeQualityBy } from './quality-rules';

const DEXTERITY_VEST = '+5 Dexterity Vest';

const changeFor = (name: string, sellIn: number, quality = 20): number => {
  return changeQualityBy(new Item(name, sellIn, quality));
}

describe('Quality rules', () => {
  describe('normal items', () => {
    it('should lower quality by 1 before the sell by date has passed', () => {
      expect(changeFor(DEXTERITY_VEST, 10)).toBe(-1);
      expect(changeFor(DEXTERITY_VEST, 0)).toBe(-1);
    });

    it('should lower quality by 2 once the sell by date has passed', () => {
      expect(changeFor(DEXTERITY_VEST, -1)).toBe(-2);
      expect(changeFor(DEXTERITY_VEST, -10)).toBe(-2);
    });
  });

  describe(AGED_BRIE, () => {
    it('should increase quality by 1 before the sell by date has passed', () => {
      expect(changeFor(AGED_BRIE, 5)).toBe(1);
      expect(changeFor(AGED_BRIE, 0)).toBe(1);
    });

    it('should increase quality by 2 once the sell by date has passed', () => {
      expect(changeFor(AGED_BRIE, -1)).toBe(2);
    });

    it('should only apply to the exact name', () => {
      expect(changeFor(`${AGED_BRIE} Reserve`, 5)).toBe(-1);
    });
  });

  describe(BACKSTAGE_PASSES, () => {
    const DOUBLE_INCREASE_BY_DAY = BACKSTAGE_DOUBLE_QUALITY_INCREASE_BY_DAY;
    const TRIPLE_INCREASE_BY_DAY = BACKSTAGE_TRIPLE_QUALITY_INCREASE_BY_DAY;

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

    it('should apply to any concert, regardless of case', () => {
      expect(changeFor(`${BACKSTAGE_PASSES} to a TAFKAL80ETC concert`, TRIPLE_INCREASE_BY_DAY - 1)).toBe(3);
      expect(changeFor(BACKSTAGE_PASSES.toUpperCase(), TRIPLE_INCREASE_BY_DAY - 1)).toBe(3);
    });
  });

  describe(CONJURED, () => {
    it('should lower quality by 2 before the sell by date has passed', () => {
      expect(changeFor(CONJURED, 3)).toBe(-2);
      expect(changeFor(CONJURED, 0)).toBe(-2);
    });

    it('should lower quality by 4 once the sell by date has passed', () => {
      expect(changeFor(CONJURED, -1)).toBe(-4);
    });

    it('should apply to any item starting with the conjured name, regardless of case', () => {
      expect(changeFor(`${CONJURED} Sword`, 3)).toBe(-2);
      expect(changeFor(`${CONJURED} Mana Cake`.toLowerCase(), 3)).toBe(-2);
    });

    it('should not apply to items that only contain the conjured name', () => {
      expect(changeFor(`Not ${CONJURED}`, 3)).toBe(-1);
    });
  });
});
