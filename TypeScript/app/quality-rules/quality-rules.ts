import {
  AGED_BRIE,
  BACKSTAGE_DOUBLE_QUALITY_INCREASE_BY_DAY,
  BACKSTAGE_PASSES,
  BACKSTAGE_TRIPLE_QUALITY_INCREASE_BY_DAY,
  CONJURED,
  CONJURED_ITEMS_MULTIPLIER,
  EXPIRED_ITEMS_DECREASE_QUALITY_BY,
} from '../config/config';
import { Item } from '../item/item';

type QualityRule = {
  ruleName: string;
  matches: (item: Item) => boolean;
  changeQualityBy: (item: Item) => number;
};

const getQualityChange = (item: Item): number => {
  return item.sellIn < 0 ? EXPIRED_ITEMS_DECREASE_QUALITY_BY : 1;
}

// The first matching rule wins, so the order matters
const QUALITY_RULES: QualityRule[] = [
  {
    ruleName: AGED_BRIE,
    matches: (item) => item.name === AGED_BRIE,
    changeQualityBy: (item) => getQualityChange(item)
  },
  {
    ruleName: BACKSTAGE_PASSES,
    matches: (item) => item.name.toLowerCase().startsWith(BACKSTAGE_PASSES.toLowerCase()),
    changeQualityBy: (item) => {
      if (item.sellIn < 0) return -item.quality;

      let increaseQualityBy = 1;
      if (item.sellIn < BACKSTAGE_DOUBLE_QUALITY_INCREASE_BY_DAY) increaseQualityBy++;
      if (item.sellIn < BACKSTAGE_TRIPLE_QUALITY_INCREASE_BY_DAY) increaseQualityBy++;

      return increaseQualityBy;
    }
  },
  {
    ruleName: CONJURED,
    matches: (item) => item.name.toLowerCase().startsWith(CONJURED.toLowerCase()),
    changeQualityBy: (item) => -1 * getQualityChange(item) * CONJURED_ITEMS_MULTIPLIER
  }
];

export const changeQualityBy = (item: Item): number => {
  const match = QUALITY_RULES.find((rule) => rule.matches(item));

  return match ? match.changeQualityBy(item) : -1 * getQualityChange(item);
}
