import { type ChatInputCommandInteraction, channelMention, EmbedBuilder } from 'discord.js'
import { getGuildIdFromCommand } from '@/lib/command-helpers'
import { prisma } from '@/lib/db'

export async function viewHandler(interaction: ChatInputCommandInteraction) {
  await interaction.deferReply()

  const guildId = await getGuildIdFromCommand(interaction)
  if (guildId == null) {
    return
  }

  const guildConfig = await prisma.guildConfig.upsert({
    where: { id: guildId },
    create: { id: guildId },
    update: {}, // Empty update object makes this behave like a findOrCreate
  })

  const embed = new EmbedBuilder()
    .setColor('#200256')
    .setTitle('Server Configuration')
    .setDescription('The following configuration options are set for this server:')
    .addFields(
      {
        name: 'Birthday Messages 🎂',
        value: guildConfig.birthdaysEnabled ? 'Enabled' : 'Disabled',
        inline: true,
      },
      {
        name: 'Birthday Channel',
        value: guildConfig.birthdaysChannel
          ? channelMention(guildConfig.birthdaysChannel)
          : 'No channel set',
        inline: true,
      },
      // { name: 'Birthday Feeds', value: 'Toronto Sceptres, Hamilton Havoc' },
    )
    .setTimestamp()

  interaction.editReply({ embeds: [embed] })
}
