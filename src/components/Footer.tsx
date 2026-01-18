const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h2 className="text-2xl font-bold mb-4">Qwibik Technologies</h2>
            <p className="text-gray-400 leading-relaxed">Designing, building, and scaling secure software platforms for enterprises, fintechs, and high-growth organizations worldwide.</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Solutions</h3>
            <ul className="space-y-3">
              <li><a href="/solutions/custom-software" className="text-gray-400 hover:text-white transition-colors">Custom Software</a></li>
              <li><a href="/solutions/cloud-infrastructure" className="text-gray-400 hover:text-white transition-colors">Cloud Infrastructure</a></li>
              <li><a href="/solutions/ai-ml" className="text-gray-400 hover:text-white transition-colors">AI & Data</a></li>
              <li><a href="/solutions/fintech-platforms" className="text-gray-400 hover:text-white transition-colors">Fintech Platforms</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Company</h3>
            <ul className="space-y-3">
              <li><a href="/about" className="text-gray-400 hover:text-white transition-colors">About Us</a></li>
              <li><a href="/case-studies" className="text-gray-400 hover:text-white transition-colors">Case Studies</a></li>
              <li><a href="/careers" className="text-gray-400 hover:text-white transition-colors">Careers</a></li>
              <li><a href="/blog" className="text-gray-400 hover:text-white transition-colors">Blog</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Legal & Contact</h3>
            <ul className="space-y-3">
              <li><a href="/contact" className="text-gray-400 hover:text-white transition-colors">Contact</a></li>
              <li><a href="/privacy" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="/terms" className="text-gray-400 hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Qwibik Technologies. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
