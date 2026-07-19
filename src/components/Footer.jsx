const columns = [
  {
    title: 'Programs',
    links: ['Job Bootcamp', 'GenAI Program', 'IT Certifications', 'DSA & Problem Solving'],
  },
  {
    title: 'Company',
    links: ['About Us', 'Careers', 'Contact Us', 'Blog'],
  },
  {
    title: 'Resources',
    links: ['Community', 'Success Stories', 'FAQs', 'Support'],
  },
]

export default function Footer() {
  return (
    <footer className="bg-ninja-dark text-gray-400">
      <div className="max-w-7xl mx-auto px-5 py-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <span className="text-white text-lg font-bold">coding ninjas</span>
          <p className="text-sm mt-3 max-w-xs">
            India's most recommended code learning platform, helping learners
            build the career they deserve, faster.
          </p>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h4 className="text-white font-semibold mb-4 text-sm">{col.title}</h4>
            <ul className="space-y-2 text-sm">
              {col.links.map((l) => (
                <li key={l} className="hover:text-white transition-colors cursor-pointer">
                  {l}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-gray-800 py-6 text-center text-xs">
        © {new Date().getFullYear()} Coding Ninjas Clone — Built for internship task submission.
      </div>
    </footer>
  )
}
