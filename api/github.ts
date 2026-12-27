import type { GitHubData } from '../shared/github.ts'

const QUERY = `
  query Portfolio($login: String!) {
    user(login: $login) {
      login
      url
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
              weekday
            }
          }
        }
      }
    }
  }
`

type GraphQLResponse = {
  data?: {
    user?: {
      login: string
      url: string
      contributionsCollection: {
        contributionCalendar: {
          totalContributions: number
          weeks: {
            contributionDays: {
              date: string
              contributionCount: number
              weekday: number
            }[]
          }[]
        }
      }
    } | null
  }
  errors?: { message?: string }[]
}

export async function fetchGitHubData(
  options: { token?: string; login?: string } = {},
): Promise<GitHubData> {
  const token = options.token?.trim()
  if (!token) throw new Error('GITHUB_TOKEN is not set')

  const login = options.login?.trim() || 'Elliot-fsc2'
  const response = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      'User-Agent': 'adrian-portfolio',
    },
    body: JSON.stringify({ query: QUERY, variables: { login } }),
  })

  if (!response.ok) {
    throw new Error(`GitHub API responded with ${response.status}`)
  }

  const payload = (await response.json()) as GraphQLResponse
  if (payload.errors?.length) {
    throw new Error(payload.errors[0]?.message || 'GitHub GraphQL error')
  }

  const user = payload.data?.user
  if (!user) throw new Error(`GitHub user @${login} was not found`)

  const weeks = user.contributionsCollection.contributionCalendar.weeks.map((week) => ({
    days: week.contributionDays.map((day) => ({
      date: day.date,
      count: day.contributionCount,
      weekday: day.weekday,
    })),
  }))

  return {
    login: user.login,
    profileUrl: user.url,
    contributions: {
      total: user.contributionsCollection.contributionCalendar.totalContributions,
      weeks,
    },
    fetchedAt: new Date().toISOString(),
  }
}

type ApiRequest = { method?: string }

type ApiResponse = {
  status: (code: number) => ApiResponse
  setHeader: (name: string, value: string) => void
  json: (body: unknown) => void
}

// ponytail: no @vercel/node dependency just for two handler types; this shape matches Vercel's Node response.
export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method && req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD')
    res.status(405).json({ error: 'Method not allowed' })
    return
  }

  try {
    const data = await fetchGitHubData({
      token: process.env.GITHUB_TOKEN,
      login: process.env.GITHUB_LOGIN,
    })
    res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400')
    res.status(200).json(data)
  } catch (error) {
    console.error('[api/github]', error instanceof Error ? error.message : error)
    res.setHeader('Cache-Control', 'no-store')
    res.status(503).json({ error: 'GitHub data is not available right now.' })
  }
}
