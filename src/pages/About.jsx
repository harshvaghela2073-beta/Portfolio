const About = ({ id }) => {
  return (
    <section id={id} className="py-16">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-10">About Me</h1>

        <div className="max-w-2xl space-y-5 text-base text-gray-500 leading-relaxed">
          <p>
            Hi, I'm <span className="font-semibold text-gray-900">Harsh Vaghela</span>,
            a software engineer with a background in{' '}
            <span className="font-semibold text-gray-900">Mathematics and Computing</span>,
            graduated from{' '}
            <span className="font-semibold text-gray-900">Dhirubhai Ambani University</span>.
            I began my professional journey in{' '}
            <span className="font-semibold text-gray-900">January 2025</span> and have since
            had the opportunity to work on a product used by over{' '}
            <span className="font-semibold text-gray-900">10 million people.</span>
          </p>

          <p>
            Working at this scale introduced me to the practical side of building and
            maintaining{' '}
            <span className="font-semibold text-gray-900">microservice-based systems</span>.
            Seeing how individual services come together to support real users taught me the
            importance of writing software that's{' '}
            <span className="font-semibold text-gray-900">reliable</span>,{' '}
            <span className="font-semibold text-gray-900">easy to maintain</span>, and able
            to grow as demand increases.
          </p>

          <p>
            Technology genuinely drives me. I enjoy digging into how systems work, learning
            from the people around me, and turning ideas into solutions that make a{' '}
            <span className="font-semibold text-gray-900">real impact</span>. I'm always
            excited to collaborate with thoughtful teams, explore new problem spaces, and
            build software that people can{' '}
            <span className="font-semibold text-gray-900">trust</span> as it evolves.
          </p>
        </div>
      </div>
    </section>
  )
}

export default About
