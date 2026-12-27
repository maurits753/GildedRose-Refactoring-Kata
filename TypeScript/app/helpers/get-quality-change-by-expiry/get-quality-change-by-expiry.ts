import { EXPIRED_ITEMS_DECREASE_QUALITY_BY } from '../../config/config';
import { Item } from '../../item/item';

export const getQualityChangeByExpiry = (item: Item): number => {
  return item.sellIn < 0 ? EXPIRED_ITEMS_DECREASE_QUALITY_BY : 1;
}
