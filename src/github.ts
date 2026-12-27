import { useEffect, useState } from 'react'
import type { ContributionWeek, GitHubData } from '../shared/github'

export type GitHubState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'ready'; data: GitHubData }

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

let cachedRequest: Promise<GitHubData> | null = null

function loadGitHub(): Promise<GitHubData> {
  if (!cachedRequest) {
    cachedRequest = fetch('/api/github')
      .then(async (response) => {
        if (!response.ok) throw new Error(`GitHub request failed with ${response.status}`)
        return (await response.json()) as GitHubData
      })
      .catch((error: unknown) => {
        cachedRequest = null
        throw error
      })
  }
  return cachedRequest
}

export function useGitHub(): GitHubState {
  const [state, setState] = useState<GitHubState>({ status: 'loading' })

  useEffect(() => {
    let active = true

    loadGitHub()
      .then((data) => {
        if (active) setState({ status: 'ready', data })
      })
      .catch(() => {
        if (active) setState({ status: 'error' })
      })

    return () => {
      active = false
    }
  }, [])

  return state
}

export function formatDay(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

export function monthLabels(weeks: ContributionWeek[]): { index: number; label: string }[] {
  const labels: { index: number; label: string }[] = []
  let lastMonth = -1

  weeks.forEach((week, index) => {
    const firstDay = week.days[0]
    if (!firstDay) return
    const month = Number(firstDay.date.slice(5, 7)) - 1
    if (month === lastMonth) return
    labels.push({ index, label: MONTHS[month] })
    lastMonth = month
  })

  // A range that starts at the tail of a month (e.g. Dec 28) gets a one-week
  // "Dec" label that crowds "Jan". Drop it so the header reads Jan through Dec.
  if (labels.length > 1 && labels[0].index === 0 && labels[1].index <= 1) {
    labels.shift()
  }

  return labels
}
