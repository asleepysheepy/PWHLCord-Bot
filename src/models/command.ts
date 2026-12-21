import type {
  AutocompleteInteraction,
  ChatInputCommandInteraction,
  RESTPostAPIApplicationCommandsJSONBody,
} from 'discord.js'

/**
 * Represents a Discord slash command handler
 */
export interface Command {
  /**
   * The command data such as name, description, and arguments.
   *
   * For more info, see:
   * https://discord.js.org/docs/packages/discord.js/14.24.2/SlashCommandBuilder:Class
   */
  data: RESTPostAPIApplicationCommandsJSONBody

  /**
   * Whether the command should only be used for dev purposes. Prevents the
   * command from being globally deployed.
   */
  devOnly?: boolean

  /**
   * The function to run when the command is executed
   */
  execute: (interaction: ChatInputCommandInteraction) => Promise<void> | void

  /**
   * Optional function to process autocomplete for command argument choices
   */
  handleAutocomplete?: (interaction: AutocompleteInteraction) => Promise<void> | void
}
