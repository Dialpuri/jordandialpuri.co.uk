import commandsJson from "./commands.json";

export interface Command {
  /** The function name in Coot's registry, used as a stable key. */
  name: string;
  summary: string;
  examples: string[];
  notes: string;
}

export interface CommandCategory {
  name: string;
  id: string;
  commands: Command[];
}

/** Generated from Coot's registry by `npm run sync:coot`; do not edit by hand. */
export const commandCategories: CommandCategory[] = commandsJson;

export const commandCount = commandCategories.reduce(
  (count, category) => count + category.commands.length,
  0,
);

export const commandsByName = new Map(
  commandCategories.flatMap((category) =>
    category.commands.map((command) => [command.name, command] as const),
  ),
);
