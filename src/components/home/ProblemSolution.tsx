'use client';

const problems = [
  {
    title: "Systems That Don't Scale",
    description: "Legacy architecture can't handle growth, leading to performance bottlenecks and failed deployments."
  },
  {
    title: "Security and Compliance Risks",
    description: "Inadequate security measures expose sensitive data and create regulatory vulnerabilities."
  },
  {
    title: "Slow Product Delivery",
    description: "Manual processes and siloed teams extend time-to-market and reduce competitive advantage."
  },
  {
    title: "Fragmented Legacy Infrastructure",
    description: "Multiple disconnected systems increase costs, reduce efficiency, and complicate maintenance."
  }
];

const ProblemSolution = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Modern Businesses Face Complex Technology Challenges
          </h2>
          <p className="text-lg text-gray-600">
            Without the right partner, these challenges compound—delaying growth, increasing costs, and creating security risks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {problems.map((problem, index) => (
            <div key={index} className="bg-red-50 border-l-4 border-red-500 p-8 rounded-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-2">{problem.title}</h3>
              <p className="text-gray-600">{problem.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-12 text-center border border-blue-200">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Qwibik Solves These Challenges
          </h3>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            With scalable architecture, security-first engineering, and global delivery capabilities, we design solutions that grow with your business—delivered on time, within budget, and built to last.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProblemSolution;
