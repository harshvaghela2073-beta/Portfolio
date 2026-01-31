import { HiOutlineLocationMarker } from 'react-icons/hi'

const Home = ({ id }) => {
  return (
    <section id={id} className="min-h-[calc(100vh-5rem)] flex items-center">
      <div className="max-w-7xl mx-auto w-full px-6">
        <div className="flex items-center gap-1.5 text-gray-400 mb-6">
          <HiOutlineLocationMarker className="text-sm" />
          <span className="text-xs tracking-widest uppercase">Bengaluru, India</span>
        </div>

        <p className="text-base text-gray-400 mb-1">Hi, I'm</p>

        <h1 className="text-5xl font-bold text-gray-900 mb-2 tracking-tight">
          Harsh Vaghela
        </h1>

        <h2 className="text-xl font-medium text-gray-600 mb-5">
          Software Development Engineer
        </h2>

        <p className="text-base text-gray-400 max-w-lg leading-relaxed">
          Passionate about building efficient and scalable software solutions.
        </p>
      </div>
    </section>
  )
}

export default Home
