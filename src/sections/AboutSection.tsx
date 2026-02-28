import { ArrowRight } from 'lucide-react';

const AboutSection = () => {
  const scrollToServices = () => {
    const element = document.getElementById('services');
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="about" className="section-light">
      <div className="w-full px-4 sm:px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Left: Content */}
            <div>
              <p className="text-sm font-medium text-[#333333] mb-3 tracking-wide uppercase">
                About Me
              </p>
              
              <h2
                className="text-3xl sm:text-4xl font-bold leading-tight mb-5"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                I don't just write code —
                <br />
                <span className="text-[#333333]">I solve business problems.</span>
              </h2>

              <p className="text-base text-[#333333] leading-relaxed mb-4">
                I'm Dennis Kamau, a developer focused on responsive websites, fintech
                prototypes, and business systems. From local brands to internal tools,
                I build with structure, clarity, and real-world usability in mind.
              </p>

              <p className="text-base text-[#333333] leading-relaxed mb-6">
                With over 50+ self-initiated projects and real-world client work, I
                specialize in creating practical, scalable digital solutions that
                actually work. I don't just write code — I solve business problems.
              </p>

              <button
                onClick={scrollToServices}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#111111] hover:text-[#333333] transition-colors group"
              >
                Explore services
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Right: Image */}
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-square max-w-md mx-auto">
                <img
                  src="/profile.png"
                  alt="Dennis Kamau"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -left-4 w-16 h-16 rounded-full bg-[#D7FF3B] -z-10 hidden lg:block" />
              <div className="absolute -bottom-4 -right-4 w-10 h-10 rounded-full bg-[#111111] -z-10 hidden lg:block" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
