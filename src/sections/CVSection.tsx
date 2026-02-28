import { FileText, Download, ExternalLink } from 'lucide-react';

const CVSection = () => {
  return (
    <section id="cv" className="section-light">
      <div className="w-full px-4 sm:px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Left: Content */}
            <div>
              <p className="text-sm font-medium text-[#333333] mb-2 tracking-wide uppercase">
                Resume
              </p>
              <h2
                className="text-3xl sm:text-4xl font-bold mb-4"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                Curriculum Vitae
              </h2>

              <p className="text-base text-[#333333] leading-relaxed mb-6">
                View my full professional background including education, technical
                skills, work experience, and projects. Available for download or
                viewing online.
              </p>

              {/* Quick Info */}
              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#D7FF3B]" />
                  <span className="text-sm">BSc Information Technology - Kirinyaga University</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#D7FF3B]" />
                  <span className="text-sm">Seeking Industrial Attachment (IT Support/Sysadmin)</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#D7FF3B]" />
                  <span className="text-sm">Hardware, Networking & Troubleshooting</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#D7FF3B]" />
                  <span className="text-sm">C, C++, JavaScript, TypeScript</span>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex flex-wrap gap-3">
                <a
                  href="/cv.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <FileText className="w-4 h-4" />
                  View CV
                </a>
                <a
                  href="/cv.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <Download className="w-4 h-4" />
                  Download PDF
                </a>
              </div>
            </div>

            {/* Right: Preview Card */}
            <div className="relative">
              <a
                href="/cv.html"
                target="_blank"
                rel="noopener noreferrer"
                className="block card p-0 overflow-hidden group"
              >
                <div className="bg-white p-6 border-b border-[#111111]/5">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3
                        className="text-xl font-bold mb-1"
                        style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                      >
                        Dennis Fundi Kamau
                      </h3>
                      <p className="text-sm text-[#333333]">IT Student | Web Developer</p>
                    </div>
                    <ExternalLink className="w-5 h-5 text-[#333333] group-hover:text-[#111111] transition-colors" />
                  </div>
                </div>
                <div className="p-6 bg-[#F8F8F8]">
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs font-semibold text-[#333333] uppercase tracking-wide mb-2">
                        Objective & Status
                      </p>
                      <p className="text-sm">Second Year IT Student seeking Industrial Attachment</p>
                      <p className="text-xs text-[#333333]">Kirinyaga University — Expected: Sept 2028</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#333333] uppercase tracking-wide mb-2">
                        IT Support & Technical Skills
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {['Hardware Maintenance', 'Networking', 'Troubleshooting', 'System Admin', 'C++', 'TS'].map((skill) => (
                          <span
                            key={skill}
                            className="text-xs px-2 py-1 rounded-full bg-white border border-[#111111]/10"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </a>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full bg-[#D7FF3B] -z-10 hidden lg:block" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CVSection;
