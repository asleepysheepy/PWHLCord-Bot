import type { Team } from '@/lib/constants'

type Player = {
  id: string
  name: string
  team_name: string
  birthdate: string
}

type RosterResponse = {
  SiteKit: {
    Roster: Player[]
  }
}

export async function getRosterForTeam(teamId: Team['id']) {
  const url = new URL('https://lscluster.hockeytech.com/feed/index.php')
  url.searchParams.append('feed', 'modulekit')
  url.searchParams.append('key', '446521baf8c38984')
  url.searchParams.append('client_code', 'pwhl')
  url.searchParams.append('view', 'roster')
  url.searchParams.append('team_id', teamId)

  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`Response status: ${response.status}`)
  }
  const parsedResponse = (await response.json()) as RosterResponse

  return parsedResponse.SiteKit.Roster
}
