export default function Hero() {
  return (
    <section className="bg-ninja-dark text-white">
      <div className="max-w-7xl mx-auto px-5 py-20 md:py-28 text-center">
        <p className="text-ninja-teal text-sm font-semibold tracking-wide uppercase mb-4">
          Restricted by opportunities?
        </p>
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight max-w-3xl mx-auto">
          Get the tech career <br className="hidden md:block" />
          you deserve. Faster.
        </h1>
        <p className="text-ninja-gray mt-6 max-w-xl mx-auto text-base md:text-lg">
          Structured, practice-based, and outcome-oriented learning that gets
          you product-based tech roles faster.
        </p>
        <div className="mt-10">
          <button className="bg-ninja-orange hover:bg-ninja-orangeHover transition-colors text-white font-semibold px-8 py-3 rounded-md">
            Explore offerings →
          </button>
        </div>
      </div>
    </section>
  )
}
