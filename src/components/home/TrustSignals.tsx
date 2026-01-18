const TrustSignals = () => {
  const clients = ["Enterprise Client A", "Enterprise Client B", "Enterprise Client C", "Enterprise Client D", "Enterprise Client E"];
  const certifications = ["ISO 27001", "SOC 2 Type II", "GDPR Compliant"];

  return (
    <section className="bg-gradient-to-b from-white to-gray-50 py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">Trusted by Teams Across Multiple Industries</h2>
        <p className="text-center text-gray-600 mb-12 text-lg">Enterprise organizations rely on Qwibik to power mission-critical systems and drive digital transformation.</p>
        
        <div className="bg-white rounded-lg p-12 mb-16 border border-gray-200">
          <div className="flex justify-center flex-wrap gap-8 items-center">
            {clients.map((client, index) => (
              <div key={index} className="text-gray-600 font-semibold text-center min-w-max">
                {client}
              </div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">Security & Compliance Badges</h3>
          <div className="flex justify-center flex-wrap gap-6 items-center">
            {certifications.map((cert, index) => (
              <div key={index} className="bg-blue-50 border border-blue-200 px-6 py-3 rounded-lg text-gray-900 font-semibold">
                ✓ {cert}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSignals;
