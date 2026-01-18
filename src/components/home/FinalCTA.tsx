import Link from 'next/link';

const FinalCTA = () => {
  return (
    <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
      <div className="container mx-auto px-4 py-24 text-center">
        <h2 className="text-5xl font-bold mb-4 leading-tight">
          Ready to Build or Scale Your Platform?
        </h2>
        <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-10">
          Talk to our experts and turn your technology vision into a reliable, scalable solution that drives measurable business outcomes.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/contact" className="bg-white text-blue-600 px-8 py-4 rounded-lg hover:bg-gray-100 font-bold text-lg transition-all duration-200 transform hover:scale-105 inline-block">
            Talk to an Expert
          </Link>
          <Link href="/contact?type=demo" className="bg-transparent text-white border-2 border-white px-8 py-4 rounded-lg hover:bg-blue-800 font-bold text-lg transition-all duration-200 transform hover:scale-105 inline-block">
            Schedule a Demo
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
