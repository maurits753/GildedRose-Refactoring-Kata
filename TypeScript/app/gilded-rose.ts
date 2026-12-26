export const AGED_BRIE = 'Aged Brie';
export const SULFURAS = 'Sulfuras, Hand of Ragnaros';
export const BACKSTAGE_PASSES = 'Backstage passes to a TAFKAL80ETC concert';
export const CONJURED = 'Conjured Mana Cake';

export const MIN_QUALITY = 0;
export const MAX_QUALITY = 50;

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
      case AGED_BRIE:
        this.updateQualityForAgedBrie();
        break;
      case BACKSTAGE_PASSES:
        this.updateQualityForBackstagePasses();
        break;
      case CONJURED:
        this.updateQualityForConjured();
        break;
      default:
        this.updateQualityForNormalItem();
    }

    return this;
  }

  private updateQualityForAgedBrie(): void {
    this.changeQuality(this.sellIn < 0 ? 2 : 1);
  }

  private updateQualityForBackstagePasses(): void {
    if (this.sellIn < 0) {
      this.quality = MIN_QUALITY;
      return;
    }

    let increaseQualityBy = 1;
    if (this.sellIn < 10) increaseQualityBy++;
    if (this.sellIn < 5) increaseQualityBy++;

    this.changeQuality(increaseQualityBy);
  }

  private updateQualityForConjured(): void {
    this.changeQuality(this.sellIn < 0 ? -4 : -2);
  }

  private updateQualityForNormalItem(): void {
    this.changeQuality(this.sellIn < 0 ? -2 : -1);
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
