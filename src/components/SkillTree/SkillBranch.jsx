import { useState } from 'react'

const SkillBranch = ({ title, skills }) => {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="flex flex-col items-center">
      {/* Vertical line from horizontal connector to node */}
      <div className="w-px h-6 bg-gray-300" />

      {/* Branch node */}
      <button
        onClick={() => setExpanded(!expanded)}
        className={`px-3 py-1.5 rounded-full text-xs font-semibold border-2 transition-colors cursor-pointer whitespace-nowrap ${
          expanded
            ? 'bg-gray-900 text-white border-gray-900'
            : 'bg-white text-gray-700 border-gray-300 hover:border-gray-500'
        }`}
      >
        {title}
      </button>

      {/* Expanded skills below */}
      {expanded && (
        <>
          <div className="w-px h-4 bg-gray-300" />
          <div className="border border-gray-200 rounded-lg p-3 max-w-[180px] space-y-2.5">
            {skills.map((skill, i) => (
              <div
                key={skill.name}
                className={`${i < skills.length - 1 ? 'pb-2.5 border-b border-gray-100' : ''}`}
              >
                <p className="text-xs font-medium text-gray-800">{skill.name}</p>
                {skill.tags && (
                  <div className="flex flex-wrap gap-1 mt-1">
                    {skill.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[9px] text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
                {skill.description && (
                  <p className="text-[9px] text-gray-400 mt-1 leading-relaxed">
                    {skill.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default SkillBranch
