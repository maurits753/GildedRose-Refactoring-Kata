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
    if (this.name === 'Sulfuras, Hand of Ragnaros') return this;

    this.sellIn--;

    switch (this.name) {
      case 'Aged Brie':
        return this.updateQualityForAgedBrie();
      case 'Backstage passes to a TAFKAL80ETC concert':
        return this.updateQualityForBackstagePasses();
      default:
        return this.updateQualityForNormalItem();
    }
  }

  private updateQualityForAgedBrie(): Item {
    const increaseQualityBy = this.sellIn < 0 ? 2 : 1;
    this.increaseQuality(increaseQualityBy);

    return this;
  }

  private updateQualityForBackstagePasses(): Item {
    if (this.sellIn < 0) {
      this.quality = 0;
      return this;
    }

    let increaseQualityBy = 1;
    if (this.sellIn < 10) increaseQualityBy++;
    if (this.sellIn < 5) increaseQualityBy++;

    this.increaseQuality(increaseQualityBy);

    return this;
  }

  private updateQualityForNormalItem(): Item {
    const decreaseQualityBy = this.sellIn < 0 ? 2 : 1;
    this.decreaseQuality(decreaseQualityBy);

    return this;
  }

  private increaseQuality(amount: number): void {
    this.quality = Math.min(50, this.quality + amount);
  }

  private decreaseQuality(amount: number): void {
    this.quality = Math.max(0, this.quality - amount);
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
