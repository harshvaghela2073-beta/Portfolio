import SkillBranch from '../components/SkillTree/SkillBranch'

const skillTree = [
  {
    title: 'Backend',
    skills: [
      { name: 'Java', tags: ['Core', 'Spring Boot', 'Microservices'] },
      { name: 'Kafka', tags: ['Event Streaming', 'Async Processing'] },
      { name: 'Redis', tags: ['Caching', 'Session Store'] },
    ],
  },
  {
    title: 'Frontend',
    skills: [
      { name: 'React.js', tags: ['Hooks', 'Router', 'Components'] },
      { name: 'Tailwind CSS', tags: ['Utility-first', 'Responsive'] },
      { name: 'JavaScript', tags: ['ES6+', 'Async/Await'] },
    ],
  },
  {
    title: 'Databases',
    skills: [
      { name: 'PostgreSQL', tags: ['Relational', 'Indexing'] },
      { name: 'Cassandra', tags: ['NoSQL', 'Distributed'] },
      { name: 'Redis', tags: ['Key-Value', 'In-Memory'] },
    ],
  },
  {
    title: 'Cloud & DevOps',
    skills: [
      { name: 'Docker', tags: ['Containers', 'Compose'] },
      { name: 'Kubernetes', tags: ['GKE', 'Orchestration'] },
      { name: 'Jenkins', tags: ['CI/CD', 'Pipelines'] },
      { name: 'Grafana', tags: ['Monitoring', 'Alerting'] },
    ],
  },
  {
    title: 'Blockchain',
    skills: [
      {
        name: 'Smart Contracts',
        tags: ['Solidity', 'OpenZeppelin'],
        description: 'Secure decentralized logic with ERC-20 and ERC-721 token standards.',
      },
      {
        name: 'Web3 / dApps',
        tags: ['Ethers.js', 'Hardhat'],
        description: 'Integrating smart contracts with frontend interfaces.',
      },
      {
        name: 'L1 & L2 Scaling',
        tags: ['Ethereum', 'Arbitrum', 'Optimism'],
        description: 'Deploying across Ethereum with Layer 2 for speed and gas efficiency.',
      },
    ],
  },
  {
    title: 'Domain',
    skills: [
      { name: 'Big Data', tags: ['Large-scale', 'Pipelines'] },
      { name: 'C++', tags: ['DSA', 'Competitive'] },
    ],
  },
]

const Skills = ({ id }) => {
  return (
    <section id={id} className="py-12 overflow-x-auto">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-1">Skills</h1>
        <p className="text-sm text-gray-400 mb-10">Click a branch to explore</p>

        {/* Tree container */}
        <div className="flex flex-col items-center min-w-max">
          {/* Root node */}
          <div className="px-5 py-2 bg-gray-900 text-white text-sm font-bold rounded-full">
            ME
          </div>

          {/* Vertical line from root */}
          <div className="w-px h-6 bg-gray-300" />

          {/* Horizontal connector bar */}
          <div className="relative flex items-start">
            {/* The horizontal line spanning across all branches */}
            <div
              className="absolute top-0 h-px bg-gray-300"
              style={{
                left: `calc(100% / ${skillTree.length} / 2)`,
                right: `calc(100% / ${skillTree.length} / 2)`,
              }}
            />

            {/* Branches */}
            <div className="flex gap-4 items-start">
              {skillTree.map((branch) => (
                <SkillBranch
                  key={branch.title}
                  title={branch.title}
                  skills={branch.skills}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
