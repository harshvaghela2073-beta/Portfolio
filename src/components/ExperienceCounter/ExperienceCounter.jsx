import { useState, useEffect } from 'react'

const START_DATE = new Date('2025-01-06T00:00:00')

const calculateDuration = () => {
  const now = new Date()
  let years = now.getFullYear() - START_DATE.getFullYear()
  let months = now.getMonth() - START_DATE.getMonth()
  let days = now.getDate() - START_DATE.getDate()
  let hours = now.getHours() - START_DATE.getHours()
  let minutes = now.getMinutes() - START_DATE.getMinutes()
  let seconds = now.getSeconds() - START_DATE.getSeconds()

  if (seconds < 0) { seconds += 60; minutes-- }
  if (minutes < 0) { minutes += 60; hours-- }
  if (hours < 0) { hours += 24; days-- }
  if (days < 0) {
    const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0)
    days += prevMonth.getDate()
    months--
  }
  if (months < 0) { months += 12; years-- }

  return { years, months, days, hours, minutes, seconds }
}

const TimeUnit = ({ value, label, highlight = false }) => (
  <div className="text-center">
    <span
      className={`text-4xl font-black tabular-nums ${
        highlight ? 'text-indigo-900' : 'text-gray-400'
      }`}
    >
      {String(value).padStart(2, '0')}
    </span>
    <span
      className={`block text-[9px] uppercase tracking-widest mt-1 font-medium ${
        highlight ? 'text-indigo-400' : 'text-gray-300'
      }`}
    >
      {label}
    </span>
  </div>
)

const Separator = () => (
  <span className="text-2xl font-thin self-start mt-1 text-gray-300">:</span>
)

const ExperienceCounter = () => {
  const [duration, setDuration] = useState(calculateDuration)

  useEffect(() => {
    const interval = setInterval(() => {
      setDuration(calculateDuration())
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div>
      <p className="text-[10px] text-gray-400 uppercase tracking-[0.2em] mb-4 font-medium">
        Working in industry Since Jan 2025
      </p>
      <div className="flex items-center gap-3">
        <TimeUnit value={duration.years} label="yrs" highlight />
        <Separator />
        <TimeUnit value={duration.months} label="mos" highlight />
        <Separator />
        <TimeUnit value={duration.days} label="days" highlight />
        <Separator />
        <TimeUnit value={duration.hours} label="hrs" />
        <Separator />
        <TimeUnit value={duration.minutes} label="min" />
        <Separator />
        <TimeUnit value={duration.seconds} label="sec" />
      </div>
      <p className="text-sm text-gray-400 mt-4 italic">
        ...and counting. Every day, building something better.
      </p>
    </div>
  )
}

export default ExperienceCounter
