# Gilded Rose

This is the Gilded Rose kata in TypeScript.

## Getting started

Install dependencies

```sh
npm install
```

## Project structure

- `item/`: the `Item` class, which only holds data and is not changed.
- `gilded-rose/`: `GildedRose`, which updates every item once per day.
- `quality-rules/`: the quality rule for each type of item (Aged Brie, Backstage passes, Conjured).
- `helpers/`: the functions that pick and apply the quality rule for an item.
- `config/`: the item names, quality limits and rule settings.

## Run the unit tests from the Command-Line

The unit tests use Vitest.

```sh
npm run tests
```

## Build

```sh
npm run build
```


## Run the TextTest fixture from the Command-Line

_You may need to install `ts-node`_

```sh
npx ts-node test/golden-master-text-test.ts
```

Or with number of days as args:
```sh
npx ts-node test/golden-master-text-test.ts 10
```

You should make sure the command shown above works when you execute it in a terminal before trying to use TextTest (see below).


## Run the TextTest approval test that comes with this project

There are instructions in the [TextTest Readme](../texttests/README.md) for setting up TextTest. You will need to specify the TypeScript executable and interpreter in [config.gr](../texttests/config.gr). Uncomment these lines

    executable:${TEXTTEST_HOME}/TypeScript/texttest_rig.py
    interpreter:python3

The rig runs `test/golden-master-text-test.ts` for the number of days given in `texttests/ThirtyDays/options.gr`, and TextTest compares its output with `texttests/ThirtyDays/stdout.gr`.
