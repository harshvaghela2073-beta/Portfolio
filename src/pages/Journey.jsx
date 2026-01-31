import ExperienceCounter from '../components/ExperienceCounter/ExperienceCounter'
import GrowthGarden from '../components/GrowthGarden/GrowthGarden'
import Timeline from '../components/Timeline/Timeline'

const Journey = ({ id, onBoostClick }) => {
  const handleBoost = () => {
    if (onBoostClick) {
      onBoostClick()
    }
  }

  return (
    <section id={id} className="py-16">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">My Journey</h1>
        <p className="text-base text-gray-400 mb-10">
          A timeline of milestones that shaped me
        </p>
      </div>

      {/* Timeline */}
      <div className="max-w-7xl mx-auto px-6">
        <Timeline />
      </div>

      {/* Counter (left) + Growth Tree (right) */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="mt-10 flex flex-col items-center">
          <p className="text-xs text-gray-400 uppercase tracking-widest mb-8">
            My career growth &mdash; and still counting
          </p>
          <div className="flex items-center gap-16">
            <ExperienceCounter />
            <div className="flex flex-col items-center">
              <GrowthGarden />
              <p className="text-[11px] text-gray-400 mt-1 max-w-[200px] text-center italic leading-snug">
                Every collaboration adds a new leaf to my tree
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Narrative text — full width */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="mt-12 space-y-4 text-base text-gray-500 leading-relaxed">
          <p>
            Currently working as an{' '}
            <span className="font-semibold text-gray-900">SDE</span>, building
            products used by{' '}
            <span className="font-semibold text-gray-900">10M+ users daily</span>.
            Every day adds new depth to my understanding of scalable systems,
            clean architecture, and real-world problem solving.
          </p>
          <p>
            I'm open to{' '}
            <span className="font-semibold text-gray-900">
              freelance and collaboration work
            </span>{' '}
            alongside my full-time role. Your project becomes part of my
            growth — and you get a developer who's actively sharpening his
            skills every single day.
          </p>
        </div>

        <button
          onClick={handleBoost}
          className="mt-8 px-6 py-3 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors"
        >
          Boost My Experience →
        </button>
      </div>
    </section>
  )
}

export default Journey
