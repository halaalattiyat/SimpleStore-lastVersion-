import { Layout } from "../components/Layout";
import { Truck, Shield, Users, Zap } from "lucide-react";

export function About() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-50 to-indigo-50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">About SimpleStore</h1>
          <p className="text-xl text-gray-600 max-w-3xl">
            We're dedicated to bringing you the highest quality electronics, accessories, and
            lifestyle products at unbeatable prices. Since 2020, we've been trusted by thousands
            of customers worldwide.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
            <p className="text-gray-600 text-lg mb-4 leading-relaxed">
              At SimpleStore, our mission is to make premium products accessible to everyone. We
              believe that quality shouldn't come with a premium price tag, and convenience should
              be at the heart of every transaction.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              We carefully curate every product to ensure it meets our strict quality standards,
              and we're committed to providing exceptional customer service every step of the way.
            </p>
          </div>
          <div className="bg-gradient-to-br from-blue-400 to-indigo-600 rounded-2xl h-80 flex items-center justify-center text-white">
            <div className="text-center">
              <div className="text-6xl mb-4">🎯</div>
              <p className="text-2xl font-bold">Our Commitment</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-gray-50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-lg p-8 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                <Zap className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Quality</h3>
              <p className="text-gray-600">
                We offer only premium products that meet our rigorous quality standards.
              </p>
            </div>

            <div className="bg-white rounded-lg p-8 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                <Shield className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Trust</h3>
              <p className="text-gray-600">
                Your safety and satisfaction are our top priorities. Guaranteed.
              </p>
            </div>

            <div className="bg-white rounded-lg p-8 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-4">
                <Truck className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Speed</h3>
              <p className="text-gray-600">
                Fast shipping and reliable delivery to your doorstep.
              </p>
            </div>

            <div className="bg-white rounded-lg p-8 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mb-4">
                <Users className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Service</h3>
              <p className="text-gray-600">
                Dedicated customer support available 24/7 to help you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">By The Numbers</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="text-center">
            <p className="text-4xl font-bold text-blue-600 mb-2">50K+</p>
            <p className="text-gray-600 text-lg">Happy Customers</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold text-blue-600 mb-2">500+</p>
            <p className="text-gray-600 text-lg">Products</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold text-blue-600 mb-2">4.8★</p>
            <p className="text-gray-600 text-lg">Average Rating</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold text-blue-600 mb-2">150+</p>
            <p className="text-gray-600 text-lg">Countries</p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-gray-50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { name: "Sarah Johnson", role: "Founder & CEO", emoji: "👩‍💼" },
              { name: "Michael Chen", role: "CTO", emoji: "👨‍💻" },
              { name: "Emma Davis", role: "Head of Customer Service", emoji: "👩‍🎨" },
              { name: "James Wilson", role: "Operations Manager", emoji: "👨‍🔧" },
            ].map((member) => (
              <div key={member.name} className="bg-white rounded-lg p-6 text-center">
                <div className="text-5xl mb-4">{member.emoji}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-gray-600">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Shop?</h2>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            Explore our wide selection of premium products and start shopping today.
          </p>
          <a
            href="/products"
            className="inline-block bg-white hover:bg-gray-100 text-blue-600 font-semibold py-3 px-8 rounded-lg transition duration-200"
          >
            Start Shopping
          </a>
        </div>
      </section>
    </Layout>
  );
}
