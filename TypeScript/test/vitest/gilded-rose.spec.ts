import { GildedRose, Item } from '@/gilded-rose';
import { describe, expect, it, vi } from 'vitest';

describe('Gilded Rose', () => {
  it('should call updateQuality on every item', () => {
    const first = new Item('foo', 10, 20);
    const second = new Item('bar', 5, 7);
    const firstSpy = vi.spyOn(first, 'updateQuality');
    const secondSpy = vi.spyOn(second, 'updateQuality');

    new GildedRose([first, second]).updateQuality();

    expect(firstSpy).toHaveBeenCalledTimes(1);
    expect(secondSpy).toHaveBeenCalledTimes(1);
  });
});
