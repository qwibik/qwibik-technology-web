import Link from 'next/link';

const HeroSection = () => {
  return (
    <section className="relative w-full min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 overflow-hidden">
      {/* Decorative gradient blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      
      {/* Transparent pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="1200" height="600" fill="url(#grid)" />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10 h-full flex flex-col justify-center pt-32 pb-32">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-6xl font-bold leading-tight text-gray-900 mb-6 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-600 to-purple-600">
            Building Scalable Digital Systems for Global Businesses
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-10 leading-relaxed">
            Qwibik Technologies designs, builds, and scales secure software platforms for enterprises, fintechs, and high-growth organizations worldwide.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-lg hover:shadow-xl hover:from-blue-700 hover:to-blue-800 text-lg font-semibold transition-all duration-200 transform hover:scale-105 inline-block">
              Request a Consultation
            </Link>
            <Link href="/case-studies" className="bg-white text-blue-600 px-8 py-4 rounded-lg border-2 border-blue-600 hover:bg-blue-50 shadow-lg text-lg font-semibold transition-all duration-200 transform hover:scale-105 inline-block">
              View Case Studies
            </Link>
          </div>
        </div>
        
        {/* Modern tech visual with gradient background */}
        <div className="mt-16 max-w-4xl mx-auto">
          <div className="relative bg-gradient-to-br from-blue-50 via-blue-100 to-purple-50 rounded-2xl p-12 border border-blue-200 shadow-xl overflow-hidden">
            {/* Nested gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-purple-100/30 to-transparent rounded-2xl"></div>
            
            {/* Decorative circles with transparency */}
            <div className="absolute top-10 right-10 w-40 h-40 bg-blue-300 rounded-full opacity-10 blur-2xl"></div>
            <div className="absolute -bottom-10 left-10 w-48 h-48 bg-purple-300 rounded-full opacity-10 blur-2xl"></div>
            
            <svg className="w-full h-64 text-blue-300 relative z-10" viewBox="0 0 400 300" fill="none">
              {/* System architecture illustration */}
              <defs>
                <linearGradient id="circleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.8" />
                </linearGradient>
              </defs>
              <circle cx="200" cy="150" r="80" stroke="url(#circleGradient)" strokeWidth="2" fill="none" opacity="0.6" />
              <circle cx="100" cy="100" r="40" stroke="currentColor" strokeWidth="2" opacity="0.5" />
              <circle cx="300" cy="100" r="40" stroke="currentColor" strokeWidth="2" opacity="0.5" />
              <circle cx="100" cy="200" r="40" stroke="currentColor" strokeWidth="2" opacity="0.5" />
              <circle cx="300" cy="200" r="40" stroke="currentColor" strokeWidth="2" opacity="0.5" />
              <line x1="140" y1="130" x2="180" y2="150" stroke="currentColor" strokeWidth="2" opacity="0.6" />
              <line x1="260" y1="150" x2="300" y2="130" stroke="currentColor" strokeWidth="2" opacity="0.6" />
              <line x1="180" y1="150" x2="140" y2="170" stroke="currentColor" strokeWidth="2" opacity="0.6" />
              <line x1="260" y1="150" x2="300" y2="170" stroke="currentColor" strokeWidth="2" opacity="0.6" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
