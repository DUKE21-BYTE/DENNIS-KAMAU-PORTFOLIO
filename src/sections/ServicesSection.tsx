import { Globe, LayoutDashboard, Wallet, Headphones } from 'lucide-react';

const services = [
  {
    icon: Globe,
    title: 'Business Website Development',
    description:
      'Responsive company sites, landing pages, and e-commerce-ready structures that convert visitors into customers.',
  },
  {
    icon: LayoutDashboard,
    title: 'Web Application Development',
    description:
      'Dashboards, business systems, POS concepts, and utility platforms built for scale.',
  },
  {
    icon: Wallet,
    title: 'Fintech & Payment Prototypes',
    description:
      'Digital wallet simulations, mobile money workflows, and billing systems.',
  },
  {
    icon: Headphones,
    title: 'IT Support & Consulting',
    description:
      'System setup, troubleshooting, and technical advisory for startups and small businesses.',
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="section-light">
      <div className="w-full px-4 sm:px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-12 text-center">
            <p className="text-sm font-medium text-[#333333] mb-2 tracking-wide uppercase">
              What I Offer
            </p>
            <h2
              className="text-3xl sm:text-4xl font-bold mb-3"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              Services
            </h2>
            <p className="text-base text-[#333333] max-w-md mx-auto">
              End-to-end support—from first page to full system.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {services.map((service) => (
              <div key={service.title} className="card">
                <div className="w-11 h-11 rounded-full bg-[#D7FF3B] flex items-center justify-center mb-4">
                  <service.icon className="w-5 h-5 text-[#111111]" />
                </div>
                <h3
                  className="text-lg font-semibold mb-2"
                  style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                >
                  {service.title}
                </h3>
                <p className="text-sm text-[#333333] leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
