import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote:
      'Dennis is disciplined, reliable, and learns fast. His ability to understand requirements and deliver quality work is impressive.',
    author: 'Tech Mentor',
    role: 'Former Supervisor',
  },
  {
    quote:
      "He turned our menu into a real online presence—clean and fast. The website has helped us reach more customers than ever.",
    author: 'Jil Pork Place',
    role: 'Client',
  },
  {
    quote:
      'Strong eye for detail and always thinks about the user. His code is clean, well-structured, and easy to maintain.',
    author: 'Collaborator',
    role: 'Fellow Developer',
  },
];

const TestimonialsSection = () => {
  return (
    <section className="section-light">
      <div className="w-full px-4 sm:px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-12 text-center">
            <p className="text-sm font-medium text-[#333333] mb-2 tracking-wide uppercase">
              Testimonials
            </p>
            <h2
              className="text-3xl sm:text-4xl font-bold"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              What People Say
            </h2>
          </div>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {testimonials.map((testimonial) => (
              <div key={testimonial.author} className="card">
                <Quote className="w-8 h-8 text-[#D7FF3B] mb-4" />
                <p className="text-[#111111] text-sm leading-relaxed mb-5">
                  "{testimonial.quote}"
                </p>
                <div>
                  <p
                    className="font-semibold text-sm"
                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                  >
                    {testimonial.author}
                  </p>
                  <p className="text-xs text-[#333333]">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
