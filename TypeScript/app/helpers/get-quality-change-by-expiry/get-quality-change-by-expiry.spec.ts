import { describe, expect, it } from 'vitest';
import { EXPIRED_ITEMS_DECREASE_QUALITY_BY } from '../../config/config';
import { Item } from '../../item/item';
import { getQualityChangeByExpiry } from './get-quality-change-by-expiry';

describe('getQualityChangeByExpiry', () => {
  it('should be 1 before the sell by date has passed', () => {
    expect(getQualityChangeByExpiry(new Item('foo', 5, 20))).toBe(1);
    expect(getQualityChangeByExpiry(new Item('foo', 0, 20))).toBe(1);
  });

  it(`should be ${EXPIRED_ITEMS_DECREASE_QUALITY_BY} once the sell by date has passed`, () => {
    expect(getQualityChangeByExpiry(new Item('foo', -1, 20))).toBe(EXPIRED_ITEMS_DECREASE_QUALITY_BY);
  });
});
