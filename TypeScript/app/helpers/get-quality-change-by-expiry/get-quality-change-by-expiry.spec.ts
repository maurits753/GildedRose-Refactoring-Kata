import { describe, expect, it } from 'vitest';
import { EXPIRED_ITEMS_CHANGE_QUALITY_BY } from '../../config/config';
import { Item } from '../../item/item';
import { getQualityChangeByExpiry } from './get-quality-change-by-expiry';

describe('getQualityChangeByExpiry', () => {
  it('should be 1 while there are days left', () => {
    expect(getQualityChangeByExpiry(new Item('foo', 5, 20))).toBe(1);
    expect(getQualityChangeByExpiry(new Item('foo', 1, 20))).toBe(1);
  });

  it(`should be ${EXPIRED_ITEMS_CHANGE_QUALITY_BY} when no days are left or the sell by date has passed`, () => {
    expect(getQualityChangeByExpiry(new Item('foo', 0, 20))).toBe(EXPIRED_ITEMS_CHANGE_QUALITY_BY);
    expect(getQualityChangeByExpiry(new Item('foo', -1, 20))).toBe(EXPIRED_ITEMS_CHANGE_QUALITY_BY);
  });
});
