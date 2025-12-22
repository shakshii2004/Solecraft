const About = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-linear-to-b from-gray-50 to-white py-12 sm:py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3 sm:mb-4">
              About SoleCraft
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto px-4">
              Curating the best footwear from the digital world. Crafted with
              precision for the modern lifestyle.
            </p>
          </div>
        </div>
      </div>

      {/* Platform Section */}
      <div className="py-8 sm:py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 sm:mb-6">
                The Platform
              </h2>
              <div className="space-y-3 sm:space-y-4 text-gray-600 text-sm sm:text-base">
                <p className="leading-relaxed">
                  SoleCraft is a modern e-commerce platform designed to
                  revolutionize the online footwear shopping experience. Built
                  with cutting-edge technology, we bring together style,
                  comfort, and convenience in one seamless platform.
                </p>
                <p className="leading-relaxed">
                  Our platform features a comprehensive product catalog,
                  intelligent search and filtering, secure authentication, and a
                  streamlined checkout process. Whether you're looking for
                  casual sneakers, formal shoes, or athletic footwear, we've got
                  you covered.
                </p>
                <div className="pt-2 sm:pt-4">
                  <h3 className="font-semibold text-gray-900 mb-2 sm:mb-3 text-sm sm:text-base">
                    Key Features:
                  </h3>
                  <ul className="space-y-2 text-sm sm:text-base">
                    <li className="flex items-start">
                      <svg
                        className="w-5 h-5 text-gray-900 mr-2 mt-0.5 shrink-0"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span>Advanced product search and filtering</span>
                    </li>
                    <li className="flex items-start">
                      <svg
                        className="w-5 h-5 text-gray-900 mr-2 mt-0.5 shrink-0"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span>Secure user authentication and role-based access</span>
                    </li>
                    <li className="flex items-start">
                      <svg
                        className="w-5 h-5 text-gray-900 mr-2 mt-0.5 shrink-0"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span>Seamless shopping cart and checkout</span>
                    </li>
                    <li className="flex items-start">
                      <svg
                        className="w-5 h-5 text-gray-900 mr-2 mt-0.5 shrink-0"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span>Real-time inventory management</span>
                    </li>
                    <li className="flex items-start">
                      <svg
                        className="w-5 h-5 text-gray-900 mr-2 mt-0.5 shrink-0"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span>Multiple payment methods including Razorpay</span>
                    </li>
                    <li className="flex items-start">
                      <svg
                        className="w-5 h-5 text-gray-900 mr-2 mt-0.5 shrink-0"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span>Order tracking and history</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-linear-to-br from-gray-100 to-gray-50 rounded-2xl p-8 h-96 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">👟</div>
                  <p className="text-gray-600">Premium Footwear Experience</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Technology Section */}
      <div className="py-8 sm:py-12 md:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
              Built with Modern Technology
            </h2>
            <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto">
              Our stack includes the latest technologies to ensure a fast,
              secure, and scalable platform
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            {[
              { name: "React 19", desc: "Modern UI library" },
              { name: "Vite", desc: "Fast build tool" },
              { name: "Tailwind CSS", desc: "Utility-first styling" },
              { name: "Node.js", desc: "Backend runtime" },
              { name: "MongoDB", desc: "NoSQL database" },
              { name: "Razorpay", desc: "Payment processing" },
            ].map((tech, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl p-4 sm:p-6 border border-gray-200 text-center"
              >
                <h3 className="font-semibold text-gray-900 mb-1 text-sm sm:text-base">
                  {tech.name}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600">{tech.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="py-8 sm:py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
              Our Values
            </h2>
            <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto">
              We believe in delivering excellence through quality, innovation,
              and customer satisfaction
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                icon: "⚡",
                title: "Performance",
                desc: "Lightning-fast load times and smooth user experience",
              },
              {
                icon: "🔒",
                title: "Security",
                desc: "Enterprise-grade security for your data and payments",
              },
              {
                icon: "😊",
                title: "User Experience",
                desc: "Intuitive design focused on customer satisfaction",
              },
            ].map((value, idx) => (
              <div key={idx} className="text-center">
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                  {value.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600">
                  {value.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-linear-to-r from-gray-900 to-gray-800 text-white py-12 sm:py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
            Ready to find your perfect pair?
          </h2>
          <p className="text-gray-300 mb-6 sm:mb-8 text-sm sm:text-base">
            Browse our collection and discover the footwear of your dreams
          </p>
          <a
            href="/collection"
            className="inline-block px-6 sm:px-8 py-3 bg-white text-gray-900 font-semibold rounded-lg hover:bg-gray-100 transition text-sm sm:text-base"
          >
            Shop Now
          </a>
        </div>
      </div>
    </div>
  );
};

export default About;
