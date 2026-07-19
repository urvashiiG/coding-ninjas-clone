const courses = [
  {
    title: 'Job Bootcamp',
    desc: 'An intensive, outcome-driven program to help you land your first product-based tech role.',
    tag: 'Most Popular',
  },
  {
    title: 'GenAI Program',
    desc: 'Go from fundamentals to advanced mastery of generative AI tools and applications.',
    tag: 'New',
  },
  {
    title: 'IT Certifications',
    desc: 'Industry-recognized certifications to validate your skills and boost your resume.',
    tag: 'Trending',
  },
  {
    title: 'DSA & Problem Solving',
    desc: 'Sharpen your data structures and algorithms skills with structured practice.',
    tag: 'Foundational',
  },
]

export default function Courses() {
  return (
    <section className="bg-gray-50">
      <div className="max-w-7xl mx-auto px-5 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-ninja-navy">
            Programs built for your career
          </h2>
          <p className="text-gray-500 mt-3">
            Choose a structured path designed to get you interview-ready.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((c) => (
            <div
              key={c.title}
              className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow p-6"
            >
              <span className="inline-block text-xs font-semibold text-ninja-orange bg-orange-50 px-3 py-1 rounded-full mb-4">
                {c.tag}
              </span>
              <h3 className="font-bold text-lg text-ninja-navy mb-2">{c.title}</h3>
              <p className="text-sm text-gray-500">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
