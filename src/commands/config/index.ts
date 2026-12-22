import {
  type ChatInputCommandInteraction,
  InteractionContextType,
  PermissionFlagsBits,
  SlashCommandBuilder,
} from 'discord.js'
import { sendGenericErrorReply } from '@/lib/command-helpers'
import type { Command } from '@/models/command'
import { birthdaysHandler } from './birthday'
import { viewHandler } from './view'

export const ConfigCommand = {
  data: new SlashCommandBuilder()
    .setName('config')
    .setDescription('Configure how the bot behaves in your server')
    .setContexts(InteractionContextType.Guild)
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
    .addSubcommand((subcommand) =>
      subcommand.setName('view').setDescription('Shows the current bot settings for the server'),
    )
    .addSubcommandGroup((group) =>
      group
        .setName('birthdays')
        .setDescription('Configuration for the birthdays feature')
        .addSubcommand((subcommand) =>
          subcommand
            .setName('channel')
            .setDescription('Set which channel birthday messages are posted to')
            .addChannelOption((option) =>
              option
                .setName('channel')
                .setDescription('the channel to post messages in')
                .setRequired(true),
            ),
        )
        .addSubcommand((subcommand) =>
          subcommand.setName('toggle').setDescription('Toggles birthday messages on/off'),
        ),
    )
    .toJSON(),

  execute: async (interaction: ChatInputCommandInteraction) => {
    const subcommandGroup = interaction.options.getSubcommandGroup(false)
    const subcommand = interaction.options.getSubcommand(false)

    if (subcommandGroup === 'birthdays') {
      await birthdaysHandler(interaction)
      return
    }

    switch (subcommand) {
      case 'view':
        await viewHandler(interaction)
        return
      default:
        await sendGenericErrorReply(interaction)
        throw new Error('Unknown config command attempted')
    }
  },
} satisfies Command
