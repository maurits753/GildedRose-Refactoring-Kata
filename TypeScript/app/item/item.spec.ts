import { describe, expect, it } from 'vitest';
import { Item } from './item';

describe('Item', () => {
  it('should hold its name, sellIn and quality', () => {
    const item = new Item('foo', 5, 10);

    expect(item.name).toBe('foo');
    expect(item.sellIn).toBe(5);
    expect(item.quality).toBe(10);
  });
});
