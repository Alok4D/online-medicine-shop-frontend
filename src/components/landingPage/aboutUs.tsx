import Image from 'next/image';
import React from 'react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <div className="bg-blue-600 text-white rounded-xl p-6 mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold mb-2">About MedSupply</h1>
            <p className="text-blue-100">Your trusted partner in medical supplies and healthcare solutions since 2010</p>
          </div>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-6">Our Mission</h2>
          <p className="text-gray-600 text-center leading-relaxed">
            At MedSupply, we are committed to providing healthcare professionals and institutions with high-quality medical supplies and equipment. Our mission is to support the healthcare industry by delivering reliable products, exceptional service, and competitive pricing.
          </p>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-8">Our Values</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Quality Assurance */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 text-center hover:shadow-md transition-shadow">
              <div className="w-12 h-12 mx-auto mb-4 text-blue-600">
                <Image src="/icon/about-assurence.png" alt='love' height={48} width={48}/>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Quality Assurance</h3>
              <p className="text-gray-500 text-sm">All products meet strict medical-grade standards and certifications</p>
            </div>
            
            {/* Excellence */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 text-center hover:shadow-md transition-shadow">
              <div className="w-12 h-12 mx-auto mb-4 text-blue-600">
                <Image src="/icon/excellence.png" alt='love' height={48} width={48}/>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Excellence</h3>
              <p className="text-gray-500 text-sm">All products meet strict medical-grade standards and certifications</p>
            </div>
            
            {/* Customer First */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 text-center hover:shadow-md transition-shadow">
              <div className="w-12 h-12 mx-auto mb-4 text-blue-600">
                <Image src="/icon/about-user.png" alt='love' height={48} width={48}/>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Customer First</h3>
              <p className="text-gray-500 text-sm">All products meet strict medical-grade standards and certifications</p>
            </div>
            
            {/* Healthcare Focus */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 text-center hover:shadow-md transition-shadow">
              <div className="w-12 h-12 mx-auto mb-4 text-blue-600">
                <Image src="/icon/about-love.png" alt='love' height={48} width={48}/>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Healthcare Focus</h3>
              <p className="text-gray-500 text-sm">All products meet strict medical-grade standards and certifications</p>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto bg-blue-600 rounded-xl p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-white">
            <div className="text-center">
              <p className="text-4xl font-bold mb-2">15+</p>
              <p className="text-blue-100">Years in Business</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold mb-2">10K+</p>
              <p className="text-blue-100">Healthcare Clients</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold mb-2">500+</p>
              <p className="text-blue-100">Product SKUs</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold mb-2">99%</p>
              <p className="text-blue-100">Customer Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-6">Our Story</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Founded in 2010, MedSupply began with a simple vision: to make high-quality medical supplies more accessible to healthcare providers of all sizes. What started as a small operation has grown into a trusted partner for thousands of healthcare facilities across the country.
          </p>
          <p className="text-gray-600 leading-relaxed mb-6">
            Today, we offer a comprehensive catalog of medical supplies, from personal protective equipment to advanced diagnostic tools and AI-powered medical devices. Our commitment to quality, reliability, and customer service has remained unwavering throughout our growth.
          </p>
          <p className="text-gray-600 leading-relaxed">
            We work with leading manufacturers and brands in the medical industry to ensure that every product we offer meets the highest standards. Our team of healthcare supply specialists is always ready to help you find the right products for your specific needs.
          </p>
        </div>
      </section>
    </div>
  );
}