import {
  AGED_BRIE,
  BACKSTAGE_DOUBLE_QUALITY_INCREASE_BY_DAY,
  BACKSTAGE_PASSES,
  BACKSTAGE_TRIPLE_QUALITY_INCREASE_BY_DAY,
  CONJURED,
  GildedRose,
  Item,
  LEGENDARY_ITEMS,
  MAX_QUALITY,
  MIN_QUALITY
} from '@/gilded-rose';
import { describe, expect, it } from 'vitest';

const DEXTERITY_VEST = '+5 Dexterity Vest';
const ELIXIR = 'Elixir of the Mongoose';

const updateItem = (name: string, sellIn: number, quality: number): Item => {
  return new GildedRose([new Item(name, sellIn, quality)]).updateQuality()[0];
}

const updateDays = (item: Item, days: number): Item => {
  const gildedRose = new GildedRose([item]);

  for (let i = 0; i < days; i++) {
    gildedRose.updateQuality();
  }

  return item;
}

describe('Gilded Rose', () => {
  it('should return the items', () => {
    const items = [new Item('foo', 0, 0)];

    expect(new GildedRose(items).updateQuality()).toBe(items);
  });

  it('should keep the item name', () => {
    expect(updateItem('foo', 0, 0).name).toBe('foo');
  });

  it('should update every item', () => {
    const items = new GildedRose([
      new Item(DEXTERITY_VEST, 10, 20),
      new Item(AGED_BRIE, 2, 0),
    ]).updateQuality();

    expect(items).toEqual([
      new Item(DEXTERITY_VEST, 9, 19),
      new Item(AGED_BRIE, 1, 1),
    ]);
  });

  describe('normal items', () => {
    it('should lower sellIn and quality by 1 each day', () => {
      expect(updateItem(DEXTERITY_VEST, 10, 20)).toEqual(new Item(DEXTERITY_VEST, 9, 19));
    });

    it('should lower sellIn and quality over several days', () => {
      expect(updateDays(new Item(ELIXIR, 5, 7), 5)).toEqual(new Item(ELIXIR, 0, 2));
      expect(updateDays(new Item(ELIXIR, 5, 7), 7)).toEqual(new Item(ELIXIR, -2, MIN_QUALITY));
    });

    it('should degrade quality twice as fast once the sell by date has passed', () => {
      expect(updateItem(ELIXIR, 0, 6)).toEqual(new Item(ELIXIR, -1, 4));
      expect(updateItem(ELIXIR, -1, 6)).toEqual(new Item(ELIXIR, -2, 4));
    });

    it(`should never decrease quality below ${MIN_QUALITY}`, () => {
      expect(updateItem('foo', 0, MIN_QUALITY)).toEqual(new Item('foo', -1, MIN_QUALITY));
      expect(updateItem('foo', 5, MIN_QUALITY)).toEqual(new Item('foo', 4, MIN_QUALITY));
    });
  });

  describe(AGED_BRIE, () => {
    it('should increase in quality as it gets older', () => {
      expect(updateItem(AGED_BRIE, 2, 0)).toEqual(new Item(AGED_BRIE, 1, 1));
      expect(updateItem(AGED_BRIE, 1, 1)).toEqual(new Item(AGED_BRIE, 0, 2));
    });

    it('should increase in quality twice as fast after the sell by date', () => {
      expect(updateItem(AGED_BRIE, 0, 2)).toEqual(new Item(AGED_BRIE, -1, 4));
    });

    it(`should never increase quality above ${MAX_QUALITY}`, () => {
      expect(updateItem(AGED_BRIE, 5, MAX_QUALITY)).toEqual(new Item(AGED_BRIE, 4, MAX_QUALITY));
      expect(updateItem(AGED_BRIE, -1, MAX_QUALITY - 1)).toEqual(new Item(AGED_BRIE, -2, MAX_QUALITY));
    });

    it('should match the approval snapshot over several days', () => {
      expect(updateDays(new Item(AGED_BRIE, 10, 10), 5)).toEqual(new Item(AGED_BRIE, 5, 15));
      expect(updateDays(new Item(AGED_BRIE, 2, 0), 5)).toEqual(new Item(AGED_BRIE, -3, 8));
      expect(updateDays(new Item(AGED_BRIE, 0, 0), 5)).toEqual(new Item(AGED_BRIE, -5, 10));
    });
  });

  describe('Legendary Items', () => {
    const legendary = LEGENDARY_ITEMS[0];

    it('should never change sellIn or quality', () => {
      expect(updateItem(legendary, 0, 80)).toEqual(new Item(legendary, 0, 80));
      expect(updateItem(legendary, -1, 80)).toEqual(new Item(legendary, -1, 80));
      expect(updateItem(legendary, 10, 80)).toEqual(new Item(legendary, 10, 80));
    });

    it('should keep quality at 80 over many days', () => {
      expect(updateDays(new Item(legendary, 0, 80), 30)).toEqual(new Item(legendary, 0, 80));
    });

    it.each(LEGENDARY_ITEMS)('should never change legendary item %s', (name) => {
      expect(updateItem(name, 5, 80)).toEqual(new Item(name, 5, 80));
      expect(updateItem(name, -1, 80)).toEqual(new Item(name, -1, 80));
    });
  });

  describe(BACKSTAGE_PASSES, () => {
    const DOUBLE_INCREASE_BY_DAY = BACKSTAGE_DOUBLE_QUALITY_INCREASE_BY_DAY;
    const TRIPLE_INCREASE_BY_DAY = BACKSTAGE_TRIPLE_QUALITY_INCREASE_BY_DAY;

    it(`should increase quality by 1 when there are more than ${DOUBLE_INCREASE_BY_DAY} days`, () => {
      expect(updateItem(BACKSTAGE_PASSES, DOUBLE_INCREASE_BY_DAY + 5, 20)).toEqual(new Item(BACKSTAGE_PASSES, DOUBLE_INCREASE_BY_DAY + 4, 21));
      expect(updateItem(BACKSTAGE_PASSES, DOUBLE_INCREASE_BY_DAY + 1, 20)).toEqual(new Item(BACKSTAGE_PASSES, DOUBLE_INCREASE_BY_DAY, 21));
    });

    it(`should increase quality by 2 when there are ${DOUBLE_INCREASE_BY_DAY} days or less`, () => {
      expect(updateItem(BACKSTAGE_PASSES, DOUBLE_INCREASE_BY_DAY, 20)).toEqual(new Item(BACKSTAGE_PASSES, DOUBLE_INCREASE_BY_DAY - 1, 22));
      expect(updateItem(BACKSTAGE_PASSES, TRIPLE_INCREASE_BY_DAY + 1, 20)).toEqual(new Item(BACKSTAGE_PASSES, TRIPLE_INCREASE_BY_DAY, 22));
    });

    it(`should increase quality by 3 when there are ${TRIPLE_INCREASE_BY_DAY} days or less`, () => {
      expect(updateItem(BACKSTAGE_PASSES, TRIPLE_INCREASE_BY_DAY, 20)).toEqual(new Item(BACKSTAGE_PASSES, TRIPLE_INCREASE_BY_DAY - 1, 23));
      expect(updateItem(BACKSTAGE_PASSES, 1, 20)).toEqual(new Item(BACKSTAGE_PASSES, 0, 23));
    });

    it(`should drop quality to ${MIN_QUALITY} after the concert`, () => {
      expect(updateItem(BACKSTAGE_PASSES, 0, 20)).toEqual(new Item(BACKSTAGE_PASSES, -1, MIN_QUALITY));
      expect(updateItem(BACKSTAGE_PASSES, -1, MIN_QUALITY)).toEqual(new Item(BACKSTAGE_PASSES, -2, MIN_QUALITY));
    });

    it(`should never increase quality above ${MAX_QUALITY}`, () => {
      expect(updateItem(BACKSTAGE_PASSES, DOUBLE_INCREASE_BY_DAY, MAX_QUALITY - 1)).toEqual(new Item(BACKSTAGE_PASSES, DOUBLE_INCREASE_BY_DAY - 1, MAX_QUALITY));
      expect(updateItem(BACKSTAGE_PASSES, TRIPLE_INCREASE_BY_DAY, MAX_QUALITY - 1)).toEqual(new Item(BACKSTAGE_PASSES, TRIPLE_INCREASE_BY_DAY - 1, MAX_QUALITY));
      expect(updateItem(BACKSTAGE_PASSES, 15, MAX_QUALITY)).toEqual(new Item(BACKSTAGE_PASSES, 14, MAX_QUALITY));
    });

    it('should match the approval snapshot over several days', () => {
      expect(updateDays(new Item(BACKSTAGE_PASSES, 15, 20), 5)).toEqual(new Item(BACKSTAGE_PASSES, 10, 25));
      expect(updateDays(new Item(BACKSTAGE_PASSES, 15, 20), 10)).toEqual(new Item(BACKSTAGE_PASSES, 5, 35));
      expect(updateDays(new Item(BACKSTAGE_PASSES, 15, 20), 15)).toEqual(new Item(BACKSTAGE_PASSES, 0, MAX_QUALITY));
      expect(updateDays(new Item(BACKSTAGE_PASSES, 15, 20), 16)).toEqual(new Item(BACKSTAGE_PASSES, -1, MIN_QUALITY));
    });
  });

  describe(CONJURED, () => {
    it('should degrade quality twice as fast as normal items', () => {
      expect(updateItem(CONJURED, 3, 6)).toEqual(new Item(CONJURED, 2, 4));
    });

    it('should degrade quality four times as fast after the sell by date', () => {
      expect(updateItem(CONJURED, 0, 10)).toEqual(new Item(CONJURED, -1, 6));
      expect(updateItem(CONJURED, -1, 6)).toEqual(new Item(CONJURED, -2, 2));
    });

    it('should apply to any item starting with the conjured name', () => {
      const name = `${CONJURED} Sword`;

      expect(updateItem(name, 3, 6)).toEqual(new Item(name, 2, 4));
      expect(updateItem(name, -1, 6)).toEqual(new Item(name, -2, 2));
    });

    it('should not apply to items that only contain the conjured name', () => {
      const name = `Not ${CONJURED}`;

      expect(updateItem(name, 3, 6)).toEqual(new Item(name, 2, 5));
    });

    it(`should never decrease quality below ${MIN_QUALITY}`, () => {
      expect(updateItem(CONJURED, 3, MIN_QUALITY + 1)).toEqual(new Item(CONJURED, 2, MIN_QUALITY));
      expect(updateItem(CONJURED, 0, MIN_QUALITY + 3)).toEqual(new Item(CONJURED, -1, MIN_QUALITY));
    });
  });
});
