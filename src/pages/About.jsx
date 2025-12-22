import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const About = () => {
  const [teamMembers, setTeamMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTeamData();
  }, []);

  const fetchTeamData = async () => {
    try {
      const members = [
        { 
          username: 'Akhand0ps', 
          name: 'Akhand Pratap Singh',
          directAvatar: 'https://avatars.githubusercontent.com/u/Akhand0ps?v=4'
        },
        { 
          username: 'shakshii2004', 
          name: 'Sakhshi',
          directAvatar: 'https://avatars.githubusercontent.com/u/shakshii2004?v=4'
        },
        { username: null, name: 'Harsh Upadhayy' }
      ];

      const membersWithData = await Promise.all(
        members.map(async (member) => {
          // Skip GitHub fetch for members without username
          if (!member.username) {
            return member;
          }

          try {
            const url = `https://api.github.com/users/${member.username}`;
            const response = await fetch(url, {
              headers: {
                'Accept': 'application/vnd.github.v3+json',
              }
            });

            if (response.ok) {
              const data = await response.json();
              console.log(`Successfully fetched ${member.username}:`, data.avatar_url);
              return {
                ...member,
                avatar: data.avatar_url,
                bio: data.bio || 'Software Developer',
                location: data.location,
                profile: data.html_url,
                repos: data.public_repos,
                followers: data.followers,
              };
            } else {
              console.warn(`GitHub API returned status ${response.status} for ${member.username}`);
              // Fallback to direct avatar URL
              return {
                ...member,
                avatar: member.directAvatar,
                profile: `https://github.com/${member.username}`,
                bio: 'Software Developer'
              };
            }
          } catch (error) {
            console.error(`Failed to fetch ${member.username}:`, error.message);
            // Fallback to direct avatar URL
            return {
              ...member,
              avatar: member.directAvatar,
              profile: `https://github.com/${member.username}`,
              bio: 'Software Developer'
            };
          }
        })
      );

      setTeamMembers(membersWithData);
    } catch (error) {
      console.error('Error fetching team data:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <div className="pt-24 pb-12 md:pb-16 bg-linear-to-b from-gray-50 to-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-4">
              About SoleCraft
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              A modern e-commerce platform revolutionizing the way you discover and customize your perfect footwear
            </p>
          </div>
        </div>
      </div>

      {/* Platform Section */}
      <div className="py-12 md:py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">
            The Platform
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                SoleCraft is built with cutting-edge technology to deliver a seamless shopping experience. From browsing our extensive catalog to customizing your ideal pair, every interaction is optimized for speed and simplicity.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-gray-900 flex items-center justify-center text-white text-sm mt-1 shrink-0">
                    ✓
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Advanced Customization</h3>
                    <p className="text-gray-600 text-sm">Design shoes with custom colors, materials, and sizes</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-gray-900 flex items-center justify-center text-white text-sm mt-1 shrink-0">
                    ✓
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Intelligent Search</h3>
                    <p className="text-gray-600 text-sm">Find exactly what you're looking for with smart filtering</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-gray-900 flex items-center justify-center text-white text-sm mt-1 shrink-0">
                    ✓
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Secure Checkout</h3>
                    <p className="text-gray-600 text-sm">Safe payments with Razorpay integration</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-gray-900 flex items-center justify-center text-white text-sm mt-1 shrink-0">
                    ✓
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Order Tracking</h3>
                    <p className="text-gray-600 text-sm">Monitor your purchases in real-time</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="bg-linear-to-br from-gray-100 to-gray-50 rounded-2xl p-12 aspect-square flex items-center justify-center">
                <div className="text-center">
                  <div className="text-7xl mb-4">👟</div>
                  <p className="text-gray-600 font-semibold">Premium Footwear Experience</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Technology Stack */}
      <div className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 text-center">
            Built on Modern Technology
          </h2>
          <p className="text-lg text-gray-600 text-center mb-12">
            Powered by industry-leading tools and frameworks
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { name: 'React 19', desc: 'UI Framework' },
              { name: 'Vite', desc: 'Build Tool' },
              { name: 'Tailwind CSS', desc: 'Styling' },
              { name: 'Node.js', desc: 'Backend' },
              { name: 'MongoDB', desc: 'Database' },
              { name: 'Razorpay', desc: 'Payments' },
            ].map((tech, idx) => (
              <div
                key={idx}
                className="bg-white rounded-lg p-6 text-center border border-gray-200 hover:border-gray-900 transition"
              >
                <h3 className="font-bold text-gray-900">{tech.name}</h3>
                <p className="text-sm text-gray-600">{tech.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="py-12 md:py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 text-center">
            Meet the Team
          </h2>
          <p className="text-lg text-gray-600 text-center mb-12">
            Passionate developers building the future of online footwear shopping
          </p>

          {loading ? (
            <div className="grid md:grid-cols-2 gap-8">
              {[1, 2].map((i) => (
                <div key={i} className="bg-gray-100 rounded-lg p-8 animate-pulse">
                  <div className="w-32 h-32 bg-gray-300 rounded-full mx-auto mb-6"></div>
                  <div className="h-6 bg-gray-300 rounded mb-4"></div>
                  <div className="h-4 bg-gray-300 rounded"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-8">
              {teamMembers.map((member, idx) => (
                <div
                  key={idx}
                  className="bg-linear-to-br from-gray-50 to-gray-100 rounded-lg p-8 text-center hover:shadow-lg transition border border-gray-200"
                >
                  {member.avatar && (
                    <img
                      src={member.avatar}
                      alt={member.name}
                      className="w-32 h-32 rounded-full mx-auto mb-6 object-cover border-4 border-white shadow-md"
                    />
                  )}
                  {!member.avatar && (
                    <div className="w-32 h-32 rounded-full mx-auto mb-6 bg-linear-to-br from-gray-300 to-gray-400 flex items-center justify-center border-4 border-white shadow-md">
                      <span className="text-4xl text-white font-bold">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                  )}
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {member.name}
                  </h3>
                  {member.bio && (
                    <p className="text-gray-600 mb-3">
                      {member.bio}
                    </p>
                  )}
                  {member.location && (
                    <p className="text-sm text-gray-500 mb-4">
                      📍 {member.location}
                    </p>
                  )}
                  <div className="flex items-center justify-center gap-4 mb-6 text-sm">
                    {member.followers !== undefined && (
                      <span className="text-gray-700">
                        <strong>{member.followers}</strong> followers
                      </span>
                    )}
                    {member.repos !== undefined && (
                      <span className="text-gray-700">
                        <strong>{member.repos}</strong> repos
                      </span>
                    )}
                  </div>
                  {member.profile && (
                    <a
                      href={member.profile}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition font-semibold cursor-pointer"
                    >
                      <FaGithub size={18} />
                      GitHub Profile
                      <FaExternalLinkAlt size={14} />
                    </a>
                  )}
                  {!member.profile && (
                    <p className="text-sm text-gray-500 italic">
                      GitHub profile coming soon
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mission Section */}
      <div className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">
            Our Mission
          </h2>
          <div className="space-y-6 text-lg text-gray-700">
            <p className="leading-relaxed">
              At SoleCraft, we believe that footwear is more than just a necessity, it's a statement of personal style and identity. Our mission is to empower customers with the ability to design and customize their perfect pair of shoes.
            </p>
            <p className="leading-relaxed">
              We've built a platform that combines innovation, quality, and user experience to make shoe shopping not just convenient, but enjoyable. Every feature, from our advanced customization tools to our seamless checkout process, is designed with you in mind.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-linear-to-r from-gray-900 to-gray-800 text-white py-12 md:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Find Your Perfect Pair?
          </h2>
          <p className="text-gray-300 mb-8 text-lg">
            Explore our collection and start customizing today
          </p>
          <a
            href="/collection"
            className="inline-flex items-center justify-center px-8 py-3 bg-white text-gray-900 font-bold rounded-lg hover:bg-gray-100 transition cursor-pointer text-lg"
          >
            Browse Collection
          </a>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default About;
