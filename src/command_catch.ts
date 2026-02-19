import type { State } from "./state.js";
export async function commandCatch(state: State,...args:string[]): Promise<void> {
    if(args.length===0){
        console.log("Please provide the name of pokemon to catch.");
        return;
    }
    const pokemonName=args[0].toLowerCase();
    console.log(`Throwing a Pokeball at ${pokemonName}...`);
    try {
        const pokemon = await state.pokeAPI.fetchPokemon(pokemonName);
        const chance = Math.max(0.1, 1 - pokemon.base_experience / 500);
        const caught = Math.random() < chance;
        if (caught) {
            console.log(`Congratulations! You caught ${pokemon.name}!`);
            state.pokedex[pokemonName] = pokemon;
        } else {
            console.log(`${pokemon.name} escaped! Better luck next time.`);
        }

    } catch (error) {
        console.log(`Failed to catch ${pokemonName}: ${(error as Error).message}`);
    }
}