import { useState } from "react";
import { InboxIcon, PhoneIcon, MapPinIcon } from "@heroicons/react/24/outline";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log("Form submitted:", formData);
  };

  return (
    <div className="container mx-auto p-8">
      <h2 className="text-5xl font-extrabold mb-12 text-center">Contact Us</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Contact Form */}
        <div className="bg-white p-8 rounded-lg shadow-lg">
          <h3 className="text-3xl font-semibold mb-6">Get in Touch</h3>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                className="block text-lg font-medium text-gray-700 mb-2"
                htmlFor="name"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label
                className="block text-lg font-medium text-gray-700 mb-2"
                htmlFor="email"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label
                className="block text-lg font-medium text-gray-700 mb-2"
                htmlFor="message"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-pink-600 text-white text-lg font-semibold py-3 rounded-lg hover:from-blue-700 hover:to-pink-700 focus:outline-none focus:ring-4 focus:ring-blue-300"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Contact Information */}
        <div className="flex flex-col justify-center space-y-8">
          <div className="flex items-center space-x-4">
            <InboxIcon className="h-8 w-8 text-blue-600" />
            <div>
              <h4 className="text-2xl font-bold">Email Us</h4>
              <p className="text-lg text-gray-600">contact@linklab.com</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <PhoneIcon className="h-8 w-8 text-blue-600" />
            <div>
              <h4 className="text-2xl font-bold">Call Us</h4>
              <p className="text-lg text-gray-600">+1 (234) 567-890</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <MapPinIcon className="h-8 w-8 text-blue-600" />
            <div>
              <h4 className="text-2xl font-bold">Visit Us</h4>
              <p className="text-lg text-gray-600">
                123 Link Lab St, Innovation City, Sri Lanka
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <div className="mt-16">
        <h3 className="text-3xl font-semibold mb-4 text-center">
          Our Location
        </h3>
        <div className="w-full h-64 rounded-lg overflow-hidden shadow-lg">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.8354345093744!2d144.95373631531895!3d-37.8162797424088!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad65d43fbbd1aeb%3A0xbbf1c60d6c1f20f4!2sVictoria%20St%2C%20Melbourne%20VIC%203009%2C%20Australia!5e0!3m2!1sen!2sus!4v1611134737224!5m2!1sen!2sus"
            width="100%"
            height="100%"
            frameBorder="0"
            allowFullScreen={false}
            aria-hidden="false"
            tabIndex={0}
          />
        </div>
      </div>
    </div>
  );
};

export default Contact;
