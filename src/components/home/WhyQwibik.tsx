const reasons = [
  {
    title: "Speed",
    description: "Faster time to market through agile development and DevOps practices."
  },
  {
    title: "Scalability",
    description: "Architecting resilient systems that grow with your business."
  },
  {
    title: "Security",
    description: "Ensuring security and compliance from day one."
  },
  {
    title: "Global Delivery",
    description: "Leveraging a global talent pool to deliver excellence."
  }
];

const WhyQwibik = () => {
  return (
    <section className="bg-white py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Leading Teams Choose Qwibik</h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            We do more than build software. We architect resilient systems, optimize performance, and enable long-term growth through modern technology frameworks and strategic execution.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => (
            <div key={index} className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-lg border border-gray-200 hover:border-blue-300 transition-colors duration-300">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{reason.title}</h3>
              <p className="text-gray-600 leading-relaxed">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyQwibik;
