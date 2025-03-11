import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const ContactUs = () => {
  return (
    <div className="bg-blue-100 min-h-screen pt-20">
      <Navbar />
      
      <div className="px-6 sm:px-12 lg:px-24 py-12">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900">Contact Us</h1>
          <p className="text-gray-600 mt-3 text-lg">
            Have questions or feedback? Reach out to us and we’ll get back to you soon.
          </p>
        </div>

        {/* Contact Form */}
        <div className="mt-12 max-w-2xl mx-auto bg-white shadow-lg rounded-2xl p-8">
          <h2 className="text-2xl font-semibold text-gray-900 text-center">Get in Touch</h2>
          
          <form className="mt-6 space-y-4">
            <div>
              <label className="block text-gray-700 font-medium">Full Name</label>
              <input type="text" className="w-full mt-1 p-3 border rounded-lg focus:ring focus:ring-blue-300" placeholder="Your Name" />
            </div>

            <div>
              <label className="block text-gray-700 font-medium">Email Address</label>
              <input type="email" className="w-full mt-1 p-3 border rounded-lg focus:ring focus:ring-blue-300" placeholder="your@example.com" />
            </div>

            <div>
              <label className="block text-gray-700 font-medium">Message</label>
              <textarea rows="4" className="w-full mt-1 p-3 border rounded-lg focus:ring focus:ring-blue-300" placeholder="Type your message here..."></textarea>
            </div>

            <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
              Send Message
            </button>
          </form>
        </div>

        {/* Contact Info Section */}
        <div className="mt-16 text-center">
          <h2 className="text-3xl font-semibold text-gray-900">Our Contact Details</h2>
          <p className="text-gray-600 mt-3">Feel free to reach us at:</p>

          <div className="mt-6 grid md:grid-cols-2 gap-8 text-gray-800">
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <h3 className="text-xl font-semibold">📍 Our Address</h3>
              <p className="mt-2 text-gray-600">Hyderabad, India</p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <h3 className="text-xl font-semibold">✉️ Email Us</h3>
              <p className="mt-2 text-gray-600">support@wanderlust.com</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ContactUs;
