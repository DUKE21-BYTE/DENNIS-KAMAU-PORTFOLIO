import { ExternalLink, Github, ArrowRight } from 'lucide-react';

const projects = [
  {
    name: 'Jil Pork Place',
    description:
      'Live restaurant website—menu, location, and brand presence. Established digital presence for a local business.',
    tags: ['Restaurant', 'Live Client', 'SEO'],
    liveUrl: 'https://jil-pork-place.vercel.app',
    githubUrl: 'https://github.com/DUKE21-BYTE/jil-pork-place-',
    gradient: 'from-orange-400 to-red-500',
  },
  {
    name: 'Pesa Flow',
    description:
      'Digital wallet evolution (v1–v3) with payment workflows and system logic development.',
    tags: ['Fintech', 'Wallet', 'TypeScript'],
    liveUrl: '',
    githubUrl: 'https://github.com/DUKE21-BYTE/pesa-flow-super-wallet-v3',
    gradient: 'from-green-400 to-emerald-600',
  },
  {
    name: 'WiFi Billing System V2',
    description:
      'ISP-style user management and billing logic for WiFi providers.',
    tags: ['Billing', 'Dashboard', 'System'],
    liveUrl: '',
    githubUrl: 'https://github.com/DUKE21-BYTE/WIFIBILLING-SYSTEM-V2',
    gradient: 'from-blue-400 to-indigo-600',
  },
  {
    name: 'DUKA POS',
    description:
      'Retail transaction tracking and point-of-sale concepts for small businesses.',
    tags: ['POS', 'Retail', 'Tracking'],
    liveUrl: '',
    githubUrl: 'https://github.com/DUKE21-BYTE/DUKA-POS',
    gradient: 'from-purple-400 to-violet-600',
  },
  {
    name: 'Kenya Emergency Numbers Hub',
    description:
      'Public utility platform centralizing critical emergency contact information.',
    tags: ['Utility', 'Public Service', 'React'],
    liveUrl: 'https://kenya-emergency-numbers-hub.vercel.app',
    githubUrl: 'https://github.com/DUKE21-BYTE/KENYA-EMERGENCY-NUMBERS-HUB',
    gradient: 'from-red-400 to-rose-600',
  },
  {
    name: 'Denwin Business Suite',
    description:
      'Multi-industry sites: Spa, Movers, Builders, Constructors, Therapeutic Services.',
    tags: ['Multi-Industry', 'Business', 'Portfolio'],
    liveUrl: 'https://denwin-movers-hub.vercel.app',
    githubUrl: 'https://github.com/DUKE21-BYTE/DENWIN-MOVERS-HUB',
    gradient: 'from-cyan-400 to-teal-600',
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="section-light">
      <div className="w-full px-4 sm:px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-12 text-center">
            <p className="text-sm font-medium text-[#333333] mb-2 tracking-wide uppercase">
              Selected Work
            </p>
            <h2
              className="text-3xl sm:text-4xl font-bold mb-3"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              Featured Projects
            </h2>
            <p className="text-base text-[#333333] max-w-lg mx-auto">
              A few builds that represent the range—client work, tools, and experiments.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
            {projects.map((project) => (
              <div key={project.name} className="card overflow-hidden p-0">
                {/* Image Area */}
                <div
                  className={`h-40 bg-gradient-to-br ${project.gradient} flex items-center justify-center`}
                >
                  <span
                    className="text-xl font-bold text-white/90"
                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                  >
                    {project.name}
                  </span>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3
                    className="text-lg font-semibold mb-2"
                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                  >
                    {project.name}
                  </h3>
                  <p className="text-sm text-[#333333] leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-medium px-2.5 py-1 rounded-full bg-[#F4F4F2] text-[#333333]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-4">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111111] hover:text-[#333333] transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                        View Site
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111111] hover:text-[#333333] transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      Code
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* View All Projects Link */}
          <div className="text-center">
            <a
              href="/projects.html"
              className="inline-flex items-center gap-2 btn-secondary"
            >
              View All Projects
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
