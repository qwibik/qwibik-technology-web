const ContactPage = () => {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-xl mx-auto text-center">
        <h1 className="text-4xl font-bold mb-4">Let’s Talk</h1>
        <p className="text-xl text-gray-600 mb-8">
          Whether you’re exploring a new idea or scaling an existing system, our team is ready to help.
        </p>
        <div className="mt-8 space-x-4">
          <a href="#" className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 text-lg">
            Request a Consultation
          </a>
          <a href="#" className="bg-gray-700 text-white px-6 py-3 rounded-md hover:bg-gray-800 text-lg">
            Contact Sales
          </a>
        </div>
      </div>

      <div className="max-w-2xl mx-auto mt-16">
        <form className="bg-white shadow-md rounded-lg p-8">
          <div className="mb-4">
            <label htmlFor="name" className="block text-gray-700 font-bold mb-2">Name</label>
            <input type="text" id="name" className="w-full px-3 py-2 border rounded-md" />
          </div>
          <div className="mb-4">
            <label htmlFor="email" className="block text-gray-700 font-bold mb-2">Email</label>
            <input type="email" id="email" className="w-full px-3 py-2 border rounded-md" />
          </div>
          <div className="mb-4">
            <label htmlFor="message" className="block text-gray-700 font-bold mb-2">Message</label>
            <textarea id="message" rows={5} className="w-full px-3 py-2 border rounded-md"></textarea>
          </div>
          <div className="text-center">
            <button type="submit" className="bg-blue-600 text-white px-8 py-3 rounded-md hover:bg-blue-700 font-bold">
              Send Message
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ContactPage;
