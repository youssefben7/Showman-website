import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
  const chefStats = [
    { number: "15+", label: "Years Experience" },
    { number: "1000+", label: "Shows Performed" },
    { number: "50+", label: "Awards Won" },
    { number: "100%", label: "Customer Satisfaction" }
  ];

  const achievements = [
    {
      icon: "🏆",
      title: "Culinary Excellence Award",
      description: "Recognized for outstanding culinary performance and innovation"
    },
    {
      icon: "🔥",
      title: "Flame Master Certification",
      description: "Certified expert in theatrical flame cooking techniques"
    },
    {
      icon: "🎭",
      title: "Performance Artist",
      description: "Awarded for combining culinary arts with entertainment"
    },
    {
      icon: "⭐",
      title: "5-Star Restaurant Rating",
      description: "Consistently maintaining the highest standards of excellence"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-orange-500 to-red-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">
            About{' '}
            <span className="bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
              ShowmanChef
            </span>
          </h1>
          <p className="text-xl lg:text-2xl text-orange-100 max-w-3xl mx-auto">
            Where culinary artistry meets theatrical performance to create unforgettable dining experiences.
          </p>
        </div>
      </section>

      {/* Chef Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Chef Image */}
            <div className="relative">
              <div className="relative z-10">
                <img
                  src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                  alt="Master Chef in action"
                  className="w-full h-96 lg:h-[500px] object-cover rounded-2xl shadow-2xl"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-full h-full bg-gradient-to-br from-orange-400 to-red-500 rounded-2xl -z-10"></div>
            </div>

            {/* Chef Story */}
            <div className="space-y-6">
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
                Meet Our{' '}
                <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                  Master Chef
                </span>
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed">
                With over 15 years of culinary expertise and a passion for creating extraordinary dining experiences, 
                our master chef has revolutionized the concept of fine dining by combining world-class cuisine with 
                spectacular theatrical performances.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Trained in some of the world's most prestigious culinary institutions and having worked in 
                Michelin-starred restaurants across Europe and Asia, our chef brings a unique blend of 
                traditional techniques and innovative showmanship to every dish.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                The philosophy is simple: every meal should be an event, every dish should tell a story, 
                and every guest should leave with memories that last a lifetime.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our Numbers Tell the Story
            </h2>
            <p className="text-xl text-gray-600">
              Years of dedication, thousands of satisfied guests, and countless unforgettable moments.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {chefStats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-semibold">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Awards & Recognition
            </h2>
            <p className="text-xl text-gray-600">
              Our commitment to excellence has been recognized by the culinary world's most prestigious institutions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl p-6 text-center hover:shadow-lg transition-shadow duration-300">
                <div className="text-4xl mb-4">{achievement.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {achievement.title}
                </h3>
                <p className="text-gray-600">
                  {achievement.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 to-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Our{' '}
              <span className="bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
                Philosophy
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl mb-4">🎭</div>
              <h3 className="text-xl font-bold mb-4">Culinary Theater</h3>
              <p className="text-gray-300">
                Every dish is a performance, every meal is an event. We believe that dining should be 
                an immersive experience that engages all your senses.
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">🔥</div>
              <h3 className="text-xl font-bold mb-4">Flame & Passion</h3>
              <p className="text-gray-300">
                Our signature flame presentations are more than just cooking techniques - they're 
                expressions of our passion for creating unforgettable moments.
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">⭐</div>
              <h3 className="text-xl font-bold mb-4">Excellence</h3>
              <p className="text-gray-300">
                We never compromise on quality. From the finest ingredients to the most spectacular 
                presentations, excellence is our standard.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-red-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Experience the Magic
          </h2>
          <p className="text-xl text-orange-100 mb-8">
            Ready to witness culinary artistry in action? Book your table and prepare for the show of a lifetime.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/booking"
              className="bg-white text-orange-600 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 hover:bg-gray-100 transform hover:scale-105 shadow-lg"
            >
              Book Your Experience
            </Link>
            <Link
              to="/menu"
              className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 hover:bg-white hover:text-orange-600 transform hover:scale-105"
            >
              View Our Menu
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
