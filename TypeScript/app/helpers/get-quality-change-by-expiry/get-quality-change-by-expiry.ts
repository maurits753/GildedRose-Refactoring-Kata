import { EXPIRED_ITEMS_CHANGE_QUALITY_BY } from '../../config/config';
import { Item } from '../../item/item';

// An item with 0 days left changes its sellIn at the end of the day, so it already counts as expired
export const getQualityChangeByExpiry = (item: Item): number => {
  return item.sellIn <= 0 ? EXPIRED_ITEMS_CHANGE_QUALITY_BY : 1;
}
