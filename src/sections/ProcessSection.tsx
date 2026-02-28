import { Search, PenTool, Code, Rocket, ArrowRight } from 'lucide-react';

const steps = [
  {
    icon: Search,
    title: 'Discover',
    description: 'Understand the problem, the user, and the constraints.',
  },
  {
    icon: PenTool,
    title: 'Design',
    description: 'Wireframes, clean UI, and a clear content plan.',
  },
  {
    icon: Code,
    title: 'Develop',
    description: 'Build with performance, accessibility, and scalability.',
  },
  {
    icon: Rocket,
    title: 'Deliver',
    description: 'Test, deploy, and support—without handoff headaches.',
  },
];

const ProcessSection = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="process" className="section-light">
      <div className="w-full px-4 sm:px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Left: Content */}
            <div>
              <p className="text-sm font-medium text-[#333333] mb-2 tracking-wide uppercase">
                How I Work
              </p>
              <h2
                className="text-3xl sm:text-4xl font-bold mb-8"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                Process
              </h2>

              {/* Steps */}
              <div className="space-y-5">
                {steps.map((step, index) => (
                  <div key={step.title} className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#D7FF3B] flex items-center justify-center flex-shrink-0">
                      <step.icon className="w-4 h-4 text-[#111111]" />
                    </div>
                    <div>
                      <h3
                        className="text-base font-semibold mb-1"
                        style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                      >
                        {index + 1}. {step.title}
                      </h3>
                      <p className="text-sm text-[#333333] leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <button
                onClick={scrollToContact}
                className="inline-flex items-center gap-2 mt-8 text-sm font-medium text-[#111111] hover:text-[#333333] transition-colors group"
              >
                Start a project
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Right: Image */}
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-square max-w-md mx-auto">
                <img
                  src="/process_workspace.jpg"
                  alt="Development Process"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full bg-[#D7FF3B] -z-10 hidden lg:block" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
