import { Cache } from "./pokecache.js";

export class PokeAPI {
    private static readonly baseURL = "https://pokeapi.co/api/v2";
    private cache = new Cache(60_000);
    
    async fetchLocations(pageURL?: string):Promise<ShallowLocations>{
        const url = pageURL ?? `${PokeAPI.baseURL}/location-area`;
        const res = await fetch(url);
        if (!res.ok) {
            throw new Error(`Failed to fetch locations: ${res.status} ${res.statusText}`);
        }
        return res.json();

    }
    async fetchLocation(locationName: string):Promise<LocationArea>{
        const url = `${PokeAPI.baseURL}/location-area/${locationName}`;
        const cached = this.cache.get<LocationArea>(url);
        if (cached) {
            return cached;
        }
        const res = await fetch(url);
        if (!res.ok) {
            throw new Error(`Failed to fetch location: ${res.status} ${res.statusText}`);
        }
        const location = await res.json();
        this.cache.add(url, location);
        return location;

    }
    async fetchPokemon(pokemonName: string):Promise<Pokemon>{
        const url = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;
        const cached = this.cache.get<Pokemon>(url);
        if (cached) {
            return cached;
        }
        const res = await fetch(url);
        if (!res.ok) {
            throw new Error(`Failed to fetch pokemon: ${res.status} ${res.statusText}`);
        }
        const pokemon = await res.json();
        this.cache.add(url, pokemon);
        return pokemon;


}
}

export type ShallowLocations = {
    count: number;
    next: string | null;
    previous: string | null;
    results: {
        name: string;
        url: string;
    }[];    

    } 
 export type LocationArea = {
    id: number;
    name: string;
    pokemon_encounters: {
        pokemon: {
            name: string;
            url: string;
        };
    }[];
}
export type Pokemon = {
    name: string;
    base_experience: number;
    height: number;
    weight: number;
    stats: {
        base_stat: number;
        stat: { name: string };
    }[];
    types: {
        type: { name: string };
    }[];
}                               
