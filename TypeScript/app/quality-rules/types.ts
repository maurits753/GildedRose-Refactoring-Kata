import { Item } from '../item/item';

export type QualityRule = {
  ruleName: string;
  matches: (item: Item) => boolean;
  changeQualityBy: (item: Item) => number;
};
