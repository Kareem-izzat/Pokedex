import type { State } from "./state.js";
export async function commandExplore(state: State, ...args: string[]): Promise<void> {
    if (args.length === 0) {
        console.log("Please provide a location name to explore.");
        return;
    }
    const areaName=args[0];
    console.log(`Exploring ${areaName}...`);
    const location = await state.pokeAPI.fetchLocation(areaName);
    console.log("Found pokemon encounters:");
    for (const encounter of location.pokemon_encounters) {
        console.log(`- ${encounter.pokemon.name}`);
    }
}