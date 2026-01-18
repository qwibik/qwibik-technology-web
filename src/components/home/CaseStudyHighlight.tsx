import Link from 'next/link';

const CaseStudyHighlight = () => {
  return (
    <section className="bg-white py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Case Study Highlight</h2>
          <p className="text-lg text-gray-600">See how we helped a leading fintech platform scale to millions of daily transactions.</p>
        </div>
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-12 rounded-xl shadow-lg max-w-4xl mx-auto border border-blue-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div>
              <div className="inline-block bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold mb-4">1</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">The Challenge</h3>
              <p className="text-gray-700">A leading fintech company needed to scale their payment processing platform to handle a 10x increase in transaction volume without compromising reliability.</p>
            </div>
            <div>
              <div className="inline-block bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold mb-4">2</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">The Solution</h3>
              <p className="text-gray-700">Qwibik re-architected the platform using a cloud-native, microservices-based approach with distributed caching and advanced monitoring for enhanced scalability and resilience.</p>
            </div>
            <div>
              <div className="inline-block bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold mb-4">3</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">The Result</h3>
              <p className="text-gray-700">Achieved a 50% reduction in infrastructure costs, 99.99% uptime SLA, and supported 10x transaction growth—delivering $2M+ annual savings.</p>
            </div>
          </div>
          <div className="text-center border-t border-blue-300 pt-8">
            <Link href="/case-studies" className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 font-semibold transition-colors duration-200">
              View Full Case Study
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudyHighlight;
