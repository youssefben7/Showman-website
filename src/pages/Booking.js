import React, { useState } from 'react';

const Booking = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    partySize: '',
    specialRequests: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Implement booking submission logic
    console.log('Booking submitted:', formData);
    alert('Thank you for your booking request! We will contact you shortly to confirm.');
  };

  const timeSlots = [
    '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM',
    '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM', '10:00 PM'
  ];

  const partySizes = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10+'];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-orange-500 to-red-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">
            Book Your{' '}
            <span className="bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
              Show Experience
            </span>
          </h1>
          <p className="text-xl lg:text-2xl text-orange-100 max-w-3xl mx-auto">
            Reserve your table for the ultimate culinary performance. Every booking is a promise of an unforgettable experience.
          </p>
        </div>
      </section>

      {/* Booking Form Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Booking Form */}
            <div className="bg-white rounded-2xl p-8 shadow-xl">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Reserve Your Table
              </h2>
              <p className="text-gray-600 mb-8">
                Fill out the form below to book your showman-chef experience. We'll confirm your reservation within 24 hours.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name *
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

                {/* Email */}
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

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300"
                    placeholder="Enter your phone number"
                  />
                </div>

                {/* Date and Time */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="date" className="block text-sm font-semibold text-gray-700 mb-2">
                      Date *
                    </label>
                    <input
                      type="date"
                      id="date"
                      name="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      required
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300"
                    />
                  </div>
                  <div>
                    <label htmlFor="time" className="block text-sm font-semibold text-gray-700 mb-2">
                      Time *
                    </label>
                    <select
                      id="time"
                      name="time"
                      value={formData.time}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300"
                    >
                      <option value="">Select a time</option>
                      {timeSlots.map((time) => (
                        <option key={time} value={time}>{time}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Party Size */}
                <div>
                  <label htmlFor="partySize" className="block text-sm font-semibold text-gray-700 mb-2">
                    Party Size *
                  </label>
                  <select
                    id="partySize"
                    name="partySize"
                    value={formData.partySize}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300"
                  >
                    <option value="">Select party size</option>
                    {partySizes.map((size) => (
                      <option key={size} value={size}>{size} {size === '1' ? 'person' : 'people'}</option>
                    ))}
                  </select>
                </div>

                {/* Special Requests */}
                <div>
                  <label htmlFor="specialRequests" className="block text-sm font-semibold text-gray-700 mb-2">
                    Special Requests
                  </label>
                  <textarea
                    id="specialRequests"
                    name="specialRequests"
                    value={formData.specialRequests}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300 resize-none"
                    placeholder="Any special requests, dietary restrictions, or occasion details..."
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-orange-500 to-red-600 text-white py-4 px-6 rounded-lg font-semibold hover:from-orange-600 hover:to-red-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  Book Your Experience
                </button>
              </form>
            </div>

            {/* Information Sidebar */}
            <div className="space-y-8">
              {/* Booking Info */}
              <div className="bg-white rounded-2xl p-8 shadow-xl">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  📅 Booking Information
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <span className="text-orange-500 text-xl">⏰</span>
                    <div>
                      <h4 className="font-semibold text-gray-900">Reservation Times</h4>
                      <p className="text-gray-600">5:00 PM - 10:00 PM (Last seating at 9:30 PM)</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <span className="text-orange-500 text-xl">📞</span>
                    <div>
                      <h4 className="font-semibold text-gray-900">Confirmation</h4>
                      <p className="text-gray-600">We'll confirm your booking within 24 hours</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <span className="text-orange-500 text-xl">💳</span>
                    <div>
                      <h4 className="font-semibold text-gray-900">Payment</h4>
                      <p className="text-gray-600">Payment required upon arrival</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <span className="text-orange-500 text-xl">🎭</span>
                    <div>
                      <h4 className="font-semibold text-gray-900">Show Duration</h4>
                      <p className="text-gray-600">Allow 2-3 hours for the complete experience</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Special Occasions */}
              <div className="bg-white rounded-2xl p-8 shadow-xl">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  🎉 Special Occasions
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <span className="text-orange-500">💕</span>
                    <span className="text-gray-700">Anniversaries</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-orange-500">🎂</span>
                    <span className="text-gray-700">Birthdays</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-orange-500">💍</span>
                    <span className="text-gray-700">Proposals</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-orange-500">🎊</span>
                    <span className="text-gray-700">Corporate Events</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-orange-500">👥</span>
                    <span className="text-gray-700">Group Celebrations</span>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mt-4">
                  Let us know in your special requests if you're celebrating something special!
                </p>
              </div>

              {/* Contact Info */}
              <div className="bg-gradient-to-r from-orange-500 to-red-600 rounded-2xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-6">
                  📞 Need Help?
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">📞</span>
                    <div>
                      <p className="font-semibold">Call Us</p>
                      <p>+1 (555) 123-4567</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">📱</span>
                    <div>
                      <p className="font-semibold">WhatsApp</p>
                      <p>Quick booking assistance</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">📧</span>
                    <div>
                      <p className="font-semibold">Email</p>
                      <p>bookings@showmanchef.com</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Everything you need to know about booking your showman-chef experience.
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-gray-50 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                How far in advance should I book?
              </h3>
              <p className="text-gray-600">
                We recommend booking at least 2-3 weeks in advance, especially for weekend shows and special occasions. 
                Popular time slots fill up quickly!
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                What is the cancellation policy?
              </h3>
              <p className="text-gray-600">
                Cancellations must be made at least 24 hours in advance. Late cancellations may incur a fee. 
                For special events, 48-hour notice is required.
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Can I request a specific show or presentation?
              </h3>
              <p className="text-gray-600">
                Absolutely! Our chef can customize the show based on your preferences. 
                Just let us know in your special requests when booking.
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Is there a dress code?
              </h3>
              <p className="text-gray-600">
                We recommend smart casual attire. While we want you to be comfortable, 
                this is a special dining experience that deserves a bit of dressing up!
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Booking;
