export const START_DATE = new Date('2025-01-06T00:00:00')

export const experienceData = [
  {
    id: 'corporate',
    label: 'Corporate',
    thickness: 6,
    length: 80,
    angle: -35,
    milestones: [
      { id: 'corp-1', title: 'Joined as SDE', date: '2025-01-06', vibrancy: 0.9 },
      { id: 'corp-2', title: 'First production deploy', date: '2025-02-01', vibrancy: 0.85 },
      { id: 'corp-3', title: 'Serving 10M+ users', date: '2025-03-01', vibrancy: 0.95 },
    ],
  },
  {
    id: 'freelance',
    label: 'Freelance',
    thickness: 4,
    length: 65,
    angle: 5,
    milestones: [
      { id: 'free-1', title: 'Open for projects', date: '2025-02-01', vibrancy: 0.6 },
    ],
  },
  {
    id: 'opensource',
    label: 'Open Source',
    thickness: 3,
    length: 55,
    angle: 40,
    milestones: [
      { id: 'oss-1', title: 'Summer of Bitcoin', date: '2025-02-01', vibrancy: 0.7 },
      { id: 'oss-2', title: 'Contributing to communities', date: '2025-03-01', vibrancy: 0.5 },
    ],
  },
]

export const calculateExperience = () => {
  const now = new Date()
  let years = now.getFullYear() - START_DATE.getFullYear()
  let months = now.getMonth() - START_DATE.getMonth()
  let days = now.getDate() - START_DATE.getDate()

  if (days < 0) {
    const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0)
    days += prevMonth.getDate()
    months--
  }
  if (months < 0) {
    months += 12
    years--
  }

  return { years, months, days }
}

export const calculateMonthsElapsed = () => {
  const { years, months, days } = calculateExperience()
  return years * 12 + months + days / 30
}

export const calculateTrunkHeight = () => {
  const totalMonths = calculateMonthsElapsed()
  return Math.min(260, 80 + totalMonths * 10)
}
