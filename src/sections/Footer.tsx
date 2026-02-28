import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: Github,
      href: 'https://github.com/DUKE21-BYTE',
      label: 'GitHub',
    },
    {
      icon: Linkedin,
      href: 'https://www.linkedin.com/search/results/all/?keywords=Dennis%20Kamau', // TODO: Add real LinkedIn URL
      label: 'LinkedIn',
    },
    {
      icon: Twitter,
      href: 'https://twitter.com/search?q=Dennis%20Kamau', // TODO: Add real Twitter URL
      label: 'Twitter',
    },
    {
      icon: Mail,
      href: 'mailto:dfundi12@gmail.com',
      label: 'Email',
    },
  ];

  return (
    <footer className="bg-[#111111] text-white py-10">
      <div className="w-full px-4 sm:px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Logo */}
            <div
              className="text-2xl font-bold"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              DK<span className="text-[#D7FF3B]">.</span>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#D7FF3B] hover:text-[#111111] transition-all duration-200"
                >
                  <link.icon className="w-4 h-4" />
                </a>
              ))}
            </div>

            {/* Copyright */}
            <p className="text-sm text-white/50">
              © {currentYear} Dennis Kamau. Built with care in Kenya.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
