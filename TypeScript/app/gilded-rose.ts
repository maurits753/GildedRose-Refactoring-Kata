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
      if (this.quality < 50) {
        this.quality = this.quality + 1

        if (this.name === 'Backstage passes to a TAFKAL80ETC concert') {
          if (this.sellIn < 11) {
            if (this.quality < 50) {
              this.quality = this.quality + 1
            }
          }
          if (this.sellIn < 6) {
            if (this.quality < 50) {
              this.quality = this.quality + 1
            }
          }
        }
      }
    }
    else if (this.quality > 0) {
      this.quality = this.quality - 1;
    }

    this.sellIn = this.sellIn - 1;

    if (this.sellIn < 0) {
      if (this.name === 'Backstage passes to a TAFKAL80ETC concert') {
        this.quality = this.quality - this.quality
      } else {
        if (this.quality > 0) {
          this.quality = this.quality - 1
        }
      }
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
