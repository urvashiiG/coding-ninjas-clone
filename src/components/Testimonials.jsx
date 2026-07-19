const testimonials = [
  {
    quote:
      'The GenAI program elevated my understanding from fundamentals to advanced mastery. It builds lasting confidence, not just theory.',
    name: 'Ananya Sharma',
    role: 'Software Engineer',
  },
  {
    quote:
      'Structured mentorship and real practice made all the difference in landing my first product-based role.',
    name: 'Rohit Verma',
    role: 'SDE-1',
  },
  {
    quote:
      'The bootcamp pushed me to build real projects instead of just watching videos. That hands-on approach paid off.',
    name: 'Priya Nair',
    role: 'Frontend Developer',
  },
]

export default function Testimonials() {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-5 py-20">
        <h2 className="text-3xl md:text-4xl font-extrabold text-ninja-navy text-center mb-12">
          Loved by learners
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-gray-50 rounded-xl p-6 border border-gray-100">
              <p className="text-gray-600 text-sm leading-relaxed mb-6">“{t.quote}”</p>
              <p className="font-semibold text-ninja-navy text-sm">{t.name}</p>
              <p className="text-xs text-gray-400">{t.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
