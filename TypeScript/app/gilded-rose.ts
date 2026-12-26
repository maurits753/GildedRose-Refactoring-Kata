export const AGED_BRIE = 'Aged Brie';
export const SULFURAS = 'Sulfuras, Hand of Ragnaros';
export const BACKSTAGE_PASSES = 'Backstage passes to a TAFKAL80ETC concert';
export const CONJURED = 'Conjured Mana Cake';

export const MIN_QUALITY = 0;
export const MAX_QUALITY = 50;

const CONJURED_ITEMS_MULTIPLIER = 2;
const EXPIRED_ITEMS_DECREASE_QUALITY_BY = 2;
export const BACKSTAGE_DOUBLE_QUALITY_INCREASE_BY_DAY = 10;
export const BACKSTAGE_TRIPLE_QUALITY_INCREASE_BY_DAY = 5;

export class Item {
  name: string;
  sellIn: number;
  quality: number;

  constructor(name, sellIn, quality) {
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }
}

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
    if (item.name === SULFURAS) return;

    item.sellIn--;

    switch (item.name) {
      case BACKSTAGE_PASSES:
        this.updateQualityForBackstagePasses(item);
        break;
      case AGED_BRIE:
        this.updateQualityForAgedBrie(item);
        break;
      case CONJURED:
        this.updateQualityForConjured(item);
        break;
      default:
        this.updateQualityForNormalItem(item);
    }
  }

  private updateQualityForBackstagePasses(item: Item): void {
    if (item.sellIn < 0) {
      item.quality = MIN_QUALITY;
      return;
    }

    let increaseQualityBy = 1;
    if (item.sellIn < BACKSTAGE_DOUBLE_QUALITY_INCREASE_BY_DAY) increaseQualityBy++;
    if (item.sellIn < BACKSTAGE_TRIPLE_QUALITY_INCREASE_BY_DAY) increaseQualityBy++;

    this.changeQuality(item, increaseQualityBy);
  }

  private updateQualityForAgedBrie(item: Item): void {
    this.changeQuality(item, this.getQualityChange(item));
  }

  private updateQualityForConjured(item: Item): void {
    this.changeQuality(item, -1 * this.getQualityChange(item) * CONJURED_ITEMS_MULTIPLIER);
  }

  private updateQualityForNormalItem(item: Item): void {
    this.changeQuality(item, -1 * this.getQualityChange(item));
  }

  private getQualityChange(item: Item): number {
    return item.sellIn < 0 ? EXPIRED_ITEMS_DECREASE_QUALITY_BY : 1;
  }

  private changeQuality(item: Item, amount: number): void {
    item.quality = Math.min(MAX_QUALITY, Math.max(MIN_QUALITY, item.quality + amount));
  }
}
