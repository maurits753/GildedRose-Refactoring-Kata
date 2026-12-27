import { LEGENDARY_ITEMS, MAX_QUALITY, MIN_QUALITY } from '../config/config';
import { Item } from '../item/item';
import { changeQualityBy } from '../helpers/change-quality-by/change-quality-by';

export class GildedRose {
  items: Item[];

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality(): Item[] {
    for (const item of this.items) {
      this.updateItemQuality(item);
    }

    return this.items;
  }

  private updateItemQuality(item: Item): void {
    if (LEGENDARY_ITEMS.includes(item.name)) return;

    const newQuality = item.quality + changeQualityBy(item);
    item.quality = Math.min(MAX_QUALITY, Math.max(MIN_QUALITY, newQuality));

    item.sellIn--;
  }
}
