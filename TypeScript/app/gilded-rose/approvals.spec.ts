import { Item } from '../item/item';
import { GildedRose } from './gilded-rose';
import { describe, expect, it } from 'vitest';

describe('Gilded Rose Approval', () => {
  it('should foo', () => {
    const gildedRose = new GildedRose([new Item('foo', 0, 0)]);
    const items = gildedRose.updateQuality();

    expect(items).toMatchSnapshot();
  });

  it('should thirtyDays', () => {
    const items = [
      new Item('+5 Dexterity Vest', 10, 20),
      new Item('Aged Brie', 2, 0),
      new Item('Elixir of the Mongoose', 5, 7),
      new Item('Sulfuras, Hand of Ragnaros', 0, 80),
      new Item('Sulfuras, Hand of Ragnaros', -1, 80),
      new Item('Backstage passes to a TAFKAL80ETC concert', 15, 20),
      new Item('Backstage passes to a TAFKAL80ETC concert', 10, 49),
      new Item('Backstage passes to a TAFKAL80ETC concert', 5, 49),
      new Item('Conjured Mana Cake', 3, 6),
    ];
    const gildedRose = new GildedRose(items);

    let output = 'OMGHAI!\n';
    for (let day = 0; day <= 30; day++) {
      output += `-------- day ${day} --------\n`;
      output += 'name, sellIn, quality\n';
      items.forEach((item) => {
        output += `${item.name}, ${item.sellIn}, ${item.quality}\n`;
      });
      output += '\n';
      gildedRose.updateQuality();
    }

    expect(output).toMatchSnapshot();
  });
});
