export const AGED_BRIE = 'Aged Brie';
export const SULFURAS = 'Sulfuras, Hand of Ragnaros';
export const BACKSTAGE_PASSES = 'Backstage passes to a TAFKAL80ETC concert';
export const CONJURED = 'Conjured Mana Cake';

export const MIN_QUALITY = 0;
export const MAX_QUALITY = 50;

const CONJURED_ITEMS_MULTIPLIER = 2;
const EXPIRED_ITEMS_DECREASE_QUALITY_BY = 2;
const BACKSTAGE_DOUBLE_QUALITY_INCREASE_BY_DAY = 10;
const BACKSTAGE_TRIPLE_QUALITY_INCREASE_BY_DAY = 5;

export class Item {
  name: string;
  sellIn: number;
  quality: number;

  constructor(name: string, sellIn: number, quality: number) {
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }

  updateQuality(): Item {
    if (this.name === SULFURAS) return this;

    this.sellIn--;

    switch (this.name) {
      case BACKSTAGE_PASSES:
        this.updateQualityForBackstagePasses();
        break;
      case AGED_BRIE:
        this.updateQualityForAgedBrie();
        break;
      case CONJURED:
        this.updateQualityForConjured();
        break;
      default:
        this.updateQualityForNormalItem();
    }

    return this;
  }

  private updateQualityForBackstagePasses(): void {
    if (this.sellIn < 0) {
      this.quality = MIN_QUALITY;
      return;
    }

    let increaseQualityBy = 1;
    if (this.sellIn < BACKSTAGE_DOUBLE_QUALITY_INCREASE_BY_DAY) increaseQualityBy++;
    if (this.sellIn < BACKSTAGE_TRIPLE_QUALITY_INCREASE_BY_DAY) increaseQualityBy++;

    this.changeQuality(increaseQualityBy);
  }

  private updateQualityForAgedBrie(): void {
    this.changeQuality(this.getQualityChange());
  }

  private updateQualityForConjured(): void {
    this.changeQuality(-1 * this.getQualityChange() * CONJURED_ITEMS_MULTIPLIER);
  }

  private updateQualityForNormalItem(): void {
    this.changeQuality(-1 * this.getQualityChange());
  }

  private getQualityChange(): number {
    return this.sellIn < 0 ? EXPIRED_ITEMS_DECREASE_QUALITY_BY : 1;
  }

  private changeQuality(amount: number): void {
    this.quality = Math.min(MAX_QUALITY, Math.max(MIN_QUALITY, this.quality + amount));
  }
}

export class GildedRose {
  items: Item[];

  constructor(items: Item[] = []) {
    this.items = items;
  }

  updateQuality(): Item[] {
    for (const item of this.items) {
      item.updateQuality();
    }

    return this.items;
  }
}
