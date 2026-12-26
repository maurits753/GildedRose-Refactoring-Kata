export const AGED_BRIE = 'Aged Brie';
export const SULFURAS = 'Sulfuras, Hand of Ragnaros';
export const BACKSTAGE_PASSES = 'Backstage passes';
export const CONJURED = 'Conjured';

export const LEGENDARY_ITEMS = [SULFURAS];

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

const getQualityChange = (item: Item): number => {
  return item.sellIn < 0 ? EXPIRED_ITEMS_DECREASE_QUALITY_BY : 1;
}

// The first matching rule wins, so the order matters
const QUALITY_RULES: { name: string; matches: (item: Item) => boolean; changeQualityBy: (item: Item) => number }[] = [
  {
    name: AGED_BRIE,
    matches: (item) => item.name === AGED_BRIE,
    changeQualityBy: (item) => getQualityChange(item)
  },
  {
    name: BACKSTAGE_PASSES,
    matches: (item) => item.name.toLowerCase().startsWith(BACKSTAGE_PASSES.toLowerCase()),
    changeQualityBy: (item) => {
      if (item.sellIn < 0) return -item.quality;

      let increaseQualityBy = 1;
      if (item.sellIn < BACKSTAGE_DOUBLE_QUALITY_INCREASE_BY_DAY) increaseQualityBy++;
      if (item.sellIn < BACKSTAGE_TRIPLE_QUALITY_INCREASE_BY_DAY) increaseQualityBy++;

      return increaseQualityBy;
    }
  },
  {
    name: CONJURED,
    matches: (item) => item.name.toLowerCase().startsWith(CONJURED.toLowerCase()),
    changeQualityBy: (item) => -1 * getQualityChange(item) * CONJURED_ITEMS_MULTIPLIER
  }
];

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

    item.sellIn--;

    const match = QUALITY_RULES.find((rule) => rule.matches(item))
    const changeQualityBy = match?.changeQualityBy?.(item) ?? -1 * getQualityChange(item);

    const newQuality = item.quality + changeQualityBy;
    item.quality = Math.min(MAX_QUALITY, Math.max(MIN_QUALITY, newQuality));
  }
}
