import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const menuCategories = [
    { id: 'all', name: 'All Cuts', count: 12 },
    { id: 'premium', name: 'Premium Cuts', count: 4 },
    { id: 'signature', name: 'Signature Shows', count: 4 },
    { id: 'specialty', name: 'Specialty Cuts', count: 4 }
  ];

  const menuItems = [
    {
      id: 1,
      name: "Tomahawk Steak",
      category: "premium",
      description: "A spectacular 32oz bone-in ribeye with dramatic presentation. Our showman chef will carve this masterpiece tableside with flaming theatrics.",
      price: "$89",
      image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      features: ["32oz Bone-in", "Tableside Carving", "Flame Show", "Premium Grade"],
      showTime: "25 min"
    },
    {
      id: 2,
      name: "T-Bone Steak",
      category: "signature",
      description: "Classic T-bone featuring both tenderloin and strip steak. Served with our signature flambé presentation and interactive cooking demonstration.",
      price: "$65",
      image: "https://images.unsplash.com/photo-1558030006-450675393462?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      features: ["Tenderloin + Strip", "Flambé Show", "Interactive Demo", "Classic Cut"],
      showTime: "20 min"
    },
    {
      id: 3,
      name: "Ribeye Steak",
      category: "premium",
      description: "Marbled perfection with intense flavor. Our chef will sear this beauty with dramatic flame presentation and finish with aromatic herbs.",
      price: "$75",
      image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      features: ["Well Marbled", "Flame Seared", "Aromatic Herbs", "Premium Grade"],
      showTime: "18 min"
    },
    {
      id: 4,
      name: "Porterhouse Steak",
      category: "signature",
      description: "The king of steaks featuring both filet and strip. Watch as our chef performs the ultimate tableside carving with precision and flair.",
      price: "$82",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      features: ["Filet + Strip", "Tableside Carving", "Precision Cut", "King of Steaks"],
      showTime: "22 min"
    },
    {
      id: 5,
      name: "Wagyu Beef Experience",
      category: "premium",
      description: "Japanese A5 Wagyu with melt-in-your-mouth texture. Our chef will showcase the art of perfect Wagyu preparation with dramatic presentation.",
      price: "$120",
      image: "https://images.unsplash.com/photo-1558030006-450675393462?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      features: ["A5 Grade", "Japanese Wagyu", "Melt-in-Mouth", "Ultimate Luxury"],
      showTime: "30 min"
    },
    {
      id: 6,
      name: "Flame-Grilled Strip",
      category: "specialty",
      description: "New York strip with bold flavor and dramatic flame grilling. Watch the flames dance as our chef creates the perfect char and crust.",
      price: "$68",
      image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      features: ["Bold Flavor", "Flame Grilled", "Perfect Char", "New York Style"],
      showTime: "16 min"
    },
    {
      id: 7,
      name: "Chef's Signature Show",
      category: "signature",
      description: "Our most spectacular performance featuring multiple cuts, flame shows, and interactive cooking. A true culinary theater experience.",
      price: "$150",
      image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      features: ["Multiple Cuts", "Flame Shows", "Interactive", "Culinary Theater"],
      showTime: "45 min"
    },
    {
      id: 8,
      name: "Filet Mignon",
      category: "specialty",
      description: "Butter-tender filet with elegant presentation. Our chef will demonstrate the art of perfect filet preparation with tableside finishing.",
      price: "$72",
      image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      features: ["Butter Tender", "Elegant Presentation", "Tableside Finish", "Perfect Cut"],
      showTime: "15 min"
    },
    {
      id: 9,
      name: "Bone-in Ribeye",
      category: "premium",
      description: "Rich, flavorful bone-in ribeye with enhanced juiciness. Our chef will showcase the bone's contribution to flavor with dramatic carving.",
      price: "$78",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      features: ["Bone-in", "Enhanced Flavor", "Dramatic Carving", "Rich & Juicy"],
      showTime: "20 min"
    },
    {
      id: 10,
      name: "Tableside Flambé",
      category: "signature",
      description: "Any steak with our spectacular flambé presentation. Watch as our chef creates a fiery spectacle while finishing your steak to perfection.",
      price: "+$25",
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      features: ["Fiery Spectacle", "Any Steak", "Dramatic Finish", "Show Stopper"],
      showTime: "10 min"
    },
    {
      id: 11,
      name: "Skirt Steak",
      category: "specialty",
      description: "Flavorful skirt steak with bold marinade and quick sear. Our chef will demonstrate the art of quick, high-heat cooking with flair.",
      price: "$58",
      image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      features: ["Bold Marinade", "Quick Sear", "High Heat", "Flavorful Cut"],
      showTime: "12 min"
    },
    {
      id: 12,
      name: "Custom Show Experience",
      category: "signature",
      description: "Design your own culinary show with our chef. Choose your cuts, cooking methods, and presentation style for a truly personalized experience.",
      price: "Market Price",
      image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      features: ["Custom Design", "Personalized", "Chef's Choice", "Unique Experience"],
      showTime: "Variable"
    }
  ];

  const filteredItems = menuItems.filter(item => {
    if (activeCategory === 'all') return true;
    return item.category === activeCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-orange-500 to-red-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">
            Our{' '}
            <span className="bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
              Signature Menu
            </span>
          </h1>
          <p className="text-xl lg:text-2xl text-orange-100 max-w-3xl mx-auto">
            Every dish is a performance, every meal is an event. Experience culinary theater at its finest.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white border-b border-gray-200 sticky top-16 lg:top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {menuCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 ${
                  activeCategory === category.id
                    ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item, index) => (
              <div
                key={item.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Image Container */}
                <div className="relative overflow-hidden aspect-[4/3]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  
                  {/* Price Badge */}
                  <div className="absolute top-4 right-4">
                    <span className="bg-gradient-to-r from-orange-500 to-red-600 text-white px-4 py-2 rounded-full font-bold text-lg shadow-lg">
                      {item.price}
                    </span>
                  </div>

                  {/* Show Time Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-black/70 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      ⏱️ {item.showTime}
                    </span>
                  </div>

                  {/* Category Badge */}
                  <div className="absolute bottom-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      item.category === 'premium' ? 'bg-yellow-500 text-black' :
                      item.category === 'signature' ? 'bg-red-500 text-white' :
                      'bg-blue-500 text-white'
                    }`}>
                      {item.category.charAt(0).toUpperCase() + item.category.slice(1)}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors duration-300">
                    {item.name}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {item.description}
                  </p>
                  
                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {item.features.map((feature, idx) => (
                      <span
                        key={idx}
                        className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* Action Button */}
                  <button className="w-full bg-gradient-to-r from-orange-500 to-red-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-orange-600 hover:to-red-700 transition-all duration-300 transform hover:scale-105 shadow-lg">
                    Add to Order
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* No Results Message */}
          {filteredItems.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🍽️</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">No items found</h3>
              <p className="text-gray-600">Try selecting a different category</p>
            </div>
          )}
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-red-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Experience the Show?
          </h2>
          <p className="text-xl text-orange-100 mb-8">
            Book your table now and prepare for the ultimate culinary performance. 
            Our showman chef is ready to create memories that last a lifetime.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/booking"
              className="bg-white text-orange-600 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 hover:bg-gray-100 transform hover:scale-105 shadow-lg"
            >
              Book Your Table
            </Link>
            <Link
              to="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 hover:bg-white hover:text-orange-600 transform hover:scale-105"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Menu Information */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl mb-4">🔥</div>
              <h3 className="text-xl font-bold mb-2">Live Shows</h3>
              <p className="text-gray-300">Every dish is prepared with theatrical flair right at your table</p>
            </div>
            <div>
              <div className="text-4xl mb-4">🥩</div>
              <h3 className="text-xl font-bold mb-2">Premium Cuts</h3>
              <p className="text-gray-300">Only the finest quality meats selected for your dining experience</p>
            </div>
            <div>
              <div className="text-4xl mb-4">🎭</div>
              <h3 className="text-xl font-bold mb-2">Interactive Experience</h3>
              <p className="text-gray-300">Engage with our chef and become part of the culinary performance</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Menu;
