export type ContributionDay = {
  date: string
  count: number
  weekday: number
}

export type ContributionWeek = {
  days: ContributionDay[]
}

export type GitHubData = {
  login: string
  profileUrl: string
  contributions: {
    total: number
    weeks: ContributionWeek[]
  }
  fetchedAt: string
}
