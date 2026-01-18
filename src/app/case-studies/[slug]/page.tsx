type Props = {
  params: { slug: string };
};

const CaseStudyPage = ({ params }: Props) => {
  const { slug } = params;

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-2">Case Study: {slug.replace(/-/g, ' ')}</h1>
        <p className="text-lg text-gray-500 mb-8">Client: Major Fintech Player</p>

        <div className="prose lg:prose-xl max-w-none">
          <h2 className="text-2xl font-bold mt-8 mb-4">Business Challenge</h2>
          <p>
            The client, a rapidly growing financial services company, was facing significant challenges with their legacy monolith payment platform. It was unable to handle the increasing transaction volume, leading to performance bottlenecks, frequent downtime, and slow feature development cycles.
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">Qwibik's Approach</h2>
          <p>
            Our team conducted a thorough analysis and proposed a strategic migration to a modern, cloud-native architecture on AWS. We adopted a microservices-based approach, breaking down the monolith into smaller, independently deployable services.
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">Technology Stack</h2>
          <ul className="list-disc list-inside">
            <li>React & Next.js for the frontend</li>
            <li>Node.js & TypeScript for microservices</li>
            <li>Kubernetes for container orchestration</li>
            <li>PostgreSQL for the database</li>
            <li>AWS for cloud infrastructure</li>
          </ul>

          <h2 className="text-2xl font-bold mt-8 mb-4">Results</h2>
          <ul className="list-disc list-inside">
            <li><strong>50% reduction</strong> in infrastructure costs.</li>
            <li><strong>99.99% uptime</strong> achieved.</li>
            <li><strong>4x faster</strong> development and deployment cycles.</li>
            <li>Enabled handling of <strong>10x transaction volume</strong>.</li>
          </ul>

          <blockquote className="mt-8 p-4 bg-gray-100 border-l-4 border-blue-500">
            <p className="text-xl italic">"Qwibik's expertise was instrumental in modernizing our platform. Their solution not only solved our scalability issues but also positioned us for future growth."</p>
            <cite className="mt-4 block font-semibold not-italic">CEO, Fintech Client</cite>
          </blockquote>
        </div>
      </div>
    </div>
  );
};

export default CaseStudyPage;
