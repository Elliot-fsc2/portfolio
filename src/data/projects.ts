export type StickyColor = 'yellow' | 'pink' | 'blue'

export type GalleryImage = {
  src: string
  alt: string
  caption: string
}

export type FeaturedProject = {
  key: string
  title: string
  blurb: string
  stack: string
  year: string
  color: StickyColor
  tilt: number
  /** Live project website. Cards with a URL link straight to it. */
  url?: string
  /** Projects without a public site open a photo gallery instead. */
  gallery?: GalleryImage[]
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    key: 'aquawood',
    title: 'Aquawood',
    blurb: 'Property management for a resort, hotel and restaurant: rooms, bookings and daily operations in one place.',
    stack: 'Laravel · Inertia + React',
    year: '2026',
    color: 'yellow',
    tilt: -1.7,
    gallery: [
      {
        src: '/gallery/aquawood/01-home.jpg',
        alt: "Aquawood Garden Resort homepage with a pool and palm trees behind the headline 'Your peaceful retreat in the heart of Quezon'",
        caption: 'Resort website and booking entry point',
      },
      {
        src: '/gallery/aquawood/02-dashboard.jpg',
        alt: 'Admin dashboard showing booking, guest, room and category totals above a monthly reservations chart',
        caption: 'Admin dashboard with bookings, guests, rooms and a monthly chart',
      },
      {
        src: '/gallery/aquawood/03-frontdesk.jpg',
        alt: 'Front desk room rack with color-coded room tiles for available, occupied and maintenance rooms',
        caption: 'Front desk room rack for check-ins, check-outs and room status',
      },
      {
        src: '/gallery/aquawood/04-reservations.jpg',
        alt: 'Reservations table listing guests, rooms, dates, statuses and totals',
        caption: 'Reservations list with guest, room and payment details',
      },
      {
        src: '/gallery/aquawood/05-food-pos.jpg',
        alt: 'Food ordering and point-of-sale screen with menu search, current order panel and restaurant sidebar',
        caption: 'Food ordering and POS for the restaurant and room service',
      },
    ],
  },
  {
    key: 'soul-sips',
    title: 'Soul Sips Lounge',
    blurb: 'Booking, payments and front-desk operations for a lounge, with admin and staff roles plus a print agent.',
    stack: 'Laravel · Inertia + React',
    year: '2026',
    color: 'pink',
    tilt: 1.4,
    url: 'https://soulsipslounge.com/',
  },
  {
    key: 'ncst-lms',
    title: 'NCST-LMS',
    blurb: 'Learning management system with courses, lessons, quizzes and role-based dashboards.',
    stack: 'Laravel · Inertia + React',
    year: '2026',
    color: 'blue',
    tilt: -1.1,
    gallery: [
      {
        src: '/gallery/ncst-lms/01-login.jpg',
        alt: 'ICMS sign-in page with institutional email and password fields and a blue Sign In button',
        caption: 'ICMS sign-in for staff, students and parents',
      },
      {
        src: '/gallery/ncst-lms/02-admin-console.jpg',
        alt: 'Admin console dashboard showing users, subjects, departments and grading totals for the institution',
        caption: 'Admin console with users, subjects, departments and grading at a glance',
      },
      {
        src: '/gallery/ncst-lms/03-teaching-hub.jpg',
        alt: 'Teaching Hub dashboard with subject totals and a bar chart of students per subject',
        caption: 'Teaching Hub with class sizes and lesson coverage',
      },
      {
        src: '/gallery/ncst-lms/04-course-content.jpg',
        alt: 'Course workspace for Database Management Systems showing lessons grouped by term',
        caption: 'Course workspace with lessons, assignments, quizzes and gradebook',
      },
      {
        src: '/gallery/ncst-lms/05-student-dashboard.jpg',
        alt: 'Student dashboard with announcements, upcoming deadlines and a My Learning sidebar',
        caption: 'Student dashboard with announcements, deadlines and subjects',
      },
    ],
  },
  {
    key: 'blood-donation',
    title: 'NCST Blood Donation',
    blurb: 'Donor registration, automatic hospital assignment, PDF forms and a live queue board for blood drives.',
    stack: 'Laravel · Inertia + React',
    year: '2026',
    color: 'yellow',
    tilt: 1.3,
    gallery: [
      {
        src: '/gallery/blood-donation/01-registration.jpg',
        alt: 'Blood donation registration form on a soft pink background with personal data fields',
        caption: 'Public donor registration form',
      },
      {
        src: '/gallery/blood-donation/02-donors-directory.jpg',
        alt: 'Admin donor directory with search, status, outcome, house, year level and hospital filters above a donor table',
        caption: 'Admin donor directory with filters for status, house and hospital',
      },
      {
        src: '/gallery/blood-donation/03-event-donors.jpg',
        alt: 'Event donor list for the July 2026 blood donation drive showing names, blood types and registration times',
        caption: 'Event donor list for the July 2026 blood donation drive',
      },
      {
        src: '/gallery/blood-donation/04-live-queue.jpg',
        alt: 'Staff live queue board showing serving booths, donor cards and check-in search',
        caption: 'Live staff queue board with serving booths and donor check-in',
      },
    ],
  },
  {
    key: 'drdi',
    title: 'DRDI',
    blurb: 'Research and academic records for proposals, theses, students, instructors and schedules.',
    stack: 'Laravel · Filament · Livewire',
    year: '2026',
    color: 'pink',
    tilt: -1.3,
    url: 'https://research.ncst.edu.ph/',
  },
  {
    key: 'bsp',
    title: 'BSP Advancement Portal',
    blurb: 'Scout advancement portal with programs, ranks, merit badges and two-step approvals.',
    stack: 'Next.js · Drizzle · MySQL',
    year: '2026',
    color: 'blue',
    tilt: 1.6,
    url: 'https://bsp.iapp.ph/',
  },
]
