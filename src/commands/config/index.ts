import {
  type AutocompleteInteraction,
  type ChatInputCommandInteraction,
  InteractionContextType,
  PermissionFlagsBits,
  SlashCommandBuilder,
} from "discord.js";
import { sendGenericErrorReply } from "@/lib/command-helpers";
import { birthdayFeeds } from "@/lib/constants";
import { prisma } from "@/lib/db";
import type { Command } from "@/models/command";
import { birthdaysHandler } from "./birthday";
import { viewHandler } from "./view";

export const ConfigCommand = {
  data: new SlashCommandBuilder()
    .setName("config")
    .setDescription("Configure how the bot behaves in your server")
    .setContexts(InteractionContextType.Guild)
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
    .addSubcommand((subcommand) =>
      subcommand
        .setName("view")
        .setDescription("Shows the current bot settings for the server"),
    )
    .addSubcommandGroup((group) =>
      group
        .setName("birthdays")
        .setDescription("Configuration for the birthdays feature")
        .addSubcommand((subcommand) =>
          subcommand
            .setName("channel")
            .setDescription("Set which channel birthday messages are posted to")
            .addChannelOption((option) =>
              option
                .setName("channel")
                .setDescription("the channel to post messages in")
                .setRequired(true),
            ),
        )
        .addSubcommand((subcommand) =>
          subcommand
            .setName("toggle")
            .setDescription("Toggles birthday messages on/off"),
        )
        .addSubcommand((subcommand) =>
          subcommand
            .setName("add-feed")
            .setDescription(
              "Subscribe to a birthday feed, such as player birthdays",
            )
            .addStringOption((option) =>
              option
                .setName("feed")
                .setDescription("the feed to subscribe to")
                .setRequired(true)
                .addChoices(
                  ...Object.entries(birthdayFeeds).map(([id, name]) => ({
                    name,
                    value: id,
                  })),
                ),
            ),
        )
        .addSubcommand((subcommand) =>
          subcommand
            .setName("remove-feed")
            .setDescription("remove a currently subscribed feed")
            .addStringOption((option) =>
              option
                .setName("feed")
                .setDescription("the feed to unsubscribe to")
                .setRequired(true)
                .setAutocomplete(true),
            ),
        ),
    )
    .toJSON(),

  execute: async (interaction: ChatInputCommandInteraction) => {
    const subcommandGroup = interaction.options.getSubcommandGroup(false);
    const subcommand = interaction.options.getSubcommand(false);

    if (subcommandGroup === "birthdays") {
      await birthdaysHandler(interaction);
      return;
    }

    switch (subcommand) {
      case "view":
        await viewHandler(interaction);
        return;
      default:
        await sendGenericErrorReply(interaction);
        throw new Error("Unknown config command attempted");
    }
  },

  handleAutocomplete: async (interaction: AutocompleteInteraction) => {
    const subcommand = interaction.options.getSubcommand(false);

    if (subcommand === "remove-feed") {
      const guildId = interaction.guildId;
      if (guildId == null) {
        await interaction.respond([]);
        return;
      }

      const activeFeeds = await prisma.birthdayFeed.findMany({
        where: { guildId },
      });

      const responses = activeFeeds.map((feed) => ({
        name: birthdayFeeds[feed.feedId] ?? feed.feedId,
        value: feed.feedId,
      }));

      await interaction.respond(responses);
    }
  },
} satisfies Command;
