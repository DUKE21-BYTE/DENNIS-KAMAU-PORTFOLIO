import { BookOpen, ArrowRight, Clock } from 'lucide-react';

const articles = [
  {
    title: 'How I Built My First Responsive Website',
    description:
      'Lessons learned about media queries, flexbox, and mobile-first design thinking. From fixed pixels to relative units.',
    tag: 'Web Development',
    readTime: '3 min read',
    link: '/article-responsive-web.html',
  },
  {
    title: 'Mastering Git & GitHub',
    description:
      "Why version control is a lifesaver for student developers and teams. Branches, commits, and merge conflicts explained.",
    tag: 'Version Control',
    readTime: '3 min read',
    link: '/article-git-mastery.html',
  },
  {
    title: 'My Journey into Web Security Basics',
    description:
      'Understanding common vulnerabilities like XSS and SQL Injection as a developer. Security-first mindset.',
    tag: 'Cybersecurity',
    readTime: '4 min read',
    link: '/article-cybersecurity.html',
  },
];

const LearningSection = () => {
  return (
    <section id="learning" className="section-light">
      <div className="w-full px-4 sm:px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-12 text-center">
            <p className="text-sm font-medium text-[#333333] mb-2 tracking-wide uppercase">
              Blog & Insights
            </p>
            <h2
              className="text-3xl sm:text-4xl font-bold mb-3"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              Learning Journey
            </h2>
            <p className="text-base text-[#333333] max-w-md mx-auto">
              Thoughts, lessons, and discoveries from my development journey.
            </p>
          </div>

          {/* Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {articles.map((article) => (
              <a
                key={article.title}
                href={article.link}
                className="card group block"
              >
                <div className="w-10 h-10 rounded-full bg-[#D7FF3B] flex items-center justify-center mb-4">
                  <BookOpen className="w-4 h-4 text-[#111111]" />
                </div>

                <span className="inline-block text-xs font-medium px-2.5 py-1 rounded-full bg-[#F4F4F2] text-[#333333] mb-3">
                  {article.tag}
                </span>

                <h3
                  className="text-lg font-semibold mb-2 group-hover:text-[#333333] transition-colors"
                  style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                >
                  {article.title}
                </h3>

                <p className="text-sm text-[#333333] leading-relaxed mb-4">
                  {article.description}
                </p>

                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#333333]">
                    <Clock className="w-3.5 h-3.5" />
                    {article.readTime}
                  </span>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-[#111111] group-hover:text-[#333333] transition-colors">
                    Read
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LearningSection;
