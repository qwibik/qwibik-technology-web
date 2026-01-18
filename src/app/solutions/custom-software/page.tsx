const CustomSoftwarePage = () => {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-4">Custom Software Development</h1>
        <p className="text-lg text-gray-600 mb-8">
          We design and develop custom software solutions tailored to complex business requirements, ensuring scalability, performance, and security from day one.
        </p>

        <h2 className="text-2xl font-bold mb-4">What We Deliver</h2>
        <ul className="list-disc list-inside text-gray-700 mb-8 space-y-2">
          <li>Web and mobile applications</li>
          <li>Enterprise-grade platforms</li>
          <li>API-first architectures</li>
          <li>Cloud-native systems</li>
        </ul>

        <h2 className="text-2xl font-bold mb-4">Business Impact</h2>
        <ul className="list-disc list-inside text-gray-700 space-y-2">
          <li>Reduced operational cost</li>
          <li>Faster time to market</li>
          <li>Improved system reliability</li>
        </ul>
      </div>
    </div>
  );
};

export default CustomSoftwarePage;
