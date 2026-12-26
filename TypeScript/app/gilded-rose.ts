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
        return this.updateQualityForAgedBrie();
      case BACKSTAGE_PASSES:
        return this.updateQualityForBackstagePasses();
      case CONJURED:
        return this.updateQualityForConjured();
      default:
        return this.updateQualityForNormalItem();
    }
  }

  private updateQualityForAgedBrie(): Item {
    const increaseQualityBy = this.sellIn < 0 ? 2 : 1;
    this.changeQuality(increaseQualityBy);

    return this;
  }

  private updateQualityForBackstagePasses(): Item {
    if (this.sellIn < 0) {
      this.quality = MIN_QUALITY;
      return this;
    }

    let increaseQualityBy = 1;
    if (this.sellIn < 10) increaseQualityBy++;
    if (this.sellIn < 5) increaseQualityBy++;

    this.changeQuality(increaseQualityBy);

    return this;
  }

  private updateQualityForNormalItem(): Item {
    this.changeQuality(this.sellIn < 0 ? -2 : -1);

    return this;
  }

  private updateQualityForConjured(): Item {
    this.changeQuality(this.sellIn < 0 ? -4 : -2);

    return this;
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
    for (let i = 0; i < this.items.length; i++) {
      this.items[i].updateQuality();
    }

    return this.items;
  }
}
