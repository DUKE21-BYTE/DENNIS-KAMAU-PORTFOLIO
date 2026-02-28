import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "What's your typical timeline?",
    answer:
      'Landing pages: 3–7 days. Web apps: 2–6 weeks depending on scope. I always provide clear milestones before starting.',
  },
  {
    question: 'Do you work with international clients?',
    answer:
      'Yes. I work async and keep communication clear across time zones. Regular updates via email or your preferred platform.',
  },
  {
    question: 'Can you maintain the project after launch?',
    answer:
      'Absolutely. I offer support retainers and iterative improvements to keep your product evolving.',
  },
  {
    question: 'What do you need to get started?',
    answer:
      "A brief, your goals, and any references. We'll agree on scope and milestones before any code is written.",
  },
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="section-light">
      <div className="w-full px-4 sm:px-6 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
            {/* Left: Header */}
            <div>
              <p className="text-sm font-medium text-[#333333] mb-2 tracking-wide uppercase">
                Common Questions
              </p>
              <h2
                className="text-3xl sm:text-4xl font-bold mb-3"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                FAQ
              </h2>
              <p className="text-base text-[#333333] leading-relaxed">
                Have something else in mind? Let's talk.
              </p>
            </div>

            {/* Right: Accordion */}
            <div className="space-y-3">
              {faqs.map((faq, index) => (
                <div
                  key={faq.question}
                  className="bg-white rounded-xl border border-[#111111]/5 overflow-hidden"
                >
                  <button
                    onClick={() => toggleItem(index)}
                    className="w-full flex items-center justify-between p-4 text-left"
                  >
                    <span
                      className="font-medium text-sm pr-4"
                      style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                    >
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 flex-shrink-0 text-[#333333] transition-transform duration-200 ${
                        openIndex === index ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-200 ${
                      openIndex === index ? 'max-h-32' : 'max-h-0'
                    }`}
                  >
                    <p className="px-4 pb-4 text-sm text-[#333333] leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
