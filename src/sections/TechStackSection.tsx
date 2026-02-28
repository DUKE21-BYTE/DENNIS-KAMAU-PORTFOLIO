const technologies = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "TypeScript",
  "React",
  "Node.js",
  "MySQL",
  "Git & GitHub",
  "Responsive Design",
  "UI/UX Fundamentals",
];

const TechStackSection = () => {
  return (
    <section id="tech" className="section-light">
      <div className="w-full px-4 sm:px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Left: Content */}
            <div>
              <p className="text-sm font-medium text-[#333333] mb-2 tracking-wide uppercase">
                Tools & Technologies
              </p>
              <h2
                className="text-3xl sm:text-4xl font-bold mb-4"
                style={{ fontFamily: "Space Grotesk, sans-serif" }}
              >
                Tech Stack
              </h2>

              <p className="text-base text-[#333333] leading-relaxed mb-8">
                Modern, proven tools—chosen for performance, maintainability,
                and scale.
              </p>

              {/* Tech Grid */}
              <div className="grid grid-cols-2 gap-3">
                {technologies.map((tech) => (
                  <div
                    key={tech}
                    className="flex items-center gap-2 px-4 py-3 bg-white rounded-xl border border-[#111111]/5"
                  >
                    <div className="w-2 h-2 rounded-full bg-[#D7FF3B] flex-shrink-0" />
                    <span className="text-sm font-medium">{tech}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Image */}
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-square max-w-md mx-auto">
                <img
                  src="/tech_laptop.jpg"
                  alt="Tech Stack"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -bottom-4 -left-4 w-16 h-16 rounded-full bg-[#D7FF3B] -z-10 hidden lg:block" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechStackSection;
