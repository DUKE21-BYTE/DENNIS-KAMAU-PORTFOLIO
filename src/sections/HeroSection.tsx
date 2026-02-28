import { ArrowRight, Briefcase } from 'lucide-react';

const HeroSection = () => {
  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen bg-[#F4F4F2] flex items-center pt-20 pb-12">
      <div className="w-full px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center max-w-7xl mx-auto">
          {/* Left: Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-[4/5] max-w-md mx-auto lg:mx-0">
              <img
                src="/profile.png"
                alt="Dennis Kamau - Web Developer"
                className="w-full h-full object-cover"
                loading="eager"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full bg-[#D7FF3B] -z-10 hidden lg:block" />
            <div className="absolute -bottom-4 -left-4 w-12 h-12 rounded-full bg-[#111111] -z-10 hidden lg:block" />
          </div>

          {/* Right: Content */}
          <div className="order-1 lg:order-2 text-center lg:text-left">
            <p className="text-sm font-medium text-[#333333] mb-3 tracking-wide uppercase">
              Based in Kenya · Available Worldwide
            </p>

            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight mb-5"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              Web Developer
              <br />
              <span className="text-[#333333]">&</span> Systems Builder
            </h1>

            <p className="text-base sm:text-lg text-[#333333] max-w-md mx-auto lg:mx-0 mb-8 leading-relaxed">
              Crafting scalable digital solutions for real businesses—clean code,
              clear UX, and reliable systems.
            </p>

            <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
              <button onClick={scrollToProjects} className="btn-primary">
                View Projects
                <ArrowRight className="w-4 h-4" />
              </button>
              <button onClick={scrollToContact} className="btn-secondary">
                <Briefcase className="w-4 h-4" />
                Hire Me
              </button>
            </div>

            {/* Stats */}
            <div className="flex gap-8 mt-10 justify-center lg:justify-start">
              <div>
                <p className="text-3xl font-bold" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>50+</p>
                <p className="text-sm text-[#333333]">Projects Built</p>
              </div>
              <div>
                <p className="text-3xl font-bold" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>3+</p>
                <p className="text-sm text-[#333333]">Years Experience</p>
              </div>
              <div>
                <p className="text-3xl font-bold" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>100%</p>
                <p className="text-sm text-[#333333]">Client Satisfaction</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
