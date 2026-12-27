import { useEffect, useState, type CSSProperties } from 'react'
import type { ContributionWeek } from '../shared/github'
import { CircleDoodle, PencilDoodle, SleeperDoodle, SmileyDoodle, UnderlineDoodle } from './Doodles'
import GalleryDialog from './GalleryDialog'
import { FEATURED_PROJECTS, type FeaturedProject } from './data/projects'
import { formatDay, monthLabels, useGitHub, type GitHubState } from './github'

const PROFILE = {
  name: 'Adrian Benedicto',
  role: 'Full Stack Developer at A3tech IT Solutions',
  email: 'adrianbenedicto76@gmail.com',
  github: 'https://github.com/Elliot-fsc2',
  handle: 'Elliot-fsc2',
  facebook: 'https://www.facebook.com/aianianian',
  avatar: 'https://avatars.githubusercontent.com/u/177275049?v=4',
} as const

const TAPE_ITEMS = [
  'full-stack developer',
  'building useful systems',
  'Philippines',
  'currently at A3tech IT Solutions',
]
const CALM_KEY = 'adrian-portfolio-calm'
const COPYRIGHT_YEAR = new Date().getFullYear()

function useCalmMode() {
  const [calm, setCalm] = useState(() => {
    try {
      return window.localStorage.getItem(CALM_KEY) === '1'
    } catch {
      return false
    }
  })

  useEffect(() => {
    document.documentElement.classList.toggle('calm', calm)
    try {
      window.localStorage.setItem(CALM_KEY, calm ? '1' : '0')
    } catch {
      // Private browsing can block storage. The toggle still works for this visit.
    }
  }, [calm])

  return [calm, setCalm] as const
}

function philippinesTime() {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Manila',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(new Date())
}

function usePhilippinesTime() {
  const [time, setTime] = useState(philippinesTime)

  useEffect(() => {
    const id = window.setInterval(() => setTime(philippinesTime()), 30_000)
    return () => window.clearInterval(id)
  }, [])

  return time
}

function TapeTicker() {
  return (
    <div className="tape" aria-hidden="true">
      <div className="tape__track">
        {[0, 1, 2, 3].map((group) => (
          <div className="tape__group" key={group}>
            {TAPE_ITEMS.map((item, index) => (
              <span className="tape__item" key={`${group}-${index}`}>
                {item}
                <PencilDoodle />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

function Avatar() {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <span className="avatar avatar--initials" aria-hidden="true">
        AB
      </span>
    )
  }

  return (
    <img
      className="avatar"
      src={PROFILE.avatar}
      alt=""
      width={44}
      height={44}
      onError={() => setFailed(true)}
    />
  )
}

function TopBar({ calm, onToggleCalm }: { calm: boolean; onToggleCalm: () => void }) {
  return (
    <header className="top">
      <div className="identity">
        <Avatar />
        <div>
          <h1 className="identity__name">{PROFILE.name}</h1>
          <p className="identity__role">{PROFILE.role}</p>
        </div>
      </div>
      <div className="top__controls">
        <button
          type="button"
          className="calm-toggle"
          role="switch"
          aria-checked={calm}
          onClick={onToggleCalm}
        >
          <span>calm mode</span>
          <span className="switch" aria-hidden="true" />
        </button>
        <span className="top__aside" aria-hidden="true">
          ← too much going on?
        </span>
      </div>
    </header>
  )
}

function Hero() {
  const time = usePhilippinesTime()

  return (
    <section className="hero" aria-label="Introduction">
      <div className="hero__copy">
        <p>
          <span className="hero__lead">I turn messy workflows into working software.</span>{' '}
          I'm a full-stack developer from the Philippines, currently at{' '}
          <span className="mark mark--circle">
            A3tech IT Solutions
            <CircleDoodle />
          </span>
          , building from the interface down to the database.
        </p>
        <p>
          Mostly{' '}
          <span className="mark mark--underline">
            React, TypeScript, Laravel and SQL
            <UnderlineDoodle />
            <span className="hand-note" aria-hidden="true">
              the usual suspects
            </span>
          </span>
          . I've built systems for resorts, lounges, schools and community programs.
        </p>
      </div>

      <p className="hero__status">
        <span className="status-dot" aria-hidden="true" />
        <span>
          Philippines <span className="hero__time">{time}</span>
        </span>
        <span className="hero__sep" aria-hidden="true">
          ·
        </span>
        <span>open to good problems</span>
        <span className="hero__sep" aria-hidden="true">
          ·
        </span>
        <a className="hero__say" href="#contact">
          say hi ↓
        </a>
      </p>
    </section>
  )
}

function Legend({ muted = false }: { muted?: boolean }) {
  return (
    <div className={`legend${muted ? ' legend--muted' : ''}`} aria-hidden="true">
      <span>Less</span>
      {[0, 1, 2, 3, 4].map((level) => (
        <span className={`legend__swatch heatmap__cell--l${level}`} key={level} />
      ))}
      <span>More</span>
    </div>
  )
}

function Heatmap({ weeks }: { weeks: ContributionWeek[] }) {
  const labels = monthLabels(weeks)
  const counts = weeks.flatMap((week) => week.days.map((day) => day.count))
  const max = Math.max(1, ...counts)

  return (
    <>
      <div
        className="heatmap-months"
        style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}
        aria-hidden="true"
      >
        {labels.map((label) => (
          <span key={`${label.label}-${label.index}`} style={{ gridColumnStart: label.index + 1 }}>
            {label.label}
          </span>
        ))}
      </div>
      <div
        className="heatmap"
        style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}
        aria-hidden="true"
      >
        {weeks.map((week) => {
          const byWeekday = new Map(week.days.map((day) => [day.weekday, day]))
          return Array.from({ length: 7 }, (_, weekday) => {
            const day = byWeekday.get(weekday)
            if (!day) {
              return (
                <span
                  className="heatmap__cell heatmap__cell--ghost"
                  key={`${week.days[0]?.date ?? 'week'}-${weekday}`}
                />
              )
            }
            const level = day.count === 0 ? 0 : Math.min(4, Math.ceil((day.count / max) * 4))
            return (
              <span
                className={`heatmap__cell heatmap__cell--l${level}`}
                key={day.date}
                title={`${day.count} contribution${day.count === 1 ? '' : 's'} on ${formatDay(day.date)}`}
              />
            )
          })
        })}
      </div>
    </>
  )
}

function GitHubCard({ state }: { state: GitHubState }) {
  const profileUrl = state.status === 'ready' ? state.data.profileUrl : PROFILE.github

  return (
    <section className="gh-card" aria-label="GitHub activity">
      {state.status === 'ready' ? (
        <>
          <div
            className="heatmap-wrap"
            role="img"
            aria-label={`Contribution calendar for @${state.data.login}: ${state.data.contributions.total} contributions in the last year`}
          >
            <Heatmap weeks={state.data.contributions.weeks} />
          </div>
          <div className="gh-card__summary">
            <p>
              <strong>{state.data.contributions.total.toLocaleString('en-US')}</strong> contributions
              in the last year on{' '}
              <a href={state.data.profileUrl} target="_blank" rel="noreferrer">
                @{state.data.login}
              </a>
            </p>
            <Legend />
          </div>
        </>
      ) : state.status === 'loading' ? (
        <>
          <div className="heatmap-months heatmap-months--loading" aria-hidden="true">
            <span className="skeleton-label" />
          </div>
          <div
            className="heatmap heatmap--loading"
            style={{ gridTemplateColumns: 'repeat(53, minmax(0, 1fr))' }}
            aria-hidden="true"
          >
            {Array.from({ length: 53 * 7 }, (_, index) => (
              <span className="heatmap__cell heatmap__cell--skeleton" key={index} />
            ))}
          </div>
          <div className="gh-card__summary">
            <p className="gh-card__loading" role="status">
              loading contributions...
            </p>
            <Legend muted />
          </div>
        </>
      ) : (
        <div className="gh-card__fallback">
          <span className="status-dot status-dot--muted" aria-hidden="true" />
          <p>GitHub didn't answer this time. The live heatmap will try again on your next visit.</p>
        </div>
      )}

      <div className="gh-card__cta">
        <p>Got a messy workflow? Let's talk.</p>
        <div className="gh-card__actions">
          <a className="btn btn--primary" href={`mailto:${PROFILE.email}`}>
            Email me
          </a>
          <a className="btn btn--ghost" href={profileUrl} target="_blank" rel="noreferrer">
            View GitHub <span className="btn__arrow" aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  )
}

function Projects() {
  const [gallery, setGallery] = useState<FeaturedProject | null>(null)

  return (
    <section id="work" className="section" aria-labelledby="work-label">
      <h2 id="work-label">
        things i've built.
        <SmileyDoodle />
      </h2>

      <ul className="notes">
        {FEATURED_PROJECTS.map((project) => {
          const galleryCount = project.gallery?.length ?? 0
          const className = `sticky sticky--${project.color}`
          const style = { '--tilt': `${project.tilt}deg` } as CSSProperties
          const content = (
            <>
              <span className="sticky__tape" aria-hidden="true" />
              <span
                className={`sticky__title${project.title.length > 20 ? ' sticky__title--long' : ''}`}
              >
                {project.title}
              </span>
              <span className="sticky__blurb">{project.blurb}</span>
              <span className="sticky__stack">{project.stack}</span>
              <span className="sticky__foot">
                <span className="sticky__meta">
                  {project.url ? (
                    <>
                      Visit website <span aria-hidden="true">↗</span>
                    </>
                  ) : (
                    `View gallery (${galleryCount})`
                  )}
                </span>
                <span className="sticky__year">{project.year}</span>
              </span>
              {project.url ? (
                <span className="sr-only"> (opens live website in a new tab)</span>
              ) : null}
            </>
          )

          return (
            <li key={project.key}>
              {project.url ? (
                <a
                  className={className}
                  style={style}
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {content}
                </a>
              ) : galleryCount > 0 ? (
                <button
                  type="button"
                  className={className}
                  style={style}
                  onClick={() => setGallery(project)}
                  aria-haspopup="dialog"
                >
                  {content}
                </button>
              ) : null}
            </li>
          )
        })}
      </ul>

      <GalleryDialog project={gallery} onClose={() => setGallery(null)} />
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-label">
      <h2 id="contact-label">say hi.</h2>
      <p>
        Email is best:{' '}
        <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>. I'm also on{' '}
        <a href={PROFILE.github} target="_blank" rel="noreferrer">
          GitHub
        </a>{' '}
        and{' '}
        <a href={PROFILE.facebook} target="_blank" rel="noreferrer">
          Facebook
        </a>
        .
      </p>
    </section>
  )
}

export default function App() {
  const [calm, setCalm] = useCalmMode()
  const github = useGitHub()

  return (
    <div className="page" id="top">
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <TapeTicker />
      <SleeperDoodle />
      <div className="wrap">
        <TopBar calm={calm} onToggleCalm={() => setCalm((value) => !value)} />
        <main id="content" tabIndex={-1}>
          <p className="sr-only">
            Full-stack developer in the Philippines, currently at A3tech IT Solutions.
          </p>
          <Hero />
          <GitHubCard state={github} />
          <Projects />
          <Contact />
        </main>
        <footer className="footer">
          <p>© {COPYRIGHT_YEAR} Adrian Benedicto. Built with React. GitHub contributions pulled live.</p>
          <a className="footer__top" href="#top">
            back to top <span aria-hidden="true">↑</span>
          </a>
        </footer>
      </div>
    </div>
  )
}
