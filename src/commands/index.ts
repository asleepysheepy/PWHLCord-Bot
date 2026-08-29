import type { Command } from '@/models/command'
import { BirthdayCommand } from './birthday'
import { ConfigCommand } from './config'
import { CsrCommand } from './csr'
import { EightBallCommand } from './eight-ball'
import { QotdCommand } from './qotd'
import { TriggerCommand } from './trigger'

export const commands = new Map<string, Command>([
  [BirthdayCommand.data.name, BirthdayCommand],
  [ConfigCommand.data.name, ConfigCommand],
  [CsrCommand.data.name, CsrCommand],
  [EightBallCommand.data.name, EightBallCommand],
  [QotdCommand.data.name, QotdCommand],
  [TriggerCommand.data.name, TriggerCommand],
])
