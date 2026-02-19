import { commandHelp } from "./command_help.js";
import { commandExit } from "./command_exit.js";
import { commandMap } from "./command_map.js";
import { commandMapb } from "./command_mapb.js";
import { commandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";
import { commandInspect } from "./command_inspect.js";
import type { CLICommand } from "./state.js";
import { commandPokedex } from "./command_pokedex.js";

export function getCommands(): Record<string, CLICommand> {
  return {
    help: {
      name: "help",
      description: "Displays a help message",
      callback: commandHelp,
    },
    exit: {
      name: "exit",
      description: "Exit the Pokedex",
      callback: commandExit,
    },
    map: {
      name: "map",
      description: "Displays the current map",
      callback: commandMap,
    },
    mapb: {
      name: "mapb",
      description: "Displays the previous map page",
      callback: commandMapb,
    },
    explore: {
      name: "explore",
      description: "Explore a location by name",
      callback: commandExplore,
    },
    catch: {
        name: "catch",
        description: "Catch a pokemon by name",
        callback: commandCatch,
  } 
    ,inspect: {
        name: "inspect",
        description: "Inspect a pokemon in your pokedex by name",
        callback: commandInspect,}
    , pokedex: {
        name: "pokedex",
        description: "List all pokemon in your pokedex",
        callback: commandPokedex,
    }
        
};
}
