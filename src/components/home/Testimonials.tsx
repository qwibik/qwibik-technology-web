'use client';

import React from 'react';

const testimonials = [
  {
    quote: "Qwibik transformed our payment processing platform. They delivered a scalable solution that supports millions of transactions daily with unprecedented reliability.",
    author: "Sarah Chen",
    role: "Chief Technology Officer",
    company: "FinTech Innovations"
  },
  {
    quote: "The team at Qwibik doesn't just code—they architect solutions. Their strategic approach to cloud infrastructure saved us 40% on operational costs.",
    author: "Marcus Johnson",
    role: "VP of Engineering",
    company: "Healthcare Systems Inc."
  },
  {
    quote: "Working with Qwibik was transformative. Their security-first approach and commitment to quality set them apart from other technology partners.",
    author: "Emma Rodriguez",
    role: "CEO",
    company: "Retail Dynamics"
  }
];

const Testimonials = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Trusted by Leaders</h2>
          <p className="text-lg text-gray-600">
            Hear from enterprise executives who've transformed their businesses with Qwibik's solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-gray-50 p-8 rounded-lg border border-gray-200 hover:shadow-lg transition-shadow duration-300">
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              
              <p className="text-gray-700 mb-6 italic leading-relaxed">"{testimonial.quote}"</p>
              
              <div>
                <p className="font-semibold text-gray-900">{testimonial.author}</p>
                <p className="text-sm text-gray-600">{testimonial.role}</p>
                <p className="text-sm text-blue-600 font-medium">{testimonial.company}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
