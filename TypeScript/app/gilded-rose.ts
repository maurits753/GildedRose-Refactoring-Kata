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
    if (this.name === 'Sulfuras, Hand of Ragnaros') {
      return this;
    }

    if (this.name === 'Aged Brie') {
      return this.updateQualityForAgedBrie();
    }

    if (this.name === 'Backstage passes to a TAFKAL80ETC concert') {
      return this.updateQualityForBackstagePasses();
    }

    return this.updateQualityForNormalItem();
  }

  private updateQualityForAgedBrie(): Item {
    this.sellIn--;

    let newQuality = this.sellIn < 0 ? this.quality + 2 : this.quality + 1;
    this.quality = Math.min(50, newQuality);

    return this;
  }

  private updateQualityForBackstagePasses(): Item {
    this.sellIn--;

    if (this.sellIn < 0) {
      this.quality = 0;
      return this;
    }

    let newQuality = this.quality + 1;
    if (this.sellIn < 10) newQuality++;
    if (this.sellIn < 5) newQuality++;

    this.quality = Math.min(50, newQuality);

    return this;
  }

  private updateQualityForNormalItem(): Item {
    this.sellIn--;

    let newQuality = this.sellIn < 0 ? this.quality - 2 : this.quality - 1;
    this.quality = Math.max(0, newQuality);

    return this;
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
