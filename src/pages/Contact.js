import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent('ShowmanChef - Contact Inquiry');
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
    window.open(`mailto:info@showmanchef.com?subject=${subject}&body=${body}`);
  };

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    const message = encodeURIComponent(`Hello! I'm interested in your showman-chef experience.\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage: ${formData.message}`);
    window.open(`https://wa.me/1234567890?text=${message}`);
  };

  const contactInfo = [
    {
      icon: "📧",
      title: "Email",
      value: "info@showmanchef.com",
      link: "mailto:info@showmanchef.com",
      description: "Send us a detailed message about your inquiry"
    },
    {
      icon: "📱",
      title: "WhatsApp",
      value: "+1 (555) 123-4567",
      link: "https://wa.me/1234567890",
      description: "Quick chat for immediate assistance"
    },
    {
      icon: "📸",
      title: "Instagram",
      value: "@showmanchef",
      link: "https://instagram.com/showmanchef",
      description: "Follow us for behind-the-scenes content"
    },
    {
      icon: "📞",
      title: "Phone",
      value: "+1 (555) 123-4567",
      link: "tel:+15551234567",
      description: "Call us for reservations and inquiries"
    }
  ];

  const businessHours = [
    { day: "Monday - Thursday", hours: "5:00 PM - 10:00 PM" },
    { day: "Friday - Saturday", hours: "5:00 PM - 11:00 PM" },
    { day: "Sunday", hours: "5:00 PM - 9:00 PM" }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-orange-500 to-red-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">
            Get in{' '}
            <span className="bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
              Touch
            </span>
          </h1>
          <p className="text-xl lg:text-2xl text-orange-100 max-w-3xl mx-auto">
            Ready to experience the ultimate culinary show? Contact us to book your table or ask any questions.
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Connect With Us
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Choose your preferred way to reach out. We're here to make your dining experience extraordinary.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((contact, index) => (
              <div
                key={index}
                className="group bg-gray-50 rounded-2xl p-6 text-center hover:bg-gradient-to-br hover:from-orange-50 hover:to-red-50 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {contact.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {contact.title}
                </h3>
                <a
                  href={contact.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-orange-600 hover:text-orange-700 font-semibold text-lg block mb-2 transition-colors duration-300"
                >
                  {contact.value}
                </a>
                <p className="text-gray-600 text-sm">
                  {contact.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form and Location */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-2xl p-8 shadow-xl">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Send Us a Message
              </h2>
              <p className="text-gray-600 mb-8">
                Tell us about your special occasion or ask any questions about our showman-chef experience.
              </p>

              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300"
                    placeholder="Enter your email address"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300 resize-none"
                    placeholder="Tell us about your inquiry or special request..."
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    type="submit"
                    onClick={handleEmailSubmit}
                    className="flex-1 bg-gradient-to-r from-orange-500 to-red-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-orange-600 hover:to-red-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
                  >
                    📧 Send Email
                  </button>
                  <button
                    type="button"
                    onClick={handleWhatsAppSubmit}
                    className="flex-1 bg-green-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-green-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
                  >
                    📱 WhatsApp Chat
                  </button>
                </div>
              </form>
            </div>

            {/* Location and Hours */}
            <div className="space-y-8">
              {/* Location */}
              <div className="bg-white rounded-2xl p-8 shadow-xl">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  📍 Our Location
                </h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">ShowmanChef Restaurant</h4>
                    <p className="text-gray-600">
                      123 Culinary Avenue<br />
                      Downtown District<br />
                      City, State 12345
                    </p>
                  </div>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-gradient-to-r from-orange-500 to-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-red-700 transition-all duration-300 transform hover:scale-105"
                  >
                    🗺️ Get Directions
                  </a>
                </div>
              </div>

              {/* Business Hours */}
              <div className="bg-white rounded-2xl p-8 shadow-xl">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  🕒 Business Hours
                </h3>
                <div className="space-y-3">
                  {businessHours.map((schedule, index) => (
                    <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
                      <span className="font-semibold text-gray-900">{schedule.day}</span>
                      <span className="text-gray-600">{schedule.hours}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-4 bg-orange-50 rounded-lg">
                  <p className="text-sm text-orange-800">
                    <strong>Note:</strong> Reservations are highly recommended, especially for weekend shows.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Quick answers to common questions about our showman-chef experience.
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-gray-50 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                How far in advance should I book?
              </h3>
              <p className="text-gray-600">
                We recommend booking at least 2-3 weeks in advance, especially for weekend shows and special occasions. Popular time slots fill up quickly!
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Can I request a specific show or presentation?
              </h3>
              <p className="text-gray-600">
                Absolutely! Our chef can customize the show based on your preferences. Just let us know when booking or contact us directly to discuss your special requests.
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Is there a dress code?
              </h3>
              <p className="text-gray-600">
                We recommend smart casual attire. While we want you to be comfortable, this is a special dining experience that deserves a bit of dressing up!
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Can you accommodate dietary restrictions?
              </h3>
              <p className="text-gray-600">
                Yes! Our chef can adapt the show and menu to accommodate various dietary needs. Please let us know about any restrictions when making your reservation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-red-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Book Your Show?
          </h2>
          <p className="text-xl text-orange-100 mb-8">
            Don't wait! Our most popular time slots are filling up fast. 
            Contact us now to secure your spot for the ultimate culinary performance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="https://wa.me/1234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 hover:bg-green-700 transform hover:scale-105 shadow-lg"
            >
              📱 WhatsApp Now
            </a>
            <a
              href="tel:+15551234567"
              className="bg-white text-orange-600 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 hover:bg-gray-100 transform hover:scale-105 shadow-lg"
            >
              📞 Call Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
