import { getPwhlTeams, getRosterForTeam } from '@/lib/apis'

const teams = await getPwhlTeams()

teams.forEach(async (team) => {
  const roster = await getRosterForTeam(team.id)

  roster.forEach((player) => {
    const bd = new Date(player.birthdate)
    const today = new Date()

    if (bd.getUTCMonth() === today.getUTCMonth() && bd.getUTCDate() === today.getUTCDate()) {
      console.log(today.getUTCDate(), bd.getUTCDate())
      console.log(`Happy Birthday ${player.name} (${player.team_name})`)
    }
  })
})
