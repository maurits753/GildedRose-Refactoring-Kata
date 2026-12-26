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
    if (this.isLegendary()) {
      return this;
    }

    if (this.name === 'Aged Brie') {
      return this.updateQualityForAgedBrie();
    }

    if (this.name === 'Backstage passes to a TAFKAL80ETC concert') {
      return this.updateQualityForBackstagePasses();
    }

    if (this.quality > 0) {
      this.quality = this.quality - 1;
    }

    this.sellIn = this.sellIn - 1;

    if (this.sellIn < 0 && this.quality > 0) {
      this.quality = this.quality - 1;
    }

    return this;
  }

  private updateQualityForBackstagePasses(): Item {
    let qualityIncrease = 1;

    if (this.sellIn <= 10) {
      qualityIncrease = 2;
    }

    if (this.sellIn <= 5) {
      qualityIncrease = 3;
    }

    this.sellIn = this.sellIn - 1;
    if (this.sellIn < 0) {
      this.quality = 0;
    } else {
      this.quality = Math.min(50, this.quality + qualityIncrease);
    }

    return this;
  }

  private updateQualityForAgedBrie(): Item {
    this.sellIn = this.sellIn - 1;

    const qualityIncrease = this.sellIn < 0 ? 2 : 1;
    this.quality = Math.min(50, this.quality + qualityIncrease);

    return this;
  }

  private isLegendary(): boolean {
    return ['Sulfuras, Hand of Ragnaros'].includes(this.name);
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
