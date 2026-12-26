import { GildedRose, Item } from '@/gilded-rose';
import { describe, expect, it } from 'vitest';

const DEXTERITY_VEST = '+5 Dexterity Vest';
const ELIXIR = 'Elixir of the Mongoose';
const AGED_BRIE = 'Aged Brie';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';
const BACKSTAGE = 'Backstage passes to a TAFKAL80ETC concert';
const CONJURED = 'Conjured Mana Cake';

const updateItem = (name: string, sellIn: number, quality: number): Item => {
  return new GildedRose([new Item(name, sellIn, quality)]).updateQuality()[0];
}

const updateDays = (item: Item, days: number): Item => {
  const gildedRose = new GildedRose([item]);

  for (let i = 0; i < days; i++) {
    gildedRose.updateQuality();
  }

  return gildedRose.items[0];
}

describe('Gilded Rose', () => {
  it('should keep the item name', () => {
    expect(updateItem('foo', 0, 0).name).toBe('foo');
  });

  it('should update multiple items', () => {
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
      expect(updateDays(new Item(ELIXIR, 5, 7), 7)).toEqual(new Item(ELIXIR, -2, 0));
    });

    it('should degrade quality twice as fast once the sell by date has passed', () => {
      expect(updateItem(ELIXIR, 0, 6)).toEqual(new Item(ELIXIR, -1, 4));
      expect(updateItem(ELIXIR, -1, 6)).toEqual(new Item(ELIXIR, -2, 4));
    });

    it('should never have negative quality', () => {
      expect(updateItem('foo', 0, 0)).toEqual(new Item('foo', -1, 0));
      expect(updateItem('foo', 5, 0)).toEqual(new Item('foo', 4, 0));
      expect(updateItem('foo', -1, 1)).toEqual(new Item('foo', -2, 0));
    });
  });

  describe('Aged Brie', () => {
    it('should increase in quality as it gets older', () => {
      expect(updateItem(AGED_BRIE, 2, 0)).toEqual(new Item(AGED_BRIE, 1, 1));
      expect(updateItem(AGED_BRIE, 1, 1)).toEqual(new Item(AGED_BRIE, 0, 2));
    });

    it('should increase in quality twice as fast after the sell by date', () => {
      expect(updateItem(AGED_BRIE, 0, 2)).toEqual(new Item(AGED_BRIE, -1, 4));
    });

    it('should never increase quality above 50', () => {
      expect(updateItem(AGED_BRIE, 5, 50)).toEqual(new Item(AGED_BRIE, 4, 50));
      expect(updateItem(AGED_BRIE, -1, 49)).toEqual(new Item(AGED_BRIE, -2, 50));
    });

    it('should match the approval snapshot over several days', () => {
      expect(updateDays(new Item(AGED_BRIE, 10, 10), 5)).toEqual(new Item(AGED_BRIE, 5, 15));
      expect(updateDays(new Item(AGED_BRIE, 2, 0), 5)).toEqual(new Item(AGED_BRIE, -3, 8));
      expect(updateDays(new Item(AGED_BRIE, 0, 0), 5)).toEqual(new Item(AGED_BRIE, -5, 10));
    });
  });

  describe('Legendary Items', () => {
    it('should never change sellIn or quality', () => {
      expect(updateItem(SULFURAS, 0, 80)).toEqual(new Item(SULFURAS, 0, 80));
      expect(updateItem(SULFURAS, -1, 80)).toEqual(new Item(SULFURAS, -1, 80));
      expect(updateItem(SULFURAS, 10, 80)).toEqual(new Item(SULFURAS, 10, 80));
    });

    it('should keep quality at 80 over many days', () => {
      expect(updateDays(new Item(SULFURAS, 0, 80), 30)).toEqual(new Item(SULFURAS, 0, 80));
    });
  });

  describe('Backstage passes', () => {
    it('should increase quality by 1 when there are more than 10 days', () => {
      expect(updateItem(BACKSTAGE, 15, 20)).toEqual(new Item(BACKSTAGE, 14, 21));
      expect(updateItem(BACKSTAGE, 11, 20)).toEqual(new Item(BACKSTAGE, 10, 21));
    });

    it('should increase quality by 2 when there are 10 days or less', () => {
      expect(updateItem(BACKSTAGE, 10, 20)).toEqual(new Item(BACKSTAGE, 9, 22));
      expect(updateItem(BACKSTAGE, 6, 20)).toEqual(new Item(BACKSTAGE, 5, 22));
    });

    it('should increase quality by 3 when there are 5 days or less', () => {
      expect(updateItem(BACKSTAGE, 5, 20)).toEqual(new Item(BACKSTAGE, 4, 23));
      expect(updateItem(BACKSTAGE, 1, 20)).toEqual(new Item(BACKSTAGE, 0, 23));
    });

    it('should drop quality to 0 after the concert', () => {
      expect(updateItem(BACKSTAGE, 0, 20)).toEqual(new Item(BACKSTAGE, -1, 0));
      expect(updateItem(BACKSTAGE, -1, 0)).toEqual(new Item(BACKSTAGE, -2, 0));
    });

    it('should never increase quality above 50', () => {
      expect(updateItem(BACKSTAGE, 10, 49)).toEqual(new Item(BACKSTAGE, 9, 50));
      expect(updateItem(BACKSTAGE, 5, 49)).toEqual(new Item(BACKSTAGE, 4, 50));
      expect(updateItem(BACKSTAGE, 15, 50)).toEqual(new Item(BACKSTAGE, 14, 50));
    });

    it('should match the approval snapshot over several days', () => {
      expect(updateDays(new Item(BACKSTAGE, 15, 20), 5)).toEqual(new Item(BACKSTAGE, 10, 25));
      expect(updateDays(new Item(BACKSTAGE, 15, 20), 10)).toEqual(new Item(BACKSTAGE, 5, 35));
      expect(updateDays(new Item(BACKSTAGE, 15, 20), 15)).toEqual(new Item(BACKSTAGE, 0, 50));
      expect(updateDays(new Item(BACKSTAGE, 15, 20), 16)).toEqual(new Item(BACKSTAGE, -1, 0));
    });
  });

  // Conjured items are NYI; enable these once the feature is added
  describe.skip('Conjured items', () => {
    it('should degrade quality twice as fast as normal items', () => {
      expect(updateItem(CONJURED, 3, 6)).toEqual(new Item(CONJURED, 2, 4));
    });

    it('should degrade quality four times as fast after the sell by date', () => {
      expect(updateItem(CONJURED, 0, 10)).toEqual(new Item(CONJURED, -1, 6));
      expect(updateItem(CONJURED, -1, 6)).toEqual(new Item(CONJURED, -2, 2));
    });

    it('should never make quality negative', () => {
      expect(updateItem(CONJURED, 3, 1)).toEqual(new Item(CONJURED, 2, 0));
      expect(updateItem(CONJURED, 0, 3)).toEqual(new Item(CONJURED, -1, 0));
    });
  });
});
