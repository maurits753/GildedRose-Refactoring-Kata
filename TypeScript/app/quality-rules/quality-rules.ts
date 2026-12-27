import {
  AGED_BRIE,
  BACKSTAGE_DOUBLE_QUALITY_INCREASE_BY_DAY,
  BACKSTAGE_PASSES,
  BACKSTAGE_TRIPLE_QUALITY_INCREASE_BY_DAY,
  CONJURED,
  CONJURED_ITEMS_MULTIPLIER,
} from '../config/config';
import { getQualityChangeByExpiry } from '../helpers/get-quality-change-by-expiry/get-quality-change-by-expiry';
import { QualityRule } from './types';

// The first matching rule wins, so the order matters
export const QUALITY_RULES: QualityRule[] = [
  {
    ruleName: AGED_BRIE,
    matches: (item) => item.name === AGED_BRIE,
    changeQualityBy: (item) => getQualityChangeByExpiry(item)
  },
  {
    ruleName: BACKSTAGE_PASSES,
    matches: (item) => item.name.toLowerCase().startsWith(BACKSTAGE_PASSES.toLowerCase()),
    changeQualityBy: (item) => {
      if (item.sellIn <= 0) return -item.quality;

      let increaseQualityBy = 1;
      if (item.sellIn <= BACKSTAGE_DOUBLE_QUALITY_INCREASE_BY_DAY) increaseQualityBy++;
      if (item.sellIn <= BACKSTAGE_TRIPLE_QUALITY_INCREASE_BY_DAY) increaseQualityBy++;

      return increaseQualityBy;
    }
  },
  {
    ruleName: CONJURED,
    matches: (item) => item.name.toLowerCase().startsWith(CONJURED.toLowerCase()),
    changeQualityBy: (item) => -1 * getQualityChangeByExpiry(item) * CONJURED_ITEMS_MULTIPLIER
  }
];
