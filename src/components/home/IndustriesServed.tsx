const industries = [
  { name: "Fintech", icon: "💰" },
  { name: "Healthcare", icon: "⚕️" },
  { name: "Logistics", icon: "🚚" },
  { name: "Retail", icon: "🛒" },
  { name: "Public Sector", icon: "🏛️" }
];

const IndustriesServed = () => {
  return (
    <section className="bg-gray-50 py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Industry Expertise</h2>
          <p className="text-lg text-gray-600">
            Solutions tailored to your industry's regulatory and operational needs. We bring deep expertise across sectors.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {industries.map((industry, index) => (
            <div key={index} className="flex flex-col items-center p-8 bg-white rounded-lg border border-gray-200 hover:shadow-lg transition-all duration-300 cursor-pointer group">
              <div className="text-5xl mb-3 group-hover:scale-110 transition-transform duration-300">{industry.icon}</div>
              <h3 className="text-lg font-semibold text-gray-900 text-center">{industry.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndustriesServed;
