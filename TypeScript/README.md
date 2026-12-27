# Gilded Rose

This is the Gilded Rose kata in TypeScript. The requirements are in [GildedRoseRequirements.md](../GildedRoseRequirements.md).

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer, which includes `npm`

All other tools (TypeScript, ts-node, Vitest) are installed as dev dependencies.

## Getting started

Run these commands from this folder (`TypeScript/`).

```sh
npm install
```

## Compile

```sh
npm run build
```

This compiles `app/` folder to JavaScript and places its result in the `dist/` folder.

## Run

The compiled code is a library with no entry point of its own. The runnable program is the golden master script, which updates a list of items for a number of days and prints their `name, sellIn, quality` each day. It runs straight from the TypeScript source, so you don't need to compile first:

```sh
npm start
```

Or with the number of days as an argument (the default is 2):

```sh
npm start -- 10
```

## Run the unit tests

The unit tests use [Vitest](https://vitest.dev/) and run once with:

```sh
npm run tests
```

To run the tests in watch mode, with a coverage report:

```sh
npm run tests:watch
```

## Project structure

Each folder under `app/` has its tests (`*.spec.ts`) next to the code.

- `item/`: the `Item` class, which only holds data and is not changed.
- `gilded-rose/`: `GildedRose`, which updates every item once per day. It also holds the approval test and its snapshot.
- `quality-rules/`: the quality business rule for each type of item (Aged Brie, Backstage passes, Conjured).
- `helpers/`: the functions that pick and apply the quality rule for an item.
- `config/`: the item names, quality limits and rule settings.

## Run the TextTest approval test

This is the same golden master script as in [Run](#run), used by TextTest.

The rig runs `test/golden-master-text-test.ts` for the number of days given in `texttests/ThirtyDays/options.gr`, and TextTest compares its output with `texttests/ThirtyDays/stdout.gr`. More info can be found in the [README](../texttests/README.md)

### MacOS or Linux

Run the command below in the root folder, assuming you have `python3` installed.

```sh
./start_texttest.sh
```

### Windows

Run the command below in the root folder, assuming you have `python3` installed

```sh
start_texttest_from_python.bat
```
