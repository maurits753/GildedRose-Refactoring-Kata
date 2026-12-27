import { Item } from '../../item/item';
import { getQualityChangeByExpiry } from '../get-quality-change-by-expiry/get-quality-change-by-expiry';
import { QUALITY_RULES } from '../../quality-rules/quality-rules';

export const changeQualityBy = (item: Item): number => {
  const match = QUALITY_RULES.find((rule) => rule.matches(item));

  return match ? match.changeQualityBy(item) : -1 * getQualityChangeByExpiry(item);
}
