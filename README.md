# Pokedex CLI

A command-line Pokedex application built with TypeScript that uses the [PokeAPI](https://pokeapi.co/) to explore locations, catch Pokemon, and manage your collection.

## Features

- Explore Pokemon locations and their areas
- Catch Pokemon with a probability system based on base experience
- Inspect detailed stats, types, height, and weight of caught Pokemon
- View all Pokemon in your Pokedex
- Built-in response caching to reduce API calls

## Requirements

- Node.js v18 or higher
- npm

## Installation

```bash
git clone https://github.com/Kareem-izzat/Pokedex.git
cd Pokedex
npm install
```

## Usage

Build and run:

```bash
npm run build
npm start
```

## Commands

| Command           | Description                              |
|-------------------|------------------------------------------|
| `help`            | Display available commands               |
| `map`             | Show the next page of location areas     |
| `mapb`            | Show the previous page of location areas |
| `explore <name>`  | List all Pokemon in a location area      |
| `catch <name>`    | Attempt to catch a Pokemon               |
| `inspect <name>`  | View details of a caught Pokemon         |
| `pokedex`         | List all Pokemon you have caught         |
| `exit`            | Exit the application                     |

## Example Session

```
Pokedex > map
canalave-city-area
eterna-city-area
...

Pokedex > explore canalave-city-area
Found Pokemon:
 - tentacool
 - tentacruel
 ...

Pokedex > catch tentacool
Throwing a Pokeball at tentacool...
Congratulations! You caught tentacool!

Pokedex > inspect tentacool
Name: tentacool
Height: 9
Weight: 455
Stats:
  - hp: 40
  - attack: 40
Types:
  - water
  - poison

Pokedex > pokedex
Your Pokedex:
 - tentacool

Pokedex > exit
Closing the Pokedex... Goodbye!
```

## Running Tests

```bash
npm test
```

## Tech Stack

- TypeScript
- Node.js
- PokeAPI (https://pokeapi.co/)
- Vitest (testing)
