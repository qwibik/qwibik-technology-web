'use client';

const technologies = [
  { category: "Cloud Platforms", items: ["AWS", "Google Cloud", "Azure"] },
  { category: "Frameworks", items: ["React", "Node.js", "TypeScript", "Next.js"] },
  { category: "Infrastructure", items: ["Kubernetes", "Docker", "Terraform"] },
  { category: "Security", items: ["SSL/TLS", "OAuth 2.0", "SAML"] },
];

const TechStack = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Built with Modern Technology
          </h2>
          <p className="text-lg text-gray-600">
            We leverage industry-leading tools and platforms to deliver secure, scalable, and future-proof solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {technologies.map((tech, index) => (
            <div key={index} className="bg-white rounded-lg p-8 border border-gray-200">
              <h3 className="text-lg font-bold text-gray-900 mb-4">{tech.category}</h3>
              <div className="flex flex-wrap gap-3">
                {tech.items.map((item, itemIndex) => (
                  <span key={itemIndex} className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
