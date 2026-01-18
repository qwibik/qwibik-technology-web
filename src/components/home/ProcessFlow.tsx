'use client';

const steps = [
  {
    number: 1,
    title: "Discovery & Strategy",
    description: "We understand your business goals, technical requirements, and market landscape to create a winning strategy."
  },
  {
    number: 2,
    title: "Design & Architecture",
    description: "Our architects design scalable, secure systems tailored to your specific needs and future growth."
  },
  {
    number: 3,
    title: "Build & Integrate",
    description: "Using agile methodologies, we build robust solutions while maintaining seamless integration with your existing systems."
  },
  {
    number: 4,
    title: "Scale & Support",
    description: "We deploy, monitor, and support your platform as it scales, ensuring peak performance and reliability."
  }
];

const ProcessFlow = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">How We Work</h2>
          <p className="text-lg text-gray-600">
            A proven 4-step process designed to deliver exceptional results at every stage.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Card */}
              <div className="bg-white rounded-lg p-8 h-full shadow-md hover:shadow-lg transition-shadow duration-300">
                {/* Step number */}
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg mb-4">
                  {step.number}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>

              {/* Arrow connector (hidden on last item) */}
              {index < steps.length - 1 && (
                <div className="hidden md:flex absolute top-1/3 -right-3 transform translate-x-full">
                  <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M5 10a1 1 0 011.464 0L10 13.536l3.536-3.536A1 1 0 1114.464 11l-5 5a1 1 0 01-1.414 0l-5-5A1 1 0 015 10z" transform="rotate(-90)" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessFlow;
