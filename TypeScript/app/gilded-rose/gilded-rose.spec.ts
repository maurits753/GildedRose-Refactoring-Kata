import { beforeEach, describe, expect, it, vi } from 'vitest';
import { LEGENDARY_ITEMS, MAX_QUALITY, MIN_QUALITY } from '../config/config';
import { Item } from '../item/item';
import { changeQualityBy } from '../helpers/change-quality-by/change-quality-by';
import { GildedRose } from './gilded-rose';

vi.mock('../helpers/change-quality-by/change-quality-by', () => ({ changeQualityBy: vi.fn() }));

const changeQualityByMock = vi.mocked(changeQualityBy);

const updateItem = (item: Item): Item => {
  return new GildedRose([item]).updateQuality()[0];
}

describe('Gilded Rose', () => {
  beforeEach(() => {
    changeQualityByMock.mockReset();
    changeQualityByMock.mockReturnValue(0);
  });

  it('should return the items', () => {
    const items = [new Item('foo', 0, 0)];

    expect(new GildedRose(items).updateQuality()).toBe(items);
  });

  it('should not fail without items', () => {
    expect(new GildedRose().updateQuality()).toEqual([]);
  });

  it('should lower sellIn of every item by 1', () => {
    const items = new GildedRose([new Item('foo', 10, 20), new Item('bar', -1, 20)]).updateQuality();

    expect(items.map((item) => item.sellIn)).toEqual([9, -2]);
  });

  it('should ask the quality rules for every item before lowering its sellIn', () => {
    const sellInsSeen: number[] = [];
    changeQualityByMock.mockImplementation((item) => {
      sellInsSeen.push(item.sellIn);
      return 0;
    });

    new GildedRose([new Item('foo', 10, 20), new Item('bar', 0, 20)]).updateQuality();

    expect(sellInsSeen).toEqual([10, 0]);
  });

  it('should change quality by the amount given by the quality rules', () => {
    changeQualityByMock.mockReturnValueOnce(-3).mockReturnValueOnce(4);

    const items = new GildedRose([new Item('foo', 5, 20), new Item('bar', 5, 20)]).updateQuality();

    expect(items.map((item) => item.quality)).toEqual([17, 24]);
  });

  it(`should never decrease quality below ${MIN_QUALITY}`, () => {
    changeQualityByMock.mockReturnValue(-5);

    expect(updateItem(new Item('foo', 5, MIN_QUALITY + 2)).quality).toBe(MIN_QUALITY);
  });

  it(`should never increase quality above ${MAX_QUALITY}`, () => {
    changeQualityByMock.mockReturnValue(5);

    expect(updateItem(new Item('foo', 5, MAX_QUALITY - 2)).quality).toBe(MAX_QUALITY);
  });

  describe('legendary items', () => {
    it.each(LEGENDARY_ITEMS)('should never change %s', (name) => {
      changeQualityByMock.mockReturnValue(-5);

      expect(updateItem(new Item(name, 5, 80))).toEqual(new Item(name, 5, 80));
      expect(updateItem(new Item(name, -1, 80))).toEqual(new Item(name, -1, 80));
    });

    it.each(LEGENDARY_ITEMS)('should not ask the quality rules about %s', (name) => {
      updateItem(new Item(name, 5, 80));

      expect(changeQualityByMock).not.toHaveBeenCalled();
    });
  });
});
