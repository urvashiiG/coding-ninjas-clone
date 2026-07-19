const stats = [
  { value: '1.5L+', label: 'Alumni Network' },
  { value: '1,100+', label: 'Hiring Companies' },
  { value: '4,400+', label: 'Colleges Reached' },
  { value: '103/111', label: 'Unicorns in India' },
]

export default function Stats() {
  return (
    <section className="bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-5 py-14 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {stats.map((s) => (
          <div key={s.label}>
            <p className="text-3xl md:text-4xl font-extrabold text-ninja-navy">{s.value}</p>
            <p className="text-gray-500 text-sm mt-2">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
