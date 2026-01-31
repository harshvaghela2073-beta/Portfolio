import { HiOutlineGlobeAlt, HiOutlineServerStack, HiOutlineCodeBracket, HiOutlineWrench } from 'react-icons/hi2'

const services = [
  {
    icon: HiOutlineGlobeAlt,
    title: 'Website Development',
    description:
      'Build responsive, modern websites from scratch using the latest frameworks and best practices. From landing pages to full-scale web applications.',
  },
  {
    icon: HiOutlineServerStack,
    title: 'Backend Development',
    description:
      'Design and build robust APIs, microservices, and server-side architecture. Database modeling, authentication, and scalable system design.',
  },
  {
    icon: HiOutlineCodeBracket,
    title: 'Frontend Development',
    description:
      'Create clean, interactive user interfaces with React and modern tooling. Focused on performance, accessibility, and seamless user experience.',
  },
  {
    icon: HiOutlineWrench,
    title: 'Website Maintenance',
    description:
      'Keep your existing website running smoothly. Bug fixes, performance optimization, security updates, and ongoing technical support.',
  },
]

const Services = ({ id, onServiceClick }) => {
  const handleClick = (serviceTitle) => {
    if (onServiceClick) {
      onServiceClick(serviceTitle)
    }
  }

  return (
    <section id={id} className="py-16">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Services</h1>
        <p className="text-base text-gray-400 mb-12">What I can help you with</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              onClick={() => handleClick(service.title)}
              className="border border-gray-200 rounded-xl p-6 hover:border-gray-400 transition-colors cursor-pointer"
            >
              <service.icon className="text-2xl text-gray-700 mb-4" />
              <h2 className="text-lg font-semibold text-gray-900 mb-2">
                {service.title}
              </h2>
              <p className="text-sm text-gray-500 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
